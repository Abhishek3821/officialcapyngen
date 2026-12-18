import assert from "node:assert/strict";
import { sourceLoader } from "./load-source.mjs";

let authenticated = false;
let failure = false;
let calls = 0;
let backendPageSize = Infinity;
let repeatPage = false;
const originalSecret = process.env.ADMIN_SESSION_SECRET;
process.env.ADMIN_SESSION_SECRET = "integration-test-secret-only";
let posts = Array.from({ length: 12 }, (_, index) => ({
  _id: `existing-id-${index}`, slug: index === 0 ? "Existing-Exact-Slug" : undefined,
  title: index === 1 ? "Custom UI/UX Design & Apps" : `Article ${index}`,
  content: "<h2>Existing content</h2><p>Body text</p>", description: "<p>Summary &amp; detail.</p>",
  image: "/uploads/article.jpg", author: "Editor", category: "Technology", tags: ["Web"], date: "2026-12-09",
}));
let load;
const backend = async (url, options = {}) => {
  calls++;
  if (failure) throw new Error("Network unavailable");
  const target = new URL(url);
  assert.equal(target.origin, "https://api.capyngen.com");
  assert.equal(options.cache, "no-store");
  assert(options.signal instanceof AbortSignal);
  const method = options.method || "GET";
  if (target.pathname === "/api/blogs" && method === "GET") {
    const limit = Math.min(Number(target.searchParams.get("limit") || 10), backendPageSize);
    const page = repeatPage ? 1 : Number(target.searchParams.get("page") || 1);
    return Response.json({ blogs: posts.slice((page - 1) * limit, page * limit), pagination: { totalPages: Math.ceil(posts.length / limit) } });
  }
  if (target.pathname === "/api/blogs" && method === "POST") {
    const input = JSON.parse(Buffer.from(options.body).toString());
    const blog = { ...input, _id: "new-admin-post", slug: "new-admin-post" };
    posts = [blog, ...posts];
    return Response.json({ blog }, { status: 201 });
  }
  const id = decodeURIComponent(target.pathname.split("/").pop());
  if (target.pathname.startsWith("/api/blogs/") && method === "PUT") {
    const input = JSON.parse(Buffer.from(options.body).toString());
    posts = posts.map((post) => post._id === id ? { ...post, ...input } : post);
    return Response.json({ blog: posts.find((post) => post._id === id) });
  }
  if (target.pathname.startsWith("/api/blogs/") && method === "DELETE") {
    posts = posts.filter((post) => post._id !== id);
    return Response.json({ success: true });
  }
  if (target.pathname === "/api/upload" && method === "POST") {
    const uploaded = await new Request(url, { method, headers: options.headers, body: options.body }).formData();
    assert(uploaded.get("image") instanceof Blob, "Preserve the original multipart image field");
    return Response.json({ url: "https://images.example.com/uploaded.jpg" });
  }
  throw new Error(`Unexpected endpoint: ${method} ${target.pathname}`);
};
load = sourceLoader({
  fetch: backend,
  modules: {
    react: { cache: (fn) => fn },
    "next/headers": { cookies: async () => ({
      get: () => authenticated ? { value: load("app/admin/_lib/session.ts").createSessionToken() } : undefined,
    }) },
  },
});
const normalization = load("app/news-and-updates/_lib/blogs.ts");
const { normalizeBlogPage, blogImage, plainText } = normalization;
const slug = load("app/news-and-updates/_lib/slug.ts");
assert.equal(slug.createSlug("UI/UX Design & Apps — v2.0"), "ui-ux-design-and-apps-v20");
assert.equal(plainText("<script>bad()</script><p>Safe &amp; plain</p>"), "Safe & plain");
assert.equal(blogImage("javascript:alert(1)"), "");
assert.equal(blogImage("/uploads/photo.jpg"), "https://api.capyngen.com/uploads/photo.jpg");
for (const payload of [{ blogs: [posts[0]] }, { data: { blogs: [posts[0]] } }, { data: [posts[0]] }, [posts[0]]]) {
  assert.equal(normalizeBlogPage(payload, 1, 10).blogs[0].slug, "Existing-Exact-Slug");
}
for (const payload of [{ success: false, blogs: [] }, { ok: false, blogs: [] }, { error: "failure" }, {}, { blogs: [{}] }]) {
  assert.throws(() => normalizeBlogPage(payload, 1, 10));
}
const publicApi = load("app/api/blogs/route.ts");
const request = (path = "/api/blogs?page=1&limit=10", method = "GET", body, origin = "http://localhost") => new Request("http://localhost" + path, {
  method, headers: { ...(body ? { "Content-Type": "application/json" } : {}), Origin: origin },
  ...(body ? { body: JSON.stringify(body) } : {}),
});
try {
  const first = await publicApi.GET(request());
  assert.equal(first.headers.get("cache-control"), "no-store");
  const page1 = await first.json();
  assert.equal(page1.blogs.length, 10);
  assert.equal(page1.totalPages, 2);
  assert.equal(page1.hasNextPage, true);
  assert.equal((await (await publicApi.GET(request("/api/blogs?page=2&limit=10"))).json()).blogs.length, 2);
  const before = calls;
  for (const query of ["page=0", "page=-1", "page=1.5", "page=oops", "limit=51", "limit=0"]) {
    assert.equal((await publicApi.GET(request("/api/blogs?" + query))).status, 400);
  }
  assert.equal(calls, before);
  const server = load("app/news-and-updates/_lib/blog-server.ts");
  const originalPosts = posts;
  posts = Array.from({ length: 1003 }, (_, index) => ({ ...originalPosts[0], _id: `large-feed-${index}`, slug: `large-feed-${index}` }));
  const all = await (await publicApi.GET(request("/api/blogs?all=true"))).json();
  assert.equal(all.blogs.length, 1003, "All articles load beyond both the first page and the old 1000-article cap");
  assert.equal(new Set(all.blogs.map((blog) => blog.id)).size, 1003);
  assert.equal(all.hasNextPage, false);
  assert.equal((await server.fetchBlogBySlug("large-feed-1002")).id, "large-feed-1002");
  posts = originalPosts;
  backendPageSize = 7;
  assert.equal((await server.fetchAllBlogs()).blogs.length, 12, "Honor the backend's smaller page size and pagination metadata");
  repeatPage = true;
  assert.equal((await publicApi.GET(request("/api/blogs?all=true"))).status, 503, "Repeated upstream pages fail without an endless loop");
  repeatPage = false;
  backendPageSize = Infinity;
  assert.equal((await server.fetchBlogBySlug("Existing-Exact-Slug")).id, "existing-id-0");
  assert.equal((await server.fetchBlogBySlug("custom-ui-ux-design-and-apps")).id, "existing-id-1");
  assert.equal((await server.fetchBlogBySlug("Custom-UIUX-Design-and-Apps")).id, "existing-id-1");
  // The old detail matcher additionally strips punctuation and slashes.
  assert.equal((await server.fetchBlogBySlug("Custom-UIUX-Design--Apps")).id, "existing-id-1");
  assert.equal(await server.fetchBlogBySlug("definitely-missing"), undefined);
  assert.equal(slug.blogHref(page1.blogs[0]), "/news-and-updates/Existing-Exact-Slug");
  const sanitize = load("app/news-and-updates/_lib/sanitize.ts").sanitizeBlogContent;
  const html = sanitize('<h2>Heading</h2><p>Body <b>bold</b></p><script>bad()</script><img src="https://example.com/a.jpg" onerror="bad()"><a href="javascript:bad()">Link</a>');
  assert(html.includes("<h2>Heading</h2>") && html.includes("<b>bold</b>"));
  assert(!html.includes("script") && !html.includes("onerror") && !html.includes("javascript:"));

  const admin = load("app/api/admin/blogs/route.ts");
  const byId = load("app/api/admin/blogs/[id]/route.ts");
  const upload = load("app/api/admin/upload/route.ts");
  const draft = { ...posts[0], title: "Newly published article", slug: undefined };
  const deniedBefore = calls;
  assert.equal((await admin.POST(request("/api/admin/blogs", "POST", draft))).status, 401);
  assert.equal((await admin.GET(request("/api/admin/blogs"))).status, 401);
  assert.equal(calls, deniedBefore);
  authenticated = true;
  assert.equal((await admin.POST(request("/api/admin/blogs", "POST", draft, "https://other.example"))).status, 403);
  assert.equal(calls, deniedBefore);
  assert.equal((await admin.POST(request("/api/admin/blogs", "POST", draft))).status, 201);
  const refreshed = await (await publicApi.GET(request())).json();
  // Homepage reads this same feed and takes the first three articles.
  assert.equal(refreshed.blogs[0].title, "Newly published article");
  assert.equal(refreshed.blogs.slice(0, 3)[0].slug, "new-admin-post");
  assert.equal((await server.fetchBlogBySlug("new-admin-post")).title, "Newly published article");
  const context = { params: Promise.resolve({ id: "new-admin-post" }) };
  await byId.PUT(request("/api/admin/blogs/new-admin-post", "PUT", { title: "Updated article", slug: "new-admin-post" }), context);
  assert.equal((await server.fetchBlogBySlug("new-admin-post")).title, "Updated article");
  assert.equal((await (await publicApi.GET(request())).json()).blogs[0].title, "Updated article");
  await byId.DELETE(request("/api/admin/blogs/new-admin-post", "DELETE"), context);
  assert.equal(await server.fetchBlogBySlug("new-admin-post"), undefined);
  assert.equal((await (await publicApi.GET(request())).json()).blogs.some((blog) => blog.id === "new-admin-post"), false);
  const file = new FormData();
  file.append("image", new Blob(["test image"], { type: "image/png" }), "test.png");
  assert.equal((await upload.POST(new Request("http://localhost/api/admin/upload", { method: "POST", body: file }))).status, 200);
  failure = true;
  assert.equal((await publicApi.GET(request())).status, 503);
  assert.equal((await publicApi.GET(request("/api/blogs?all=true"))).status, 503);
  assert.equal((await admin.GET(request("/api/admin/blogs"))).status, 503);
  failure = false;
  posts = [];
  assert.deepEqual((await (await publicApi.GET(request())).json()).blogs, []);
  assert.deepEqual((await (await publicApi.GET(request("/api/blogs?all=true"))).json()).blogs, []);
  console.log("PASS: public pagination, legacy/exact slugs, direct article lookup, rich HTML, admin authentication, CRUD -> fresh listing/home/detail, multipart upload, empty/error states. Backend was mocked; no live blogs changed.");
} finally {
  if (originalSecret === undefined) delete process.env.ADMIN_SESSION_SECRET;
  else process.env.ADMIN_SESSION_SECRET = originalSecret;
}

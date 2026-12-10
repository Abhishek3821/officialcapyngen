import slugify from "slugify";

// Same helper as the existing website's utils/slug.js. Keep legacy URLs stable.
export const createSlug = (text = "") => text.toString().normalize("NFKD")
  .replace(/[\u2010-\u2015]/g, "-").toLowerCase().replace(/&/g, "and")
  .replace(/\./g, "").replace(/[^a-z0-9]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");

export const legacyNormalize = (text: string) => text.toString().toLowerCase()
  .replace(/\s+/g, "-").replace(/[^\w\-]+/g, "").replace(/\-\-+/g, "-").replace(/^-+/, "").replace(/-+$/, "");

export function decodeSlug(slug: string) {
  try { return decodeURIComponent(slug); } catch { return slug; }
}

export function matchBlogSlug<T extends { slug: string; title: string; sourceTitle?: string }>(blogs: T[], requested: string): T | undefined {
  const slug = decodeSlug(requested);
  return blogs.find((blog) => blog.slug === slug)
    ?? blogs.find((blog) => createSlug(blog.sourceTitle ?? blog.title) === createSlug(slug))
    // The old article grid also linked with slugify's default (case-preserving) mode.
    ?? blogs.find((blog) => slugify(blog.sourceTitle ?? blog.title).toLowerCase() === slug.toLowerCase())
    ?? blogs.find((blog) => legacyNormalize(blog.sourceTitle ?? blog.title) === legacyNormalize(slug));
}

export const blogHref = (blog: { slug: string }) => `/news-and-updates/${encodeURIComponent(blog.slug)}`;

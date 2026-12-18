import { cache } from "react";
import { normalizeBlogPage, type BlogPage, type NewsBlog } from "./blogs";
import { matchBlogSlug } from "./slug";

export async function fetchBlogPage(page = 1, limit = 10) {
  const url = new URL("https://api.capyngen.com/api/blogs");
  url.searchParams.set("page", String(page));
  url.searchParams.set("limit", String(limit));
  const response = await fetch(url, { headers: { Accept: "application/json" }, cache: "no-store", signal: AbortSignal.timeout(12000), redirect: "error" });
  if (!response.ok) throw new Error("The blog service is currently unavailable.");
  return normalizeBlogPage(await response.json(), page, limit);
}

export async function fetchAllBlogs(): Promise<BlogPage> {
  const blogs: NewsBlog[] = [];
  const seen = new Set<string>();
  for (let page = 1; ; page++) {
    const result = await fetchBlogPage(page, 50);
    let added = 0;
    for (const blog of result.blogs) {
      if (seen.has(blog.id)) continue;
      seen.add(blog.id);
      blogs.push(blog);
      added++;
    }
    // A backend that ignores page must not create an endless request loop.
    if (page > 1 && result.blogs.length > 0 && added === 0) throw new Error("The blog service did not advance to the next page.");
    if (!result.hasNextPage) break;
    if (result.blogs.length === 0) throw new Error("The blog service returned an empty page before the end.");
  }
  return { blogs, page: 1, totalPages: 1, hasNextPage: false };
}

// React cache only deduplicates within a render; every new request fetches fresh data.
export const fetchBlogBySlug = cache(async (slug: string) => {
  const { blogs } = await fetchAllBlogs();
  return matchBlogSlug(blogs, slug);
});

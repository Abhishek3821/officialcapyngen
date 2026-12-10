import { cache } from "react";
import { normalizeBlogPage } from "./blogs";
import { matchBlogSlug } from "./slug";

export async function fetchBlogPage(page = 1, limit = 10, all = false) {
  const url = new URL("https://api.capyngen.com/api/blogs");
  if (!all) url.searchParams.set("page", String(page));
  url.searchParams.set("limit", String(limit));
  const response = await fetch(url, { headers: { Accept: "application/json" }, cache: "no-store", signal: AbortSignal.timeout(12000), redirect: "error" });
  if (!response.ok) throw new Error("The blog service is currently unavailable.");
  return normalizeBlogPage(await response.json(), page, limit);
}

// React cache only deduplicates within a render; every new request fetches fresh data.
export const fetchBlogBySlug = cache(async (slug: string) => {
  const { blogs } = await fetchBlogPage(1, 1000, true);
  return matchBlogSlug(blogs, slug);
});

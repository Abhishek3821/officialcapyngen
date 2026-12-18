import { createSlug } from "./slug";

export type NewsBlog = { id: string; slug: string; title: string; sourceTitle: string; summary: string; content: string; image: string; category: string; author: string; date: string; tags: string[]; metaTitle: string; metaDescription: string };
export type BlogPage = { blogs: NewsBlog[]; page: number; hasNextPage: boolean; totalPages: number | null };

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}

export function plainText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, " ").trim();
}

export function blogImage(value: unknown): string {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value.trim(), "https://api.capyngen.com/");
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch { return ""; }
}

export function normalizeBlogPage(payload: unknown, page: number, limit: number): BlogPage {
  const root = record(payload);
  const data = record(root.data);
  if (root.success === false || root.ok === false || root.error) throw new Error("Blogs API rejected the request");
  const items = Array.isArray(root.blogs) ? root.blogs : Array.isArray(data.blogs) ? data.blogs
    : Array.isArray(root.data) ? root.data : Array.isArray(payload) ? payload : null;
  if (!items) throw new Error("Unexpected blogs response");
  const blogs: NewsBlog[] = [];
  const seen = new Set<string>();
  for (const item of items) {
    const blog = record(item);
    const title = plainText(blog.title);
    const id = typeof blog._id === "string" ? blog._id : typeof blog.id === "string" ? blog.id : typeof blog.slug === "string" ? blog.slug : "";
    if (!id || !title || seen.has(id)) continue;
    seen.add(id);
    const sourceTitle = typeof blog.title === "string" ? blog.title : title;
    blogs.push({ id, title, sourceTitle, slug: typeof blog.slug === "string" && blog.slug.trim() ? blog.slug : createSlug(sourceTitle),
      summary: plainText(blog.description) || plainText(blog.content).slice(0, 300), content: typeof blog.content === "string" ? blog.content : "",
      image: blogImage(blog.image), category: plainText(blog.category) || "News", author: plainText(blog.author),
      date: typeof blog.date === "string" ? blog.date : typeof blog.createdAt === "string" ? blog.createdAt : "",
      tags: Array.isArray(blog.tags) ? blog.tags.filter((tag): tag is string => typeof tag === "string") : [],
      metaTitle: plainText(blog.metaTitle), metaDescription: plainText(blog.metaDescription) });
  }
  if (items.length > 0 && blogs.length === 0) throw new Error("Unexpected blog documents");
  const pagination = { ...root, ...data, ...record(root.pagination), ...record(data.pagination) };
  const number = (value: unknown) => typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : null;
  const total = number(pagination.totalBlogs) ?? number(pagination.total);
  const totalPages = number(pagination.totalPages) ?? (total === null ? null : Math.ceil(total / limit));
  const hasNextPage = totalPages !== null ? page < totalPages
    : typeof pagination.hasNextPage === "boolean" ? pagination.hasNextPage : items.length === limit;
  return { blogs, page, totalPages, hasNextPage };
}

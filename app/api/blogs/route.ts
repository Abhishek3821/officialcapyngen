import { fetchAllBlogs, fetchBlogPage } from "../../news-and-updates/_lib/blog-server";

const NO_CACHE = { "Cache-Control": "no-store" };

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const page = Number(params.get("page") ?? "1");
  const limit = Number(params.get("limit") ?? "10");
  if (!Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(limit) || limit < 1 || limit > 50) {
    return Response.json({ error: "Invalid page or limit." }, { status: 400, headers: NO_CACHE });
  }
  try {
    return Response.json(params.get("all") === "true" ? await fetchAllBlogs() : await fetchBlogPage(page, limit), { headers: NO_CACHE });
  } catch {
    return Response.json({ error: "We couldn't load the latest articles. Please try again." }, { status: 503, headers: NO_CACHE });
  }
}

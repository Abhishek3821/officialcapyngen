"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { NewsBlog } from "../news-and-updates/_lib/blogs";
import { blogHref } from "../news-and-updates/_lib/slug";

export default function HomeNews() {
  const [blogs, setBlogs] = useState<NewsBlog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch("/api/blogs?page=1&limit=10", { cache: "no-store", signal: controller.signal });
        const result = await response.json();
        if (!response.ok || !Array.isArray(result.blogs)) throw new Error("We couldn't load the latest articles. Please try again.");
        if (!controller.signal.aborted) setBlogs(result.blogs.slice(0, 3));
      } catch (cause) {
        if (!controller.signal.aborted) { setBlogs([]); setError(cause instanceof Error ? cause.message : "We couldn't load the latest articles."); }
      } finally { if (!controller.signal.aborted) setLoading(false); }
    }
    void load();
    return () => controller.abort();
  }, [refresh]);
  useEffect(() => {
    const update = () => { if (!document.hidden) setRefresh((value) => value + 1); };
    window.addEventListener("focus", update);
    return () => window.removeEventListener("focus", update);
  }, []);
  return <section id="home-news" aria-labelledby="home-news-heading" aria-busy={loading} className="bg-[#fafbfa] px-5 py-12 text-[#17232a] sm:px-8 lg:px-12 lg:py-16"><div className="mx-auto max-w-[1320px]">
    <header className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold tracking-[.16em] text-[#168bb6] uppercase">From the journal</p><h2 id="home-news-heading" className="mt-3 font-serif text-[clamp(32px,3.5vw,50px)] leading-tight tracking-[-.04em]">News &amp; Updates</h2></div><Link href="/news-and-updates" className="text-sm font-semibold text-[#168bb6] hover:underline">View all articles ↗</Link></header>
    {loading && <p role="status" className="mt-8 text-sm text-[#64747c]">Loading the latest articles…</p>}
    {error && <div role="alert" className="mt-8 text-sm text-[#64747c]"><p>{error}</p><button type="button" onClick={() => setRefresh((value) => value + 1)} className="mt-3 rounded-full bg-[#17394a] px-5 py-2 text-white">Try again</button></div>}
    {!loading && !error && blogs.length === 0 && <p className="mt-8 text-sm text-[#64747c]">No articles have been published yet.</p>}
    {!loading && !error && <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{blogs.map((blog) => <article key={blog.id} className="min-w-0"><Link href={blogHref(blog)} prefetch={false} className="group block"><div className="relative aspect-[1.6] overflow-hidden rounded-[18px] bg-gradient-to-br from-[#17394a] to-[#99c9d8]">{blog.image && <Image src={blog.image} alt={blog.title} fill unoptimized sizes="(max-width: 639px) 100vw, 33vw" className="object-cover transition-transform group-hover:scale-105" />}</div><p className="mt-4 text-[10px] font-bold tracking-[.16em] text-[#168bb6] uppercase">{blog.category}</p><h3 className="mt-2 font-serif text-2xl leading-tight tracking-[-.03em] group-hover:text-[#167da4]">{blog.title}</h3></Link><p className="mt-3 text-sm leading-relaxed text-[#64747c]">{blog.summary}</p></article>)}</div>}
  </div></section>;
}

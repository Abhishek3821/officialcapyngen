"use client";

import { useEffect, useState } from "react";
import type { BlogPage, NewsBlog } from "../news-and-updates/_lib/blogs";
import Image from "next/image";
import Link from "next/link";
import { blogHref } from "../news-and-updates/_lib/slug";

function ArticleImage({ blog, sizes, featured = false }: { blog?: NewsBlog; sizes: string; featured?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!blog?.image || failed) return <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#17394a] via-[#29637a] to-[#99c9d8]" />;
  return <Image src={blog.image} alt={blog.title} fill unoptimized preload={featured} sizes={sizes} onError={() => setFailed(true)} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />;
}

function CategoryLabel({ children }: { children: React.ReactNode }) {
  return <span className="text-[10px] font-bold tracking-[.16em] text-[#168bb6] uppercase">{children}</span>;
}

export default function NewsUpdatesContent() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [feed, setFeed] = useState<BlogPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError("");
      setFeed(null);
      try {
        const response = await fetch(`/api/blogs?page=${page}&limit=10`, { cache: "no-store", signal: controller.signal });
        const result = await response.json();
        if (!response.ok || !Array.isArray(result?.blogs)) throw new Error(result?.error || "We couldn't load the latest articles. Please try again.");
        if (!controller.signal.aborted) setFeed(result);
      } catch (cause) {
        if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "We couldn't load the latest articles. Please try again.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [page, refresh]);

  useEffect(() => {
    const update = () => { if (!document.hidden) setRefresh((value) => value + 1); };
    window.addEventListener("focus", update);
    return () => window.removeEventListener("focus", update);
  }, []);

  const blogs = feed?.blogs ?? [];
  const categories = ["All", ...new Set(blogs.map((blog) => blog.category).filter((category) => category !== "All"))];
  const selectedCategory = categories.includes(activeCategory) ? activeCategory : "All";
  const visibleStories = selectedCategory === "All" ? blogs : blogs.filter((blog) => blog.category === selectedCategory);
  const featured = blogs[0];
  const leadStory = visibleStories[0];
  const sideStories = visibleStories.slice(1, 5);
  const moreStories = visibleStories.slice(5);

  return (
    <>
      <section id="news-featured" aria-labelledby="news-featured-heading" aria-busy={loading} className="bg-[#fafbfa] text-[#17232a]">
        <div className="mx-auto grid max-w-[1550px] gap-5 px-5 pt-12 pb-16 sm:px-8 lg:min-h-[calc(100svh_-_var(--site-header-height))] lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)_minmax(0,.82fr)] lg:items-stretch lg:gap-6 lg:px-12 lg:pt-16 lg:pb-14">
          <div className="flex flex-col justify-between pb-3 lg:pr-4">
            <div>
              <CategoryLabel>{featured?.category || "From the journal"}</CategoryLabel>
              <h1 id="news-featured-heading" className="mt-5 max-w-[520px] font-serif text-[clamp(40px,3.9vw,68px)] leading-[1.04] tracking-[-.05em]">{featured ? <Link href={blogHref(featured)} prefetch={false}>{featured.title}</Link> : "News & Updates"}</h1>
              <p className="mt-6 max-w-[440px] text-sm leading-[1.75] text-[#64747c] sm:text-base">{featured?.summary || "Ideas and perspectives on design, technology, business, and the people shaping digital experiences."}</p>
            </div>
            <div className="mt-8 flex items-center gap-3 border-t border-[#dfe7ea] pt-5 text-xs text-[#64747c]">
              <span className="flex size-9 items-center justify-center rounded-full bg-[#d8edf5] font-bold text-[#167da4]">C</span>
              <span><strong className="block font-semibold text-[#27343b]">{featured?.author || "Capyngen Journal"}</strong>Ideas &amp; perspectives</span>
            </div>
          </div>

          <div className="relative min-h-[380px] overflow-hidden rounded-[18px] bg-[#dce8ed] sm:min-h-[500px] lg:min-h-[560px]">
            <ArticleImage key={featured?.id} blog={featured} featured sizes="(max-width: 1023px) 100vw, 37vw" />
          </div>

          <div className="grid min-w-0 gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
            {blogs[1] && <article className="relative min-h-[220px] overflow-hidden rounded-[18px] bg-[#17394a] text-white sm:min-h-[250px] lg:min-h-0">
              <ArticleImage key={blogs[1]?.id} blog={blogs[1]} sizes="(max-width: 1023px) 50vw, 24vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102630e8] via-[#10263080] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="text-[10px] font-bold tracking-[.15em] text-[#a3e3f4] uppercase">{blogs[1]?.category || "Capyngen Journal"}</span>
                <h2 className="mt-2 font-serif text-xl leading-tight tracking-[-.03em] sm:text-2xl">{blogs[1] && <Link href={blogHref(blogs[1])} prefetch={false}>{blogs[1].title}</Link>}</h2>
              </div>
            </article>}
            {blogs[2] && <article className="flex min-h-[220px] flex-col justify-between rounded-[18px] bg-[#eaf3f7] p-5 sm:min-h-[250px] sm:p-6 lg:min-h-0">
              <span aria-hidden="true" className="font-serif text-5xl leading-none text-[#299ecc]">“</span>
              <div>
                <p className="font-serif text-xl leading-[1.25] tracking-[-.03em] text-[#24333b] sm:text-2xl">{blogs[2] && <Link href={blogHref(blogs[2])} prefetch={false}>{blogs[2].title}</Link>}</p>
                <p className="mt-4 text-[10px] font-bold tracking-[.14em] text-[#168bb6] uppercase">{blogs[2]?.category || "Design · Technology · Business"}</p>
              </div>
            </article>}
          </div>
        </div>
      </section>

      <section id="recently-added" aria-labelledby="recently-added-heading" className="border-t border-[#e7ecee] bg-white text-[#17232a]">
        <div className="mx-auto max-w-[1550px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="flex flex-col gap-6 border-b border-[#e2e9ec] pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <CategoryLabel>From the journal</CategoryLabel>
              <h2 id="recently-added-heading" className="mt-2 font-serif text-[clamp(34px,3vw,52px)] leading-none tracking-[-.05em]">Recently Added</h2>
            </div>
            <div role="group" aria-label="Filter articles on this page by category" className="project-track flex max-w-full gap-5 overflow-x-auto whitespace-nowrap pb-1 sm:gap-7">
              {categories.map((category) => (
                <button key={category} type="button" disabled={loading} onClick={() => setActiveCategory(category)} aria-pressed={selectedCategory === category} className={`shrink-0 border-b-2 pb-2 text-[10px] font-bold tracking-[.1em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#299ecc] sm:text-xs ${selectedCategory === category ? "border-[#168bb6] text-[#167da4]" : "border-transparent text-[#87949b] hover:text-[#24333b]"}`}>{category}</button>
              ))}
            </div>
          </div>

          {loading && <p role="status" className="py-12 text-sm text-[#64747c]">Loading the latest articles…</p>}
          {error && <div role="alert" className="py-12 text-sm text-[#64747c]"><p>{error}</p><button type="button" onClick={() => setRefresh((value) => value + 1)} className="mt-4 rounded-full bg-[#17394a] px-5 py-2.5 font-semibold text-white">Try again</button></div>}
          {!loading && !error && !leadStory && <p role="status" className="py-12 text-sm text-[#64747c]">{page === 1 ? "No articles have been published yet. Please check back soon." : "No more articles on this page."}</p>}
          {!loading && !error && leadStory && <div className="mt-8 grid gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-8">
            <article className="group relative min-h-[460px] overflow-hidden rounded-[18px] bg-[#dbe6eb] sm:min-h-[560px] lg:min-h-[650px]">
              <ArticleImage key={leadStory.id} blog={leadStory} sizes="(max-width: 1023px) 100vw, 52vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1e28eb] via-[#0a1e2850] to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                <span className="text-[10px] font-bold tracking-[.18em] text-[#a8e9f9] uppercase">{leadStory.category}</span>
                <h3 className="mt-3 max-w-[560px] font-serif text-[clamp(28px,2.8vw,44px)] leading-[1.12] tracking-[-.04em]"><Link href={blogHref(leadStory)} prefetch={false}>{leadStory.title}</Link></h3>
                <p className="mt-3 max-w-[500px] text-sm leading-[1.65] text-white/80">{leadStory.summary}</p>
              </div>
            </article>

            <div className="grid content-start gap-x-5 gap-y-8 sm:grid-cols-2 lg:gap-y-9">
              {sideStories.map((story) => (
                <article key={story.id} className="min-w-0">
                  <div className="relative aspect-[1.6] overflow-hidden rounded-[12px] bg-[#dce7eb]"><ArticleImage blog={story} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" /></div>
                  <div className="mt-4"><CategoryLabel>{story.category}</CategoryLabel></div>
                  <h3 className="mt-2 font-serif text-[clamp(19px,1.45vw,26px)] leading-[1.2] tracking-[-.035em]"><Link href={blogHref(story)} prefetch={false}>{story.title}</Link></h3>
                  <p className="mt-3 text-xs leading-[1.6] text-[#76858d] sm:text-sm">{story.summary}</p>
                </article>
              ))}
            </div>
          </div>}
        </div>
      </section>

      {!loading && !error && moreStories.length > 0 && <section id="more-stories" aria-labelledby="more-stories-heading" className="border-t border-[#e7ecee] bg-[#fbfcfc] text-[#17232a]">
        <div className="mx-auto max-w-[1550px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <CategoryLabel>More to explore</CategoryLabel>
          <h2 id="more-stories-heading" className="mt-2 font-serif text-[clamp(34px,3vw,52px)] leading-none tracking-[-.05em]">More Perspectives</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {moreStories.map((blog) => <article key={blog.id} className="min-w-0">
              <div className="relative aspect-[1.6] overflow-hidden rounded-[12px] bg-[#dce8ed]"><ArticleImage blog={blog} sizes="(max-width: 639px) 100vw, 33vw" /></div>
              <div className="mt-4"><CategoryLabel>{blog.category}</CategoryLabel></div>
              <h3 className="mt-2 font-serif text-2xl leading-tight tracking-[-.03em]"><Link href={blogHref(blog)} prefetch={false}>{blog.title}</Link></h3>
              <p className="mt-3 text-sm leading-relaxed text-[#74838b]">{blog.summary}</p>
            </article>)}
          </div>
        </div>
      </section>}
      {!loading && !error && <nav aria-label="Blog pages" className="mx-auto flex max-w-[1454px] items-center justify-between gap-4 px-5 py-8 text-sm text-[#17232a] sm:px-8">
        <button type="button" disabled={page === 1} onClick={() => { setPage((value) => value - 1); setActiveCategory("All"); }} className="rounded-full border border-[#dfe7ea] px-5 py-2.5 disabled:cursor-not-allowed disabled:opacity-40">Previous</button>
        <span aria-live="polite">Page {page}{feed?.totalPages ? ` of ${feed.totalPages}` : ""}</span>
        <button type="button" disabled={!feed?.hasNextPage} onClick={() => { setPage((value) => value + 1); setActiveCategory("All"); }} className="rounded-full border border-[#dfe7ea] px-5 py-2.5 disabled:cursor-not-allowed disabled:opacity-40">Next</button>
      </nav>}
    </>
  );
}

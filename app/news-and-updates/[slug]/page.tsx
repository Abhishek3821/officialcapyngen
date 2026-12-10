import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Navbar from "../../components/navbar";
import Footer from "../../components/footer";
import { fetchBlogBySlug } from "../_lib/blog-server";
import { sanitizeBlogContent } from "../_lib/sanitize";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const blog = await fetchBlogBySlug((await params).slug);
    return blog ? { title: `${blog.metaTitle || blog.title} | Capyngen`, description: blog.metaDescription || blog.summary }
      : { title: "Article not found | Capyngen", robots: { index: false } };
  } catch { return { title: "News & Updates | Capyngen" }; }
}

async function BlogArticle({ params }: Props) {
  const blog = await fetchBlogBySlug((await params).slug);
  if (!blog) notFound();
  return <article className="mx-auto max-w-[1000px] px-5 pt-32 pb-20 sm:px-8">
    <Link href="/news-and-updates" className="text-sm font-semibold text-[#168bb6] hover:underline">← News &amp; Updates</Link>
    <p className="mt-8 text-xs font-bold tracking-[.16em] text-[#168bb6] uppercase">{blog.category}</p>
    <h1 className="mt-4 font-serif text-[clamp(34px,4.7vw,64px)] leading-[1.08] tracking-[-.04em]">{blog.title}</h1>
    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#64747c]">
      {blog.author && <span>By {blog.author}</span>}{blog.date && <time dateTime={blog.date}>{blog.date.slice(0, 10)}</time>}
    </div>
    {blog.image && <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[20px] bg-[#dce8ed]"><Image src={blog.image} alt={blog.title} fill unoptimized preload sizes="(max-width: 1000px) 100vw, 936px" className="object-cover" /></div>}
    {blog.summary && <p className="mt-8 text-lg leading-relaxed text-[#64747c]">{blog.summary}</p>}
    <div className="mt-8 wrap-break-word text-base leading-[1.85] text-[#27343b] [&_a]:text-[#168bb6] [&_a]:underline [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-[#168bb6] [&_blockquote]:pl-5 [&_h1]:mt-8 [&_h1]:text-3xl [&_h2]:mt-8 [&_h2]:text-2xl [&_h3]:mt-6 [&_h3]:text-xl [&_img]:my-6 [&_img]:h-auto [&_img]:max-w-full [&_li]:my-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-5 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-[#eaf3f7] [&_pre]:p-4 [&_table]:block [&_table]:overflow-x-auto [&_td]:border [&_td]:p-3 [&_th]:border [&_th]:p-3 [&_ul]:list-disc [&_ul]:pl-6" dangerouslySetInnerHTML={{ __html: sanitizeBlogContent(blog.content) }} />
    {blog.tags.length > 0 && <ul aria-label="Article tags" className="mt-10 flex flex-wrap gap-2">{blog.tags.map((tag, index) => <li key={`${tag}-${index}`} className="rounded-full bg-[#eaf3f7] px-3 py-1.5 text-xs text-[#167da4]">{tag}</li>)}</ul>}
  </article>;
}

export default function BlogDetailPage(props: Props) {
  return <><Suspense fallback={null}><Navbar /></Suspense><main id="main-content" tabIndex={-1} className="min-h-screen bg-[#fafbfa] text-[#17232a] outline-none"><Suspense fallback={<p role="status" className="mx-auto max-w-[1000px] px-5 py-40">Loading article…</p>}><BlogArticle {...props} /></Suspense></main><Footer /></>;
}

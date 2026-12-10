import Link from "next/link";

export default function BlogNotFound() {
  return <div className="mx-auto max-w-[1000px] px-6 py-40"><h1 className="font-serif text-4xl">Article not found</h1><p className="mt-4 text-[#64747c]">This article may have been removed.</p><Link href="/news-and-updates" className="mt-6 inline-block text-[#168bb6] underline">Back to News &amp; Updates</Link></div>;
}

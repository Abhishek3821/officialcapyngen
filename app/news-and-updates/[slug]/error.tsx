"use client";

import Link from "next/link";

export default function BlogError({ reset }: { reset: () => void }) {
  return <main className="mx-auto min-h-[70vh] max-w-[1000px] px-6 py-40 text-[#17232a]"><h1 className="font-serif text-4xl">We couldn’t load this article.</h1><p role="alert" className="mt-4 text-[#64747c]">The blog service is temporarily unavailable. Please try again.</p><button type="button" onClick={reset} className="mt-6 rounded-full bg-[#17394a] px-6 py-3 text-white">Try again</button><Link href="/news-and-updates" className="ml-5 text-[#168bb6] underline">All articles</Link></main>;
}

import Link from "next/link";

export default function ThankYouPage() {
  return <main id="main-content" className="flex min-h-screen items-center justify-center bg-[#fafbfa] px-6 py-20 text-[#17232a]"><div className="max-w-[680px] text-center"><p className="text-xs font-semibold tracking-[.16em] text-[#168bb6] uppercase">Capyngen</p><h1 className="mt-5 font-serif text-5xl leading-tight">Thank you for getting in touch.</h1><p className="mt-6 text-base leading-relaxed text-[#64747c]">We look forward to talking about your next step. You can also reach our team at <a href="mailto:sales@capyngen.com" className="text-[#168bb6] underline">sales@capyngen.com</a>.</p><Link href="/" className="mt-8 inline-block rounded-full bg-[#17394a] px-7 py-3 text-white">Back to home</Link></div></main>;
}

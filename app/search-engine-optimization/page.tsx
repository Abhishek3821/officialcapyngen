import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import SeoHero from "../components/seo/hero";
import SeoSections from "../components/seo/sections";

export const metadata: Metadata = {
  title: "AI-Powered SEO Services | Search Engine Optimization | Capyngen",
  description: "Boost your brand visibility with AI-Powered SEO Services. Capyngen offers cost-effective, results-focused Search Engine Optimization services that put your business first and keep it there.",
};

const ctaContent: CtaContent = {
  eyebrow: "SEO Solutions",
  heading: <>Would you like to increase<br />your <span>ranking</span><br />now?</>,
  text: "Contact our expert SEO consultants to find out how SEO Solutions can help you.",
  button: "Contact us",
  actionNote: <>Expert SEO consultants.<br />SEO Solutions.</>,
  footerTop: "Expert SEO consultants.", footerBottom: "SEO Solutions.",
  footerIndex: "/ INCREASE YOUR RANKING",
  plate: <>Expert SEO consultants.<br />SEO Solutions.</>,
  captionLeft: "SEO Solutions", captionRight: "INCREASE YOUR RANKING NOW",
  cardTitle: "Expert SEO consultants.", cardText: "SEO Solutions.",
  seal: <>Increase your<br />ranking.</>,
  bottleTitle: <>rank<br />higher.</>, bottleText: "SEO SOLUTIONS",
  visualNote: "Contact our expert SEO consultants to find out how SEO Solutions can help you.",
};

export default function SeoPage() {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="w-full min-w-0 max-w-full overflow-x-clip outline-none"><SeoHero /><SeoSections /></main><CleaningCta content={ctaContent} image={{ src: "/seo/3.png", alt: "SEO search visibility, website rankings and business growth" }} /><Footer /></>;
}

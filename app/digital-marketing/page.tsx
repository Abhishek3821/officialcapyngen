import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import DigitalMarketingHero from "../components/digital-marketing/hero";
import DigitalMarketingSections from "../components/digital-marketing/sections";

export const metadata: Metadata = {
  title: "Digital Marketing Services That Drive Real Growth | Capyngen",
  description: "Capyngen is a full-funnel digital marketing agency in India offering SEO, SMM, PPC, content marketing, email marketing, and CRO services that drive real growth.",
};

const ctaContent: CtaContent = {
  eyebrow: "Digital Marketing",
  heading: <>Enhance Your<br /><span>Web Presence</span><br />Now</>,
  text: "Discuss your digital marketing goals with our certified specialists and receive a custom roadmap designed to grow your business online.",
  button: "Contact Us",
  actionNote: <>Certified specialists.<br />A custom roadmap.</>,
  footerTop: "Enhance your web presence.",
  footerBottom: "Grow your business online.",
  footerIndex: "/ DIGITAL MARKETING",
  plate: <>Your marketing goals.<br />A custom roadmap.</>,
  captionLeft: "Digital Marketing",
  captionRight: "ENHANCE YOUR WEB PRESENCE",
  cardTitle: "Certified specialists.",
  cardText: "Grow your business online.",
  seal: <>Enhance your<br />web presence.</>,
  bottleTitle: <>grow your<br />business.</>,
  bottleText: "DIGITAL MARKETING",
  visualNote: "A custom digital marketing roadmap designed to grow your business online.",
};

export default function DigitalMarketingPage() {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="w-full min-w-0 max-w-full overflow-x-clip bg-white outline-none"><DigitalMarketingHero /><DigitalMarketingSections /></main><CleaningCta content={ctaContent} showPhoto={false} /><Footer /></>;
}

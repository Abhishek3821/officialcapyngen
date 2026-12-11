import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import ArtificialIntelligenceHero from "../components/artificial-intelligence/hero";
import ArtificialIntelligenceSections from "../components/artificial-intelligence/sections";

export const metadata: Metadata = {
  title: "Artificial Intelligence Services and Solutions | Capyngen",
  description: "AI allows businesses to automate processing flows, evaluate data, and create intelligent components in current applications.",
};

const ctaContent: CtaContent = {
  eyebrow: "Artificial Intelligence",
  heading: <>Transform Your Business<br />with <span>AI-Powered</span><br />Solutions</>,
  text: "Implement custom artificial intelligence with the help of Capyngen to increase efficiency, automate complexity, and lead in your industry.",
  button: "Contact Us",
  actionNote: <>Custom artificial intelligence.<br />Increase efficiency.</>,
  footerTop: "Automate complexity.", footerBottom: "Lead in your industry.",
  footerIndex: "/ AI-POWERED SOLUTIONS",
  plate: <>Increase efficiency.<br />Automate complexity.</>,
  captionLeft: "Artificial Intelligence", captionRight: "TRANSFORM YOUR BUSINESS",
  cardTitle: "Custom artificial intelligence.", cardText: "Lead in your industry.",
  seal: <>AI-powered<br />solutions.</>,
  bottleTitle: <>increase<br />efficiency.</>, bottleText: "ARTIFICIAL INTELLIGENCE",
  visualNote: "Custom artificial intelligence to increase efficiency and automate complexity.",
};

export default function ArtificialIntelligencePage() {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="w-full min-w-0 max-w-full overflow-x-clip outline-none"><ArtificialIntelligenceHero /><ArtificialIntelligenceSections /></main><CleaningCta content={ctaContent} showPhoto={false} /><Footer /></>;
}

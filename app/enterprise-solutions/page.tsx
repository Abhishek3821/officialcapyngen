import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import EnterpriseHero from "../components/enterprise-solutions/hero";
import EnterpriseSections from "../components/enterprise-solutions/sections";

export const metadata: Metadata = {
  title: "Advanced Enterprise Solutions for IT and Clouds | Capyngen",
  description: "Capyngen is one of the best enterprise solutions for your business, with years of experience assisting customers and clients with digital transformation.",
};

const ctaContent: CtaContent = {
  eyebrow: "Enterprise Solutions",
  heading: <>Empower Your<br />Enterprise with<br /><span>Innovation</span></>,
  text: "We engineer high-performance platforms that resolve complex enterprise operational challenges, streamline cross-functional workflows, and unlock massive revenue opportunities.",
  button: "Contact Us",
  actionNote: <>High-performance platforms.<br />Streamlined workflows.</>,
  footerTop: "Resolve operational challenges.", footerBottom: "Unlock revenue opportunities.",
  footerIndex: "/ ENTERPRISE INNOVATION",
  plate: <>Streamline workflows.<br />Unlock opportunities.</>,
  captionLeft: "Enterprise Solutions", captionRight: "EMPOWER YOUR ENTERPRISE",
  cardTitle: "High-performance platforms.", cardText: "Streamlined workflows.",
  seal: <>Enterprise<br />innovation.</>,
  bottleTitle: <>empower your<br />enterprise.</>, bottleText: "ENTERPRISE SOLUTIONS",
  visualNote: "High-performance platforms for enterprise operational challenges and revenue opportunities.",
};

export default function EnterpriseSolutionsPage() {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="w-full min-w-0 max-w-full overflow-x-clip outline-none"><EnterpriseHero /><EnterpriseSections /></main><CleaningCta content={ctaContent} showPhoto={false} /><Footer /></>;
}

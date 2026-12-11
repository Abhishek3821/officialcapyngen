import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import Magazine from "../components/cms-design/magazine";

export const metadata: Metadata = {
  title: "Best CMS Website Design Services | Capyngen",
  description: "Capyngen, Best CMS Design Company in India. Safe, scalable, and world-class CMS-enabled websites ready to meet international web standards.",
};

const ctaContent: CtaContent = {
  eyebrow: "CMS Website Design",
  heading: <>Best <span>CMS Design</span><br />Services for<br />Your Company</>,
  text: "Get a team of professional CMS experts to deliver tailored CMS web design solutions that are fast, secure, and engaging",
  button: "Contact Us",
  actionNote: <>Professional CMS experts.<br />Tailored web design solutions.</>,
  footerTop: "Fast. Secure. Engaging.",
  footerBottom: "Tailored CMS web design.",
  footerIndex: "/ CMS DESIGN SERVICES",
  plate: <>Professional CMS experts.<br />Tailored solutions.</>,
  captionLeft: "CMS Website Design",
  captionRight: "CMS DESIGN SERVICES FOR YOUR COMPANY",
  cardTitle: "Fast. Secure. Engaging.",
  cardText: "Tailored CMS web design solutions.",
  seal: <>Professional<br />CMS experts.</>,
  bottleTitle: <>CMS web<br />design.</>,
  bottleText: "TAILORED CMS SOLUTIONS",
  visualNote: "Professional CMS experts delivering fast, secure, and engaging web design solutions.",
};

export default function CmsDesignPage() {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="w-full min-w-0 max-w-full overflow-x-clip bg-[#fafaf7] outline-none"><Magazine /></main><CleaningCta content={ctaContent} showPhoto={false} /><Footer /></>;
}

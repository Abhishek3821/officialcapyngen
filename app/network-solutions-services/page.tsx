import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import { NetworkSolutionsHero, NetworkSolutionsSections } from "../components/network-solutions-services/content";

export const metadata: Metadata = {
  title: "Creative Network Solutions Services for Businesses | Capyngen",
  description: "At Capyngen, we offer the most reliable, secure, and easily deployable technology network solutions services to help grow your business to its full potential.",
};

const ctaContent: CtaContent = {
  eyebrow: "Network Solutions",
  heading: <>Get Started Today<br />with <span>Capyngen</span></>,
  text: "Do not allow legacy network bottlenecks to hinder your business velocity. Connect with our certified engineers to build a resilient, high-bandwidth IT ecosystem.",
  button: "Contact Us",
  actionNote: <>Certified engineers.<br />Resilient IT ecosystems.</>,
  footerTop: "Resilient networks.", footerBottom: "High-bandwidth IT ecosystems.",
  footerIndex: "/ NETWORK SOLUTIONS",
  plate: <>Certified engineers.<br />Resilient networks.</>,
  captionLeft: "Network Solutions", captionRight: "GET STARTED TODAY WITH CAPYNGEN",
  cardTitle: "Resilient networks.", cardText: "Build your IT ecosystem.",
  seal: <>Resilient<br />networks.</>,
  bottleTitle: <>get started<br />today.</>, bottleText: "NETWORK SOLUTIONS",
  visualNote: "Connect with certified engineers to build a resilient, high-bandwidth IT ecosystem.",
};

export default function NetworkSolutionsServicesPage() {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="w-full min-w-0 max-w-full overflow-x-clip outline-none"><NetworkSolutionsHero /><NetworkSolutionsSections /></main><CleaningCta content={ctaContent} showPhoto={false} /><Footer /></>;
}

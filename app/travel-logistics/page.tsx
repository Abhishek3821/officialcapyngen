import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import TravelLogisticsExperience from "../components/industries/travel-logistics";

export const metadata: Metadata = {
  title: "Smart Travel Software Development Company | Capyngen",
  description: "Intelligent technology solutions for travel, transportation & logistics. Capyngen builds booking platforms, fleet management, warehouse software and AI-powered logistics.",
};

const ctaContent: CtaContent = {
  eyebrow: "Operational excellence",
  heading: <>Let&apos;s Redefine the Future<br />of <span>Travel &amp; Logistics!</span></>,
  text: "Capyngen's bespoke software for travel and logistics is the perfect recipe for operational excellence, transparent freight tracking, and customer delight.",
  button: "Contact Us",
  actionNote: <>Transparent freight tracking.<br />Customer delight.</>,
  footerTop: "Operational excellence.", footerBottom: "Customer delight.",
  footerIndex: "/ TRAVEL & LOGISTICS",
  plate: <>Operational excellence.<br />Transparent freight tracking.</>,
  captionLeft: "Travel & Logistics", captionRight: "REDEFINE THE FUTURE OF TRAVEL & LOGISTICS",
  cardTitle: "Bespoke travel software.", cardText: "Operational excellence.",
  seal: <>Travel &amp;<br />Logistics.</>,
  bottleTitle: <>customer<br />delight.</>, bottleText: "TRAVEL & LOGISTICS",
  visualNote: "Bespoke software for operational excellence, transparent freight tracking, and customer delight.",
};

export default function TravelLogisticsPage() {
  return <><Navbar /><TravelLogisticsExperience /><CleaningCta content={ctaContent} image={{ src: "/images/travel-logistics/generated-v1/15-travel-platform-consultation.webp", alt: "A travel operator and software consultant planning a connected booking and dispatch platform" }} /><Footer /></>;
}

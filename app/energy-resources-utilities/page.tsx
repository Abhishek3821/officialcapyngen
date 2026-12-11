import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import EnergyExperience from "../components/industries/energy";

export const metadata: Metadata = {
  title: "Energy Software Development Company | Capyngen",
  description: "Reshape energy operations with energy software development: smart grid, utility billing, renewable energy, oil & gas ERP, energy analytics and smart meter data management.",
};

const ctaContent: CtaContent = {
  eyebrow: "ENERGY & UTILITIES SOFTWARE",
  heading: <>Make the Most of Your<br /><span>Energy Resources</span><br />Today</>,
  text: "Energise your productivity, reduce costs and modernise your client handling process with Capyngen's software offering for energy and utilities.",
  button: "Contact Us",
  actionNote: <>Energy and utilities<br />software solutions.</>,
  footerTop: "Energise your productivity.", footerBottom: "Reduce costs.",
  footerIndex: "/ ENERGY & UTILITIES SOFTWARE",
  plate: <>Energise productivity.<br />Reduce costs.</>,
  captionLeft: "Energy & Utilities Software", captionRight: "MAKE THE MOST OF YOUR ENERGY RESOURCES",
  cardTitle: "Modernise client handling.", cardText: "Energy and utilities software.",
  seal: <>Energy resources.<br />Productivity.</>,
  bottleTitle: <>energise your<br />productivity.</>, bottleText: "ENERGY & UTILITIES",
  visualNote: "Energise your productivity, reduce costs and modernise your client handling process.",
};

export default function EnergyPage() {
  return <><Navbar /><EnergyExperience /><CleaningCta content={ctaContent} showPhoto={false} /><Footer /></>;
}

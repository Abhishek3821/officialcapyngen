import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import HighTechExperience from "../components/industries/high-tech";

export const metadata: Metadata = {
  title: "High-Tech Software Development Company | Capyngen",
  description: "Guiding leaders through complexity with clarity and purpose. Capyngen empowers companies with cutting-edge IT solutions that drive innovation, efficiency, and operational excellence.",
};

const ctaContent: CtaContent = {
  eyebrow: "CLOUD. GEN AI. ZERO-TRUST SECURITY.",
  heading: <>Ready to Lead<br />the Future of<br /><span>High-Tech Innovation?</span></>,
  text: "Empower your enterprise with scalable cloud platforms, Gen AI automation, and zero-trust security engineered for high-tech competitiveness.",
  button: "Contact Us",
  actionNote: <>Scalable cloud platforms.<br />Gen AI automation.</>,
  footerTop: "Zero-trust security.", footerBottom: "High-tech competitiveness.",
  footerIndex: "/ HIGH-TECH INNOVATION",
  plate: <>Cloud. Gen AI.<br />Zero-trust security.</>,
  captionLeft: "High-Tech Innovation", captionRight: "LEAD THE FUTURE OF HIGH-TECH",
  cardTitle: "Empower your enterprise.", cardText: "High-tech competitiveness.",
  seal: <>High-tech<br />innovation.</>,
  bottleTitle: <>lead the<br />future.</>, bottleText: "CLOUD. GEN AI. ZERO-TRUST SECURITY.",
  visualNote: "Scalable cloud platforms, Gen AI automation, and zero-trust security for your enterprise.",
};

export default function HighTechPage() {
  return <><Navbar /><HighTechExperience /><CleaningCta content={ctaContent} image={{ src: "/images/high-tech/generated-v1/24-innovation-project-plan.webp", alt: "A practical high-tech software and electronics project planning desk" }} /><Footer /></>;
}

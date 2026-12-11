import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import InsuranceExperience from "../components/industries/insurance";

export const metadata: Metadata = {
  title: "Insurance Software Development Services | Capyngen",
  description: "Modernizing your InsurTech business with our insurance software development services.",
};

const ctaContent: CtaContent = {
  eyebrow: "AI-powered claims processing",
  heading: <>Transform Your<br /><span>Insurance Enterprise</span><br />with Capyngen</>,
  text: "Deploy AI-powered claims processing, cloud policy administration, and friction-free mobile InsurTech applications.",
  button: "Contact Us",
  actionNote: <>Cloud policy administration.<br />Mobile InsurTech applications.</>,
  footerTop: "AI-powered claims processing.", footerBottom: "Friction-free mobile applications.",
  footerIndex: "/ TRANSFORM YOUR INSURANCE ENTERPRISE",
  plate: <>AI-powered claims.<br />Cloud policy administration.</>,
  captionLeft: "Insurance", captionRight: "TRANSFORM YOUR INSURANCE ENTERPRISE",
  cardTitle: "AI-powered claims processing.", cardText: "Mobile InsurTech applications.",
  seal: <>Transform your<br />insurance enterprise.</>,
  bottleTitle: <>insurance<br />innovation.</>, bottleText: "INSURTECH APPLICATIONS",
  visualNote: "AI-powered claims processing, cloud policy administration, and mobile InsurTech applications.",
};

export default function InsurancePage() {
  return <><Navbar /><InsuranceExperience /><CleaningCta content={ctaContent} image={{ src: "/images/insurance/generated-v1/11-insurance-consultation.webp", alt: "Insurance executive and architect planning a digital insurance platform" }} /><Footer /></>;
}

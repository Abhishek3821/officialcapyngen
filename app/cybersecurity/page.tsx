import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import { CybersecurityHero, CybersecuritySections } from "../components/cybersecurity/content";

export const metadata: Metadata = {
  title: "Cybersecurity Services: Protect Your Applications and Networks | Capyngen",
  description: "Capyngen delivers end-to-end information cybersecurity services to business organisations, reducing cyber risk and preventing cybersecurity incidents and compliance infractions.",
};

const ctaContent: CtaContent = {
  eyebrow: "Cybersecurity",
  heading: <>Build trust<br />through <span>security</span></>,
  text: "As a committed cybersecurity company, our security engineers are at your disposal around the clock to protect your organisation and keep your data safe.",
  button: "Contact Us",
  actionNote: <>Security engineers.<br />Around the clock.</>,
  footerTop: "Protect your organisation.", footerBottom: "Keep your data safe.",
  footerIndex: "/ BUILD TRUST THROUGH SECURITY",
  plate: <>Protect your organisation.<br />Keep your data safe.</>,
  captionLeft: "Cybersecurity", captionRight: "BUILD TRUST THROUGH SECURITY",
  cardTitle: "Around the clock.", cardText: "Protect your organisation.",
  seal: <>Build trust.<br />Keep data safe.</>,
  bottleTitle: <>build<br />trust.</>, bottleText: "CYBERSECURITY",
  visualNote: "Committed security engineers protecting your organisation around the clock.",
};

export default function CybersecurityPage() {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="w-full min-w-0 max-w-full overflow-x-clip outline-none"><CybersecurityHero /><CybersecuritySections /></main><CleaningCta content={ctaContent} showPhoto={false} /><Footer /></>;
}

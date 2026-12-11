import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import BankingHero from "../components/banking/hero";
import BankingSolutions from "../components/banking/solutions";
import BankingExperienceCollage from "../components/banking/experience-collage";
import BankingConsideredExperiences from "../components/banking/considered-experiences";
import styles from "./page.module.css";
import BankingCreativeProjects from "../components/banking/creative-projects";
import BankingInteriorPavilion from "../components/banking/interior-pavilion";
import BankingClientVoices from "../components/banking/client-voices";
import BankingVillaPlans from "../components/banking/villa-plans";

export const metadata: Metadata = {
  title: "Banking Software Development Services | Capyngen",
  description: "Banking technology that feels less like infrastructure and more like an advantage. We help banks connect people to their financial goals through digital experiences that actually work.",
};

const ctaContent: CtaContent = {
  eyebrow: "Banking",
  heading: <>Ready to Transform<br />Your <span>Digital</span><br />Transformation</>,
  text: "Partner with Capyngen today to construct secure, scalable, and next-generation banking software that elevates the way your customers transact.",
  button: "Contact Us",
  actionNote: <>Secure and scalable.<br />Next-generation banking software.</>,
  footerTop: "Next-generation banking.", footerBottom: "Elevate customer transactions.",
  footerIndex: "/ DIGITAL TRANSFORMATION",
  plate: <>Secure. Scalable.<br />Next-generation banking.</>,
  captionLeft: "Banking", captionRight: "TRANSFORM YOUR DIGITAL TRANSFORMATION",
  cardTitle: "Secure and scalable.", cardText: "Next-generation banking software.",
  seal: <>Next-generation<br />banking.</>,
  bottleTitle: <>digital<br />transformation.</>, bottleText: "BANKING SOFTWARE",
  visualNote: "Secure, scalable banking software that elevates the way your customers transact.",
};

export default function BankingPage() {
  return <><div className={styles.page}><Navbar /><main id="main-content" tabIndex={-1} className="outline-none"><BankingHero /><BankingExperienceCollage /><BankingConsideredExperiences /><BankingCreativeProjects /><BankingInteriorPavilion /><BankingClientVoices /><BankingVillaPlans /><BankingSolutions /></main></div><CleaningCta content={ctaContent} showPhoto={false} /><Footer /></>;
}

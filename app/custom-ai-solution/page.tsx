import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import { AiHero, AiAbout, AiContents } from "../components/custom-ai/intro";
import { AiReimagined, AiServices, AiResults } from "../components/custom-ai/services";
import { AiGrowthChart, AiProcessCase, AiCommerceCase } from "../components/custom-ai/cases";
import { AiFaq } from "../components/custom-ai/faq";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Custom AI Solutions That Transform Business | Capyngen",
  description: "The top custom AI solution company in India focuses on your operational pain point as our first step, then creates the minimum viable platform that demonstrates value, and then expands from there.",
};

const ctaContent: CtaContent = {
  eyebrow: "Custom AI Solutions",
  heading: <>Ready to start<br />growing your business<br /><span>productivity</span></>,
  text: "Discover how we can support your organization's AI transformation journey with our custom AI solutions. Our experts are ready to assess your requirements and create a customized strategic roadmap as your leading AI solutions provider.",
  button: "Contact Us",
  actionNote: <>Your AI transformation<br />journey starts here.</>,
  footerTop: "Custom AI solutions.",
  footerBottom: "Business productivity.",
  footerIndex: "/ YOUR AI TRANSFORMATION JOURNEY",
  plate: <>Custom AI solutions.<br />Strategic roadmap.</>,
  captionLeft: "AI transformation",
  captionRight: "CUSTOM AI SOLUTIONS",
  cardTitle: "Our experts are ready.",
  cardText: "Assess your requirements.",
  seal: <>Custom AI<br />solutions.</>,
  bottleTitle: <>business<br />productivity.</>,
  bottleText: "AI TRANSFORMATION",
  visualNote: "Your leading AI solutions provider.",
};

export default function CustomAiSolutionPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className={`${styles.page} min-w-0 max-w-full outline-none`}>
        <AiHero />
        <AiAbout />
        <AiContents />
        <AiReimagined />
        <AiServices />
        <AiResults />
        <div><AiGrowthChart /></div>
        <AiProcessCase />
        <AiCommerceCase />
        <div><AiFaq /></div>
      </main>
      <CleaningCta content={ctaContent} image={{ src: "/images/custom-ai-solution/cta-ai-strategy.webp", alt: "AI experts planning tailored business automation and a productivity growth roadmap", unoptimized: true }} />
      <Footer />
    </>
  );
}

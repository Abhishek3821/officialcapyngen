import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta from "../components/cleaning-cta";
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

export default function BankingPage() {
  return <><div className={styles.page}><Navbar /><main id="main-content" tabIndex={-1} className="outline-none"><BankingHero /><BankingExperienceCollage /><BankingConsideredExperiences /><BankingCreativeProjects /><BankingInteriorPavilion /><BankingClientVoices /><BankingVillaPlans /><BankingSolutions /></main></div><CleaningCta showPhoto={false} /><Footer /></>;
}

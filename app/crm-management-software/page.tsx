import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import { CrmHero, CrmProcess, CrmAi } from "../components/crm-management-software/crm-intro";
import { JourneySimplified, LovedPlaces, TravelerTestimonials, TravelerExperiences, CrmFaq } from "../components/crm-management-software/travel-crm";

export const metadata: Metadata = {
  title: "CRM & Management Software Provider | Capyngen",
  description: "Keep in touch with your customers, increase sales and make your customers come back using the most innovative CRM & management software by Capyngen.",
};

const ctaContent: CtaContent = {
  eyebrow: "CRM Management",
  heading: <>Ready to Transform<br />Your <span>Customer</span><br />Relationships?</>,
  text: "Partner with Capyngen to implement scalable, custom CRM and management software that accelerates sales, boosts customer retention, and powers enterprise growth.",
  button: "Contact Us",
  actionNote: <>Custom CRM<br />and management software.</>,
  footerTop: "Accelerate sales.",
  footerBottom: "Boost customer retention.",
  footerIndex: "/ POWER ENTERPRISE GROWTH",
  plate: <>Custom CRM.<br />Enterprise growth.</>,
  captionLeft: "CRM Management",
  captionRight: "TRANSFORM YOUR CUSTOMER RELATIONSHIPS",
  cardTitle: "Accelerate sales.",
  cardText: "Boost customer retention.",
  seal: <>Customer<br />relationships.</>,
  bottleTitle: <>enterprise<br />growth.</>,
  bottleText: "CRM MANAGEMENT",
  visualNote: "Scalable, custom CRM and management software by Capyngen.",
};

export default function CrmManagementSoftwarePage() {
  return <>
    <Navbar />
    <main id="main-content" tabIndex={-1} className="min-w-0 max-w-full outline-none">
      <CrmHero />
      <CrmProcess />
      <CrmAi />
      <JourneySimplified />
      <LovedPlaces />
      <TravelerTestimonials />
      <TravelerExperiences />
      <CrmFaq />
    </main>
    <CleaningCta content={ctaContent} />
    <Footer />
  </>;
}

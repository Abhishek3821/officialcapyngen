import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import { MedicalHero, MedicalAbout, MedicalMission, MedicalVision, MedicalWhatWeDo, MedicalConnections, MedicalCampaigns, MedicalImpact, EcommerceFaq } from "../components/e-commerce-solutions/medical-presentation";

export const metadata: Metadata = {
  title: "Best Ecommerce Solutions Company in India | Capyngen",
  description: "Stores That Convert, Not Just Load. Sharp strategy. Tangible revenue. International Ecommerce Software Development by Capyngen.",
};

const ctaContent: CtaContent = {
  eyebrow: "E-Commerce Solutions",
  heading: <>Scale Your<br /><span>Ecommerce</span><br />Business</>,
  text: "You can put your finger on your mouth when using Capyngen e-commerce solutions to build your business — fast websites, secure checkout, marketing tools and support",
  button: "Contact Us",
  actionNote: <>Fast websites.<br />Secure checkout.</>,
  footerTop: "Marketing tools.",
  footerBottom: "Support for your business.",
  footerIndex: "/ SCALE YOUR ECOMMERCE BUSINESS",
  plate: <>Fast websites.<br />Secure checkout.</>,
  captionLeft: "E-Commerce Solutions",
  captionRight: "SCALE YOUR BUSINESS",
  cardTitle: "Marketing tools.",
  cardText: "Support for your business.",
  seal: <>Scale your<br />business.</>,
  bottleTitle: <>ecommerce<br />solutions.</>,
  bottleText: "CAPYNGEN",
  visualNote: "Fast websites, secure checkout, marketing tools and support.",
};

export default function ECommerceSolutionsPage() {
  return <>
    <Navbar />
    <main id="main-content" tabIndex={-1} className="min-w-0 max-w-full outline-none">
      <MedicalHero />
      <MedicalAbout />
      <MedicalMission />
      <MedicalVision />
      <MedicalWhatWeDo />
      <MedicalConnections />
      <MedicalCampaigns />
      <MedicalImpact />
      <EcommerceFaq />
    </main>
    <CleaningCta content={ctaContent} image={{ src: "/images/e-commerce-solutions/cta-commerce-growth.webp", alt: "Online storefront and mobile checkout connected to revenue growth, order fulfilment and delivery", unoptimized: true }} />
    <Footer />
  </>;
}

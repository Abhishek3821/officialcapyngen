import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import {
  SustainableLuxuryHero,
  SustainableProperties,
  GrowingSpaces,
  OutstandingClients,
  WhyChooseNavik,
  BetterReturns,
  PrecisionGrowing,
} from "../components/application-solutions/sustainable";

export const metadata: Metadata = {
  title: "Best Branding and Identity Design Services in India | Capyngen",
  description: "We are a brand identity design company, and we ensure your brand maintains a consistent look and feel at each touchpoint.",
};

const ctaContent: CtaContent = {
  eyebrow: "Branding and Identity",
  heading: <>Develop a<br />Memorable <span>Brand</span><br />Identity</>,
  text: "Develop a brand identity that is memorable, consistent, and impactful with Capyngen’s branding design services. Schedule a consultation today!",
  button: "Schedule a Consultation",
  actionNote: <>Branding design services<br />for your business.</>,
  footerTop: "Memorable. Consistent.",
  footerBottom: "Impactful brand identity.",
  footerIndex: "/ BRANDING AND IDENTITY",
  plate: <>Memorable identity.<br />Impactful branding.</>,
  captionLeft: "Branding and Identity",
  captionRight: "DEVELOP A MEMORABLE BRAND IDENTITY",
  cardTitle: "Memorable. Consistent.",
  cardText: "Impactful brand identity.",
  seal: <>Memorable<br />brand identity.</>,
  bottleTitle: <>brand<br />identity.</>,
  bottleText: "BRANDING DESIGN SERVICES",
  visualNote: "Develop a memorable, consistent, and impactful brand identity with Capyngen.",
};

export default function BrandingIdentityDesignPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="min-w-0 max-w-full overflow-x-clip outline-none">
        <SustainableLuxuryHero />
        <SustainableProperties />
        <GrowingSpaces />
        <OutstandingClients />
        <WhyChooseNavik />
        <BetterReturns />
        <PrecisionGrowing />
      </main>
      <CleaningCta content={ctaContent} />
      <Footer />
    </>
  );
}

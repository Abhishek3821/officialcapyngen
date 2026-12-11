import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import UiUxHero from "../components/ui-ux-design/hero";
import UiUxSections from "../components/ui-ux-design/sections";

export const metadata: Metadata = {
  title: "Best UI/UX Design Services in India | Capyngen",
  description: "Capyngen develops interfaces that feel natural, solve your users' needs, and are welcoming, user-friendly, and personalised.",
};

const ctaContent: CtaContent = {
  eyebrow: "UI/UX Design",
  heading: <>Explore<br /><span>Design</span><br />Packages</>,
  text: "Choose the right plan for your business and elevate your digital experience with intuitive, user-tested interfaces that convert.",
  button: "Contact Us",
  actionNote: <>Intuitive interfaces.<br />User-tested design.</>,
  footerTop: "Elevate your digital experience.",
  footerBottom: "Interfaces that convert.",
  footerIndex: "/ EXPLORE DESIGN PACKAGES",
  plate: <>Intuitive interfaces.<br />User-tested design.</>,
  captionLeft: "UI/UX Design",
  captionRight: "ELEVATE YOUR DIGITAL EXPERIENCE",
  cardTitle: "Choose the right plan.",
  cardText: "Interfaces that convert.",
  seal: <>Explore design<br />packages.</>,
  bottleTitle: <>intuitive<br />interfaces.</>,
  bottleText: "UI/UX DESIGN",
  visualNote: "Intuitive, user-tested interfaces that convert.",
};

export default function UiUxDesignPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="min-w-0 max-w-full outline-none">
        <UiUxHero />
        <UiUxSections />
      </main>
      <CleaningCta content={ctaContent} />
      <Footer />
    </>
  );
}

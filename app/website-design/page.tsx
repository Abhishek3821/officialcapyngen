import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import WebsiteDesignHero from "../components/website-design/hero";
import WebsiteDesignSections from "../components/website-design/sections";

export const metadata: Metadata = {
  title: "Best Website Design Company in Gurugram & India | Capyngen",
  description: "Best Website Design Company That Understand Your Business. Corporate Website Design for Gurugram and Whole India.",
};

const ctaContent: CtaContent = {
  eyebrow: "Website Design",
  heading: <>Ready to Build<br />Your <span>Website?</span></>,
  text: "Crave a stylish, scalable, and captivating website? Acquire Capyngen's corporate website design services and e-commerce website design services to grow your business online.",
  button: "Contact Us",
  actionNote: <>Corporate and e-commerce<br />website design services.</>,
  footerTop: "Stylish. Scalable. Captivating.",
  footerBottom: "Grow your business online.",
  footerIndex: "/ BUILD YOUR WEBSITE",
  plate: <>Build your website.<br />Grow your business online.</>,
  captionLeft: "Website Design",
  captionRight: "READY TO BUILD YOUR WEBSITE?",
  cardTitle: "Stylish. Scalable. Captivating.",
  cardText: "Grow your business online.",
  seal: <>Build your<br />website.</>,
  bottleTitle: <>grow your<br />business.</>,
  bottleText: "WEBSITE DESIGN",
  visualNote: "Corporate website design services and e-commerce website design services.",
};

export default function WebsiteDesignPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="min-w-0 max-w-full outline-none">
        <WebsiteDesignHero />
        <WebsiteDesignSections />
      </main>
      <CleaningCta content={ctaContent} />
      <Footer />
    </>
  );
}

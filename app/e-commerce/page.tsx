import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import ECommerceExperience from "../components/industries/e-commerce";

export const metadata: Metadata = {
  title: "B2B eCommerce Development Services | Capyngen",
  description: "Scale faster with expert B2B eCommerce development services. Capyngen develops complex B2B workflows, pricing engines and ERP-connected e-commerce stores.",
};

const ctaContent: CtaContent = {
  eyebrow: "HIGH-PERFORMANCE E-COMMERCE",
  heading: <>Let&apos;s Build Your<br />High-Performance<br /><span>E-Commerce Platform</span></>,
  text: "Boost your online store for growth. From smart AI recommendations to high-converting UI/UX design, we power your online store for compound growth.",
  button: "Contact Us",
  actionNote: <>Smart AI recommendations.<br />High-converting UI/UX design.</>,
  footerTop: "Boost your online store.", footerBottom: "Compound growth.",
  footerIndex: "/ HIGH-PERFORMANCE E-COMMERCE",
  plate: <>Smart AI recommendations.<br />High-converting UI/UX design.</>,
  captionLeft: "High-performance e-commerce", captionRight: "BUILD YOUR E-COMMERCE PLATFORM",
  cardTitle: "Boost your online store.", cardText: "Compound growth.",
  seal: <>High-performance<br />e-commerce.</>,
  bottleTitle: <>compound<br />growth.</>, bottleText: "E-COMMERCE PLATFORM",
  visualNote: "Smart AI recommendations and high-converting UI/UX design for online store growth.",
};

export default function ECommercePage() {
  return <><Navbar /><ECommerceExperience /><CleaningCta content={ctaContent} image={{ src: "/images/e-commerce/generated-v1/36-commerce-planning.webp", alt: "B2B commerce platform planning with storefront wireframes and order workflows" }} /><Footer /></>;
}

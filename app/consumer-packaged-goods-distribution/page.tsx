import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import ConsumerGoodsExperience from "../components/industries/consumer-goods";

export const metadata: Metadata = {
  title: "CPG Software Development Company | Capyngen",
  description: "Capyngen is a CPG software development company that helps CPG brands transform supply chain operations, accelerate time-to-market and deliver better customer experiences.",
};

const ctaContent: CtaContent = {
  eyebrow: "Supply chain. Warehouse. Retail distribution.",
  heading: <>Revamp Your<br /><span>Distribution Channels</span><br />with Capyngen</>,
  text: "Partner with us to implement custom supply chain software, warehouse automation, and retail distribution management solutions.",
  button: "Contact Us",
  actionNote: <>Custom supply chain software.<br />Warehouse automation.</>,
  footerTop: "Supply chain. Warehouse.", footerBottom: "Retail distribution.",
  footerIndex: "/ REVAMP YOUR DISTRIBUTION CHANNELS",
  plate: <>Warehouse automation.<br />Retail distribution.</>,
  captionLeft: "CPG Distribution", captionRight: "REVAMP YOUR DISTRIBUTION CHANNELS",
  cardTitle: "Custom supply chain software.", cardText: "Retail distribution management.",
  seal: <>Supply chain.<br />Distribution.</>,
  bottleTitle: <>revamp your<br />distribution.</>, bottleText: "CPG DISTRIBUTION",
  visualNote: "Custom supply chain software, warehouse automation, and retail distribution management solutions.",
};

export default function ConsumerGoodsPage() {
  return <><Navbar /><ConsumerGoodsExperience /><CleaningCta content={ctaContent} image={{ src: "/images/consumer-goods/generated-v1/16-distribution-project-planning.webp", alt: "A practical consumer goods distribution software planning desk" }} /><Footer /></>;
}

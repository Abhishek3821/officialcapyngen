import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import RealEstateExperience from "../components/industries/real-estate";

export const metadata: Metadata = {
  title: "Real Estate Software Development | Capyngen",
  description: "Smart tools for listings, leads, and deals. Everything your real estate business needs, in one place.",
};

const cta: CtaContent = {
  eyebrow: "Real Estate",
  heading: <>Turn Your <span>Real Estate</span><br />Business Around<br />Today</>,
  text: "Lead the real estate market with a variety of IT Services for Real Estate that empower you to create leads, close deals faster, and build a strong online presence.",
  button: "Book Free Consultation",
  actionNote: <>Create leads.<br />Close deals faster.</>,
  footerTop: "Lead the real estate market.", footerBottom: "Build a strong online presence.", footerIndex: "/ IT SERVICES FOR REAL ESTATE",
  plate: <>Create leads.<br />Close deals faster.</>,
  captionLeft: "Real Estate", captionRight: "TURN YOUR BUSINESS AROUND TODAY",
  cardTitle: "Create leads.", cardText: "Close deals faster.",
  seal: <>A strong<br />online presence.</>,
  bottleTitle: <>lead the<br />market.</>, bottleText: "REAL ESTATE IT SERVICES",
  visualNote: "IT Services for Real Estate to create leads, close deals faster, and build a strong online presence.",
};

export default function RealEstatePage() {
  return <><Navbar /><RealEstateExperience /><CleaningCta content={cta} image={{ src: "/images/real-estate/generated-v1/20-property-project-consultation.webp", alt: "Real estate owner and technology consultant planning a custom property portal" }} /><Footer /></>;
}

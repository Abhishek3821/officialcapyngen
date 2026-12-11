import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import PublicServiceExperience from "../components/industries/public-service";

export const metadata: Metadata = {
  title: "Public Service Software Development | Capyngen",
  description: "Capyngen brings digital transformation and technology-based solutions to public sector organisations: citizen portals, smart city platforms, public finance ERP and e-government apps.",
};

const ctaContent: CtaContent = {
  eyebrow: "Public Services",
  heading: <>Ready to Modernize<br /><span>Public Services?</span></>,
  text: "Capyngen is poised to collaborate on initiatives that transform citizen experience, secure data privacy, and deliver lasting public value.",
  button: "Contact Us",
  actionNote: <>Transform citizen experience.<br />Secure data privacy.</>,
  footerTop: "Transform citizen experience.", footerBottom: "Deliver lasting public value.",
  footerIndex: "/ MODERNIZE PUBLIC SERVICES",
  plate: <>Secure data privacy.<br />Lasting public value.</>,
  captionLeft: "Public Services", captionRight: "READY TO MODERNIZE PUBLIC SERVICES?",
  cardTitle: "Transform citizen experience.", cardText: "Deliver lasting public value.",
  seal: <>Lasting<br />public value.</>,
  bottleTitle: <>modernize public<br />services.</>, bottleText: "PUBLIC SERVICES",
  visualNote: "Transform citizen experience, secure data privacy, and deliver lasting public value.",
};

export default function PublicServicePage() {
  return <><Navbar /><PublicServiceExperience /><CleaningCta content={ctaContent} image={{ src: "/images/public-service/generated-v1/17-civic-project-planning.webp", alt: "Public service coordinator and software consultant planning a citizen portal rollout" }} /><Footer /></>;
}

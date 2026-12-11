import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import ManufacturingExperience from "../components/industries/manufacturing";

export const metadata: Metadata = {
  title: "Manufacturing Software Development Company | Capyngen",
  description: "Capyngen is a manufacturing software development expert: ERP software, supply chain management, IoT-enabled smart factory platforms and custom fleet management solutions.",
};

const ctaContent: CtaContent = {
  eyebrow: "Digital innovation",
  heading: <>Transforming Production<br />Through <span>Digital</span><br />Innovation</>,
  text: "We at Capyngen bring you innovative custom manufacturing software development that acts as a one-stop solution for your business success in the manufacturing industry. Leave the manufacturing IT software solutions to us and focus on what you do best.",
  button: "Contact Us",
  actionNote: <>Custom manufacturing<br />software development.</>,
  footerTop: "Transforming production.", footerBottom: "Focus on what you do best.",
  footerIndex: "/ DIGITAL INNOVATION",
  plate: <>Custom manufacturing software.<br />Business success.</>,
  captionLeft: "Digital innovation", captionRight: "TRANSFORMING PRODUCTION THROUGH DIGITAL INNOVATION",
  cardTitle: "Custom manufacturing software.", cardText: "Focus on what you do best.",
  seal: <>Transforming<br />production.</>,
  bottleTitle: <>digital<br />innovation.</>, bottleText: "MANUFACTURING SOFTWARE",
  visualNote: "Innovative custom manufacturing software development for your business success.",
};

export default function ManufacturingPage() {
  return <><Navbar /><ManufacturingExperience /><CleaningCta content={ctaContent} image={{ src: "/images/manufacturing/generated-v1/15-production-project-plan.webp", alt: "Manufacturing engineer and technology consultant planning ERP and predictive maintenance" }} /><Footer /></>;
}

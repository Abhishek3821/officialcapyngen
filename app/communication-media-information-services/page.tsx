import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import CommunicationMediaExperience from "../components/industries/communication-media";

export const metadata: Metadata = {
  title: "Communication Media IT Software Development | Capyngen",
  description: "Communication media IT software development for broadcasters, telecom operators and information service providers.",
};

const ctaContent: CtaContent = {
  eyebrow: "Capyngen media solutions",
  heading: <>Go Digital Confidently<br />with <span>Capyngen</span><br />Media Solutions</>,
  text: "Reimagine your processes Capyngen is digital transformation for the Media Industry. Power up performance with software built for high efficiency and bold creativity.",
  button: "Contact Us",
  actionNote: <>High efficiency.<br />Bold creativity.</>,
  footerTop: "Reimagine your processes.", footerBottom: "Power up performance.",
  footerIndex: "/ CAPYNGEN MEDIA SOLUTIONS",
  plate: <>High efficiency.<br />Bold creativity.</>,
  captionLeft: "Capyngen media solutions", captionRight: "GO DIGITAL CONFIDENTLY",
  cardTitle: "Digital transformation.", cardText: "Power up performance.",
  seal: <>Go digital<br />confidently.</>,
  bottleTitle: <>power up<br />performance.</>, bottleText: "MEDIA SOLUTIONS",
  visualNote: "Software built for high efficiency and bold creativity in the Media Industry.",
};

export default function CommunicationMediaPage() {
  return <><Navbar /><CommunicationMediaExperience /><CleaningCta content={ctaContent} image={{ src: "/images/communication-media/generated-v1/25-media-consultation.webp", alt: "Media business leader and software architect planning a digital transformation" }} /><Footer /></>;
}

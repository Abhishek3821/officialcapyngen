import type {Metadata} from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import LifeScienceExperience from "../components/industries/life-science";
export const metadata:Metadata={title:"Life Science Software Development | Capyngen",description:"Build future for life science software development. Integrating art, science and technology to help improve patient care."};
const ctaContent: CtaContent = {
  eyebrow: "Life Sciences",
  heading: <>Ready to Transform<br />Your <span>Life Sciences</span><br />Operations?</>,
  text: "Empower your pharmaceutical, biotech, or research organization with secure, scalable, and compliant digital solutions.",
  button: "Contact Us",
  actionNote: <>Secure and scalable.<br />Compliant digital solutions.</>,
  footerTop: "Pharmaceutical. Biotech. Research.", footerBottom: "Empower your organization.",
  footerIndex: "/ LIFE SCIENCES DIGITAL SOLUTIONS",
  plate: <>Secure and scalable.<br />Compliant digital solutions.</>,
  captionLeft: "Life Sciences", captionRight: "TRANSFORM YOUR LIFE SCIENCES OPERATIONS",
  cardTitle: "Secure. Scalable. Compliant.", cardText: "Empower your organization.",
  seal: <>Life sciences<br />digital solutions.</>,
  bottleTitle: <>transform your<br />operations.</>, bottleText: "LIFE SCIENCES",
  visualNote: "Secure, scalable, and compliant digital solutions for pharmaceutical, biotech, and research organizations.",
};

export default function LifeSciencePage(){return <><Navbar/><LifeScienceExperience/><CleaningCta content={ctaContent} showPhoto={false} /><Footer/></>;}

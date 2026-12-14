import type {Metadata} from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import HealthcareExperience from "../components/industries/healthcare";
export const metadata:Metadata={title:"Healthcare Software Development Company | Capyngen",description:"As a leading Custom Healthcare IT solution provider, Capyngen builds hospital management software, telemedicine platforms, digital fitness solutions and patient management systems."};
const ctaContent: CtaContent = {
  eyebrow: "Healthcare",
  heading: <>Digitise Your<br /><span>Healthcare &amp; Fitness</span><br />Operations Today</>,
  text: "Boost patient care, operational efficiency, and member retention with HIPAA-compliant healthcare and fitness software solutions.",
  button: "Contact Us",
  actionNote: <>Healthcare and fitness<br />software solutions.</>,
  footerTop: "Boost patient care.", footerBottom: "Improve efficiency and retention.",
  footerIndex: "/ HEALTHCARE AND FITNESS OPERATIONS",
  plate: <>Boost patient care.<br />Improve operational efficiency.</>,
  captionLeft: "Healthcare", captionRight: "DIGITISE YOUR HEALTHCARE AND FITNESS OPERATIONS",
  cardTitle: "Patient care and efficiency.", cardText: "Member retention.",
  seal: <>Healthcare and<br />fitness solutions.</>,
  bottleTitle: <>digitise your<br />operations.</>, bottleText: "HEALTHCARE AND FITNESS",
  visualNote: "HIPAA-compliant healthcare and fitness software solutions for patient care, efficiency, and member retention.",
};

export default function HealthcarePage(){return <><Navbar/><HealthcareExperience/><CleaningCta content={ctaContent} image={{src:"/Healthcare%20care/updated/h24.webp",alt:"Healthcare and fitness specialist planning personalised nutrition and wellness"}} /><Footer/></>;}

import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import EducationExperience from "../components/industries/education";
export const metadata: Metadata = {title:"Education IT Services Built for Future Learning | Capyngen",description:"End-to-end EdTech software development for schools, universities, and learning ventures, from custom LMS and cloud-based virtual classrooms to eLearning app development."};
const ctaContent: CtaContent = {
  eyebrow: "Education",
  heading: <>Transform Your Institution<br />with <span>Capyngen</span><br />IT Solutions</>,
  text: "Every institution must innovate to stay ahead in a rapidly changing educational landscape. Request a customised demo or strategy consultation with our EdTech specialists today.",
  button: "Contact Us",
  actionNote: <>Customised demo.<br />EdTech strategy consultation.</>,
  footerTop: "Innovate to stay ahead.", footerBottom: "Transform your institution.",
  footerIndex: "/ EDUCATION IT SOLUTIONS",
  plate: <>Innovate to stay ahead.<br />Transform your institution.</>,
  captionLeft: "Education", captionRight: "TRANSFORM YOUR INSTITUTION",
  cardTitle: "EdTech specialists.", cardText: "Customised demo and strategy consultation.",
  seal: <>Transform your<br />institution.</>,
  bottleTitle: <>innovate and<br />stay ahead.</>, bottleText: "EDUCATION IT SOLUTIONS",
  visualNote: "Request a customised demo or strategy consultation with our EdTech specialists.",
};

export default function EducationPage(){return <><Navbar/><EducationExperience/><CleaningCta content={ctaContent} showPhoto={false} /><Footer/></>;}

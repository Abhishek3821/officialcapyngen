import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import GamingExperience from "../components/industries/gaming";

export const metadata: Metadata = {
  title: "Game Development Company | Capyngen",
  description: "Smart tech and marketing for studios, esports brands, and developers. Built to keep players coming back.",
};

const cta: CtaContent = {
  eyebrow: "Gaming",
  heading: <>Boost Your Gaming<br />Projects with<br /><span>Smart Tech Solutions</span></>,
  text: "Turn on the bright lights for your brand with Capyngen’s custom-made IT solutions for the gaming sector, which cover everything from mobile to cloud gaming.",
  button: "Get a Free Consultation",
  actionNote: <>Custom-made IT solutions.<br />Mobile to cloud gaming.</>,
  footerTop: "Boost your gaming projects.", footerBottom: "Mobile to cloud gaming.", footerIndex: "/ SMART TECH SOLUTIONS",
  plate: <>Mobile gaming.<br />Cloud gaming.</>,
  captionLeft: "Gaming", captionRight: "BOOST YOUR GAMING PROJECTS",
  cardTitle: "Custom-made IT solutions.", cardText: "Mobile to cloud gaming.",
  seal: <>Smart tech<br />solutions.</>,
  bottleTitle: <>boost your<br />projects.</>, bottleText: "GAMING IT SOLUTIONS",
  visualNote: "Custom-made IT solutions for the gaming sector, from mobile to cloud gaming.",
};

export default function GamingPage() {
  return <><Navbar /><GamingExperience /><CleaningCta content={cta} image={{ src: "/images/gaming/generated/06-game-development-studio.webp", alt: "Game developers collaborating to build and launch an original game" }} /><Footer /></>;
}

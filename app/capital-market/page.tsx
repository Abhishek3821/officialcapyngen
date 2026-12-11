import type {Metadata} from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import CapitalMarketExperience from "../components/industries/capital-market";
export const metadata:Metadata={title:"Capital Markets IT Services | Capyngen",description:"Bring your teams, systems, and data together on one platform. Capital market software development, trading platforms, KYC and portfolio management solutions."};
const ctaContent: CtaContent = {
  eyebrow: "Capital Market",
  heading: <>Transform Your<br /><span>Capital Market</span><br />Operations Today</>,
  text: "Have your proprietary stock trading platform developed, alongside advanced investment management tools, to scale your business.",
  button: "Contact Us",
  actionNote: <>Stock trading platforms.<br />Investment management tools.</>,
  footerTop: "Transform your operations.", footerBottom: "Scale your business.",
  footerIndex: "/ CAPITAL MARKET OPERATIONS",
  plate: <>Advanced investment tools.<br />Scale your business.</>,
  captionLeft: "Capital Market", captionRight: "TRANSFORM YOUR OPERATIONS TODAY",
  cardTitle: "Proprietary trading platforms.", cardText: "Advanced investment management tools.",
  seal: <>Scale your<br />business.</>,
  bottleTitle: <>transform your<br />operations.</>, bottleText: "CAPITAL MARKET",
  visualNote: "Proprietary stock trading platforms and advanced investment management tools.",
};

export default function CapitalMarketPage(){return <><Navbar/><CapitalMarketExperience/><CleaningCta content={ctaContent} showPhoto={false} /><Footer/></>;}

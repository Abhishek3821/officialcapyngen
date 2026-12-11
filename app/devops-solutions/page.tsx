import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import { DevOpsHero, DevOpsCapabilities, DevOpsProcess, DevOpsSuite } from "../components/devops-solutions/devops-intro";
import { TopDestination, MoreThanProperty, OurProperties, DevOpsFaq } from "../components/devops-solutions/travel-details";

export const metadata: Metadata = {
  title: "DevOps Solutions & Services | Capyngen",
  description: "DevOps Solutions Where Delivery Stops Being the Hard Part. We re-deploy that last mile with automation, for faster releases and quieter weekends.",
};

const ctaContent: CtaContent = {
  eyebrow: "DevOps Solutions",
  heading: <>Check Our<br /><span>DevOps</span><br />Packages</>,
  text: "Enhance high performance, scale, and automate workflows through Capyngen's enterprise-level DevOps services and solutions.",
  button: "Contact Us",
  actionNote: <>Enterprise-level DevOps<br />services and solutions.</>,
  footerTop: "High performance.",
  footerBottom: "Scale and automate workflows.",
  footerIndex: "/ DEVOPS SERVICES AND SOLUTIONS",
  plate: <>High performance.<br />Automated workflows.</>,
  captionLeft: "DevOps Solutions",
  captionRight: "CHECK OUR DEVOPS PACKAGES",
  cardTitle: "High performance.",
  cardText: "Scale and automate workflows.",
  seal: <>Enterprise-level<br />DevOps.</>,
  bottleTitle: <>scale and<br />automate.</>,
  bottleText: "DEVOPS SOLUTIONS",
  visualNote: "Capyngen's enterprise-level DevOps services and solutions.",
};

export default function DevOpsSolutionsPage() {
  return <>
    <Navbar />
    <main id="main-content" tabIndex={-1} className="min-w-0 max-w-full outline-none">
      <DevOpsHero />
      <DevOpsCapabilities />
      <DevOpsProcess />
      <DevOpsSuite />
      <TopDestination />
      <MoreThanProperty />
      <OurProperties />
      <DevOpsFaq />
    </main>
    <CleaningCta content={ctaContent} />
    <Footer />
  </>;
}

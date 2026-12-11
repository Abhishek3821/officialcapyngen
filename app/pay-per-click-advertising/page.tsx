import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import PpcHero from "../components/pay-per-click-advertising/hero";
import PpcSections from "../components/pay-per-click-advertising/sections";

export const metadata: Metadata = {
  title: "PPC Services That Turn Your Clicks Into Conversions | Capyngen",
  description: "Capyngen helps you rank your website with targeted Google Ads campaigns (PPC). Immediate visibility, hyper-niche targeting, and total budget control.",
};

const ctaContent: CtaContent = {
  eyebrow: "PPC",
  heading: <>Ready to Accelerate<br />Your <span>Customer</span><br />Acquisition?</>,
  text: "Partner with certified PPC experts to launch campaigns that increase qualified sales leads, reduce cost per acquisition, and scale your business.",
  button: "Contact Us",
  actionNote: <>Certified PPC experts.<br />Qualified sales leads.</>,
  footerTop: "Reduce cost per acquisition.",
  footerBottom: "Scale your business.",
  footerIndex: "/ ACCELERATE CUSTOMER ACQUISITION",
  plate: <>Qualified sales leads.<br />Scale your business.</>,
  captionLeft: "PPC",
  captionRight: "ACCELERATE CUSTOMER ACQUISITION",
  cardTitle: "Certified PPC experts.",
  cardText: "Increase qualified sales leads.",
  seal: <>Scale your<br />business.</>,
  bottleTitle: <>customer<br />acquisition.</>,
  bottleText: "PPC CAMPAIGNS",
  visualNote: "Launch PPC campaigns that increase qualified sales leads and reduce cost per acquisition.",
};

export default function PayPerClickAdvertisingPage() {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="w-full min-w-0 max-w-full overflow-x-clip outline-none"><PpcHero /><PpcSections /></main><CleaningCta content={ctaContent} showPhoto={false} /><Footer /></>;
}

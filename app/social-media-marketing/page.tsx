import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import SocialMediaHero from "../components/social-media-marketing/hero";
import SocialMediaSections from "../components/social-media-marketing/sections";

export const metadata: Metadata = {
  title: "Growth-Driven SMM Services That Convert | Capyngen",
  description: "Capyngen grows and scales your social presence with data-driven content plans and designed paid ads to generate viral engagement.",
};

const ctaContent: CtaContent = {
  eyebrow: "growth channel",
  heading: <>Ready to Make<br /><span>Social Media</span><br />Work Harder</>,
  text: "From building brand awareness and engaging communities to generating leads and implementing AI-powered solutions, we turn social media into a growth channel.",
  button: "Contact us",
  actionNote: "Ready to get started.",
  footerTop: "Brand awareness. Leads. Growth.", footerBottom: "go viral",
  footerIndex: "/ SOCIAL MEDIA MARKETING",
  plate: <>Brand awareness.<br />Leads. Growth.</>,
  captionLeft: "growth channel", captionRight: "MAKE SOCIAL MEDIA WORK HARDER",
  cardTitle: "Ready to get started.", cardText: "Brand awareness. Leads. Growth.",
  seal: <>go<br />viral</>,
  bottleTitle: <>go<br />viral.</>, bottleText: "SOCIAL MEDIA MARKETING",
  visualNote: "We turn social media into a growth channel.",
};

export default function SocialMediaMarketingPage() {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="w-full min-w-0 max-w-full overflow-x-clip outline-none"><SocialMediaHero /><SocialMediaSections /></main><CleaningCta content={ctaContent} showPhoto={false} /><Footer /></>;
}

import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import { AppLuxuryHero, AppWhyUs, AppFeaturedGetaway, AppSolutionsFaq } from "../components/application-solutions/luxury";
import { AppIndiaJourney, AppTourAbout } from "../components/application-solutions/india";
import { AppBlog, AppMission, AppProtection, AppWayOfLife, AppGuides } from "../components/application-solutions/stories";

export const metadata: Metadata = {
  title: "Custom Application Solutions Company in India | Capyngen",
  description: "As the best application development company, we develop scalable custom application solutions that meet your business's unique requirements, whether on web or mobile.",
};

const ctaContent: CtaContent = {
  eyebrow: "Get In Touch",
  heading: <>Let&apos;s Talk About<br />Your <span>Project</span></>,
  text: "Fill out the form, and we'll get back to you as soon as possible. We'd love to hear about your ideas and help bring them to life.",
  button: "Fill out the form",
  actionNote: <>Capyngen IT Solutions<br />Sector 49, Gurugram, Haryana 122018</>,
  footerTop: "Your ideas.", footerBottom: "Bring them to life.",
  footerIndex: "/ LET'S TALK ABOUT YOUR PROJECT",
  plate: <>Your ideas.<br />Your project.</>,
  captionLeft: "Get In Touch", captionRight: "LET'S TALK ABOUT YOUR PROJECT",
  cardTitle: "Capyngen IT Solutions", cardText: "Let's talk about your project.",
  seal: <>Bring your ideas<br />to life.</>,
  bottleTitle: <>your<br />project.</>, bottleText: "GET IN TOUCH",
  visualNote: "We'd love to hear about your ideas and help bring them to life.",
};

export default function ApplicationSolutionsPage() {
  return <>
    <Navbar />
    <main id="main-content" tabIndex={-1} className="min-w-0 max-w-full overflow-x-clip outline-none">
      <AppLuxuryHero />
      <AppWhyUs />
      <AppFeaturedGetaway />
      <AppIndiaJourney />
      <AppTourAbout />
      <AppBlog />
      <AppMission />
      <AppProtection />
      <AppWayOfLife />
      <AppGuides />
      <AppSolutionsFaq />
    </main>
    <CleaningCta content={ctaContent} />
    <Footer />
  </>;
}

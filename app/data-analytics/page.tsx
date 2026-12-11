import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import DataAnalyticsSections from "../components/data-analytics/sections";

export const metadata: Metadata = {
  title: "Best Data Analytics Services in India | Capyngen",
  description: "Delivering Actionable Insights, Dashboards, and Reporting for Businesses. Grow your business with Capyngen's Data-driven Methods and analytics services.",
};

const ctaContent: CtaContent = {
  eyebrow: "Data Analytics",
  heading: <>Become Brilliant<br />with <span>Data Analytics</span></>,
  text: "Your data is the gateway to smarter business decisions. Connect with Capyngen's analytics experts today for a comprehensive, obligation-free consultation.",
  button: "Contact Us",
  actionNote: <>Analytics experts.<br />Obligation-free consultation.</>,
  footerTop: "Your data.", footerBottom: "Smarter business decisions.",
  footerIndex: "/ BECOME BRILLIANT WITH DATA ANALYTICS",
  plate: <>Your data.<br />Smarter decisions.</>,
  captionLeft: "Data Analytics", captionRight: "SMARTER BUSINESS DECISIONS",
  cardTitle: "Analytics experts.", cardText: "Obligation-free consultation.",
  seal: <>Smarter business<br />decisions.</>,
  bottleTitle: <>become<br />brilliant.</>, bottleText: "DATA ANALYTICS",
  visualNote: "Connect with Capyngen's analytics experts for smarter business decisions.",
};

export default function DataAnalyticsPage() {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="w-full min-w-0 overflow-x-clip outline-none"><DataAnalyticsSections /></main><CleaningCta content={ctaContent} showPhoto={false} /><Footer /></>;
}

import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta from "../components/cleaning-cta";
import InsuranceExperience from "../components/industries/insurance";

export const metadata: Metadata = {
  title: "Insurance Software Development Services | Capyngen",
  description: "Modernizing your InsurTech business with our insurance software development services.",
};

export default function InsurancePage() {
  return <><Navbar /><InsuranceExperience /><CleaningCta image={{ src: "/images/insurance/generated-v1/11-insurance-consultation.webp", alt: "Insurance executive and architect planning a digital insurance platform" }} /><Footer /></>;
}

import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import IndustriesWeServe from "../components/industries-we-serve";

export const metadata: Metadata = { title: "Industries We Serve | Capyngen", description: "Explore Capyngen technology solutions across industries." };
export default function IndustriesPage() {
  return <><Navbar /><main id="main-content" tabIndex={-1} className="min-h-screen pt-28 outline-none"><IndustriesWeServe /></main><Footer /></>;
}

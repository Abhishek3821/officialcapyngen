import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import CleaningCta, { type CtaContent } from "../components/cleaning-cta";
import { BlockchainHero, BlockchainVision, BlockchainPricing, BlockchainMoodboard, BlockchainServices } from "../components/blockchain-development/intro";
import { BlockchainStrategy, BlockchainChallenge, BlockchainSwot, BlockchainFaq } from "../components/blockchain-development/strategy";

export const metadata: Metadata = {
  title: "Custom Blockchain Development Company in India | Capyngen",
  description: "Developing Custom Blockchain Solutions That Perform at Scale. Your Trusted Partner for building and Scaling Web3 with security and Customization.",
};

const ctaContent: CtaContent = {
  eyebrow: "Blockchain Development",
  heading: <>Secure your future<br />with <span>blockchain</span><br />innovation</>,
  text: "With our blockchain development services, you will benefit from an open, decentralised blockchain software development system that perfectly suits your business requirements.",
  button: "Contact Us",
  actionNote: <>Blockchain solutions<br />for your business.</>,
  footerTop: "Open. Decentralised.",
  footerBottom: "Built for your business.",
  footerIndex: "/ BLOCKCHAIN INNOVATION",
  plate: <>Secure your future.<br />Blockchain innovation.</>,
  captionLeft: "Blockchain Development",
  captionRight: "SECURE YOUR FUTURE",
  cardTitle: "Open. Decentralised.",
  cardText: "Built for your business requirements.",
  seal: <>Blockchain<br />innovation.</>,
  bottleTitle: <>secure your<br />future.</>,
  bottleText: "BLOCKCHAIN DEVELOPMENT",
  visualNote: "Blockchain development services that suit your business requirements.",
};

export default function BlockchainDevelopmentPage() {
  return <>
    <Navbar />
    <main id="main-content" tabIndex={-1} className="min-w-0 max-w-full outline-none">
      <BlockchainHero />
      <BlockchainVision />
      <BlockchainPricing />
      <BlockchainMoodboard />
      <BlockchainServices />
      <BlockchainStrategy />
      <BlockchainChallenge />
      <BlockchainSwot />
      <BlockchainFaq />
    </main>
    <CleaningCta content={ctaContent} />
    <Footer />
  </>;
}

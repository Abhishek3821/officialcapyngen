import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import heroStyles from "./hero.module.css";

const base = "/ECOMMERCE%20SOLUTIONS/optimized";

function Photo({ name, alt, className = "", preload = false, sizes = "(max-width: 1023px) 100vw, 50vw" }: { name: string; alt: string; className?: string; preload?: boolean; sizes?: string }) {
  return <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-[#e9f4fc] ${className}`}><Image unoptimized src={`${base}/${name}.webp`} alt={alt} fill preload={preload} sizes={sizes} className="object-contain" /></div>;
}

function SectionTitle({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return <><p className="text-xs font-bold tracking-[.18em] text-[#3b8cc9] uppercase">{eyebrow}</p><h2 id={id} className="mt-3 text-[clamp(43px,5vw,78px)] leading-[1.02] font-bold tracking-[-.065em] text-[#103c70]">{title}</h2></>;
}

type Point = { lead: string; text: string };

function PlusList({ items }: { items: Point[] }) {
  return <ul className="mt-9 space-y-5">{items.map((item) => <li key={item.lead} className="flex items-start gap-4 text-base leading-[1.55] text-[#5f7890]"><span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full border border-[#1c77c7] text-sm font-bold text-[#1c77c7]">?</span><span><strong className="font-semibold text-[#103c70]">{item.lead}</strong> {item.text}</span></li>)}</ul>;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-7 text-lg leading-[1.75] text-[#5f7890]">{children}</p>;
}

export function MedicalHero() {
  return <section id="ecommerce-home" aria-labelledby="ecommerce-hero-title" className="relative overflow-hidden bg-[#fbfdff] text-[#0d396c]">
    <div aria-hidden="true" className="absolute -top-40 left-[38%] size-[480px] rounded-full border-[80px] border-[#eaf5fd]" />
    <div className={`${heroStyles.layout} relative mx-auto grid max-w-[1500px] items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:px-12`}>
      <div className={`${heroStyles.copy} relative z-10 lg:order-1`}><p className={`${heroStyles.eyebrow} mb-5 flex items-center gap-2 text-xs font-semibold tracking-[.12em] text-[#54718d] uppercase`}><span className="size-2 bg-[#f1b438]" /><span className="size-2 bg-[#4aa4e5]" /> With Best Ecommerce Solutions Company in India</p><h1 id="ecommerce-hero-title" className={`${heroStyles.title} text-[clamp(56px,6vw,102px)] leading-[.94] font-extrabold tracking-[-.07em]`}>Stores That Convert,<br /><span className="text-[#145bad]">Not Just Load</span></h1><p className={`${heroStyles.tagline} mt-6 text-lg font-medium text-[#496983]`}>Sharp strategy. Tangible revenue.</p><p className={`${heroStyles.description} mt-4 max-w-[510px] text-base leading-[1.7] text-[#6e8498]`}>International Ecommerce Software Development for shopkeepers quick-lane strategies that combine actual and internet store.</p><Link href="/contact-us" className={`${heroStyles.action} mt-10 inline-flex rounded-full bg-[#d7efff] px-6 py-3 text-sm font-semibold text-[#145bad] hover:bg-[#bfe4ff] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#145bad]`}>Apply For Services ↗</Link></div>
      <div className={`${heroStyles.media} relative aspect-square w-full lg:order-2`}><Photo name="1" alt="Ecommerce storefront connected to secure payments, analytics, inventory and global shopping" preload className="absolute inset-0 rounded-[24px]" /></div>
    </div>
  </section>;
}

export function MedicalAbout() {
  return <section id="ecommerce-about" aria-labelledby="ecommerce-about-title" className="overflow-hidden bg-[#f3f9fe]">
    <div className="mx-auto grid min-h-[610px] max-w-[1500px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
      <div className="relative order-2 aspect-square w-full lg:order-1"><Photo name="2" alt="An online shopping cart connected to payments, delivery, marketing, analytics and customer support" className="absolute inset-0 rounded-[24px] shadow-[0_20px_50px_#155f9d18]" /></div>
      <div className="order-1 max-w-[570px] lg:order-2"><SectionTitle eyebrow="Live 99.99% of the time" title="Building Commerce That Outlasts Traffic Spikes" id="ecommerce-about-title" /><p className="mt-7 text-lg leading-[1.75] text-[#5e7890]">Capyngen creates the core of your retail business. As a Best Ecommerce Solutions company in India, all of our solutions stay live 99.99% of the time, even during peak sales. Our cloud-native, headless architecture delivers you the freedom you need, while our data modelling personalises every customer journey.</p><div className="mt-9 flex items-start gap-4 rounded-[24px] border border-[#d7eaf8] bg-white/75 p-5"><div className="space-y-3"><p className="text-base leading-[1.65] text-[#416a8f]">We cater to both B2B Ecommerce Solutions and B2C Ecommerce Solutions, starting from Online Store Development to Custom Ecommerce Development.</p><p className="text-base leading-[1.65] text-[#416a8f]">Best Ecommerce Solutions Company in India. Top Ecommerce Solutions Company in India: Technical execution combined with our &apos;real retail&apos; thinking.</p></div></div></div>
    </div>
  </section>;
}

export function MedicalMission() {
  const items = [
    { lead: "Marketplace Development:", text: "Multi-shop platforms enable faster product growth and revenue diversification." },
    { lead: "Payment Integration:", text: "Global secure gateways support all currency types, crypto, and local payment options." },
    { lead: "B2B Ecommerce Solutions:", text: "For any B2B setup, ecommerce platform development with volume pricing, contracts, and approval workflows." },
    { lead: "Multi-channel architecture:", text: "Inventory, customer, and marketing through all phases." },
  ];
  return <section id="ecommerce-custom" aria-labelledby="ecommerce-custom-title" className="overflow-hidden bg-white">
    <div className="mx-auto grid min-h-[610px] max-w-[1500px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16 lg:px-12">
      <div className="relative aspect-square w-full lg:order-2"><Photo name="3" alt="A connected customer experience across ecommerce, messaging, mobile notifications and loyalty" className="absolute inset-0 rounded-[24px]" /></div>
      <div className="max-w-[540px] lg:order-1"><SectionTitle eyebrow="Custom Ecommerce Development" title="Where Custom Ecommerce Development Actually Pays Off" id="ecommerce-custom-title" /><PlusList items={items} /><div className="mt-9 h-1 w-24 rounded-full bg-[#1c77c7]" /></div>
    </div>
  </section>;
}

export function MedicalVision() {
  const items = [
    { lead: "Process Enhancement:", text: "Automate it! Less work, more opportunity." },
    { lead: "Data-Driven Decisions:", text: "Live dashboards displaying inventory, pricing, and seller performance." },
    { lead: "Scalable Infrastructure:", text: "Scalable infrastructure grows with you, so scaling up never means starting from scratch." },
    { lead: "Risk & Compliance Management:", text: "Maintain a safe and compliant business around the globe." },
  ];
  return <section id="ecommerce-strategy" aria-labelledby="ecommerce-strategy-title" className="overflow-hidden bg-[#f3f9fe]">
    <div className="mx-auto grid min-h-[610px] max-w-[1500px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-16 lg:px-12">
      <div className="max-w-[520px] lg:order-2"><SectionTitle eyebrow="Sharp strategy" title="Strategy That Keeps Commerce Moving" id="ecommerce-strategy-title" /><PlusList items={items} /></div>
      <div className="relative aspect-square w-full lg:order-1"><Photo name="4" alt="Commerce analytics and dashboards connecting multiple stores to a central strategy" className="absolute inset-0 rounded-[24px]" /></div>
    </div>
  </section>;
}

export function MedicalWhatWeDo() {
  const items = [
    { lead: "Multiple Vendor Platform Layout:", text: "Ecommerce Development Services to support multiple vendors." },
    { lead: "Order & Inventory Management:", text: "Precise inventory and order tracking at all sources." },
    { lead: "Explorer and Discovery:", text: "Boost the experience by helping your customers efficiently discover and explore. Smart search, filters, and recommendations so that buyers find what they are looking for." },
    { lead: "Digital Platform Analytics:", text: "Visibility into sales, performance, and consumer behaviour." },
  ];
  return <section id="ecommerce-marketplace" aria-labelledby="ecommerce-marketplace-title" className="overflow-hidden bg-white">
    <div className="mx-auto grid min-h-[610px] max-w-[1500px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:px-12">
      <div className="max-w-[560px] lg:order-1"><SectionTitle eyebrow="Marketplace Development" title="Marketplace Development Built to Scale" id="ecommerce-marketplace-title" /><PlusList items={items} /></div>
      <div className="relative mx-auto aspect-[736/1307] w-full max-w-[380px] lg:order-2"><Photo name="5" alt="A shopper selecting an online cart button while browsing a digital marketplace" sizes="(max-width: 419px) 100vw, 380px" className="absolute inset-0 rounded-[24px]" /></div>
    </div>
  </section>;
}

export function MedicalConnections() {
  const items = [
    { lead: "Custom Ecommerce Solution:", text: "Online stores designed for your business, with Ecommerce Web Design that sells." },
    { lead: "New Systems Accessibility:", text: "Manage huge order volume and traffic while ensuring you are never unable to access your new system." },
    { lead: "Payment & System Integrations:", text: "Integrate with gateways and backend systems." },
    { lead: "Worldwide E-commerce Solutions:", text: "Reassuring Ecommerce Website Improvement throughout markets." },
  ];
  return <section id="ecommerce-why-capyngen" aria-labelledby="ecommerce-why-title" className="overflow-hidden bg-[#f2f9fe]">
    <div className="mx-auto grid min-h-[610px] max-w-[1500px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.14fr_.86fr] lg:gap-16 lg:px-12">
      <div className="max-w-[540px] lg:order-2"><SectionTitle eyebrow="Ecommerce Development Company" title="Why Capyngen Wins on Ecommerce Website Development in India" id="ecommerce-why-title" /><Lead>A trusted Ecommerce Development Company delivering Custom Ecommerce Development globally.</Lead><PlusList items={items} /></div>
      <div className="relative mx-auto aspect-square w-full max-w-[626px] lg:order-1"><Photo name="6" alt="Ecommerce shipping packages beside a laptop displaying an online store" className="absolute inset-0 rounded-[24px]" /></div>
    </div>
  </section>;
}

export function MedicalCampaigns() {
  const models = [
    { tag: "B2B", title: "Wholesale portals", points: ["Tiered pricing", "Quote approvals", "Built for business buyers"] },
    { tag: "B2C / D2C", title: "Direct-to-consumer brands", points: ["Impulse-ready checkout", "Social selling on Instagram", "Built for everyday shoppers"] },
  ];
  return <section id="ecommerce-b2b-b2c" aria-labelledby="ecommerce-b2b-title" className="overflow-hidden bg-white">
    <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-12 lg:py-24">
      <div className="min-w-0 lg:order-1">
        <SectionTitle eyebrow="Designed for growth. Evaluated for proof." title="B2B, B2C, and Everything Between" id="ecommerce-b2b-title" />
        <p className="mt-7 max-w-[620px] text-lg leading-[1.75] text-[#5f7890]">A wholesale portal with tiered pricing and quote approvals isn&apos;t the same as a D2C brand selling impulse buys on Instagram. We build both, and we build them differently, because the buyer is different.</p>
        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {models.map((model, index) => <article key={model.tag} className={`rounded-[22px] border p-6 ${index === 0 ? "border-[#d6e7f5] bg-[#f2f9fe]" : "border-transparent bg-[#103c70] text-white"}`}>
            <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold tracking-[.14em] uppercase ${index === 0 ? "bg-white text-[#1c77c7]" : "bg-white/10 text-[#9fd0ff]"}`}>{model.tag}</span>
            <h3 className={`mt-4 text-xl font-semibold tracking-[-.03em] ${index === 0 ? "text-[#103c70]" : "text-white"}`}>{model.title}</h3>
            <ul className="mt-4 space-y-2.5">{model.points.map((point) => <li key={point} className={`flex items-center gap-3 text-sm ${index === 0 ? "text-[#5f7890]" : "text-[#c9dbef]"}`}><span aria-hidden="true" className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${index === 0 ? "bg-[#1c77c7] text-white" : "bg-[#9fd0ff] text-[#103c70]"}`}>✓</span>{point}</li>)}</ul>
          </article>)}
        </div>
        <p className="mt-6 border-l-2 border-[#1c77c7] pl-4 text-base leading-[1.6] font-medium text-[#103c70]">Our commerce engines scale to your model, instead of requiring you to scale to them.</p>
      </div>
      <div className="relative mx-auto w-full max-w-[600px] lg:order-2">
        <div aria-hidden="true" className="absolute -inset-4 rotate-3 rounded-[32px] bg-gradient-to-br from-[#dcecff] to-[#b9d6fb] sm:-inset-5" />
        <div className="relative aspect-square overflow-hidden rounded-[28px] shadow-[0_30px_70px_-20px_rgba(16,60,112,.45)] ring-1 ring-[#103c70]/10">
          <Photo name="7" alt="A mobile commerce storefront with shopping carts, bags and connected business customers" sizes="(max-width: 1023px) 100vw, 600px" className="absolute inset-0" />
        </div>
        <div className="absolute top-6 -left-3 rounded-2xl bg-white px-4 py-3 shadow-[0_14px_30px_-10px_rgba(16,60,112,.35)] sm:-left-6">
          <p className="text-[10px] font-bold tracking-[.14em] text-[#3b8cc9] uppercase">B2B</p>
          <p className="mt-0.5 text-sm font-semibold text-[#103c70]">Wholesale ready</p>
        </div>
        <div className="absolute -right-3 bottom-8 rounded-2xl bg-[#103c70] px-4 py-3 text-white shadow-[0_14px_30px_-10px_rgba(16,60,112,.5)] sm:-right-6">
          <p className="text-[10px] font-bold tracking-[.14em] text-[#9fd0ff] uppercase">B2C / D2C</p>
          <p className="mt-0.5 text-sm font-semibold">Shopper focused</p>
        </div>
      </div>
    </div>
  </section>;
}

export function MedicalImpact() {
  const points = ["Curious to learn how we can help you grow with Capyngen? Reach out to us to help you set up the right system for your ideas and e-commerce solution services, with post-delivery assistance.", "Have a question? Schedule a call with one of our experts for 15 minutes."];
  return <section id="ecommerce-apply" aria-labelledby="ecommerce-apply-title" className="overflow-hidden bg-[#f1f8fe]">
    <div className="mx-auto grid min-h-[610px] max-w-[1500px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.18fr_.82fr] lg:gap-16 lg:px-12">
      <div className="max-w-[560px] lg:order-2"><SectionTitle eyebrow="Post-delivery assistance" title="Apply For Services" id="ecommerce-apply-title" /><ul className="mt-9 space-y-5">{points.map((item) => <li key={item} className="flex items-start gap-4 text-base leading-[1.6] text-[#5f7890]"><span className="mt-2 size-2 shrink-0 rounded-full bg-[#1c77c7]" />{item}</li>)}</ul><Link href="/contact-us" className="mt-10 inline-flex rounded-full bg-[#155eac] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0c4f98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#155eac]">Schedule a call ↗</Link></div>
      <div className="relative mx-auto aspect-[736/414] w-full max-w-[736px] lg:order-1"><Photo name="8" alt="A shopping cart carrying delivery packages on a laptop keyboard" className="absolute inset-0 rounded-[24px]" /></div>
    </div>
  </section>;
}

const faqs = [
  { question: "What makes Capyngen the Best Ecommerce Solutions company in India?", answer: "We design our commerce systems based on revenue results, not product launches. As a Best Ecommerce Solutions in India company, our reference points for success come down to conversion rate, average order size and repeat purchase rate. They all impact your results." },
  { question: "How is Capyngen different from a Top Ecommerce Solutions company in India?", answer: "What makes a top ecommerce solution company in India? The Ecommerce solution company in India should be able to offer a lot more than just a working shop. We blend Ecommerce Development Services with revenue-oriented architecture, building every technical aspect around a business goal." },
  { question: "Which commerce models do you support?", answer: "Solution example: B2B Ecommerce with tiered pricing, account hierarchy; B2C Ecommerce with personalised user experience; loyalty Ecommerce Solutions. Commercial Ecommerce Companies that want to power a website, storefront, or online application. With Ecommerce Development Company, you choose the architecture and not the other way around." },
  { question: "What is included in your Ecommerce Website Development process?", answer: "Diagnostic audit, platform selection, storefront build, payment and ERP integration, QA and post-launch improvement. Each step has quantifiable milestones. That's Ecommerce Website Development with transparency and responsibility." },
  { question: "Do you offer Ecommerce Website Design separately?", answer: "Yes. Our Ecommerce Website Design engagement is only UX and conversion improvement-driven, and does not include creating or rebuilding any backend if your store is working but not converting." },
  { question: "How long does Ecommerce Platform Development take?", answer: "A targeted storefront may ship in 6-10 weeks. Custom Ecommerce Development projects that are complex marketplace solutions, B2B portals with deep ERP integration generally take anywhere from 3-6 months." },
  { question: "What does Ecommerce Software Development cover?", answer: "Custom modules, admin dashboards, inventory logic, pricing engines, workflow automation — everything you need for your unique commerce operation. Ecommerce Software Development that is built for your business, not for a template." },
  { question: "Can you handle both B2B Ecommerce Solutions and B2C Ecommerce Solutions?", answer: "Yes. We create wholesale portals with quoting and tiered pricing, plus consumer storefronts with customisation and loyalty features. One team, two commerce worlds." },
  { question: "What does Online Store Development include at Capyngen?", answer: "End-to-end Online Store Development: from architecture and front-end build to checkout speed tuning, payment, and go-live support built for speed and conversion." },
  { question: "How can I get started with the Best Ecommerce Solutions Company in India for my business?", answer: "Let us know on our website. We will set up a free discovery call to identify your commerce gaps and tailor a Custom Ecommerce Development plan for you; no commitment required." },
];

export function EcommerceFaq() {
  return <section id="ecommerce-faq" aria-labelledby="ecommerce-faq-title" className="overflow-hidden bg-white">
    <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.82fr_1.18fr] lg:gap-16 lg:px-12">
      <div className="max-w-[540px]">
        <SectionTitle eyebrow="Have a question?" title="Frequently Asked Questions" id="ecommerce-faq-title" />
        <div className="mt-8 w-full max-w-[440px] overflow-hidden rounded-[24px] border border-[#d7eaf8] bg-[#080d1c]">
          <Image unoptimized src="/ecommerce-design/1.jpg" alt="Online shopping, secure payments, order management and delivery connected in one ecommerce platform" width={1000} height={1500} sizes="(max-width: 1023px) 90vw, 440px" className="block h-auto w-full" />
        </div>
      </div>
      <div className="space-y-3">{faqs.map((faq, index) => <details key={faq.question} className="group rounded-[24px] border border-[#d7eaf8] bg-[#f3f9fe] p-5 sm:px-6">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-base leading-[1.5] font-semibold text-[#103c70] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#145bad] [&::-webkit-details-marker]:hidden"><span>Q{index + 1}. {faq.question}</span><span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#1c77c7] text-sm font-bold text-[#1c77c7] transition-transform group-open:rotate-45">+</span></summary>
        <p className="mt-3 pr-10 text-base leading-[1.65] text-[#5f7890]">{faq.answer}</p>
      </details>)}</div>
    </div>
  </section>;
}

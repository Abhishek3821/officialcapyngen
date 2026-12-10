"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";

const industries = [
  {
    "label": "Banking & Capital Markets",
    "description": "From compliance and risk to lending and trading operations, financial institutions face mounting pressure to do more with less. Capyngen brings together data, design, and technology to help banks and capital markets firms simplify operations, sharpen decisions, and accelerate growth. We build secure, scalable platforms that meet regulatory standards — work that positions us among the Top IT Companies for financial services delivery.",
    "image": "/home/27.jpg",
    "alt": "Digital banking and connected financial services"
  },
  {
    "label": "Retail & E-Commerce",
    "description": "Retail brands need platforms that handle high traffic, secure payments, and inventory in real time. We build e-commerce systems with mobile-first design, seamless checkout, and integrations that keep operations running smoothly. Our retail work reflects the standards of a leading IT company in India — fast, reliable, and built to scale with seasonal demand.",
    "image": "/home/17.jpg",
    "alt": "Online storefront, shopping products and e-commerce orders"
  },
  {
    "label": "Fintech",
    "description": "Fintech companies operate under tight security and compliance requirements while racing to launch new products. Capyngen builds biometric-enabled mobile apps, payment systems, and account management platforms that meet these demands. Our fintech delivery is backed by the engineering depth of a Top IT Company Software team.",
    "image": "/images/e-commerce/generated-v1/11-payment-confirmation.webp",
    "alt": "Mobile payment confirmation beside a contactless card terminal and transaction dashboard"
  },
  {
    "label": "Healthcare",
    "description": "Hospitals, clinics, and health-tech providers need systems that protect patient data while improving care delivery. We build patient portals, appointment booking systems, records management platforms, and secure communication tools. Healthcare clients trust us as a Best IT Services Provider because we design with privacy and compliance from day one.",
    "image": "/home/30.jpg",
    "alt": "Healthcare professional using connected patient care software"
  },
  {
    "label": "Logistics & Supply Chain",
    "description": "Logistics businesses run on real-time visibility — shipments, routes, inventory, and delivery windows. Capyngen builds analytics dashboards, tracking systems, and route optimisation tools that cut reporting time and improve accuracy. Our logistics solutions are part of the complete Top IT Services and solutions we deliver across India.",
    "image": "/home/31.jpg",
    "alt": "Connected shipping containers and supply chain tracking"
  },
  {
    "label": "Manufacturing",
    "description": "Manufacturers need systems that connect production, inventory, finance, and quality control in one place. We build enterprise-grade ERP platforms, automation tools, and reporting systems that reduce manual work and improve visibility. Manufacturing clients choose Capyngen as one of the Best IT Services companies for enterprise delivery.",
    "image": "/home/32.jpg",
    "alt": "Engineers overseeing a modern manufacturing production line"
  },
  {
    "label": "Education",
    "description": "Schools, colleges, and edtech platforms need scalable learning systems that handle video delivery, assessments, and progress tracking. We build learning management systems, student portals, and content platforms designed for reliability at scale. Education clients work with us as a Top IT company in India partner for long-term platform growth.",
    "image": "/home/33.jpg",
    "alt": "Students learning in a university lecture hall"
  },
  {
    "label": "Enterprise & Cybersecurity",
    "description": "Large organisations face growing security threats and compliance demands. Capyngen builds security assessment platforms with automated reporting, risk scoring, and compliance tracking. Enterprise clients rely on us for the kind of engineering rigor found at Top software companies.",
    "image": "/home/34.jpg",
    "alt": "Cybersecurity analysts monitoring threats in a security operations centre"
  }
];

function OrangeArrow({ large = false }: { large?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 16 48" className={large ? "h-12 w-4" : "h-5 w-2"}><path d="M0 0 16 24 0 48Z" fill="currentColor" /></svg>;
}

export default function IndustriesWeServe() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const industry = industries[active];

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % industries.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + industries.length) % industries.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = industries.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <section id="industries" aria-labelledby="industries-heading" className="bg-[linear-gradient(105deg,#faf4f0_0%,#d9d0c9_85%)] px-5 py-10 text-[#193352] sm:px-8 sm:py-12 lg:px-[4.5%]">
      <div className="mx-auto grid max-w-[1560px] grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)_minmax(0,2fr)] lg:gap-[2%]">
        <div>
          <h2 id="industries-heading" className="text-[clamp(26px,2.8vw,46px)] leading-[1.05] font-bold tracking-[-.045em]"><span className="block whitespace-nowrap text-[#ff5000] uppercase">Industries</span><span className="block text-[#00516b] uppercase">Capyngen Serves</span></h2>
          <div role="tablist" aria-label="Industries Capyngen serves" aria-orientation="vertical" className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {industries.map((item, index) => (
              <button key={item.label} ref={(node) => { buttons.current[index] = node; }} id={`industry-tab-${index}`} type="button" role="tab" aria-selected={active === index} aria-controls="industry-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => handleKeyDown(event, index)} className={`min-h-11 rounded-full border px-5 py-3 text-left text-[10px] leading-[1.4] tracking-[.045em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00516b] ${active === index ? "border-[#08263a] bg-[linear-gradient(100deg,#ff4d00,#ff7914)] font-bold text-white ring-1 ring-[#08263a]" : "border-[#435973] bg-white/10 text-[#102d49] hover:bg-white/50"}`}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div id="industry-panel" role="tabpanel" aria-labelledby={`industry-tab-${active}`} tabIndex={0} className="flex min-w-0 flex-col gap-8 outline-none focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-[#00516b] lg:col-span-2 lg:grid lg:grid-cols-[minmax(0,1.65fr)_minmax(0,2fr)] lg:gap-[3%]">
          <div className="flex flex-col items-start lg:pt-16">
            <h3 className="max-w-[520px] text-[clamp(25px,2vw,32px)] leading-[1.06] font-bold tracking-[-.035em]">{industry.label}</h3>
            <p className="mt-4 max-w-[540px] text-[16px] leading-[1.42]">{industry.description}</p>
            <a href="/contact-us" className="mt-7 inline-flex items-center gap-1 text-[13px] font-bold tracking-[.045em] text-[#ff5000] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00516b] lg:mt-auto lg:pt-8">CONTACT US <OrangeArrow /></a>
          </div>
          <a href="/contact-us" aria-label={`${industry.label} - contact Capyngen`} className="group relative block min-h-[360px] overflow-hidden rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00516b] sm:min-h-[440px] lg:min-h-[550px]">
            <Image unoptimized key={industry.image} src={industry.image} alt={industry.alt} style={{ objectPosition: "center" }} fill sizes="(max-width: 1023px) 100vw, 42vw" className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none" />
          </a>
        </div>
      </div>
    </section>
  );
}

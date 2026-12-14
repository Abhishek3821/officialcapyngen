"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { industryRoutes } from "./navigation-data";

function FooterLandscape() {
  return <Image unoptimized src="/footer-skyline.webp" alt="" aria-hidden="true" width={2048} height={532} sizes="100vw" className="block h-auto w-full" />;
}

const offerLinks = [
  { label: "Web Development", href: "/web-development" },
  { label: "App Development", href: "/app-development" },
  { label: "Custom AI Solutions", href: "/custom-ai-solutions" },
  { label: "E-Commerce Solutions", href: "/ecommerce-solutions" },
  { label: "Blockchain Development", href: "/blockchain-development" },
  { label: "DevOps Solutions", href: "/devops-solutions" },
  { label: "Application Solutions", href: "/application-solutions" },
  { label: "CRM & Management Software", href: "/crm-management-software" },
  { label: "UI/UX Design", href: "/ui-ux-design-services" },
  { label: "Website Design", href: "/website-design-company-india" },
  { label: "Branding & Identity Design", href: "/branding-identity-design" },
  { label: "Ecommerce Design", href: "/ecommerce-website-design" },
  { label: "CMS Design", href: "/cms-website-design" },
  { label: "Digital Marketing", href: "/digital-marketing" },
  { label: "Search Engine Optimization (SEO)", href: "/seo" },
  { label: "Social Media Marketing (SMM)", href: "/smm" },
  { label: "Pay-Per-Click Advertising (PPC)", href: "/ppc" },
  { label: "Artificial Intelligence", href: "/artificial-intelligence-services" },
  { label: "Cybersecurity", href: "/cybersecurity" },
  { label: "Network Solutions & Services", href: "/network-solutions" },
  { label: "Enterprise Solutions", href: "/enterprise-solutions" },
  { label: "Data & Analytics", href: "/data-analytics-services" },
  { label: "Consulting", href: "/consulting" },
];

// Prerendered with a fixed year (no Date read during prerender), then the browser shows the current year.
const BUILD_YEAR = 2026;
const subscribeNoop = () => () => {};
function CopyrightYear() {
  const year = useSyncExternalStore(subscribeNoop, () => new Date().getFullYear(), () => BUILD_YEAR);
  return <>{year}</>;
}

const legalLinks = [
  { label: "Our Products", href: "/our-products" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Data Safety Declaration", href: "/data-safety-declaration" },
];

const industryLinks =Object.entries(industryRoutes).map(([label, href]) => ({ label, href }));

const companyLinks = [
  { label: "Company Overview", href: "/company-overview" },
  { label: "Our Products", href: "/our-products" },
  { label: "Careers", href: "/careers" },
  { label: "News & Updates", href: "/news-and-updates" },
  { label: "Contact Us", href: "/contact-us" },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/capyngen", icon: <path d="M14 22V13h3l.5-4H14V7c0-1.1.3-2 2-2h2V1.4A24 24 0 0 0 15 1c-3 0-5 1.8-5 5v3H7v4h3v9Z" fill="currentColor" /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/capyngen/", icon: <path d="M6 9v11M6 5v.01M10 20v-6.5a3.5 3.5 0 0 1 7 0V20m-7-11v11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /> },
  { label: "Instagram", href: "https://www.instagram.com/capyngen_official/", icon: <><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" /></> },
  { label: "Twitter", href: "https://x.com/capyngen", icon: <path d="M22 5.9a8 8 0 0 1-2.4.7 4.1 4.1 0 0 0 1.8-2.3 8.2 8.2 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.3 5.5 4 4 0 0 1-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4 4.1 4.1 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.8A8.2 8.2 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5A8.3 8.3 0 0 0 22 5.9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /> },
  { label: "YouTube", href: "https://www.youtube.com/@Capyngen_official", icon: <><rect x="2.5" y="5" width="19" height="14" rx="4" stroke="currentColor" strokeWidth="1.8" /><path d="m10 9 5 3-5 3Z" fill="currentColor" /></> },
];

// Official D&B seal: D&B identifies the company from the embedding domain (capyngen.com)
// and opens the verified profile when the seal is clicked.
const dnbSealUrl = "https://dunsregistered.dnb.com/SealAuthentication.aspx?Cid=1";
// Official D&B website QR (what D&B's QRcode.js script renders), sized to the footer tile.
const dnbQrUrl = "https://dunsregistered.dnb.com/SealAuthentication.aspx?Cid=1&QR=1&QRW=92&QRH=92";

const headingStyle = "relative mb-7 pb-2 text-lg font-semibold text-white after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-10 after:rounded-full after:bg-linear-to-r after:from-[#a32c82] after:to-[#c969b5]";
const linkStyle = "text-sm text-[#d5bddf] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#df9ddc]";
const VISIBLE_LINKS = 10;

function LinkColumn({ id, title, links }: { id: string; title: string; links: { label: string; href: string }[] }) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? links : links.slice(0, VISIBLE_LINKS);
  return (
    <nav aria-labelledby={`${id}-heading`} className="min-w-0">
      <h2 id={`${id}-heading`} className={headingStyle}>{title}</h2>
      <ul id={`${id}-list`} className="grid grid-cols-2 gap-x-5 gap-y-3 sm:block sm:space-y-3">
        {shown.map((link) => <li key={link.href}><Link href={link.href} className={linkStyle}>{link.label}</Link></li>)}
      </ul>
      {links.length > VISIBLE_LINKS && <button type="button" aria-expanded={expanded} aria-controls={`${id}-list`} onClick={() => setExpanded((value) => !value)} className="mt-4 text-sm font-semibold text-[#e3a6ff] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#df9ddc]">{expanded ? "Show Less" : "Show More"}</button>}
    </nav>
  );
}

export default function Footer() {
  return (
    <footer id="contact" aria-label="Capyngen footer" className="relative isolate overflow-hidden bg-white pt-4 sm:pt-6">
      <FooterLandscape />
      <div className="-mt-px bg-[#011747] px-5 pt-10 pb-8 text-[#f3eaf6] sm:px-7 sm:pt-12 lg:px-12 lg:pt-16 lg:pb-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.6fr)]">
            <div className="min-w-0 sm:col-span-2 lg:col-span-1">
              <Link href="/" aria-label="Capyngen home" className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#df9ddc]">
                <Image src="/images/capyngen-logo.png" alt="Capyngen Private Limited" width={500} height={300} className="h-24 w-auto object-contain brightness-[1.5]" />
              </Link>
              <p className="mt-6 max-w-[440px] text-sm leading-[1.8] text-[#d5bddf]">Transforming businesses through innovative IT solutions. We deliver cutting-edge technology that drives growth and efficiency for modern enterprises.</p>
              <ul className="mt-7 space-y-5 text-sm">
                <li className="flex gap-3">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#e3a6ff]"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" /><path d="m3.5 6.5 8.5 6 8.5-6" stroke="currentColor" strokeWidth="1.8" /></svg>
                  <div><p className="text-[#bfa1cc]">Email</p><a href="mailto:query@capyngen.com" className="break-all text-white hover:text-[#e3a6ff]">query@capyngen.com</a></div>
                </li>
                <li className="flex gap-3">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#e3a6ff]"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.8" /></svg>
                  <div><p className="text-[#bfa1cc]">Address</p><address className="not-italic text-white"><a href="https://www.google.com/maps/search/?api=1&query=Tower+B3+Spaze+i-Tech+Park+Sector+49+Gurugram+Haryana+122018" target="_blank" rel="noreferrer" className="hover:text-[#e3a6ff]">Tower B3, Spaze i-Tech Park, Sector 49, Gurugram, Haryana 122018</a></address></div>
                </li>
              </ul>
            </div>

            <LinkColumn id="footer-offer" title="What We Offer" links={offerLinks} />
            <LinkColumn id="footer-industries" title="Industries" links={industryLinks} />

            <div className="min-w-0 sm:col-span-2 lg:col-span-1">
              <div className="grid gap-10 sm:grid-cols-2">
                <nav aria-labelledby="footer-company-heading">
                  <h2 id="footer-company-heading" className={headingStyle}>Company</h2>
                  <ul className="space-y-3">{companyLinks.map((link) => <li key={link.label}><Link href={link.href} className={`${linkStyle} uppercase`}>{link.label}</Link></li>)}</ul>
                </nav>
                <div>
                  <h2 className={headingStyle}>Stay Connected</h2>
                  <p className="text-sm text-[#d5bddf]">Follow us on social media</p>
                  <ul className="mt-4 flex flex-wrap gap-3">
                    {socialLinks.map((social) => <li key={social.label}><a href={social.href} target="_blank" rel="noreferrer" aria-label={`Capyngen on ${social.label}`} className="flex size-11 items-center justify-center rounded-md bg-white/10 text-white transition-colors hover:bg-[#a32c82] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#df9ddc]"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">{social.icon}</svg></a></li>)}
                  </ul>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/10 pt-8">
                <div className="flex size-30 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
                  <iframe
                    id="Iframe1"
                    title="D&B D-U-N-S Registered seal. Select it to view Capyngen's verified company profile"
                    src={dnbSealUrl}
                    width={114}
                    height={97}
                    loading="lazy"
                    scrolling="no"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="block border-0"
                  />
                </div>
                <div className="flex size-30 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
                  <iframe
                    id="dnb-qr"
                    title="D&B D-U-N-S Registered QR code. Scan it to view Capyngen's verified company profile"
                    src={dnbQrUrl}
                    width={108}
                    height={108}
                    loading="lazy"
                    scrolling="no"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="block border-0"
                  />
                </div>
                <div className="min-w-37.5">
                  <p className="text-base font-semibold text-white">D-U-N-S Registered</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#bfa1cc]">Official D&amp;B seal and<br />verification QR.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative mt-14 border-t border-white/10 pt-10 lg:mt-16">
            <a href="#top" aria-label="Back to top" className="absolute -top-6 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-md border border-[#c969b5]/60 bg-[#011747] text-[#e3a6ff] transition-colors hover:bg-[#4c1170] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#df9ddc]">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5"><path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <p className="text-sm leading-relaxed text-[#d5bddf]">Orinite is a proprietary software product brand owned, developed, and operated by Capyngen Private Limited.</p>
            <p className="mt-3 text-sm text-[#d5bddf]">Official Website: <a href="https://orinite.com" target="_blank" rel="noreferrer" className="text-[#e3a6ff] underline-offset-4 hover:text-white hover:underline">https://orinite.com</a></p>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-[#d5bddf]">© <CopyrightYear /> Capyngen Private Limited. All Rights Reserved.</p>
            <nav aria-label="Legal">
              <ul className="flex flex-wrap gap-x-7 gap-y-2">
                {legalLinks.map((link) => <li key={link.href}><Link href={link.href} className={linkStyle}>{link.label}</Link></li>)}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

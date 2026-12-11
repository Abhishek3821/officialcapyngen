"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import styles from "./sections.module.css";

function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <div className={`${styles.photo} ${className}`}>{src ? <Image unoptimized src={src} alt={alt} fill sizes="(max-width: 700px) 100vw, 45vw" className={styles.image} /> : null}</div>;
}
function Arrow() { return <span aria-hidden="true">↗</span>; }
type IconType = "data" | "layers" | "scale" | "people" | "search" | "shield" | "growth";
function Icon({ type }: { type: IconType }) {
  const paths: Record<IconType, React.ReactNode> = {
    data: <><path d="M3 3v18h18" /><path d="M7 16v-4m5 4V8m5 8v-6" /></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>,
    scale: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
    people: <><circle cx="9" cy="7" r="3" /><circle cx="18" cy="9" r="2" /><path d="M2 22v-5a7 7 0 0 1 14 0v5H2Zm15-9a5 5 0 0 1 6 5v4h-5" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m21 21-5-5" /></>,
    shield: <><path d="m12 2 8 3v7c0 5-8 10-8 10S4 17 4 12V5l8-3Z" /><path d="m8 11 3 3 5-6" /></>,
    growth: <><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}

const benefits = [
  { title: "Grow Traffic", text: "Think of your site's purpose: it's not just to rank on Google; it's to drive qualified visitors who convert into leads. Our SEO Services focus on the short-tail and long-tail keywords that your target searchers are already using. More relevant keywords are rewarded with greater ranking power and consistent traffic to your website.", points: ["Short-tail and long-tail keywords", "Greater ranking power", "Consistent traffic to your website"] },
  { title: "Boost Conversions", text: "Let's back up a bit: rankings don't put money in the bank. We target the keyword phrases that are actually being used by people who are already in the buy cycle, so there is a good possibility that you can actually capture that traffic and turn it into revenue.", points: ["Keyword phrases used in the buy cycle", "Capture that traffic", "Turn it into revenue"] },
  { title: "Improve Experience", text: "Google measures user experience, and your visitors do too. A good experience (a clean, fast, friendly, easy-to-navigate website) results in higher organic traffic, which in turn improves your visibility, leads, and conversions, and we have a range of Technical SEO Services and On-Page SEO Services to support that experience.", points: ["A clean, fast, friendly, easy-to-navigate website", "Technical SEO Services", "On-Page SEO Services"] },
];

const philosophy = [
  { title: "S - Smart SEO Strategies", text: "We first understand your business, research, and analyse your competitors and discover the most relevant opportunities to reach your target audience.", image: "/seo/6.png", alt: "Digital SEO tools for research, targeting and search strategy", icon: "search" as const },
  { title: "E - Ethical SEO Practices", text: "Our team works on useful content we didn't create, SEO best practices, and sustainable search optimisation techniques.", image: "/seo/7.png", alt: "SEO consultants reviewing a search optimisation strategy", icon: "shield" as const },
  { title: "O - Optimisation for Growth", text: "We keep your website, your content and your visibility in search fresh and strong with ongoing improvement and optimisation of your website's search position.", image: "/seo/8.png", alt: "Ongoing SEO optimisation and performance monitoring", icon: "growth" as const },
];

const whyChoose = [
  { icon: "data" as const, value: "Data", label: "Strategy Built on Data" },
  { icon: "layers" as const, value: "Coverage", label: "Full-Spectrum SEO Coverage" },
  { icon: "scale" as const, value: "Scale", label: "Local to Enterprise Scale" },
  { icon: "people" as const, value: "Consulting", label: "Consulting That Stays Involved" },
];

const faqs = [
  { question: "What are SEO Services and why does my business need them?", answer: "SEO Services increase your website's visibility in Google search results when customers search for products or services you provide. You won't have to pay for every click when you can increase your presence and continue to receive visitors, leads, and sales." },
  { question: "How is Capyngen different from a typical SEO Company?", answer: "Most agencies care about rankings. Our focus is on rankings that generate revenue. As a professional SEO Company, we use real data to design strategy, monitor keyword position and leads simultaneously, and remain engaged long after the work has been completed." },
  { question: "How quickly do you see results from Search Engine Improvement Services?", answer: "Most of the sites will see initial action within 34 months, while significant results tend to occur around 6 12 months. The timeline can vary according to your niche, competition, and the amount of technical work required for your site in the beginning." },
  { question: "What is the difference between Technical SEO Services and On-Page SEO Services?", answer: "Technical SEO Services resolve what is going on behind the scenes - page speed, crawl errors, indexing, and mobile. On-Page SEO Services optimise what is being viewed by Google and visitors - page content, page headings, internal linking and keyword focus." },
  { question: "Do you provide Off-Page SEO Services as well?", answer: "Yes. Off-Page SEO Services increase your site's authority with backlinks, brand mentions and other reputation signals. Which is what helps your pages rank higher than your competitors for the keywords you are targeting." },
  { question: "How can Local SEO Services benefit my business in Gurgaon, or elsewhere in India?", answer: "Local SEO services enable you to rank on Google Maps and location-based search. If your customers are searching for your service \"near me\" or within their city, local optimisation is often the most direct way to high-intent enquiries." },
  { question: "Can you handle large websites with thousands of pages?", answer: "Yes. Our Enterprise SEO Services are designed for sites with many markets, languages, and page types. We handle massive technical audits, content hierarchies and reporting structures without losing sight of performance." },
  { question: "What are SEO Consulting Services, and who are they for?", answer: "SEO Consulting Services Do you have an in-house team but need a boost? We assess your strategy, analyze gaps, and assist your team with key priorities without doing the work." },
  { question: "What do your SEO reports include?", answer: "Weekly and monthly keyword rankings, links gained, indexed pages, traffic trends, and lead reporting. We are a results-based SEO Agency. We don't deliver ranking reports, but rather business results." },
  { question: "How do I choose the right engagement model with your SEO Agency?", answer: "We provide four options: SEO Retainer for ongoing enterprise plans, SEO Consulting for strategic advice, and Dedicated SEO Resources for teams requiring additional capacity. Contact us, and we will suggest the best option based on your objectives and budget." },
];

export default function SeoSections() {
  const [tab, setTab] = useState(0);
  function tabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % benefits.length;
    else if (event.key === "ArrowLeft") next = (index + benefits.length - 1) % benefits.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = benefits.length - 1;
    else return;
    event.preventDefault(); setTab(next); document.getElementById(`seo-benefit-tab-${next}`)?.focus();
  }
  return <>
    <section id="seo-benefits" className={styles.products} aria-labelledby="business-products-heading"><div className={styles.container}><h2 id="business-products-heading" className={styles.srOnly}>Grow Traffic, Boost Conversions, Improve Experience</h2><div className={styles.productTabs} role="tablist" aria-label="SEO benefits">{benefits.map((item, i) => <button key={item.title} id={`seo-benefit-tab-${i}`} type="button" role="tab" aria-selected={tab === i} aria-controls="seo-benefit-panel" tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} onKeyDown={e => tabKey(e, i)}>{item.title}</button>)}</div><div id="seo-benefit-panel" role="tabpanel" aria-labelledby={`seo-benefit-tab-${tab}`} className={styles.productPanel}><div className={styles.productCopy}><p className={styles.eyebrow}>Our SEO Services</p><h3>{benefits[tab].title}</h3><p>{benefits[tab].text}</p><h4>Focus</h4><ul>{benefits[tab].points.map(point => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul><Link href="/contact-us" className={styles.greenButton}>Contact us <Arrow /></Link></div><Photo src="/seo/2.png" alt="Organic traffic growth, Google search rankings and keyword analytics" className={styles.businessPhoto} /></div></div></section>

    <section id="seo-engagement-models" className={styles.recognition} aria-labelledby="recognition-heading"><div className={styles.container}><div className={styles.recognitionPanel}><div><p className={styles.eyebrow}>SEO service provider in India</p><h2 id="recognition-heading"><span>SEO</span><br />Engagement Models</h2><p className="mt-3 max-w-[420px] text-xs leading-[1.7] text-[#9fb0ac]">Capyngen has three levels of engagement so you can select the level of support your team needs.</p></div><div className={styles.awardBadges}><div className={styles.roundBadge}><span>ENTERPRISE PLANS</span><strong>SEO<br />Retainer</strong><small>Ongoing enterprise plans</small></div><div className={styles.laurelBadge}><span aria-hidden="true">✺</span><strong>SEO<br /><em>Consulting</em></strong></div><div className={styles.squareBadge}><strong className="!text-[14px] max-sm:!text-[11px]">Dedicated<br />SEO</strong><span>RESOURCES / ADDITIONAL CAPACITY</span><div aria-hidden="true">▦ ▤ ▦<br />▤ ▦ ▤</div></div></div></div></div></section>

    <section id="seo-agency" className={styles.financial} aria-labelledby="financial-heading"><div className={`${styles.container} ${styles.financialGrid}`}><div className={styles.teamArt}><Photo src="/seo/3.png" alt="SEO campaign planning, search rankings and website analytics" className={styles.teamPhoto} /><div className={styles.customerCard}><strong>Rank higher in Google search results</strong><p>With our SEO services, your site will get the exposure it needs.</p><div><span aria-hidden="true">★★★★★<small>Weekly &amp; monthly reports</small></span></div></div></div><div className={styles.financialCopy}><p className={styles.orangeEyebrow}>◉ &nbsp; What can we provide as an SEO Agency?</p><h2 id="financial-heading">Implementing an Effective SEO Strategy for Long-Term Business Growth.</h2><p>SEO is no longer a choice. Growing your website traffic is more important than ever. With our SEO services, your site will get the exposure it needs and rank higher in Google search results.</p><ul>{["Global SEO", "Local SEO Services", "National SEO", "Enterprise SEO Services"].map(point => <li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul><Link href="/contact-us" className={styles.darkButton}>Contact our SEO consultants <Arrow /></Link><div className={styles.financeStats}><div><strong>Keyword</strong><span>Positions</span></div><div><strong>Links</strong><span>Acquired</span></div><div><strong>Indexed</strong><span>Pages</span></div></div><p className={styles.smallNote}>Our experts also send out weekly and monthly reports on your keyword positions, links acquired, and indexed pages.</p></div></div></section>

    <section id="seo-investment" className={styles.banking} aria-labelledby="banking-heading">
      <div className={styles.container}>
        <header className={styles.sectionHeader}><p className={styles.eyebrow}>Smartest long-term investment</p><h2 id="banking-heading">Why SEO Is the Smartest Long-Term Investment</h2><p>All companies want more customers, more leads, and more revenue.</p></header>
        <div className={styles.bankingGrid}>
          <article className={styles.bankCard}><span className={styles.blueIcon} aria-hidden="true">◎</span><h3>Always Working</h3><p>SEO is constantly working, no special holiday times, no Sunday and Saturday off, no run-out campaign end date.</p><div className={styles.demoPanel}><h4>The Asset Continues to Yield</h4><p>When you bring your pages to the top page, it continues to attract more and more visitors for months to come. Where a paid campaign works as soon as the spend is over, your rankings through SEO Services will continue for the months to come.</p><ul><li><span aria-hidden="true">✓</span>And this is why businesses that are early adopters of Search Engine Tuning Services usually find themselves spending less on ads down the road.</li><li><span aria-hidden="true">✓</span>The asset continues to yield.</li></ul><Link href="/contact-us" className={styles.demoLink}>Contact us <Arrow /></Link></div></article>
          <article className={styles.peopleBankCard}><Image unoptimized src="/seo/4.png" alt="SEO specialists improving search visibility and attracting customers" fill sizes="(max-width: 700px) 100vw, 33vw" className={styles.image} /><div><span aria-hidden="true">♧</span><h3>Brings In Real Customers</h3><p>Markets to people actively looking for your service.</p></div></article>
          <article className={styles.bankCard}><span className={styles.blueIcon} aria-hidden="true">ϟ</span><h3>Cost-Effective With High ROI</h3><p>The cost of online advertising is lower when you are involved in Search Engine Tuning.</p><div className={styles.demoPanel}><span className={styles.successIcon} aria-hidden="true">✓</span><h4>An Investment Rather Than a Cost</h4><p>Unlike paid advertisements, you don&apos;t pay for every single click but create pages that bring visitors. That means SEO Consulting Services are regarded as an investment rather than a cost!</p><ul><li><span aria-hidden="true">✓</span>Any Professional SEO Agency can demonstrate the situation with clarity: the same traffic at this moment in time that incurs daily cost through PPC can be gained organically once rankings level out.</li></ul><Link href="/contact-us" className={styles.demoLink}>Contact us <Arrow /></Link></div></article>
        </div>
      </div>
    </section>

    <section id="seo-why-choose" className={styles.travel} aria-labelledby="seo-travel-heading"><div className={styles.container}><header className={styles.travelHeader}><p className={styles.eyebrow}>Actual business, not just traffic graphs</p><h2 id="seo-travel-heading">Why Choose Capyngen<br />for SEO Services</h2><div aria-hidden="true"><span />⊙</div></header><div className={styles.travelGrid}><div className={styles.travelCopy}><p className={styles.valuePill}>• &nbsp; 01 Strategy</p><h3>Strategy Built<br />on Data</h3><p>We, as an SEO Company, create search visibility that translates into actual business, not just traffic graphs that appear impressive on reports.</p><Link href="/contact-us" className={styles.blackButton}>Contact us <Arrow /></Link></div><div className={styles.travelVisual}><Photo src="/seo/5.png" alt="SEO tools collage showing technical optimisation, search analytics, global reach and online visibility" className={styles.travelCollage} /><div className={styles.travelCaptions}><div><h3>Full-Spectrum SEO Coverage</h3><p>Technical, On-Page and Off-Page SEO Services</p></div><div><h3>Local to Enterprise Scale</h3><p>Local SEO Services to Enterprise SEO Services</p></div><div><h3>Consulting That Stays Involved</h3><p>Remain engaged long after the work</p></div></div></div></div></div></section>

    <section id="seo-philosophy" className={styles.energy} aria-labelledby="energy-heading"><div className={`${styles.container} ${styles.energyGrid}`}><div className={styles.energyIntro}><p className={styles.greenEyebrow}>Three simple core values</p><h2 id="energy-heading">S.E.O. Philosophy We<br />Follow at Capyngen</h2><p>At Capyngen, we believe in three simple core values with every SEO we undertake:</p><a href="#seo-cta" className={styles.outlineButton}>Increase your ranking <Arrow /></a></div><div className={styles.energyCards}>{philosophy.map((item, index) => <article key={item.title} className={index === 0 ? styles.popularSolution : ""}><Photo src={item.image} alt={item.alt} />{index === 0 && <span className={styles.popularPill}>S.E.O.</span>}<div className={styles.energyCardCopy}><span className={styles.energyIcon}><Icon type={item.icon} /></span><h3>{item.title}</h3><p>{item.text}</p><Link href="/contact-us">Contact us <Arrow /></Link></div></article>)}</div></div></section>

    <section id="seo-why-capyngen" className={styles.impact} aria-labelledby="impact-heading"><div className={styles.container}><div className={styles.impactPanel}><Image unoptimized src="/seo/9.png" alt="" fill sizes="100vw" className={styles.impactBackground} /><div className={styles.impactCopy}><p className={styles.greenEyebrow}>Why Choose Capyngen</p><h2 id="impact-heading">Search Visibility That<br />Translates Into Business</h2><p>Strategy Built on Data. Full-Spectrum SEO Coverage.<br />Local to Enterprise Scale.</p></div><div className={styles.impactStats}>{whyChoose.map(item => <div key={item.value}><Icon type={item.icon} /><strong>{item.value}</strong><span>{item.label}</span></div>)}</div></div></div></section>

    <section id="seo-cta" className={styles.community} aria-labelledby="community-heading"><div className={styles.container}><div className={styles.communityPanel}><Image unoptimized src="/seo/10.png" alt="Search engine optimisation and digital growth dashboard" fill sizes="100vw" className={styles.communityBackground} /><div className={styles.communityCopy}><p className={styles.greenEyebrow}>◉ &nbsp; SEO Solutions</p><h2 id="community-heading">Let your brand<br />be found first</h2><p>Improve your ranking on Google and major search engines using proven, ethical search engine optimisation strategies.</p><Link href="/contact-us" className={styles.whiteButton}>Contact us <Arrow /></Link><div className={styles.communityPeople}><p>Proven, ethical strategies.<span>Search engine optimisation.</span></p></div></div></div></div></section>

    <section id="seo-faq" className={styles.banking} aria-labelledby="seo-faq-heading"><div className={styles.container}><header className={styles.sectionHeader}><p className={styles.eyebrow}>FAQ</p><h2 id="seo-faq-heading">Frequently Asked Questions</h2></header><div className="mx-auto mt-10 max-w-[980px] space-y-3">{faqs.map((faq, index) => <details key={faq.question} className="group rounded-[15px] border border-[#f1f5ef] bg-white p-5 shadow-[0_10px_22px_#263d1906] sm:px-7">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-base leading-[1.5] font-semibold text-[#1c2b24] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#88c99d] [&::-webkit-details-marker]:hidden"><span><span className="mr-2 text-[#28b37c]">{index + 1}.</span>{faq.question}</span><span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#28d393] text-base text-[#10241c] transition-transform group-open:rotate-45">+</span></summary>
      <p className="mt-3 pr-10 text-[13px] leading-[1.75] text-[#8d9f87]">{faq.answer}</p>
    </details>)}</div></div></section>
  </>;
}

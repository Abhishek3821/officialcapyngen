import Image from "next/image";
import Link from "next/link";
import styles from "./sections.module.css";

type IconName = "calendar" | "share" | "board" | "shield" | "notes" | "refresh" | "people" | "growth" | "target" | "spark";
function Icon({ name }: { name: IconName }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{name === "calendar" ? <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4m8-4v4M7 14h3m4 0h3m-10 4h3" /></> : name === "shield" ? <><path d="m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6Z" /><path d="m8 12 3 3 5-6" /></> : name === "board" ? <><rect x="2" y="3" width="20" height="18" rx="3" /><path d="M8 7v10m8-10v10M5 8h0m6 1h2m6 4h0" /></> : name === "notes" ? <><path d="M14 2H5v20h14V7Z" /><path d="M14 2v5h5M8 11h8m-8 4h8m-8 3h5" /></> : name === "refresh" ? <><path d="M21 9a9 9 0 0 0-15-5L3 7m0-5v5h5M3 15a9 9 0 0 0 15 5l3-3m0 5v-5h-5" /></> : name === "people" ? <><circle cx="9" cy="7" r="4" /><path d="M2 22v-3a7 7 0 0 1 14 0v3M17 4a4 4 0 0 1 0 8m2 3a6 6 0 0 1 3 5v2" /></> : name === "growth" ? <><path d="M3 21h18M5 17v-5m6 5V8m6 9V3M3 8l6-5 5 2 7-4" /></> : name === "target" ? <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></> : name === "spark" ? <><path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" /></> : <><circle cx="5" cy="12" r="3" /><circle cx="19" cy="5" r="3" /><circle cx="19" cy="19" r="3" /><path d="m8 11 8-5m-8 7 8 5" /></>}</svg>;
}
function Arrow() { return <span aria-hidden="true">&#8594;</span>; }
function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <div className={`${styles.photo} ${className}`}>{src ? <Image unoptimized src={src} alt={alt} fill sizes="(max-width: 700px) 95vw, 45vw" className={styles.image} /> : null}</div>;
}
const teamFeatures = [
  { title: "Boost Productivity", text: "Eliminate errors and save time by tapping the power of AI solutions.", icon: "growth" as const },
  { title: "Custom AI Development", text: "AI use case design is for startups, enterprises, and everything in between.", icon: "spark" as const },
  { title: "AI-Powered Insights", text: "Foresee the power of data-driven decisions with AI tools.", icon: "board" as const },
  { title: "Cost-Effective Automation", text: "Reduce your Operating costs with AI Software Development.", icon: "refresh" as const },
  { title: "Scalable & Reliable", text: "Use powerful AI technology to give your business a shot in the arm.", icon: "shield" as const },
  { title: "Future-Ready AI", text: "Bring the future of AI into your business and get ahead of the game.", icon: "target" as const },
];
const workflows = [
  { title: "Banking", text: "Accelerate lending and underwriting, improve fraud detection, and leverage agentic AI to review loans more quickly and more securely." },
  { title: "Insurance", text: "Build claims triage automation and document processing, automate policy questions with AI agents, and spot fraud earlier." },
  { title: "Life Sciences and Healthcare", text: "Bring together patient data, automate the coding of medical information, and speed up clinical trials to allow care teams to centre their focus on their patients." },
  { title: "Manufacturing and Consumer Goods", text: "Forecast maintenance with machine data and digital twins, sense demand, and tailor the shopping journey." },
];
const industryIntro = "Industry- specific AI, designed to work for your business, whether you're in banking, insurance, life sciences, or manufacturing.";
const guideText = "AI is not always easy to build. We take you through the process of building AI, from preparing data to deploying the AI application, so you can understand AI application development. Here're the practices that the best AI development company follow to deliver AI software that is scalable and functional.";
const aiServices = [
  { title: "AI Consulting Services", text: "Provide strategic guidance for using AI technologies in your practice.", icon: "people" as const },
  { title: "AI Software Development", text: "Design AI software for startups and enterprises as per demand.", icon: "notes" as const },
  { title: "Artificial Intelligence Applications", text: "Developing new apps with AI capabilities that are designed for specific industries to automate their processes.", icon: "share" as const },
];
const services = [
  { title: "01 Discovery & Requirement Analysis", text: "We learn about your business needs, target audience and goals, then we plan the right AI strategy and roadmap for your industry pain points.", icon: "target" as const },
  { title: "02 Development & Integration", text: "We develop AI software specific to your needs and integrate it into your systems and daily work.", icon: "board" as const },
  { title: "03 Testing & Improvement", text: "Capyngen helps you verify every AI solution for effectiveness, accuracy, and security before they go to real users.", icon: "shield" as const },
  { title: "04 Deployment & Continuous Improvement", text: "We implement scalable AI systems with continuous support and oversee, retrain, and optimise the models for continued success.", icon: "refresh" as const },
];
const reasons = [
  { title: "01 Business-First AI Approach", text: "Technology does not lead the innovation; we begin with your problem.", icon: "target" as const },
  { title: "02 Custom Models, Real Integration", text: "Your data and systems at the core of AI.", icon: "spark" as const },
  { title: "03 Measurable Outcomes, Not Demos", text: "All deployments reported against specific business success measures.", icon: "growth" as const },
];
const faqs = [
  { q: "Q1. What are Artificial Intelligence Services and how can they help my business?", a: "Artificial Intelligence Services allow you to speed up your work, work with large data, and implement intelligent features into your current software. Smart. Our clients want things that make their work smarter. Less time, fewer mistakes, and more intelligent decisions based on their data." },
  { q: "Q2. What makes Capyngen a reliable Artificial Intelligence Development Company?", a: "The business issue drives us, not the technology. We define each project based on tangible results, and we remain engaged during deployment and as models are continuously refined." },
  { q: "Q3. Do you offer custom AI or only ready-made tools?", a: "Custom AI Development: We develop Models Driven by you. All models are created using your data, processes, and core technologies instead of a template that requires you to change." },
  { q: "Q4. What do AI Consulting Services include?", a: "AI Consulting Services help you with use case identification, feasibility analysis, roadmap design, and selecting the right technology. We guide you through determining where AI should fit before investing your budget into development." },
  { q: "Q5. How does AI Integration work with our existing software?", a: "We integrate AI models directly into your existing systems and workflows, whether that involves a CRM, ERP, or an internal platform. AI Integration is designed from the outset to function within your technology stack rather than operating alongside it." },
  { q: "Q6. What are Generative AI Services used for?", a: "Generative AI Services include document generation, summarisation, chatbots, content assistance, and code generation. Wherever your team are working with structured content and text, these are great." },
  { q: "Q7. What do your Machine Learning Services include?", a: "Machine Learning Services include predictive models, classification, anomaly detection, and recommendation systems. We prepare data, train models, validate, and deploy into production." },
  { q: "Q8. Can you build Enterprise AI Solutions at scale?", a: "Yes. Our Enterprise AI Solutions are suitable for organisations managing large volumes of data, multiple systems, and high regulatory standards. We develop solutions with security, scale, and governance at the core." },
  { q: "Q9. What do AI Automation Services typically automate?", a: "What is an AI automation service? AI Automation services typically focus on automation of document processing, data entry, claims triage, invoice processing, customer support routing and reporting. Anything that is repetitive and rule-based can be automated." },
  { q: "Q10. How do I get started with your AI Solutions?", a: "Get in touch via our contact form. We'll arrange a quick discovery call to learn about your problem, determine if we think AI is the right solution and map out an achievable plan to deliver without cost or obligation." },
];

export default function ArtificialIntelligenceSections() {
  return <>
    <section id="ai-team-features" className={styles.teamFeatures} aria-labelledby="ai-team-features-heading"><div className={styles.container}><header className={styles.centerHeading}><p className={styles.eyebrow}>Real business benefits on all contact points</p><h2 id="ai-team-features-heading">Features of Artificial Intelligence <br /><em>Services</em></h2><p>Learn how our revolutionary AI architectures can translate into <br />real business benefits on all contact points.</p></header><div className={styles.featuresLayout}><div className={styles.leftFeatures}>{teamFeatures.slice(0, 3).map(item => <article key={item.title}><span><Icon name={item.icon} /></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div><div className={styles.featurePortrait}><Image unoptimized src="/AI/2.png" alt="Features of Artificial Intelligence Services" fill sizes="(max-width: 600px) 80vw, 32vw" className={styles.cutout} /></div><div className={styles.rightFeatures}>{teamFeatures.slice(3).map(item => <article key={item.title}><span><Icon name={item.icon} /></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></div></section>

    <section id="ai-workflows" className={styles.workflows} aria-labelledby="ai-workflows-heading"><div className={`${styles.container} ${styles.workflowLayout}`}><div className={styles.phoneVisual}><Image unoptimized src="/AI/3.png" alt="Industry Artificial Intelligence Services" fill sizes="(max-width: 700px) 80vw, 42vw" className={styles.phoneImage} /><div className={styles.phoneBadge}><span aria-hidden="true">&#10022;</span><div>Industry-specific AI.<strong>Designed for your business.</strong></div></div></div><div className={styles.workflowCopy}><p className={styles.lightEyebrow}>Industry-specific AI</p><h2 id="ai-workflows-heading">Industry Artificial Intelligence <br />Services We Lead</h2><p>{industryIntro}</p><div className={styles.workflowCards}>{workflows.map((item, i) => <article key={item.title}><span className={styles.cardRule} aria-hidden="true" /><span className={styles.cardNumber}>0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></div></section>

    <section id="ai-consulting" className={styles.consulting} aria-labelledby="ai-consulting-heading"><div className={`${styles.container} ${styles.consultingLayout}`}><div className={styles.consultingVisual}><div className={styles.dots} aria-hidden="true" /><Photo src="" alt="Preparing data for AI development" className={styles.consultingPhotoOne} /><Photo src="" alt="Deploying the AI application" className={styles.consultingPhotoTwo} /><span className={styles.consultingSeal}>PREPARE DATA<span aria-hidden="true">&#8599;</span>DEPLOY AI</span></div><div className={styles.consultingCopy}><p className={styles.coralEyebrow}>AI Development Services</p><h2 id="ai-consulting-heading">A Comprehensive Guide to <br />AI Development Services</h2><p>{guideText}</p><div className={styles.consultingBenefits}><span><Icon name="target" />Scalable AI Software</span><span><Icon name="people" />Functional AI Applications</span></div><Link href="/contact-us" className={styles.coralButton}>Contact Us <Arrow /></Link></div></div></section>

    <section id="ai-enrollment" className={styles.enrollment} aria-labelledby="ai-enrollment-heading"><div className={`${styles.container} ${styles.enrollmentLayout}`}><div className={styles.enrollmentPills}>{aiServices.map(item => <div key={item.title}><span><Icon name={item.icon} /></span><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}</div><div className={styles.enrollmentCopy}><p className={styles.eyebrow}>Bespoke AI capabilities</p><h2 id="ai-enrollment-heading">Our Artificial Intelligence <br /><em>Services</em></h2><p>We design a bespoke set of AI capabilities to address your specific industry needs and technology environment.</p><Link href="/contact-us" className={styles.amberButton}>Contact Us <Arrow /></Link></div></div></section>

    <section id="ai-quality-services" className={styles.services} aria-labelledby="ai-services-heading"><div className={styles.container}><header className={styles.centerHeading}><p className={styles.eyebrow}>From discovery to deployment</p><h2 id="ai-services-heading">Our Artificial Intelligence <br /><em>Services Process</em></h2></header><div className={styles.servicesGrid}>{services.map(item => <article key={item.title}><span className={styles.serviceIcon}><Icon name={item.icon} /></span><h3>{item.title}</h3><p>{item.text}</p><Link href="/contact-us" aria-label={`Contact us about ${item.title.slice(3).toLowerCase()}`}>Contact Us <Arrow /></Link></article>)}</div></div></section>

    <section id="ai-growth" className={styles.growth} aria-labelledby="ai-growth-heading"><div className={`${styles.container} ${styles.growthLayout}`}><div className={styles.growthCopy}><p className={styles.eyebrow}>Business-first AI</p><h2 id="ai-growth-heading">Why Choose Capyngen <br /><em>for AI Solutions</em></h2><div className={styles.growthBenefits}>{reasons.map(item => <article key={item.title}><span><Icon name={item.icon} /></span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div><Link href="/contact-us" className={styles.greenButton}>Contact Us <Arrow /></Link></div><div className={styles.growthVisual}>{null}</div></div></section>

    <section id="ai-faq" className={styles.faq} aria-labelledby="ai-faq-heading"><div className={styles.container}><header className={styles.centerHeading}><p className={styles.eyebrow}>Artificial Intelligence Services</p><h2 id="ai-faq-heading">Frequently Asked <br /><em>Questions</em></h2></header><div className={styles.faqList}>{faqs.map((item, i) => <details key={item.q} open={i === 0}><summary>{item.q}<span aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</div></div></section>
  </>;
}

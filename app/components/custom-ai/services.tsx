import Image from "next/image";

type Step ={ number: string; title: string; description: string };

// Shared with the e-commerce design page.
export function StepsSection({ id, headingId, eyebrow, heading, intro, items }: { id: string; headingId: string; eyebrow: string; heading: string; intro?: string; items: Step[] }) {
  return (
    <section id={id} aria-labelledby={headingId} className="bg-[#d3e5f0] text-[#15395f]">
      <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 lg:min-h-[590px] lg:px-12 lg:py-20">
        <p className="text-[11px] font-bold tracking-[.2em] text-[#2b7bc1] uppercase">{eyebrow}</p>
        <h2 id={headingId} className="mt-2 text-[clamp(42px,4.5vw,68px)] leading-none font-semibold tracking-[-.06em]">{heading}</h2>
        {intro && <p className="mt-3 text-base text-[#6b8094]">{intro}</p>}
        <div className="relative mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          <div aria-hidden="true" className="absolute top-[42px] right-[10%] left-[10%] hidden h-px bg-[#9cc8ed] lg:block" />
          {items.map((step, index) => <article key={step.number} className="relative z-10"><div className="flex items-center gap-4"><span className="flex size-[84px] shrink-0 items-center justify-center rounded-full bg-[#207ccd] text-2xl font-semibold text-white shadow-[0_9px_22px_#176bbb35]">{step.number}</span>{index < items.length - 1 && <span aria-hidden="true" className="hidden text-3xl text-[#247ccc] lg:block">→</span>}</div><h3 className="mt-7 max-w-[245px] text-xl leading-tight font-semibold tracking-[-.03em]">{step.title}</h3><p className="mt-3 max-w-[250px] text-sm leading-[1.65] text-[#6c8094]">{step.description}</p></article>)}
        </div>
      </div>
    </section>
  );
}

const challenges = [
  { number: "01", title: "Data Silos", description: "Clean, low-code solutions with applications for AI.", image: "/CUSTOM AI SOLUTIONS/updates/data-silos.webp" },
  { number: "02", title: "Manual Tasks", description: "Semantic algorithms that interpret data like human language.", image: "/CUSTOM AI SOLUTIONS/updates/manual-tasks.webp" },
  { number: "03", title: "Security Concerns", description: "Must-have predictive analytics that avert needs before they emerge.", image: "/CUSTOM AI SOLUTIONS/updates/security-concerns.webp" },
  { number: "04", title: "Scalability challenges", description: "Rapidly deploy AI-powered enterprise applications with our custom AI solutions.", image: "/CUSTOM AI SOLUTIONS/updates/scalability-challenges.webp" },
];

export function AiReimagined() {
  return (
    <section id="ai-reimagined" aria-labelledby="ai-reimagined-heading" className="relative overflow-hidden bg-[#d3e5f0] text-[#12345c]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-10">
        <header className="max-w-[740px]">
          <p className="text-[11px] font-bold tracking-[.2em] text-[#2777bd] uppercase">Custom AI App Development</p>
          <h2 id="ai-reimagined-heading" className="mt-3 text-[clamp(32px,3.6vw,48px)] leading-[1.1] font-semibold tracking-[-.045em]">Custom AI App Development, <span className="text-[#1267ba]">Reimagined</span></h2>
          <p className="mt-4 max-w-[640px] text-base leading-[1.7] text-[#49627b]">What sets our custom AI software development apart: we start from the problem that slows you down, then build the AI that removes it.</p>
        </header>

          <aside className="grid grid-cols-[88px_minmax(0,1fr)] items-center gap-4 overflow-hidden rounded-[22px] bg-[#073d79] p-4 text-white shadow-[0_12px_32px_#0a356020] sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-5 sm:p-5">
            <Image src="/CUSTOM AI SOLUTIONS/04.png" alt="Connected AI applications, business analytics and cloud infrastructure" width={1086} height={1448} sizes="(max-width: 639px) 88px, 120px" className="block h-auto w-full rounded-xl" />
            <div className="min-w-0">
              <p className="text-lg leading-[1.3] font-medium">Four blockers. One custom AI answer.</p>
              <dl className="mt-4 grid grid-cols-2 divide-x divide-white/15 border-t border-white/15 pt-4">
                <div className="pr-4"><dt className="text-xs text-white/65">Problems solved</dt><dd className="mt-1 text-3xl font-semibold tracking-[-.05em]">04</dd></div>
                <div className="pl-4"><dt className="text-xs text-white/65">Approach</dt><dd className="mt-1 text-sm leading-snug font-medium">Problem first,<br />model second</dd></div>
              </dl>
            </div>
          </aside>
        </div>

        <ol className="mt-8 grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {challenges.map((step) => (
            <li key={step.number} className="group relative grid grid-cols-[80px_minmax(0,1fr)] items-start gap-4 overflow-hidden rounded-[20px] border border-[#dce8f3] bg-white p-4 shadow-[0_8px_24px_#165da908] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_#165da91f] motion-reduce:transition-none motion-reduce:hover:translate-y-0 xl:grid-cols-[72px_minmax(0,1fr)] xl:gap-3">
              <div className="w-full overflow-hidden rounded-xl">
                <Image src={step.image} alt={step.title} width={1024} height={1536} sizes="(max-width: 1279px) 80px, 72px" className="block h-auto w-full" />
              </div>
              <div className="min-w-0 py-1">
                <span className="text-xs font-bold tracking-[.12em] text-[#2671b6]">{step.number}</span>
                <h3 className="mt-2 text-lg leading-tight font-semibold tracking-[-.025em]">{step.title}</h3>
                <p className="mt-2 text-sm leading-[1.6] text-[#49627b]">{step.description}</p>
              </div>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-[#1267ba] to-[#45a7ec] transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const services = [
  { number: "01", title: "AI Opportunity Mapping", description: "We audit your process to discover where AI solutions can save you time, money, and even bring in revenue using your own data.", type: "bars" },
  { number: "02", title: "Custom AI Strategy & Architecture", description: "A plan that guides your AI project and maps how it is tied to your business goals, constraints, and a reasonable budget.", type: "target" },
  { number: "03", title: "Intelligent Process Automation", description: "We automate repetitive manual tasks with our AI development services in Gurugram, so that your team has more bandwidth for the important choices.", type: "gear" },
  { number: "04", title: "Enterprise AI Solutions & Support", description: "AI development partner. We integrate the solution into your stack and support it as you grow.", type: "building" },
];

export function AiServices() {
  return (
    <section id="ai-services" aria-labelledby="ai-services-heading" className="bg-white text-[#15395f]">
      <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 lg:min-h-[650px] lg:px-12 lg:py-20">
        <p className="text-[11px] font-bold tracking-[.2em] text-[#2b7bc1] uppercase">Capability, not just code</p>
        <h2 id="ai-services-heading" className="mt-2 text-[clamp(42px,4.5vw,68px)] leading-none font-semibold tracking-[-.06em]">Our Role as a Custom AI Services Provider</h2>
        <p className="mt-3 text-base text-[#6b8094]">We are a top custom AI solutions company in India; we deliver capability, not just code. Here&apos;s what that means.</p>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3 xl:gap-5">
          {services.map((service, index) => <article key={service.number} className="overflow-hidden rounded-[18px] border border-[#dbe7f2] bg-white shadow-[0_13px_35px_#155da70c]"><div className="relative aspect-[3/2] bg-[#edf4ff]"><Image src={`/CUSTOM AI SOLUTIONS/0${index + 5}.png`} alt={service.title} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw" className="object-contain" /></div><div className="p-6"><span className="text-xs font-bold text-[#297cc1]">{service.number}</span><h3 className="mt-3 text-xl leading-tight font-semibold tracking-[-.03em]">{service.title}</h3><p className="mt-3 text-sm leading-[1.65] text-[#49627b]">{service.description}</p></div></article>)}
        </div>
      </div>
    </section>
  );
}

const benefits = [
  { icon: "▥", value: "01", label: "AI Applications Made for You:", description: "Uniquely tailored to your business and your needs." },
  { icon: "≋", value: "02", label: "Easier Processes:", description: "Reduces tasks that you need to do again and again and decreases the time required for each." },
  { icon: "◴", value: "03", label: "Better Predictions:", description: "Equips you to make better-informed, data-driven decisions." },
  { icon: "♧", value: "04", label: "AI That Grows With You:", description: "Scalable solutions that grow with your business." },
  { icon: "◇", value: "05", label: "Always Getting Better:", description: "We continue to support and update your AI tools so they keep performing well." },
  { icon: "▥", value: "06", label: "Happy Customers:", description: "Use AI to bring more humanity to your business and boost customer service." },
];

export function AiResults() {
  return (
    <section id="ai-results" aria-labelledby="ai-results-heading" className="bg-[#d3e5f0] text-[#15395f]">
      <div className="mx-auto max-w-[1500px] px-5 py-16 sm:px-8 lg:min-h-[540px] lg:px-12 lg:py-20">
        <p className="text-[11px] font-bold tracking-[.2em] text-[#2b7bc1] uppercase">AI Software Development Services</p>
        <h2 id="ai-results-heading" className="mt-2 text-[clamp(42px,4.5vw,68px)] leading-none font-semibold tracking-[-.06em]">What&apos;s Great About Our AI Software Development Services</h2>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item) => <article key={item.value} className="min-h-[205px] rounded-[18px] border border-[#dce8f3] bg-white p-6 shadow-[0_12px_32px_#165da90a]"><div className="flex items-start gap-3 text-[#1c70c1]"><span aria-hidden="true" className="text-3xl leading-none">{item.icon}</span><span className="text-[clamp(31px,3vw,47px)] leading-none font-semibold tracking-[-.06em]">{item.value}</span></div><h3 className="mt-6 text-base font-semibold">{item.label}</h3><p className="mt-2 text-sm leading-[1.5] text-[#6e8194]">{item.description}</p></article>)}
        </div>
      </div>
    </section>
  );
}

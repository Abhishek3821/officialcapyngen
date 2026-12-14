import Image from "next/image";
import styles from "./features.module.css";

const features = [
  {
    title: "Real-time analytics",
    description: "Make decisions with live data, not last month's reports.",
    icon: "analytics",
  },
  {
    title: "AI-Powered Solutions",
    description: "Automate processes, improve efficiency, and unlock new business opportunities with intelligent AI technology.",
    icon: "reports",
  },
  {
    title: "Mobile-first platforms",
    description: "Your business should work wherever your customers are, built by a Top IT Company Software team.",
    icon: "mobile",
  },
  {
    title: "Security by design",
    description: "Every solution from this Best IT Services Provider is built with protection at its core, not added later.",
    icon: "security",
  },
] as const;

function FeatureIcon({ type }: { type: (typeof features)[number]["icon"] }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e1efff] text-[#176bca] lg:size-12">
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {type === "analytics" && <><path d="M6 17v-5M12 17V8M18 17V5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /><path d="M4 20h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>}
        {type === "reports" && <><path d="M7 6h10v13H7z" fill="currentColor" fillOpacity=".2" /><path d="m8 15 8-8 2 2-8 8-3 1 1-3Z" fill="currentColor" /><path d="M7 5h6M7 20h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>}
        {type === "mobile" && <><rect x="7" y="3" width="11" height="18" rx="2.5" fill="currentColor" /><path d="M11 6h3M11 17h3" stroke="#fffdf6" strokeWidth="1.5" strokeLinecap="round" /></>}
        {type === "security" && <><path d="m12 3 7 3v6c0 4-4 7-7 9-3-2-7-5-7-9V6l7-3Z" fill="currentColor" /><path d="m9 12 2 2 4-4" stroke="#fffdf6" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></>}
      </svg>
    </span>
  );
}

function FeatureCard({ feature }: { feature: (typeof features)[number] }) {
  return (
    <article className="flex min-h-[185px] flex-col justify-between gap-8 rounded-[20px] bg-linear-to-br from-white/85 to-white/60 p-5 shadow-[0_8px_28px_-16px_rgba(36,91,159,.24)] ring-1 ring-white/60 sm:p-6 lg:min-h-[240px] lg:rounded-[24px] lg:p-7">
      <FeatureIcon type={feature.icon} />
      <p className="max-w-[290px] text-sm leading-[1.5] tracking-[-0.02em] text-[#48617e] lg:text-base">
        <span className="font-medium text-[#123359]">{feature.title}</span> — {feature.description}
      </p>
    </article>
  );
}

export default function Features() {
  return (
    <section id="services" aria-labelledby="features-heading" className={`${styles.section} px-5 py-12 sm:px-7 sm:py-14 lg:px-12 lg:py-16`}>
      <div className="mx-auto max-w-[1344px]">
        <div className="mx-auto max-w-[860px] text-center">
          <h2 id="features-heading" className="text-[clamp(28px,3.5vw,48px)] leading-[1.18] font-normal tracking-[-0.045em] text-[#102f55]">
            Build Smarter, Grow Faster with Capyngen – Best IT Company in India
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-sm leading-[1.5] text-[#48617e] lg:text-base">
            We build solutions that fit, scale, and perform — which is why businesses searching for a Top IT company in India choose us.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-12 md:grid-cols-3 lg:gap-5">
          <div className="grid gap-4 lg:gap-5">
            <FeatureCard feature={features[0]} />
            <FeatureCard feature={features[1]} />
          </div>

          <div className="relative min-h-[360px] sm:row-span-2 md:row-span-1">
            <Image
              src="/home/07.png"
              alt="Digital business solutions and AI technology"
              fill
              unoptimized
              sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, 33vw"
              className={`${styles.graphic} object-cover object-center`}
            />
          </div>

          <div className="grid gap-4 lg:gap-5">
            <FeatureCard feature={features[2]} />
            <FeatureCard feature={features[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}

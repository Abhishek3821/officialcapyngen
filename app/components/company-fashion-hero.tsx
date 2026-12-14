"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const looks = [
  { src: "/ABOUT%20US/hero/about-office-team.webp", alt: "Capyngen team member presenting a tablet dashboard to colleagues" },
  { src: "/ABOUT%20US/hero/about-tech-lab.webp", alt: "Capyngen engineer working in the technology lab" },
  { src: "/ABOUT%20US/hero/about-leadership.webp", alt: "Capyngen leadership team in the office" },
  { src: "/ABOUT%20US/hero/about-whiteboard.webp", alt: "Capyngen team planning on a glass whiteboard" },
  { src: "/ABOUT%20US/hero/about-client-meeting.webp", alt: "Capyngen consultant in a client meeting" },
];

const cardLayout = [
  "hidden md:block h-[54%]",
  "h-[70%]",
  "h-full",
  "h-[72%]",
  "hidden md:block h-[52%]",
];

export default function CompanyFashionHero() {
  const [activeLook, setActiveLook] = useState(0);
  const visibleLooks = looks.map((_, index) => looks[(index + activeLook) % looks.length]);

  return (
    <section aria-labelledby="company-fashion-title" className="overflow-hidden bg-[#fffefa] text-[#161a1c]">
      <div className="relative mx-auto flex min-h-[680px] max-w-[1550px] flex-col px-5 pt-8 pb-7 sm:px-9 lg:h-[calc(100svh_-_var(--site-header-height))] lg:min-h-[620px] lg:px-14 lg:pt-7">
        <div aria-hidden="true" className="absolute top-9 left-[13%] text-4xl leading-none text-[#299ecc] lg:top-6 lg:left-[18%]">✧</div>
        <div aria-hidden="true" className="absolute top-24 right-[14%] text-3xl leading-none text-[#299ecc] lg:top-20 lg:right-[19%]">✧</div>

        <div className="relative z-10 mx-auto max-w-[1000px] text-center">
          <p className="mb-2 text-[10px] font-semibold tracking-[.28em] text-[#299ecc] uppercase sm:text-xs">Capyngen / About Us</p>
          <h1 id="company-fashion-title" className="text-[clamp(38px,4.4vw,72px)] leading-[.97] font-bold tracking-[-.065em]">
            About Capyngen <br />Private Limited
          </h1>
        </div>

        <div className="relative mx-auto mt-7 grid h-[300px] w-full max-w-[1440px] grid-cols-[1fr_1.45fr_1fr] items-center gap-3 sm:h-[400px] sm:gap-4 md:grid-cols-[1fr_1fr_1.45fr_1fr_1fr] lg:mt-5 lg:h-auto lg:min-h-[300px] lg:flex-1 lg:gap-5">
          <p aria-hidden="true" className="absolute -top-2 right-[2%] hidden max-w-[150px] text-[9px] leading-[1.25] font-bold tracking-[.04em] text-[#1d2b32] uppercase xl:block">
            Software products, SaaS platforms &amp; enterprise applications
          </p>
          {visibleLooks.map((look, index) => (
            <figure
              key={look.src}
              className={`relative w-full overflow-hidden rounded-xl bg-[#e8eef0] shadow-[0_18px_40px_-18px_rgba(22,26,28,.45)] ring-1 ring-black/5 transition-[height] duration-500 ${cardLayout[index]}`}
            >
              <Image
                unoptimized
                src={look.src}
                alt={look.alt}
                fill
                priority={index === 2}
                sizes={index === 2 ? "(max-width: 767px) 50vw, 32vw" : "(max-width: 767px) 25vw, 18vw"}
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.04]"
              />
            </figure>
          ))}
        </div>

        <div className="relative z-10 mt-5 grid items-end gap-5 sm:grid-cols-[1fr_auto_1fr] lg:mt-2">
          <div className="flex items-start gap-3 sm:justify-self-start">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#299ecc] text-[11px] font-bold text-white">{activeLook + 1}</span>
            <div>
              <p className="max-w-[160px] text-xs leading-[1.25] font-semibold sm:text-sm">Practical, scalable and reliable technology.</p>
              <div className="mt-3 flex gap-1.5" aria-label={`Image ${activeLook + 1} of ${looks.length}`}>
                {looks.map((_, index) => <span key={index} className={`h-[2px] w-7 ${index === activeLook ? "bg-[#24313a]" : "bg-[#cbd7da]"}`} />)}
              </div>
            </div>
          </div>

          <Link href="#about-company" className="hidden items-center gap-2 rounded-full border border-[#d9e0e2] bg-white px-4 py-2 text-[11px] font-medium transition-colors hover:border-[#299ecc] hover:text-[#177da7] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#299ecc] sm:inline-flex">
            <span aria-hidden="true" className="flex h-4 w-2.5 items-center justify-center rounded-full border border-current text-[9px]">↓</span>Scroll for More
          </Link>

          <div className="flex items-center justify-between gap-4 sm:justify-self-end">
            <div className="max-w-[190px] text-[10px] leading-[1.4] text-[#65717a] sm:text-[11px]">
              <p>IT technology &amp; digital solutions company</p>
              <p className="mt-1 font-semibold text-[#1d2b32]">Capyngen Private Limited</p>
            </div>
            <button type="button" onClick={() => setActiveLook((current) => (current + 1) % looks.length)} aria-label="Show next image" className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#d9e0e2] bg-white text-lg transition-colors hover:border-[#299ecc] hover:bg-[#e8f6fb] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#299ecc]">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}

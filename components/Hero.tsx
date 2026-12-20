"use client";

import Image from "next/image";
import { ContactButton, FadeIn, Magnet, OutlineButton } from "@/components/primitives";
import { HERO, NAV, PROFILE } from "@/lib/content";

export function Hero() {
  const heading = `${HERO.greeting} ${PROFILE.first}`;
  // Tuned so a typical name fills the row; longer names shrink on their own.
  const headingSize = `clamp(2.25rem, ${Math.min(17, 200 / heading.length).toFixed(2)}vw, 18rem)`;

  return (
    <section id="home" className="relative flex h-[100svh] min-h-[620px] flex-col overflow-x-clip">
      {/* Soft red glow behind the portrait */}
      <div
        aria-hidden
        data-build="pop"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(45%_42%_at_50%_68%,rgb(232_34_28/0.2),transparent_70%)]"
      />

      {/* Navbar */}
      <FadeIn y={-20} className="relative z-20">
        <nav data-build="type" aria-label="Primary" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-5 pt-5 sm:justify-between sm:gap-x-4 sm:px-6 sm:pt-6 md:px-10 md:pt-8">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="text-[11px] font-medium uppercase tracking-wider text-ink transition-opacity duration-200 hover:opacity-70 sm:text-xs md:text-base lg:text-[1.25rem]"
            >
              {n.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Giant gradient heading, behind the portrait */}
      <FadeIn delay={0.15} y={40} className="relative z-0">
        <div className="mt-6 w-full overflow-hidden sm:mt-4 md:-mt-1">
          <h1
            data-build="wipe"
            className="hero-heading w-full whitespace-nowrap pb-[0.1em] pt-[0.06em] text-center font-display uppercase leading-[0.95] tracking-[-0.02em]"
            style={{ fontSize: headingSize }}
          >
            {heading}
          </h1>
        </div>
      </FadeIn>

      {/* Portrait: centered on phones, resting on the bottom bar on larger screens */}
      <div
        data-build="pop"
        className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[278px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[357px] sm:translate-y-0 md:w-[437px] lg:w-[504px]"
      >
        <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
          <div className="relative aspect-[1920/2160] max-h-[72svh] w-full sm:max-h-[84svh]">
            <Image
              src={PROFILE.portrait}
              alt={PROFILE.portraitAlt}
              fill
              priority
              sizes="(min-width: 1024px) 504px, (min-width: 768px) 437px, (min-width: 640px) 357px, 278px"
              className="fade-bottom select-none object-contain object-bottom"
              draggable={false}
            />
          </div>
        </Magnet>
      </div>

      {/* Bottom bar: tagline + contact */}
      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p data-build="type" className="max-w-[170px] text-[clamp(0.75rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-ink sm:max-w-[220px] md:max-w-[260px]">
            {HERO.tagline}
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20} className="shrink-0">
          <div data-build="pop" className="flex flex-col items-end gap-2 sm:flex-row sm:items-center sm:gap-3">
            <OutlineButton href={PROFILE.cv} download>
              {HERO.cvLabel}
            </OutlineButton>
            <ContactButton href={HERO.ctaHref}>{HERO.ctaLabel}</ContactButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

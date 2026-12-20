import { AnimatedText, ContactButton, FadeIn, OutlineButton, SectionHeading } from "@/components/primitives";
import { ABOUT, PROFILE, PROPS } from "@/lib/content";

const CORNERS: Record<string, string> = {
  tl: "left-[1%] top-[5%] sm:left-[2%] md:left-[4%]",
  bl: "bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]",
  tr: "right-[1%] top-[5%] sm:right-[2%] md:right-[4%]",
  br: "bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]",
};

export function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen scroll-mt-10 flex-col items-center justify-center overflow-x-clip px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Glossy code glyphs in the corners */}
      {PROPS.map((p, i) => (
        <div key={i} data-build="pop" className={`pointer-events-none absolute select-none ${CORNERS[p.corner]}`}>
          <FadeIn x={p.corner === "tl" || p.corner === "bl" ? -80 : 80} y={0} delay={0.1 + i * 0.06} duration={0.9}>
            <span
              className="hero-heading block font-display text-[clamp(56px,9vw,140px)] leading-none tracking-tight opacity-80 [filter:drop-shadow(0_10px_20px_rgb(176_23_33/0.22))] md:opacity-100"
              style={{ rotate: `${p.rotate}deg` }}
            >
              {p.glyph}
            </span>
          </FadeIn>
        </div>
      ))}

      <FadeIn y={40} className="relative z-10 w-full">
        <SectionHeading>{ABOUT.heading}</SectionHeading>
      </FadeIn>

      <div className="relative z-10 mt-10 flex flex-col items-center gap-16 sm:mt-14 sm:gap-20 md:mt-16 md:gap-24">
        <AnimatedText
          text={ABOUT.paragraph}
          className="max-w-[560px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-ink"
        />
        <FadeIn y={20} delay={0.1}>
          <div data-build="pop" className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <ContactButton href={`mailto:${PROFILE.email}`}>{ABOUT.ctaLabel}</ContactButton>
            <OutlineButton href={PROFILE.cv} download>
              Download CV
            </OutlineButton>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

import { FadeIn, SectionIntro } from "@/components/primitives";
import { JOURNEY, JOURNEY_INTRO } from "@/lib/content";

export function Journey() {
  return (
    <section id="journey" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
        <SectionIntro
          index="06"
          label="Journey"
          title={
            <>
              From Delhi <em className="italic text-rust">to production.</em>
            </>
          }
          intro={JOURNEY_INTRO}
        />

        <ol className="mt-12 border-t border-line">
          {JOURNEY.map((j, i) => (
            <li key={j.title}>
              <FadeIn delay={i * 0.05}>
                <div className="grid gap-2 border-b border-line py-6 sm:grid-cols-[140px_1fr] sm:gap-8">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-rust sm:pt-2">{j.when}</span>
                  <div>
                    <h3 className="font-display text-2xl leading-tight text-ink">{j.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{j.text}</p>
                  </div>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

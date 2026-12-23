import { FadeIn, SectionIntro } from "@/components/primitives";
import { BACKGROUND } from "@/lib/content";

export function Background() {
  return (
    <section id="background" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8 sm:py-16 md:py-20">
        <SectionIntro label={BACKGROUND.label} title={BACKGROUND.title} />

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <FadeIn>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-faint">{BACKGROUND.journeyLabel}</h3>
            </FadeIn>
            <ol className="mt-4 border-t border-line">
              {BACKGROUND.journey.map((j) => (
                <li key={j.title}>
                  <FadeIn>
                    <div className="grid gap-1 border-b border-line py-5 sm:grid-cols-[92px_1fr] sm:gap-6">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent sm:pt-1.5">
                        {j.when}
                      </span>
                      <div>
                        <h4 className="font-display text-xl leading-tight text-ink">{j.title}</h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">{j.text}</p>
                      </div>
                    </div>
                  </FadeIn>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <FadeIn>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-faint">{BACKGROUND.skillsLabel}</h3>
            </FadeIn>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {BACKGROUND.skillGroups.map((g) => (
                <FadeIn key={g.title}>
                  <div className="grid gap-1 py-3.5 sm:grid-cols-[130px_1fr] sm:gap-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.16em] text-accent sm:pt-0.5">{g.title}</dt>
                    <dd className="text-sm leading-relaxed text-muted">{g.items.join(" · ")}</dd>
                  </div>
                </FadeIn>
              ))}
            </dl>
          </div>
        </div>

      </div>
    </section>
  );
}

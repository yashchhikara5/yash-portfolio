import { ArrowUpRight } from "lucide-react";
import { FadeIn, SectionIntro } from "@/components/primitives";
import { BACKGROUND } from "@/lib/content";

export function Background() {
  return (
    <section id="background" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
        <SectionIntro label={BACKGROUND.label} title={BACKGROUND.title} intro={BACKGROUND.intro} />

        <div className="mt-12 grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <FadeIn>
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-faint">{BACKGROUND.journeyLabel}</h3>
            </FadeIn>
            <ol className="mt-4 border-t border-line">
              {BACKGROUND.journey.map((j, i) => (
                <li key={j.title}>
                  <FadeIn delay={i * 0.05}>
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
            <div className="mt-4 space-y-7">
              {BACKGROUND.skillGroups.map((g, i) => (
                <FadeIn key={g.title} delay={0.04 * (i % 3)}>
                  <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{g.title}</h4>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {g.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-card px-2.5 py-1 text-xs leading-none text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 sm:gap-14">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{BACKGROUND.educationLabel}</p>
            <p className="mt-3 font-display text-2xl leading-tight text-ink">{BACKGROUND.education.degree}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{BACKGROUND.education.school}</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-faint">
              {BACKGROUND.education.year} · {BACKGROUND.education.detail}
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{BACKGROUND.certsLabel}</p>
            <ul className="mt-3 space-y-3">
              {BACKGROUND.certifications.map((c) => (
                <li key={c.title}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-start gap-2 text-sm font-medium text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  >
                    <span>
                      {c.title} <span className="font-normal text-muted">· {c.issuer} {c.year}</span>
                    </span>
                    <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-faint transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  </a>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

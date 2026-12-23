import { ArrowUpRight } from "lucide-react";
import { FadeIn, SectionIntro } from "@/components/primitives";
import { BACKGROUND, SKILL_GROUPS } from "@/lib/content";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
        <SectionIntro
          index="05"
          label="Toolkit"
          title={
            <>
              Tools I use <em className="italic text-rust">to keep systems calm.</em>
            </>
          }
          intro="Everything here comes from my work on the Cappitech platform or from personal projects."
        />

        <div className="mt-12 grid gap-x-14 gap-y-9 sm:grid-cols-2">
          {SKILL_GROUPS.map((g, i) => (
            <FadeIn key={g.title} delay={0.05 * (i % 2)}>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-rust">{g.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">{g.items.join(" · ")}</p>
            </FadeIn>
          ))}
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 sm:gap-14">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">Education</p>
            <p className="mt-3 font-display text-2xl leading-tight text-ink">{BACKGROUND.education.degree}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{BACKGROUND.education.school}</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-faint">
              {BACKGROUND.education.year} · {BACKGROUND.education.detail}
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">Certifications</p>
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
                      {c.title}{" "}
                      <span className="font-normal text-muted">
                        · {c.issuer} {c.year}
                      </span>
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

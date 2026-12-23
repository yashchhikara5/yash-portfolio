import { FadeIn, SectionIntro } from "@/components/primitives";
import { EXPERIENCE } from "@/lib/content";

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
        <SectionIntro
          index="01"
          label="Experience"
          title={
            <>
              One team. <em className="italic text-rust">Three stories from production.</em>
            </>
          }
          intro={EXPERIENCE.intro}
        />

        <FadeIn className="mt-12">
          <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">{EXPERIENCE.role}</h3>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{EXPERIENCE.period}</span>
            </div>
            <p className="mt-2 text-base font-medium text-ink">
              {EXPERIENCE.company} · {EXPERIENCE.location}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{EXPERIENCE.summary}</p>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-faint">
              {EXPERIENCE.stack.join(" · ")}
            </p>
          </div>
        </FadeIn>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {EXPERIENCE.stories.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-rust">{s.n}</p>
                <h3 className="mt-3 font-display text-2xl leading-tight text-ink">{s.title}</h3>
                <dl className="mt-5 space-y-4">
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.14em] text-faint">The problem</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{s.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.14em] text-faint">What I did</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{s.work}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.14em] text-faint">The result</dt>
                    <dd className="mt-1 text-sm font-medium leading-relaxed text-ink">{s.result}</dd>
                  </div>
                </dl>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="mt-16">
          <FadeIn>
            <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">And the rest of the job</h3>
          </FadeIn>
          <ul className="mt-6 border-t border-line">
            {EXPERIENCE.more.map((m) => (
              <li key={m.label}>
                <FadeIn>
                  <div className="grid gap-2 border-b border-line py-5 sm:grid-cols-[140px_1fr] sm:gap-8">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-rust">{m.label}</span>
                    <p className="text-sm leading-relaxed text-muted sm:text-base">{m.text}</p>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>

        <FadeIn className="mt-14">
          <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-rust">Before S&amp;P</p>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display text-2xl leading-tight text-ink">{EXPERIENCE.earlier.role}</h3>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{EXPERIENCE.earlier.period}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-ink">{EXPERIENCE.earlier.company}</p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{EXPERIENCE.earlier.text}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

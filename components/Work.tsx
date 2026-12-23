import { LockDiagram, PipelineDiagram, SpeedDiagram } from "@/components/art";
import { FadeIn, SectionIntro } from "@/components/primitives";
import { WORK } from "@/lib/content";

const DIAGRAMS = [SpeedDiagram, LockDiagram, PipelineDiagram];

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
        <SectionIntro
          label={WORK.label}
          title={
            <>
              Three problems from <em className="italic text-accent">my day job.</em>
            </>
          }
          intro={WORK.intro}
        />

        <FadeIn className="mt-12">
          <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">{WORK.role}</h3>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{WORK.period}</span>
            </div>
            <p className="mt-2 text-base font-medium text-ink">
              {WORK.company} · {WORK.location}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{WORK.summary}</p>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-faint">
              {WORK.stack.join(" · ")}
            </p>
          </div>
        </FadeIn>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {WORK.stories.map((s, i) => {
            const Diagram = DIAGRAMS[i] ?? SpeedDiagram;
            return (
              <FadeIn key={s.title} delay={i * 0.08} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card">
                  <div className="h-52 border-b border-line bg-[#e7efe8]">
                    <Diagram />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{s.n}</p>
                    <h3 className="mt-2 font-display text-2xl leading-tight text-ink">{s.title}</h3>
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
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>

        <div className="mt-16">
          <FadeIn>
            <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">{WORK.moreLabel}</h3>
          </FadeIn>
          <ul className="mt-6 grid gap-x-12 border-t border-line sm:grid-cols-2">
            {WORK.more.map((m) => (
              <li key={m.label} className="border-b border-line">
                <FadeIn>
                  <div className="py-5">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{m.label}</span>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{m.text}</p>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>

        <FadeIn className="mt-14">
          <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{WORK.earlierLabel}</p>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display text-2xl leading-tight text-ink">{WORK.earlier.role}</h3>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{WORK.earlier.period}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-ink">{WORK.earlier.company}</p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{WORK.earlier.text}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

import { LockDiagram, PipelineDiagram, SpeedDiagram } from "@/components/art";
import { FadeIn, SectionIntro } from "@/components/primitives";
import { WORK } from "@/lib/content";

const DIAGRAMS = [SpeedDiagram, LockDiagram, PipelineDiagram];

export function Work() {
  return (
    <section id="work" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8 sm:py-16 md:py-20">
        <SectionIntro
          label={WORK.label}
          title={
            <>
              Three problems from <em className="italic text-accent">my day job.</em>
            </>
          }
        />

        <FadeIn className="mt-10">
          <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="font-display text-2xl leading-tight text-ink sm:text-3xl">{WORK.role}</h3>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{WORK.period}</span>
            </div>
            <p className="mt-2 text-base font-medium text-ink">
              {WORK.company} · {WORK.location}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{WORK.summary}</p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{WORK.platform}</p>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-faint">
              {WORK.stack.join(" · ")}
            </p>
          </div>
        </FadeIn>


        {/* Ownership map. */}
        <div className="mt-12">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{WORK.scopeLabel}</p>
            <h3 className="mt-3 font-display text-2xl leading-tight text-ink sm:text-3xl">{WORK.scopeTitle}</h3>
          </FadeIn>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {WORK.scope.map((s) => (
              <li key={s.area} className="h-full">
                <FadeIn className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-xl leading-tight text-ink">{s.area}</h4>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                          s.status === "Owned" ? "bg-accent text-bg" : "border border-line text-muted"
                        }`}
                      >
                        {s.status}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{s.detail}</p>
                  </article>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>

        {/* Case studies: one full loop each. */}
        <div className="mt-12 space-y-6">
          {WORK.stories.map((s, i) => {
            const Diagram = DIAGRAMS[i] ?? SpeedDiagram;
            return (
              <FadeIn key={s.title}>
                <article className="overflow-hidden rounded-2xl border border-line bg-card">
                  <div className="grid lg:grid-cols-[300px_1fr]">
                    <div className="flex flex-col border-b border-line bg-[#e7efe8] p-6 lg:border-b-0 lg:border-r">
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                        {s.n} · {s.area}
                      </p>
                      <h3 className="mt-2 font-display text-3xl leading-[1.05] text-ink">{s.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{s.ownership}</p>
                      <div className="mt-6 min-h-48 rounded-xl border border-line bg-bg/50">
                        <Diagram />
                      </div>
                    </div>
                    <dl className="space-y-5 p-6 sm:p-8">
                      {s.blocks.map((b, bi) => (
                        <div
                          key={b.label}
                          className={bi === s.blocks.length - 1 ? "border-t border-line pt-5" : ""}
                        >
                          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{b.label}</dt>
                          <dd
                            className={`mt-1.5 text-sm leading-relaxed sm:text-base ${
                              bi === s.blocks.length - 1 ? "font-medium text-ink" : "text-muted"
                            }`}
                          >
                            {b.text}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>

      </div>
    </section>
  );
}

import { FadeIn, SectionIntro } from "@/components/primitives";
import { APPROACH } from "@/lib/content";

export function HowIWork() {
  return (
    <section id="approach" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
        <SectionIntro
          label={APPROACH.label}
          title={
            <>
              Measure first. <em className="italic text-accent">Then fix the cause.</em>
            </>
          }
          intro={APPROACH.intro}
        />

        <ol className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {APPROACH.habits.map((s, i) => (
            <li key={s.n}>
              <FadeIn delay={i * 0.06}>
                <div className="flex gap-5">
                  <span className="pt-1 font-mono text-xs tracking-[0.16em] text-accent">{s.n}</span>
                  <div>
                    <h3 className="font-display text-2xl leading-tight text-ink">{s.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted sm:text-base">{s.text}</p>
                  </div>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>

        <FadeIn className="mt-14">
          <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{APPROACH.lookingForLabel}</p>
            <p className="mt-3 max-w-4xl text-base leading-relaxed text-ink sm:text-lg">{APPROACH.lookingFor}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

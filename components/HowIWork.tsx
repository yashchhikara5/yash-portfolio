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
          {APPROACH.habits.map((s) => (
            <li key={s.n}>
              <FadeIn>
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
      </div>
    </section>
  );
}

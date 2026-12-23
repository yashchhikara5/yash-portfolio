import { FadeIn, SectionIntro } from "@/components/primitives";
import { APPROACH } from "@/lib/content";

export function HowIWork() {
  return (
    <section id="approach" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8 sm:py-16">
        <SectionIntro
          label={APPROACH.label}
          title={
            <>
              Measure first. <em className="italic text-accent">Then fix the cause.</em>
            </>
          }
        />
        <ol className="mt-10 grid gap-x-10 gap-y-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {APPROACH.habits.map((s) => (
            <li key={s.n}>
              <FadeIn>
                <p className="font-mono text-xs tracking-[0.16em] text-accent">{s.n}</p>
                <h3 className="mt-2 font-display text-2xl leading-tight text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

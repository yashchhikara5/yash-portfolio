import { FadeIn, SectionIntro } from "@/components/primitives";
import { IMPACT } from "@/lib/content";

export function Impact() {
  return (
    <section aria-label="Impact in numbers" className="bg-ink text-bg">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
        <SectionIntro
          dark
          index="02"
          label="Impact"
          title={
            <>
              The work, <em className="italic text-ember">in numbers.</em>
            </>
          }
        />

        <dl className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT.stats.map((s, i) => (
            <FadeIn key={s.value} delay={i * 0.07}>
              <div>
                <dt className="font-display text-5xl leading-none text-bg sm:text-6xl">{s.value}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-bg/70">{s.label}</dd>
              </div>
            </FadeIn>
          ))}
        </dl>

        <p className="mt-12 max-w-2xl text-xs leading-relaxed text-bg/50">{IMPACT.note}</p>
      </div>
    </section>
  );
}

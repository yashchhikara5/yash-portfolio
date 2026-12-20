import { FadeIn, SectionHeading } from "@/components/primitives";
import { SERVICES, SKILL_GROUPS, TOOLS } from "@/lib/content";

export function Services() {
  return (
    <section
      id="skills"
      className="relative z-0 scroll-mt-10 rounded-t-[40px] bg-ink px-5 pb-24 pt-20 text-bg sm:rounded-t-[50px] sm:px-8 sm:pb-28 sm:pt-24 md:rounded-t-[60px] md:px-10 md:pb-36 md:pt-32"
    >
      <div data-build="wipe">
        <SectionHeading dark className="mb-16 sm:mb-20 md:mb-28">
          Skills
        </SectionHeading>
      </div>

      <ul className="mx-auto max-w-5xl border-t border-bg/15">
        {SERVICES.map((s, i) => (
          <li key={s.n} data-build="pop" className="border-b border-bg/15">
            <FadeIn delay={i * 0.1} className="flex items-start gap-4 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12">
              <span className="shrink-0 font-display text-[clamp(3rem,10vw,140px)] leading-[0.8] text-bg">{s.n}</span>
              <div className="min-w-0 pt-0.5 sm:pt-1 md:pt-3">
                <h3 className="text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase tracking-wide text-bg">{s.title}</h3>
                <p className="mt-2 max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed text-bg opacity-60">
                  {s.desc}
                </p>
              </div>
            </FadeIn>
          </li>
        ))}
      </ul>

      {/* Grouped skills */}
      <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 md:mt-16">
        {SKILL_GROUPS.map((g) => (
          <div key={g.title} data-build="pop" className="rounded-3xl border border-bg/15 p-6">
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-bg/60">{g.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-bg/20 px-3 py-1 text-[12px] leading-none text-bg/85"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Looping stack marquee */}
      <div className="mx-auto mt-14 max-w-5xl md:mt-20">
        <div className="flex items-baseline justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.16em] text-bg/60">
          <span>Stack I ship with</span>
          <span>{TOOLS.length} tools</span>
        </div>
        <div data-build="wipe" className="marquee mt-3 overflow-hidden py-4">
          <div className="marquee-track flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                {TOOLS.map((t) => (
                  <li
                    key={t}
                    className="flex items-center whitespace-nowrap px-5 font-display text-[clamp(22px,2.6vw,38px)] uppercase leading-none tracking-tight text-bg/45 transition-colors duration-200 hover:text-bg sm:px-6"
                  >
                    {t}
                    <span aria-hidden className="ml-10 size-1.5 rotate-45 bg-ember" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

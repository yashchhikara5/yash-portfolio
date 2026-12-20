import { SectionHeading } from "@/components/primitives";
import { TIMELINE } from "@/lib/content";

export function Experience() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pb-24 pt-8 sm:px-8 md:px-10 md:pb-32 md:pt-10">
      <div data-build="wipe">
        <SectionHeading>Highlights</SectionHeading>
      </div>
      <ul className="mx-auto mt-10 max-w-4xl border-t border-line md:mt-14">
        {TIMELINE.map((t, i) => (
          <li key={t.title} data-build="pop" className="flex items-center justify-between gap-4 border-b border-line py-5">
            <div className="flex min-w-0 items-baseline gap-3 sm:gap-5">
              <span className="shrink-0 font-mono text-[10.5px] tabular-nums text-faint">0{i + 1}</span>
              <div className="min-w-0">
                <p className="font-display text-[clamp(20px,2.6vw,34px)] uppercase leading-none tracking-tight text-ink">
                  {t.title}
                </p>
                <p className="mt-1.5 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.12em] text-muted">
                  {t.sub}
                </p>
              </div>
            </div>
            <span className="hero-heading shrink-0 font-display text-[clamp(22px,3.2vw,44px)] uppercase leading-none tracking-tight">
              {t.tag}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

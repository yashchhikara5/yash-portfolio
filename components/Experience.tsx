import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/primitives";
import { EXPERIENCE } from "@/lib/content";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1200px] scroll-mt-10 px-5 pb-24 pt-8 sm:px-8 md:px-10 md:pb-32 md:pt-10"
    >
      <div data-build="wipe">
        <SectionHeading>Experience</SectionHeading>
      </div>

      <div className="mx-auto mt-10 max-w-4xl md:mt-14">
        <div data-build="pop" className="rounded-[28px] border border-line-strong bg-card p-6 sm:p-8 md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h3 className="font-display text-[clamp(22px,2.8vw,40px)] uppercase leading-none tracking-tight text-ink">
              {EXPERIENCE.role}
            </h3>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
              {EXPERIENCE.period}
            </span>
          </div>
          <p className="mt-2 text-[15px] font-medium text-ink">
            {EXPERIENCE.company} · {EXPERIENCE.location}
          </p>
          <p className="mt-4 max-w-3xl text-[14px] leading-relaxed text-muted">{EXPERIENCE.summary}</p>

          <div className="mt-8 border-t border-line pt-6">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
              Tech stack
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {EXPERIENCE.stack.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-line-strong px-3 py-1 text-[12px] leading-none text-ink"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="mt-8 border-t border-line md:mt-10">
          {EXPERIENCE.work.map((w, i) => (
            <li
              key={w.title}
              data-build="pop"
              className="grid gap-2 border-b border-line py-6 sm:grid-cols-[auto_1fr] sm:gap-x-6 md:py-8"
            >
              <span className="font-mono text-[10.5px] tabular-nums text-faint sm:pt-1.5">0{i + 1}</span>
              <div>
                <h3 className="font-display text-[clamp(19px,2.3vw,30px)] uppercase leading-none tracking-tight text-ink">
                  {w.title}
                </h3>
                <p className="mt-2.5 max-w-3xl text-[14px] leading-relaxed text-muted">{w.desc}</p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                  {w.stack.join(" · ")}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">Certifications</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {EXPERIENCE.certifications.map((c) => (
              <a
                key={c.title}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                data-build="pop"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line-strong bg-card px-5 py-4 transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <span className="min-w-0">
                  <span className="block text-[14px] font-medium leading-snug">{c.title}</span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] opacity-60">
                    {c.issuer} · {c.year}
                  </span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 opacity-50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

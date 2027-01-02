import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import {
  ArrowLink,
  BASE_CURVE,
  Button,
  Eyebrow,
  FadeIn,
  FOCUS,
  SectionIntro,
  Tag,
} from "@/components/primitives";
import { BACKGROUND, EXPERIENCE, PLATFORM, PROFILE, WORK } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Experience",
  description:
    "Software Development Engineer (.NET) at S&P Global Market Intelligence: reconciliation pipeline, distributed lock, Notification Service, production reliability and CI/CD.",
  path: "/experience/",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="— Experience"
        title={EXPERIENCE.title}
        intro={EXPERIENCE.intro}
        meta="2.5+ years · 188 pull requests merged in 2026 · 154 production issues resolved"
        action={
          <Button href={PROFILE.cv} icon={<Download className="size-4" />}>
            {EXPERIENCE.resumeLabel}
          </Button>
        }
      />

      {/* 01 Core experience */}
      <section className="border-b border-line bg-card">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            label="01 / Core professional experience"
            title="Reconciliation and task services in production."
          />

          <FadeIn className="mt-12">
            <div className="grid gap-6 lg:grid-cols-[110px_1fr]">
              <div className="flex items-start gap-4 lg:flex-col">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-white font-mono text-xs text-accent">
                  01
                </span>
                <span className="pt-1 font-mono text-xs uppercase leading-relaxed tracking-[0.1em] text-faint lg:pt-2">
                  {WORK.period}
                </span>
              </div>

              <article className="rounded-[20px] border border-line bg-bg p-6 sm:p-10">
                <p className="flex items-center gap-3">
                  <span aria-hidden className="flex size-11 items-center justify-center rounded-xl bg-[#c8102e] text-lg font-black tracking-tight text-white">
                    S&amp;P
                  </span>
                  <span className="text-3xl font-black tracking-[-0.04em] text-ink sm:text-4xl">
                    S&amp;P Global
                  </span>
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.1em] text-accent">
                  Market Intelligence · Cappitech
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-[0.98] tracking-[-0.04em] text-ink sm:text-3xl">
                  {WORK.role}
                </h2>
                <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{WORK.summary}</p>

                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {[
                    ["Archive performance", "~70% faster consolidation (7h 21m to 2h 11m on a 1.4 GB test archive; production archives reach ~8 GB zipped)."],
                    ["Notification Service", "Designed and led end to end; QA/UAT passed, launch gated on downstream platform testing."],
                    ["Production reliability", "154 production issues resolved in 2026, 82 high priority, 14 TechOps escalations."],
                  ].map(([title, text]) => (
                    <div key={title} className="rounded-2xl border border-line bg-white p-5">
                      <h3 className="text-lg font-bold tracking-[-0.02em] text-ink">{title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                    </div>
                  ))}
                </div>

                <ul className="mt-8 space-y-4">
                  {EXPERIENCE.bullets.map((b) => {
                    const [head, ...rest] = b.split(": ");
                    return (
                      <li key={b} className="flex gap-4 text-base leading-relaxed text-muted">
                        <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" />
                        <span>
                          <strong className="font-semibold text-ink">{head}.</strong> {rest.join(": ")}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <ul className="mt-8 flex flex-wrap gap-2">
                  {WORK.stack.map((s) => (
                    <li key={s}>
                      <Tag>{s}</Tag>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </FadeIn>

          {/* Platform context */}
          <FadeIn className="mt-6">
            <div className="relative overflow-hidden rounded-[24px] bg-navy p-6 text-bg sm:p-10">
              <div className="atmosphere" aria-hidden />
              <div className="relative">
                <Eyebrow dark>— {PLATFORM.label}</Eyebrow>
                <dl className="mt-6 grid grid-cols-3 gap-x-6 gap-y-4">
                  {PLATFORM.stats.map((s) => (
                    <div key={s.label}>
                      <dt className="text-3xl font-bold leading-none tracking-[-0.04em] sm:text-5xl">{s.value}</dt>
                      <dd className="mt-2.5 font-mono text-xs uppercase leading-snug tracking-[0.06em] text-bg/65">
                        {s.label}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-7 max-w-3xl text-base leading-relaxed text-bg/75">{PLATFORM.text}</p>
                <p className="mt-4 font-mono text-xs leading-relaxed tracking-[0.06em] text-bg/65">
                  {PLATFORM.source}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 02 Shorter engagements */}
      <section className="border-b border-line bg-bg">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            label="02 / Selected shorter engagements"
            title="Before S&P Global."
            intro="A six-month internship where I built full-stack features for client projects."
          />

          <div className="mt-12 max-w-2xl">
            <FadeIn className="h-full">
              <article className="flex h-full flex-col rounded-[20px] border border-line bg-white p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-accent">{WORK.earlier.period}</p>
                <h3 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.04em] text-ink">
                  {WORK.earlier.role}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-ink">{WORK.earlier.company}</p>
                <p className="mt-4 text-base leading-relaxed text-muted">{WORK.earlier.text}</p>
              </article>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 03 Technical capabilities */}
      <section className="relative overflow-hidden border-b border-bg/10 bg-navy text-bg">
        <div className="atmosphere" aria-hidden />
        <div className="relative mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            dark
            label="03 / Technical capabilities"
            title="The toolkit behind the work."
            intro="Grouped by what each tool is for, not by logo."
          />

          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {BACKGROUND.skillGroups.map((g, i) => (
              <FadeIn key={g.title}>
                <div className="border-t border-bg/10 pt-5">
                  <span className="font-mono text-xs tracking-[0.12em] text-aqua">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2.5 text-xl font-bold leading-tight tracking-[-0.03em] text-bg">{g.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-bg/60">{g.items.join(" · ")}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 04 Education + 05 Additional learning */}
      <section className="border-b border-line bg-card">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            label="04 / Education"
            title={BACKGROUND.education.degree}
            intro={`${BACKGROUND.education.school} · Graduated in ${BACKGROUND.education.year} with ${BACKGROUND.education.detail.replace("CGPA", "a CGPA of")}.`}
          />

          <div className="mt-16">
            <SectionIntro label="05 / Additional learning" title="Certifications." />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {BACKGROUND.certifications.map((c) => (
                <FadeIn key={c.title} className="h-full">
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`group flex h-full flex-col rounded-[20px] border border-line bg-bg p-6 transition-all duration-300 ${BASE_CURVE} hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_60px_rgba(7,17,31,0.1)] ${FOCUS}`}
                  >
                    <span className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.1em] text-accent">
                      {c.issuer} · {c.year}
                      <ArrowUpRight className="size-4 text-muted transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </span>
                    <h3 className="mt-3 text-lg font-bold leading-tight tracking-[-0.03em] text-ink">{c.title}</h3>
                  </a>
                </FadeIn>
              ))}

              <FadeIn className="h-full">
                <article className="flex h-full flex-col rounded-[20px] border border-line bg-bg p-6">
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent">Languages</span>
                  <h3 className="mt-3 text-lg font-bold leading-tight tracking-[-0.03em] text-ink">
                    English · Hindi
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    English professional, Hindi native. Clear explanations in plain words.
                  </p>
                </article>
              </FadeIn>
            </div>
          </div>

          <FadeIn>
            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
              <ArrowLink href="/projects">See the projects</ArrowLink>
              <ArrowLink href="/contact">Get in touch</ArrowLink>
              <div className="ml-auto">
                <Button href="/contact" icon={<ArrowRight className="size-4" />}>
                  Start a conversation
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

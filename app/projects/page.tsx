import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coverArt } from "@/components/art";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { PageHero } from "@/components/PageHero";
import { ArrowLink, Button, FadeIn, SectionIntro, Tag } from "@/components/primitives";
import {
  PRODUCTION_WORK,
  PROFILE,
  PROJECT_CASES,
  PROJECTS_INTRO,
  TOOLKIT,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Case studies: Hisab, a .NET 10 payment-matching product in progress, Strava Sync on AWS serverless, and Fraud Risk Scoring with LightGBM and SHAP.",
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="— Portfolio"
        title="Products and experiments with a reason to exist."
        intro={PROJECTS_INTRO}
        meta={`${PROJECT_CASES.length} case studies · ${PRODUCTION_WORK.length} production systems`}
      >
        <div aria-hidden className="relative mx-auto hidden aspect-square w-full max-w-[520px] lg:block">
          <div className="absolute left-0 top-[8%] w-[72%] -rotate-6 overflow-hidden rounded-2xl border border-bg/15 bg-navy shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <div className="aspect-[16/10]">{coverArt("hisab")}</div>
          </div>
          <div className="absolute right-0 top-[30%] w-[64%] rotate-3 overflow-hidden rounded-2xl border border-bg/15 bg-navy shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <div className="aspect-[16/10]">{coverArt("strava")}</div>
          </div>
          <div className="absolute bottom-[2%] left-[10%] w-[58%] -rotate-2 overflow-hidden rounded-2xl border border-bg/15 bg-navy shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <div className="aspect-[16/10]">{coverArt("fraud")}</div>
          </div>
        </div>
      </PageHero>

      <section className="border-b border-line bg-bg">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro label="01 / Case studies" title="Selected project cases." />
          <div className="mt-14 grid gap-20 md:mt-20 md:gap-28">
            {PROJECT_CASES.map((p, i) => (
              <FadeIn key={p.slug}>
                <CaseStudyCard project={p} flip={i % 2 === 1} compact />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-card">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            label="02 / At work"
            title="Production work at S&P Global."
            intro="The largest systems I work on are internal to S&P Global. Here is the short version; the experience page has the long one."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PRODUCTION_WORK.map((w) => (
              <FadeIn key={w.n} className="h-full">
                <Link
                  href="/experience"
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_60px_rgba(7,17,31,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[linear-gradient(145deg,#07111f,#162942)] p-5">
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-aqua">
                      S&amp;P Global · {w.n}
                    </span>
                    <span className="absolute bottom-4 left-5 text-7xl font-bold leading-[0.8] tracking-[-0.08em] text-bg/90">
                      {w.n}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl font-bold leading-[1.05] tracking-[-0.04em] text-ink">{w.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{w.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {w.tags.map((t) => (
                        <li key={t}>
                          <Tag>{t}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-bg">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            label="03 / Knowledge"
            title="Foundations visible in the code."
            intro="The toolkit behind the work, grouped by what each tool is for."
          />

          <div className="mt-12 grid border-b border-l border-line md:grid-cols-2">
            {TOOLKIT.map((t) => (
              <FadeIn key={t.n}>
                <article className="flex min-h-[320px] flex-col border-r border-t border-line p-7 sm:p-10">
                  <span className="font-mono text-xs tracking-[0.12em] text-accent">{t.n}</span>
                  <h3 className="mt-5 text-2xl font-bold leading-[1.05] tracking-[-0.045em] text-ink sm:text-3xl">
                    {t.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">{t.text}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                    {t.items.map((item) => (
                      <li key={item}>
                        <Tag>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy text-bg">
        <div className="atmosphere" aria-hidden />
        <div className="relative mx-auto grid max-w-[1480px] gap-8 px-6 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-aqua">— 04 / The archive</p>
            <h2 className="mt-5 max-w-2xl text-4xl font-bold leading-[0.98] tracking-[-0.05em] sm:text-5xl">
              The repo shows the work. The case studies show the decisions.
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <p className="mb-6 max-w-md text-base leading-relaxed text-bg/65">
              Hisab, Strava Sync and Fraud Risk Scoring are public on GitHub. The rest of my
              repositories are earlier practice and experiments.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button
                href={PROFILE.links.github}
                external
                icon={<ArrowRight className="size-4" />}
              >
                View on GitHub
              </Button>
              <ArrowLink href="/experience" dark>
                Read the experience
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

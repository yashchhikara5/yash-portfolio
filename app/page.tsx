import type { Metadata } from "next";
import { ArrowRight, Download } from "lucide-react";
import { lifeArt } from "@/components/art";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { CountUp } from "@/components/CountUp";
import { Photo } from "@/components/Photo";
import { RevealTagline } from "@/components/RevealTagline";
import { Strava } from "@/components/Strava";
import { ProductionShape } from "@/components/ProductionShape";
import {
  ArrowLink,
  Button,
  Eyebrow,
  FadeIn,
  SectionIntro,
} from "@/components/primitives";
import {
  APPROACH,
  BEYOND,
  HOME,
  HOME_TAGLINE,
  PROFILE,
  PROJECT_CASES,
  WORK,
} from "@/lib/content";
import { pageMetadata, SITE_TITLE } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: SITE_TITLE,
  description: PROFILE.metaDescription,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-bg">
        <div className="atmosphere" aria-hidden />
        <div className="relative mx-auto grid max-w-[1480px] items-center gap-12 px-6 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <FadeIn>
              <p className="text-[clamp(2.4rem,4.5vw,4.2rem)] font-bold leading-none tracking-[-0.05em] text-bg">
                {PROFILE.fullName}
              </p>
            </FadeIn>
            <FadeIn>
              <p className="mt-7 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.1em] text-bg/60">
                <span className="size-1.5 rounded-full bg-aqua shadow-[0_0_0_4px_rgba(45,226,197,0.14)]" />
                {HOME.status}
              </p>
            </FadeIn>
            <FadeIn>
              <h1 className="mt-8 max-w-[900px] text-[clamp(2.3rem,4.6vw,4.4rem)] font-bold leading-[0.94] tracking-[-0.055em]">
                {HOME.titleLead}{" "}
                <span className="block bg-[linear-gradient(110deg,#ffffff_8%,#86a5ff_54%,#2de2c5_105%)] bg-clip-text text-transparent">
                  {HOME.titleAccent}
                </span>
              </h1>
              <p className="mt-8 max-w-[670px] text-base leading-relaxed text-bg/75 sm:text-lg">
                {HOME.intro}
              </p>
              <p className="mt-5 font-mono text-xs uppercase tracking-[0.1em] text-aqua">
                Distributed systems · Production reliability · .NET on AWS
              </p>
            </FadeIn>
            <FadeIn>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button
                  href={HOME.primary.href}
                  icon={<ArrowRight className="size-4" />}
                >
                  {HOME.primary.label}
                </Button>
                <Button
                  href={HOME.secondary.href}
                  variant="ghost"
                  icon={<ArrowRight className="size-4" />}
                >
                  {HOME.secondary.label}
                </Button>
                <Button href={PROFILE.cv} variant="ghost" icon={<Download className="size-4" />}>
                  Download CV
                </Button>
              </div>
            </FadeIn>
          </div>

          <FadeIn>
            <div className="relative mx-auto max-w-[520px]">
              <div aria-hidden className="absolute inset-x-8 bottom-0 top-16 rounded-full bg-[radial-gradient(circle,rgba(45,226,197,0.22),transparent_65%)] blur-2xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/portrait-cutout-v2.webp"
                alt={`Portrait of ${PROFILE.fullName}`}
                width={660}
                height={907}
                fetchPriority="high"
                className="relative w-full drop-shadow-[0_32px_60px_rgba(0,0,0,0.45)] [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]"
              />
            </div>
          </FadeIn>
        </div>

        <div className="relative border-t border-bg/10">
          <dl className="mx-auto grid max-w-[1480px] grid-cols-2 gap-x-8 gap-y-6 px-6 py-9 sm:px-8 lg:grid-cols-4">
            {HOME.stats.map((s) => (
              <FadeIn key={s.label}>
                <div>
                  <dt className="text-4xl font-bold leading-none tracking-[-0.04em] sm:text-5xl"><CountUp value={s.value} /></dt>
                  <dd className="mt-2.5 max-w-[15rem] font-mono text-xs uppercase leading-relaxed tracking-[0.06em] text-bg/65">
                    {s.label}
                  </dd>
                </div>
              </FadeIn>
            ))}
          </dl>
        </div>

        <div className="relative border-t border-bg/10">
          <div className="mx-auto flex max-w-[1480px] flex-wrap items-center gap-x-10 gap-y-4 px-6 py-7 sm:px-8">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-bg/65">Working with</span>
            <span className="flex items-center gap-2.5 text-xl font-black tracking-[-0.02em] text-bg">
              <span aria-hidden className="flex size-9 items-center justify-center rounded-lg bg-[#c8102e] text-sm font-black text-white">S&amp;P</span>
              S&amp;P Global
            </span>
            {[
              ["aws", "AWS"],
              ["dotnet", ".NET"],
              ["postgresql", "PostgreSQL"],
              ["docker", "Docker"],
              ["kubernetes", "Kubernetes"],
              ["githubactions", "GitHub Actions"],
            ].map(([slug, name]) => (
              <span key={slug} className="flex items-center gap-2.5 text-lg font-bold tracking-[-0.02em] text-bg/85">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/logos/${slug}.svg`} alt="" width={26} height={26} loading="lazy" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Now strip */}
      <section className="border-b border-line bg-card">
        <div className="mx-auto flex max-w-[1480px] flex-wrap items-center gap-x-8 gap-y-3 px-6 py-5 sm:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">Now — Jan 2027</span>
          <span className="text-sm text-muted">Building <strong className="text-ink">Hisab</strong> and <strong className="text-ink">SuryaOps</strong></span>
          <span className="text-sm text-muted">Learning <strong className="text-ink">Azure AI (AI-200)</strong></span>
          <span className="text-sm text-muted">Contributing to <strong className="text-ink">Brighter</strong> and <strong className="text-ink">Wolverine</strong></span>
          <span className="ml-auto hidden font-mono text-xs text-faint md:block">Press Cmd+K</span>
        </div>
      </section>

      {/* Selected work */}
      <section className="border-b border-line bg-bg">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            label="Work"
            title="Work selected for the decisions behind it."
            intro="Hisab, Strava Sync and fraud scoring. Each case study shows the problem, the choices and what came out."
          />

          <div className="mt-14 grid gap-20 md:mt-20 md:gap-28">
            {PROJECT_CASES.map((p, i) => (
              <FadeIn key={p.slug}>
                <CaseStudyCard project={p} flip={i % 2 === 1} />
              </FadeIn>
            ))}
          </div>

          <div className="mt-14 flex justify-end">
            <ArrowLink href="/projects">View all projects</ArrowLink>
          </div>
        </div>
      </section>

      {/* Career preview */}
      <section className="border-b border-line bg-card">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            label="Career"
            title="One role, many systems in production."
            intro="I work on reconciliation and task-coordination services for Cappitech, S&P Global's regulatory-reporting platform."
          />

          <FadeIn>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[20px] border border-line bg-bg p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-faint">{WORK.period}</p>
                <p className="mt-2 text-2xl font-bold leading-tight tracking-[-0.03em] text-ink sm:text-3xl">
                  {WORK.role}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {WORK.company}
                </p>
              </div>
              <ArrowLink href="/experience">Experience</ArrowLink>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How I work */}
      <section className="border-b border-line bg-bg">
        <div className="mx-auto grid max-w-[1480px] items-start gap-12 px-6 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
          <SectionIntro label={APPROACH.label} title={APPROACH.title} intro={APPROACH.intro} />

          <ol className="mt-12 grid gap-3.5 sm:grid-cols-2">
            {APPROACH.habits.map((h) => (
              <li key={h.n} className="h-full">
                <FadeIn className="h-full">
                  <article className="flex h-full min-h-[158px] flex-col rounded-[18px] border border-line bg-white p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_60px_rgba(7,17,31,0.1)]">
                    <span className="font-mono text-xs tracking-[0.12em] text-accent">{h.n}</span>
                    <p className="mt-auto pt-8 text-xl font-semibold leading-[1.25] tracking-[-0.03em] text-ink">
                      {h.statement}
                    </p>
                  </article>
                </FadeIn>
              </li>
            ))}
          </ol>
          </div>
          <FadeIn>
            <div className="rounded-[26px] bg-navy p-2 text-bg shadow-[0_24px_70px_rgba(7,17,31,0.25)]">
              <ProductionShape />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Tagline reveal */}
      <section className="border-b border-bg/10 bg-navy-2 text-bg">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <Eyebrow dark>— In practice</Eyebrow>
          <RevealTagline
            text={HOME_TAGLINE}
            className="mt-6 max-w-5xl text-[clamp(1.9rem,4vw,3.8rem)] font-bold leading-[1.08] tracking-[-0.045em]"
          />
        </div>
      </section>

      {/* Beyond the code */}
      <section className="border-b border-line bg-bg">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <FadeIn>
              <figure className="relative mx-auto max-w-[460px] overflow-hidden rounded-[26px] bg-navy shadow-[0_24px_70px_rgba(7,17,31,0.25)] lg:mx-0">
                <div className="aspect-[4/4.6] w-full">
                  <Photo src="/photos/portrait.jpg" alt={`Portrait of ${PROFILE.fullName}`} />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[linear-gradient(transparent,rgba(7,17,31,0.75))] px-5 pb-5 pt-12 font-mono text-xs uppercase tracking-[0.08em] text-bg">
                  <span>{PROFILE.fullName}</span>
                  <span className="text-aqua">Software · .NET</span>
                </figcaption>
              </figure>
            </FadeIn>

            <div>
              <SectionIntro
                label="Beyond the code"
                title="Three habits outside the code."
                intro="The gym, the road and a new map keep the work in perspective. Training, running and travel are where I reset."
              />
              <div className="mt-8 md:pl-[calc(34%+3rem)]">
                <ArrowLink href="/about">Read my story</ArrowLink>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {BEYOND.life.map((b) => {
              const Art = lifeArt[b.id];
              return (
                <FadeIn key={b.id} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-white">
                    <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                      <Photo src={b.photo} alt={b.alt}>
                        <Art />
                      </Photo>
                      <span className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-lg bg-navy/70 px-3 py-2 font-mono text-xs uppercase tracking-[0.08em] text-bg/85 backdrop-blur">
                        <span>{b.label}</span>
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-2xl font-bold leading-[1.05] tracking-[-0.04em] text-ink">{b.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{b.text}</p>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Strava training band */}
      <Strava />

      {/* Closing call to action */}
      <section className="relative overflow-hidden bg-navy text-bg">
        <div className="closing-glow" aria-hidden />
        <div className="relative mx-auto max-w-[1480px] px-6 py-24 text-center sm:px-8 sm:py-32">
          <FadeIn>
            <p className="flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-bg/55">
              <span className="text-aqua">—</span> Contact
            </p>
            <h2 className="mx-auto mt-6 max-w-5xl text-[clamp(2.6rem,6vw,6.4rem)] font-bold leading-[0.94] tracking-[-0.06em]">
              Let&apos;s build something that lasts.
            </h2>
            <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-bg/65 sm:text-lg">
              If you are building a team, or working through a hard backend problem with queues, files and deadlines,
              I would like to hear the context.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href="/contact" icon={<ArrowRight className="size-4" />}>
                Start a conversation
              </Button>
              <Button href={`mailto:${PROFILE.email}`} variant="ghost">
                {PROFILE.email}
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

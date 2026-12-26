import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { coverArt } from "@/components/art";
import { Photo } from "@/components/Photo";
import { ArrowLink, BASE_CURVE, Button, Eyebrow, FadeIn, FOCUS, Tag } from "@/components/primitives";
import { PROJECT_CASES } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_CASES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECT_CASES.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}/`,
    type: "article",
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECT_CASES.find((p) => p.slug === slug);
  if (!project) notFound();

  const index = PROJECT_CASES.findIndex((p) => p.slug === slug);
  const next = PROJECT_CASES[(index + 1) % PROJECT_CASES.length];

  return (
    <>
      <section className="border-b border-line bg-bg">
        <div className="mx-auto max-w-[1480px] px-6 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-14">
          <Link
            href="/projects"
            className={`group inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-muted transition-colors duration-300 ${BASE_CURVE} hover:text-ink ${FOCUS}`}
          >
            <ArrowLeft className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5" />
            All projects
          </Link>

          <FadeIn>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Eyebrow>— Case study · {project.n}</Eyebrow>
              <Tag>{project.status}</Tag>
              <span className="font-mono text-xs uppercase tracking-[0.1em] text-faint">{project.period}</span>
            </div>
            <h1 className="mt-5 max-w-5xl text-[clamp(2.6rem,5.4vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.055em] text-ink">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{project.summary}</p>

            <dl className="mt-9 grid gap-x-8 gap-y-4 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Category</dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">{project.category}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Status</dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">{project.status}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Period</dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">{project.period}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.1em] text-faint">Stack</dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">{project.stack.join(" · ")}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button
                href={project.code}
                external
                icon={<ArrowUpRight className="size-4" />}
              >
                View code
              </Button>
              <ArrowLink href="/contact">Talk about this work</ArrowLink>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-b border-line bg-bg">
        <div className="mx-auto max-w-[1480px] px-6 pb-14 sm:px-8 sm:pb-20">
          <FadeIn>
            <figure className="overflow-hidden rounded-3xl bg-navy shadow-[0_30px_80px_rgba(7,17,31,0.2)]">
              <div className="aspect-video max-h-[560px] w-full">
                {project.cover ? (
                  <Photo src={project.cover} alt={`Cover art for ${project.title}`} priority>
                    {coverArt(project.art)}
                  </Photo>
                ) : (
                  coverArt(project.art)
                )}
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-bg/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.08em] text-bg/55">
                <span>{project.title}</span>
                <span>{project.stack.join(" · ")}</span>
              </figcaption>
            </figure>
          </FadeIn>
        </div>
      </section>

      <section className="border-b border-line bg-card">
        <div className="mx-auto max-w-[1480px] px-6 py-16 sm:px-8 sm:py-20">
          <FadeIn>
            <div className="grid gap-6 lg:grid-cols-[150px_1fr] lg:gap-12">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-faint lg:pt-2">— Overview</h2>
              <div>
                <p className="max-w-3xl text-xl leading-relaxed tracking-[-0.015em] text-ink sm:text-2xl">
                  {project.overview}
                </p>
                <dl className="mt-10 grid gap-5 sm:grid-cols-3">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="rounded-[20px] border border-line bg-bg p-6">
                      <dt className="text-4xl font-bold leading-none tracking-[-0.04em] text-ink sm:text-5xl">
                        {m.value}
                      </dt>
                      <dd className="mt-3 text-sm leading-relaxed text-muted">{m.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {project.screenshots ? (
        <section className="border-b border-line bg-bg">
          <div className="mx-auto max-w-[1480px] px-6 py-16 sm:px-8 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-[150px_1fr] lg:gap-12">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-faint lg:pt-2">— Screenshots</h2>
              <div className="space-y-10">
                {project.screenshots.map((shot) => (
                  <FadeIn key={shot.src}>
                    <figure className="overflow-hidden rounded-3xl border border-line bg-card shadow-[0_30px_80px_rgba(7,17,31,0.14)]">
                      <div className="aspect-[16/10] w-full">
                        <Photo src={shot.src} alt={shot.alt}>
                          {coverArt(project.art)}
                        </Photo>
                      </div>
                      <figcaption className="border-t border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-b border-line bg-bg">
        <div className="mx-auto max-w-[1480px] px-6 py-16 sm:px-8 sm:py-20">
          <div className="space-y-14">
            {project.sections.map((section, i) => (
              <FadeIn key={section.label}>
                <div className="grid gap-5 border-t border-line pt-8 lg:grid-cols-[150px_1fr] lg:gap-12">
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-faint lg:pt-1">
                    {String(i + 1).padStart(2, "0")} / {section.label}
                  </h2>
                  <div className="max-w-3xl">
                    {section.paragraphs?.map((p) => (
                      <p key={p} className="text-base leading-relaxed text-muted sm:text-lg">
                        {p}
                      </p>
                    ))}
                    {section.bullets ? (
                      <ul className="space-y-4">
                        {section.bullets.map((b) => (
                          <li key={b} className="flex gap-4 text-base leading-relaxed text-muted sm:text-lg">
                            <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
              {project.links.map((l) => (
                <ArrowLink key={l.href} href={l.href} external>
                  {l.label}
                </ArrowLink>
              ))}
              <ArrowLink href="/projects">All projects</ArrowLink>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-navy text-bg">
        <div className="mx-auto max-w-[1480px] px-6 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-bg/50">Next case study</p>
          <Link
            href={`/projects/${next.slug}/`}
            className={`group mt-4 grid grid-cols-[48px_1fr_auto] items-center gap-5 border-t border-bg/10 pt-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua ${FOCUS}`}
          >
            <span className="font-mono text-xs tracking-[0.12em] text-aqua">{next.n}</span>
            <strong className="text-[clamp(2rem,5vw,4.8rem)] font-bold leading-[0.92] tracking-[-0.055em] text-bg transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-aqua">
              {next.title}
            </strong>
            <ArrowRight className="size-7 text-bg/70 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 group-hover:text-aqua" />
          </Link>
        </div>
      </section>
    </>
  );
}

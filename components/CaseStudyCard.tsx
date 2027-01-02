import Link from "next/link";
import { coverArt } from "@/components/art";
import { Photo } from "@/components/Photo";
import { ArrowLink, BASE_CURVE, FOCUS, Tag } from "@/components/primitives";
import type { ProjectCase } from "@/lib/content";

export function CaseStudyCard({
  project,
  flip = false,
  compact = false,
}: {
  project: ProjectCase;
  flip?: boolean;
  compact?: boolean;
}) {
  const href = `/projects/${project.slug}/`;
  return (
    <article
      className={`grid items-center gap-8 md:gap-12 lg:gap-16 ${
        flip ? "md:grid-cols-[0.78fr_1.22fr]" : "md:grid-cols-[1.22fr_0.78fr]"
      }`}
    >
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        className={`group relative block overflow-hidden rounded-3xl bg-navy shadow-[0_24px_70px_rgba(7,17,31,0.16)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_32px_90px_rgba(7,17,31,0.28)] ${
          flip ? "md:order-2" : ""
        }`}
      >
        <div className="aspect-video w-full">
          {project.cover ? (
            <Photo src={project.cover} alt={`Cover art for ${project.title}`}>
              {coverArt(project.art)}
            </Photo>
          ) : (
            coverArt(project.art)
          )}
        </div>
        <span className="absolute left-5 top-5 rounded-full border border-bg/20 bg-navy/75 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-bg/85 backdrop-blur">
          {project.n} · {project.status}
        </span>
      </Link>

      <div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.1em] text-faint">
          <span className="text-accent">{project.category}</span>
          <span>{project.period}</span>
        </div>
        <h3
          className={`mt-5 font-bold leading-[0.95] tracking-[-0.055em] text-ink ${
            compact ? "text-4xl sm:text-5xl" : "text-4xl sm:text-5xl lg:text-6xl"
          }`}
        >
          <Link
            href={href}
            className={`transition-colors duration-300 ${BASE_CURVE} hover:text-accent ${FOCUS}`}
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s}>
              <Tag>{s}</Tag>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
          <ArrowLink href={href}>Read case study</ArrowLink>
          <ArrowLink href={project.code} external>
            Code
          </ArrowLink>
        </div>
      </div>
    </article>
  );
}

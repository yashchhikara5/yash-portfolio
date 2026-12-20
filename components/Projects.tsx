"use client";

import { useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { LiveProjectButton, SectionHeading } from "@/components/primitives";
import { PROJECTS, type Project } from "@/lib/content";

const TONES = {
  ink: "bg-ink text-bg",
  flame: "text-white [background:linear-gradient(135deg,#2A0004_0%,#B01721_45%,#FD4B16_100%)]",
  peach: "bg-[#f3d6ce] text-ink",
} as const;

type ShotData = {
  src?: string;
  alt?: string;
  label?: string;
  sub?: string;
  tone?: keyof typeof TONES;
};

/** Project screenshots when present, branded text panels when not. */
function shotsFor(p: Project): [ShotData, ShotData, ShotData] {
  const [a, b, c] = p.images ?? [];
  if (a && b && c) {
    return [
      { src: a, alt: `${p.title} screen 1` },
      { src: b, alt: `${p.title} screen 2` },
      { src: c, alt: `${p.title} main screen` },
    ];
  }
  return [
    { label: p.stack[0] ?? p.title, sub: p.category.split(" · ")[0], tone: "ink" },
    { label: p.stack[1] ?? "Built to ship", sub: `${p.n} · ${p.title}`, tone: "flame" },
    { label: p.title, sub: p.stack.slice(0, 3).join(" · "), tone: "peach" },
  ];
}

function Shot({ shot, className = "" }: { shot: ShotData; className?: string }) {
  const rounded = "overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]";

  if (shot.src) {
    return (
      <div className={`relative ${rounded} ${className}`}>
        <img src={shot.src} alt={shot.alt ?? ""} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    );
  }

  const tone = shot.tone ?? "ink";
  return (
    <div className={`relative flex flex-col justify-between p-4 sm:p-5 md:p-6 ${rounded} ${TONES[tone]} ${className}`}>
      {tone === "ink" && (
        <span aria-hidden className="pointer-events-none absolute -bottom-10 -right-10 size-36 rounded-full bg-flame/50 blur-2xl" />
      )}
      <span className="relative flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] opacity-70">
        <span className="truncate">{shot.sub}</span>
        <ArrowUpRight className="size-3.5 shrink-0" />
      </span>
      <span className="relative line-clamp-2 font-display text-[clamp(18px,2.6vw,40px)] uppercase leading-[0.95] tracking-tight">
        {shot.label}
      </span>
    </div>
  );
}

function ProjectCard({
  p,
  i,
  total,
  progress,
}: {
  p: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - i) * 0.03;
  const scale = useTransform(progress, [i / total, 1], [1, targetScale]);
  const [small1, small2, tall] = shotsFor(p);

  return (
    <div
      className="sticky flex min-h-[85vh] items-start justify-center"
      style={{ top: `calc(5.5rem + ${i * 28}px)`, zIndex: i + 1 }}
    >
      <motion.article
        data-build="pop"
        style={{ scale, transformOrigin: "top center" }}
        className="w-full rounded-[40px] border-2 border-ink bg-bg p-4 shadow-[0_18px_50px_-24px_rgb(42_10_12/0.35)] sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        {/* Top row: number, category, name, live button */}
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
          <div className="flex min-w-0 items-end gap-3 sm:gap-5">
            <span className="shrink-0 font-display text-[clamp(44px,6vw,96px)] leading-[0.78] text-ink">{p.n}</span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint sm:text-[10.5px]">{p.category}</p>
              <h3 className="font-display text-[clamp(24px,3vw,46px)] uppercase leading-[0.95] tracking-tight text-ink">
                {p.title}
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {p.live && <LiveProjectButton href={p.live} />}
            {p.code && (
              <a
                href={p.code}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.title} source code`}
                className="grid size-10 place-items-center rounded-full border-2 border-ink text-ink transition-colors duration-200 hover:bg-ink hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:size-12"
              >
                <Github className="size-4" />
              </a>
            )}
          </div>
        </div>

        <p className="mt-3 hidden max-w-2xl text-[13.5px] leading-relaxed text-muted sm:block">{p.summary}</p>

        {/* Bottom row: two stacked shots + one tall shot */}
        <div className="mt-4 grid grid-cols-[2fr_3fr] gap-3 md:mt-5 md:gap-4">
          <div className="flex flex-col gap-3 md:gap-4">
            <Shot shot={small1} className="h-[clamp(80px,min(13vw,17vh),190px)]" />
            <Shot shot={small2} className="h-[clamp(104px,min(18vw,24vh),240px)]" />
          </div>
          <Shot shot={tall} className="h-full min-h-[clamp(196px,min(32vw,42vh),446px)]" />
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 scroll-mt-10 rounded-t-[40px] bg-bg px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-28"
    >
      <div data-build="wipe">
        <SectionHeading>Projects</SectionHeading>
      </div>

      <div ref={listRef} className="relative mt-10 sm:mt-14 md:mt-16">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.n} p={p} i={i} total={PROJECTS.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

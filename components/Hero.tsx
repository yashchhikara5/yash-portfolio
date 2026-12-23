import { ArrowDown } from "lucide-react";
import { Button, FadeIn, TextLink } from "@/components/primitives";
import { HERO, HERO_FIGURE, PROFILE } from "@/lib/content";

function Bar({
  row,
  tone,
}: {
  row: { label: string; time: string; width: number };
  tone: "muted" | "rust";
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{row.label}</span>
        <span className={`font-display text-2xl leading-none ${tone === "rust" ? "text-rust" : "text-ink"}`}>
          {row.time}
        </span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-ink/10">
        <div
          className={`h-full rounded-full ${tone === "rust" ? "bg-rust" : "bg-ink/30"}`}
          style={{ width: `${row.width}%` }}
        />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl scroll-mt-20 px-6 pb-16 pt-14 sm:px-8 sm:pt-20 md:pb-24 md:pt-28">
      <FadeIn>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-rust">{HERO.eyebrow}</p>
      </FadeIn>

      <FadeIn delay={0.08}>
        <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[0.98] tracking-[-0.015em] text-ink sm:text-6xl md:text-7xl">
          {HERO.titleLead} <em className="block italic text-rust">{HERO.titleAccent}</em>
        </h1>
      </FadeIn>

      <FadeIn delay={0.16}>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{HERO.intro}</p>
      </FadeIn>

      <FadeIn delay={0.24}>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Button href={HERO.primaryHref} icon={<ArrowDown className="size-4" />}>
            {HERO.primaryLabel}
          </Button>
          <TextLink href={PROFILE.cv} download>
            {HERO.cvLabel}
          </TextLink>
        </div>
      </FadeIn>

      <FadeIn delay={0.32}>
        <figure className="mt-14 max-w-2xl rounded-2xl border border-line bg-card p-6 sm:p-8">
          <figcaption className="font-mono text-xs uppercase tracking-[0.16em] text-faint">
            {HERO_FIGURE.label}
          </figcaption>
          <div className="mt-6 space-y-5">
            <Bar row={HERO_FIGURE.before} tone="muted" />
            <Bar row={HERO_FIGURE.after} tone="rust" />
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">{HERO_FIGURE.note}</p>
        </figure>
      </FadeIn>
    </section>
  );
}

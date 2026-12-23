import { ArrowDown } from "lucide-react";
import { PortraitArt } from "@/components/art";
import { Photo } from "@/components/Photo";
import { Button, FadeIn, TextLink } from "@/components/primitives";
import { HERO, PROFILE, PROOF } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-14 pt-12 sm:px-8 sm:pt-16 md:pb-20 md:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{HERO.eyebrow}</p>
          </FadeIn>

          <FadeIn>
            <h1 className="mt-4 font-display text-6xl leading-[0.92] tracking-[-0.02em] text-ink sm:text-7xl md:text-8xl">
              {HERO.name}
            </h1>
            <p className="mt-5 font-display text-3xl italic leading-tight text-accent sm:text-4xl md:text-5xl">
              {HERO.titleLead} {HERO.titleAccent}
            </p>
          </FadeIn>

          <FadeIn>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">{HERO.summary}</p>
          </FadeIn>

          <FadeIn>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button href={HERO.primaryHref} icon={<ArrowDown className="size-4" />}>
                {HERO.primaryLabel}
              </Button>
              <TextLink href={PROFILE.cv} download>
                {HERO.cvLabel}
              </TextLink>
              <TextLink href={PROFILE.links.github} external>
                GitHub
              </TextLink>
              <TextLink href={PROFILE.links.linkedin} external>
                LinkedIn
              </TextLink>
            </div>
          </FadeIn>

          <FadeIn>
            <ul className="mt-8 flex flex-wrap gap-2">
              {HERO.chips.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-line bg-card px-3 py-1 font-mono text-[11px] tracking-[0.06em] text-muted"
                >
                  {c}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>

        <FadeIn className="w-full">
          <figure className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="aspect-[3/4] overflow-hidden rounded-3xl border border-line bg-ink shadow-[0_30px_60px_-30px_rgba(16,36,28,0.4)]">
              <Photo src="/photos/portrait.jpg" alt={`Portrait of ${PROFILE.fullName}`} priority>
                <PortraitArt />
              </Photo>
            </div>
            <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
              <span>{PROFILE.first}</span>
              <span>{PROFILE.location}</span>
            </figcaption>
          </figure>
        </FadeIn>
      </div>

      <div className="border-t border-line">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-8 px-6 py-10 sm:px-8 lg:grid-cols-4">
          {PROOF.map((s) => (
            <FadeIn key={s.value}>
              <div>
                <dt className="font-display text-4xl leading-none text-ink sm:text-5xl">{s.value}</dt>
                <dd className="mt-2 max-w-[15rem] text-sm leading-relaxed text-muted">{s.label}</dd>
              </div>
            </FadeIn>
          ))}
        </dl>
      </div>
    </section>
  );
}

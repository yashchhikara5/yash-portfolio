import { FadeIn, RevealText } from "@/components/primitives";
import { STORY } from "@/lib/content";

export function Story() {
  return (
    <section id="story" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
        <RevealText
          text={STORY.tagline}
          className="max-w-3xl font-display text-4xl leading-[1.08] tracking-[-0.01em] text-ink sm:text-5xl md:text-6xl"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-12">
          {STORY.paragraphs.map((p, i) => (
            <FadeIn key={i} delay={0.08 * i}>
              <p className="text-base leading-relaxed text-muted sm:text-lg">{p}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

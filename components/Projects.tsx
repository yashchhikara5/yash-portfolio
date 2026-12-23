import { coverArt } from "@/components/art";
import { Photo } from "@/components/Photo";
import { FadeIn, SectionIntro, TextLink } from "@/components/primitives";
import { PROJECTS, PROJECTS_INTRO } from "@/lib/content";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
        <SectionIntro
          label="Projects"
          title={
            <>
              Built after hours. <em className="italic text-accent">Built to learn.</em>
            </>
          }
          intro={PROJECTS_INTRO}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card">
                <div className="aspect-[4/3] overflow-hidden border-b border-line bg-ink">
                  <Photo src={p.cover} alt={`Cover art for ${p.title}`}>
                    {coverArt(p.art)}
                  </Photo>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{p.category}</p>
                  <h3 className="mt-2 font-display text-2xl leading-tight text-ink">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-faint">
                    {p.stack.join(" · ")}
                  </p>
                  <div className="mt-5">
                    <TextLink href={p.code} external>
                      View code
                    </TextLink>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

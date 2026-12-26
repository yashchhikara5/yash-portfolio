import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { lifeArt } from "@/components/art";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { ArrowLink, Button, FadeIn, SectionIntro } from "@/components/primitives";
import { ABOUT, PROFILE } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Yash Chhikara is a .NET backend engineer in Gurugram, India. From a Delhi classroom to production systems at S&P Global Market Intelligence.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`— ${ABOUT.label}`}
        title={ABOUT.title}
        intro={ABOUT.intro}
      >
        <figure className="relative mx-auto hidden w-full max-w-[420px] overflow-hidden rounded-[26px] border border-bg/10 bg-navy shadow-[0_34px_80px_rgba(0,0,0,0.45)] lg:block">
          <div className="aspect-[4/4.8] w-full">
            <Photo src="/photos/delhi.jpg" alt={`${PROFILE.fullName} at India Gate, Delhi, at golden hour`} priority />
          </div>
          <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-lg bg-navy/70 px-3 py-2 font-mono text-xs uppercase tracking-[0.08em] text-bg/85 backdrop-blur">
            <span>{PROFILE.fullName}</span>
            <span className="text-aqua">Delhi, India</span>
          </figcaption>
        </figure>
      </PageHero>

      <section className="border-b border-line bg-bg">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            label={ABOUT.journeyLabel}
            title={ABOUT.journeyTitle}
            intro={ABOUT.journeyIntro}
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {ABOUT.places.map((p) => {
              const Art = lifeArt[p.art];
              return (
                <FadeIn key={p.n} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-white">
                    <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                      {"photo" in p ? (
                        <Photo src={p.photo} alt={p.alt}>
                          <Art />
                        </Photo>
                      ) : (
                        <Art />
                      )}
                      <span className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-lg bg-navy/70 px-3 py-2 font-mono text-xs uppercase tracking-[0.08em] text-bg/85 backdrop-blur">
                        <span>
                          {p.n} · {p.tag}
                        </span>
                        <span className="text-aqua">{p.place}</span>
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-2xl font-bold leading-[1.05] tracking-[-0.04em] text-ink">{p.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-card">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            label={ABOUT.galleryLabel}
            title={ABOUT.galleryTitle}
            intro={ABOUT.galleryIntro}
          />
          <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {ABOUT.gallery.map((g) => (
              <FadeIn key={g.photo} className="h-full">
                <figure className="flex h-full flex-col overflow-hidden rounded-[20px] border border-line bg-white">
                  <div className="relative aspect-[4/5] overflow-hidden bg-navy">
                    <Photo src={g.photo} alt={g.alt} />
                  </div>
                  <figcaption className="px-4 py-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                    {g.caption}
                  </figcaption>
                </figure>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-bg/10 bg-navy text-bg">
        <div className="atmosphere" aria-hidden />
        <div className="relative mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            dark
            label={ABOUT.languagesLabel}
            title={ABOUT.languagesTitle}
            intro={ABOUT.languagesText}
          />
          <ul className="mt-10">
            {ABOUT.languages.map((l) => (
              <li key={l.name} className="border-t border-bg/10 last:border-b">
                <FadeIn>
                  <div className="flex flex-wrap items-baseline justify-between gap-4 py-6">
                    <span className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{l.name}</span>
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-aqua">{l.level}</span>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line bg-card">
        <div className="mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
          <SectionIntro
            label={ABOUT.curiosityLabel}
            title={ABOUT.curiosityTitle}
            intro={ABOUT.curiosityText}
          />
          <ul className="mt-10 flex flex-wrap gap-3">
            {ABOUT.curiosity.map((c, i) => (
              <li key={c}>
                <FadeIn>
                  <span className="inline-flex items-center gap-3 rounded-full border border-line bg-bg px-4 py-2.5 text-sm font-medium text-ink">
                    <span className="font-mono text-xs text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {c}
                  </span>
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy text-bg">
        <div className="closing-glow" aria-hidden />
        <div className="relative mx-auto max-w-[1480px] px-6 py-24 text-center sm:px-8 sm:py-32">
          <FadeIn>
            <p className="flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-bg/55">
              <span className="text-aqua">—</span> In one line
            </p>
            <blockquote className="mx-auto mt-6 max-w-4xl text-[clamp(1.8rem,4vw,3.8rem)] font-bold leading-[1.08] tracking-[-0.05em]">
              “{ABOUT.quote}”
            </blockquote>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <Button href="/projects" icon={<ArrowRight className="size-4" />}>
                Explore my projects
              </Button>
              <ArrowLink href={PROFILE.links.linkedin} external dark>
                LinkedIn
              </ArrowLink>
              <ArrowLink href={PROFILE.links.github} external dark>
                GitHub
              </ArrowLink>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

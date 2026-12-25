import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { CopyEmail } from "@/components/CopyEmail";
import { Button, Eyebrow, FadeIn } from "@/components/primitives";
import { CONTACT_PAGE, PROFILE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Email Yash Chhikara at work@yashchhikara.com, or find him on LinkedIn and GitHub.",
};

const LINKS = [
  {
    label: "LinkedIn",
    value: "in/yashchhikara",
    href: PROFILE.links.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "yashchhikara5",
    href: PROFILE.links.github,
    external: true,
  },
  {
    label: "CV",
    value: "PDF · backend .NET",
    href: PROFILE.cv,
    external: false,
    download: true,
  },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-navy text-bg">
      <div className="atmosphere" aria-hidden />
      <div className="relative mx-auto max-w-[1480px] px-6 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <FadeIn>
              <Eyebrow dark>— {CONTACT_PAGE.label}</Eyebrow>
              <h1 className="mt-6 max-w-2xl text-[clamp(2.6rem,5.2vw,5rem)] font-bold leading-[0.95] tracking-[-0.055em]">
                {CONTACT_PAGE.title}
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-bg/65 sm:text-lg">
                {CONTACT_PAGE.intro}
              </p>
            </FadeIn>

            <FadeIn>
              <div className="mt-12 border-t border-bg/10 pt-8">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-bg/45">
                  {CONTACT_PAGE.emailLabel}
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-3 block break-all text-2xl font-bold tracking-[-0.03em] text-bg transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-aqua focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua sm:text-4xl"
                >
                  {PROFILE.email}
                </a>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button
                    href={`mailto:${PROFILE.email}`}
                    icon={<ArrowRight className="size-4" />}
                  >
                    {CONTACT_PAGE.ctaLabel}
                  </Button>
                  <CopyEmail email={PROFILE.email} />
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="mt-12">
                <Eyebrow dark>01 / Elsewhere</Eyebrow>
                <h2 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.04em]">
                  {CONTACT_PAGE.channelsLabel}
                </h2>
                <ul className="mt-5 space-y-3">
                  {LINKS.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                        {...(l.download ? { download: "" } : {})}
                        className="group flex items-center justify-between gap-4 rounded-[18px] border border-bg/15 bg-bg/[0.04] px-5 py-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-aqua/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
                      >
                        <span className="min-w-0">
                          <span className="block font-mono text-xs uppercase tracking-[0.12em] text-bg/45">
                            {l.label}
                          </span>
                          <span className="mt-1 block truncate text-base font-semibold text-bg">
                            {l.value}
                          </span>
                        </span>
                        {l.download ? (
                          <Download className="size-4 shrink-0 text-bg/60" />
                        ) : (
                          <ArrowUpRight className="size-4 shrink-0 text-bg/60 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-aqua" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>

          <div>
            <FadeIn>
              <div>
                <Eyebrow dark>02 / Reach</Eyebrow>
                <h2 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.04em]">
                  {CONTACT_PAGE.bestLabel}
                </h2>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.1em] text-bg/45">
                  {CONTACT_PAGE.location}
                </p>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="mt-10 border-t border-bg/10 pt-8">
                <Eyebrow dark>03 / {CONTACT_PAGE.privacyLabel}</Eyebrow>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-bg/60">{CONTACT_PAGE.privacy}</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

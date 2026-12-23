import { ArrowUpRight } from "lucide-react";
import { Button, FadeIn, SectionIntro, TextLink } from "@/components/primitives";
import { CONTACT, PROFILE } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
        <SectionIntro
          index="06"
          label="Contact"
          title={
            <>
              Hiring someone who makes production <em className="italic text-rust">calm?</em>
            </>
          }
          intro={CONTACT.blurb}
        />

        <FadeIn>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href={`mailto:${PROFILE.email}`}>{CONTACT.ctaLabel}</Button>
            <TextLink href={PROFILE.cv} download>
              Download CV
            </TextLink>
          </div>
        </FadeIn>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2">
          {CONTACT.channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                rel={c.href.startsWith("mailto") ? undefined : "noreferrer"}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-card px-5 py-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <span className="min-w-0">
                  <span className="block font-mono text-xs uppercase tracking-[0.16em] text-faint">{c.label}</span>
                  <span className="mt-1 block truncate text-sm font-medium text-ink">{c.value}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-faint transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </a>
            </li>
          ))}
        </ul>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 font-mono text-xs uppercase tracking-[0.12em] text-faint">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName}
          </span>
          <span>
            {PROFILE.role} · {PROFILE.company}
          </span>
        </footer>
      </div>
    </section>
  );
}

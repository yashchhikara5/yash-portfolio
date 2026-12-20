import { ArrowUpRight, Github, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { ContactButton, SectionHeading } from "@/components/primitives";
import { CONTACT, PROFILE } from "@/lib/content";

const ICONS = {
  mail: Mail,
  phone: Phone,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
} as const;

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-10 px-5 pt-16 sm:px-8 md:px-10 md:pt-24">
      <div data-build="wipe">
        <SectionHeading>{CONTACT.heading}</SectionHeading>
      </div>

      <div className="mx-auto mt-8 flex max-w-[560px] flex-col items-center gap-8 text-center">
        <p data-build="type" className="text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-ink">
          {CONTACT.blurb}
        </p>
        <div data-build="pop">
          <ContactButton href={`mailto:${PROFILE.email}`}>{CONTACT.ctaLabel}</ContactButton>
        </div>
      </div>

      <ul className="mx-auto mt-14 grid max-w-4xl gap-3 sm:grid-cols-2">
        {CONTACT.channels.map((c) => {
          const Icon = ICONS[c.icon];
          return (
            <li key={c.label} data-build="pop">
              <a
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-full border border-line-strong bg-card px-4 py-3 transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-bg transition-colors duration-200 group-hover:bg-bg group-hover:text-ink">
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">{c.label}</span>
                  <span className="block truncate text-[14px] font-medium">{c.value}</span>
                </span>
                <ArrowUpRight className="ml-auto size-4 shrink-0 opacity-50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          );
        })}
      </ul>

      <footer className="mt-20 flex flex-wrap items-center justify-between gap-3 border-t border-line px-1 pb-28 pt-6 font-mono text-[10.5px] uppercase tracking-[0.12em] text-faint md:px-2">
        <span>
          © {new Date().getFullYear()} {PROFILE.fullName}
        </span>
        <span>
          {PROFILE.role} · {PROFILE.company} · {PROFILE.location}
        </span>
      </footer>
    </section>
  );
}

import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/lib/content";

const SOCIALS = [
  { label: "LinkedIn", href: PROFILE.links.linkedin },
  { label: "GitHub", href: PROFILE.links.github },
  { label: "Email", href: `mailto:${PROFILE.email}` },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#050d18] text-bg">
      <div className="mx-auto max-w-[1480px] px-6 sm:px-8">
        <div className="grid items-center gap-8 border-b border-bg/10 py-12 md:grid-cols-[auto_1fr_auto]">
          <div>
            <p className="text-base font-extrabold tracking-[-0.035em]">
              {PROFILE.fullName} <span className="text-aqua">.</span>
            </p>
            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-bg/45">
              Backend engineer · .NET
            </p>
          </div>
          <p className="text-center text-xl font-semibold tracking-[-0.03em] text-bg/80 md:text-2xl">
            Slow systems, made fast. Reports that stay right.
          </p>
          <a
            href="#main"
            className="inline-flex items-center gap-2.5 justify-self-start font-mono text-xs font-medium uppercase tracking-[0.1em] text-bg/70 transition-colors duration-300 hover:text-aqua focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua md:justify-self-end"
          >
            Back to top
            <ArrowUp className="size-3.5" />
          </a>
        </div>

        <div className="grid gap-3 py-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-bg/40 md:grid-cols-3">
          <p>© {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}</p>
          <p className="md:text-center">Next.js · static export · AWS S3 · Cloudflare</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1 md:justify-end">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="transition-colors duration-300 hover:text-aqua focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
              >
                {s.label} ↗
              </a>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}

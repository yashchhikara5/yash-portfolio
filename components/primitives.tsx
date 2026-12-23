import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

/* ------------------------------------------------------------------ */
/* FadeIn: CSS reveal on scroll. Visible by default, so text shows     */
/* without JavaScript, with reduced motion, or on slow connections.    */
/* ------------------------------------------------------------------ */

export function FadeIn({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`reveal ${className ?? ""}`}>{children}</div>;
}

/* ------------------------------------------------------------------ */
/* SectionIntro: label, serif heading, short intro line                */
/* ------------------------------------------------------------------ */

export function SectionIntro({
  label,
  title,
  intro,
  dark = false,
}: {
  label: string;
  title: ReactNode;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <FadeIn>
      <p className={`font-mono text-xs uppercase tracking-[0.2em] ${dark ? "text-bg/70" : "text-accent"}`}>{label}</p>
      <h2
        className={`mt-4 max-w-3xl font-display text-4xl leading-[1.05] tracking-[-0.01em] sm:text-5xl md:text-6xl ${
          dark ? "text-bg" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-bg/80" : "text-muted"}`}>
          {intro}
        </p>
      ) : null}
    </FadeIn>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons and links                                                   */
/* ------------------------------------------------------------------ */

export function Button({
  href,
  children,
  icon,
  size = "md",
}: {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  size?: "sm" | "md";
}) {
  return (
    <a
      href={href}
      className={`inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-ink text-sm font-semibold text-bg transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent active:scale-[0.98] ${FOCUS} ${
        size === "sm" ? "px-4 py-2.5" : "px-5 py-3"
      }`}
    >
      {children}
      {icon}
    </a>
  );
}

export function TextLink({
  href,
  children,
  external = false,
  download = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  download?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...(download ? { download: "" } : {})}
      className={`group inline-flex items-center gap-1.5 border-b border-line-strong pb-1 text-sm font-semibold text-ink transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-ink ${FOCUS} ${className}`}
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

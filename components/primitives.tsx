import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const BASE_CURVE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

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
/* Eyebrow: small uppercase mono label                                 */
/* ------------------------------------------------------------------ */

export function Eyebrow({
  children,
  dark = false,
  className = "",
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`font-mono text-xs uppercase tracking-[0.14em] ${
        dark ? "text-bg/60" : "text-faint"
      } ${className}`}
    >
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* SectionIntro: label column, big heading, intro line                 */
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
      <div className="grid gap-5 md:grid-cols-[minmax(150px,0.34fr)_minmax(0,1.66fr)] md:gap-x-12">
        <Eyebrow dark={dark} className="md:pt-2">
          — {label}
        </Eyebrow>
        <div>
          <h2
            className={`text-4xl font-bold leading-[0.98] tracking-[-0.055em] sm:text-5xl lg:text-6xl ${
              dark ? "text-bg" : "text-ink"
            }`}
          >
            {title}
          </h2>
          {intro ? (
            <p
              className={`mt-5 max-w-[760px] text-base leading-relaxed sm:text-lg ${
                dark ? "text-bg/65" : "text-muted"
              }`}
            >
              {intro}
            </p>
          ) : null}
        </div>
      </div>
    </FadeIn>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons and arrow links (uppercase mono, reference style)           */
/* ------------------------------------------------------------------ */

const BUTTON_VARIANTS = {
  primary: "border-[#386fe8] bg-[#386fe8] text-white hover:border-[#315fd1] hover:bg-[#315fd1]",
  ghost: "border-bg/35 bg-transparent text-bg hover:border-bg hover:bg-bg hover:text-navy",
} as const;

export function Button({
  href,
  children,
  icon,
  external = false,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  external?: boolean;
  variant?: keyof typeof BUTTON_VARIANTS;
}) {
  const classes = `inline-flex min-w-[200px] select-none items-center justify-between gap-6 rounded-[11px] border px-4 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.07em] transition-all duration-300 ${BASE_CURVE} hover:-translate-y-0.5 active:scale-[0.98] ${BUTTON_VARIANTS[variant]} ${FOCUS}`;
  const content = (
    <>
      <span>{children}</span>
      {icon ?? null}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {content}
      </a>
    );
  }
  if (href.startsWith("mailto:") || href.startsWith("http") || href.endsWith(".pdf")) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

export function ArrowLink({
  href,
  children,
  external = false,
  dark = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  dark?: boolean;
}) {
  const classes = `group inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.07em] transition-colors duration-300 ${BASE_CURVE} ${FOCUS} ${
    dark ? "text-bg hover:text-aqua" : "text-ink hover:text-accent"
  }`;
  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        className={`size-4 transition-transform duration-300 ${BASE_CURVE} group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
      />
    </>
  );

  if (external || href.startsWith("mailto:") || href.startsWith("http") || href.endsWith(".pdf")) {
    return (
      <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Tags                                                                */
/* ------------------------------------------------------------------ */

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1.5 font-mono text-xs uppercase tracking-[0.04em] text-muted">
      {children}
    </span>
  );
}

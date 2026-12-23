"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

/* ------------------------------------------------------------------ */
/* FadeIn: rises and fades in once when it scrolls into view           */
/* ------------------------------------------------------------------ */

export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* RevealText: words turn from muted to full colour, in reading order  */
/* ------------------------------------------------------------------ */

export function RevealText({ text, className = "" }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <p className={className}>{text}</p>;

  const words = text.split(" ");
  return (
    <motion.p
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -20% 0px" }}
      transition={{ staggerChildren: 0.045 }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          variants={{ hidden: { opacity: 0.22 }, show: { opacity: 1 } }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.p>
  );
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
      <p className={`font-mono text-xs uppercase tracking-[0.2em] ${dark ? "text-bg/60" : "text-accent"}`}>{label}</p>
      <h2
        className={`mt-4 max-w-3xl font-display text-4xl leading-[1.05] tracking-[-0.01em] sm:text-5xl md:text-6xl ${
          dark ? "text-bg" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-bg/70" : "text-muted"}`}>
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

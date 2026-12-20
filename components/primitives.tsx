"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

/* ------------------------------------------------------------------ */
/* FadeIn: fades and slides in when it scrolls into view               */
/* ------------------------------------------------------------------ */

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* SectionHeading: giant Anton heading, gradient text on light bands   */
/* ------------------------------------------------------------------ */

export function SectionHeading({
  children,
  dark = false,
  className = "",
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <h2
      data-build="wipe"
      className={`text-center font-display uppercase leading-[0.9] tracking-[-0.02em] text-[clamp(2.75rem,12vw,160px)] ${
        dark ? "text-bg" : "hero-heading"
      } ${className}`}
    >
      {children}
    </h2>
  );
}

/* ------------------------------------------------------------------ */
/* Magnet: the element leans toward the cursor when it comes close    */
/* ------------------------------------------------------------------ */

export function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className = "",
}: {
  children: ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let active = false;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const near = Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding;
      if (near) {
        if (!active) {
          active = true;
          el.style.transition = activeTransition;
        }
        el.style.transform = `translate3d(${dx / strength}px, ${dy / strength}px, 0)`;
      } else if (active) {
        active = false;
        el.style.transition = inactiveTransition;
        el.style.transform = "translate3d(0, 0, 0)";
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [padding, strength, activeTransition, inactiveTransition]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

export function ContactButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex select-none items-center justify-center whitespace-nowrap rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-none sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
      style={{
        background: "linear-gradient(123deg, #2A0004 7%, #B01721 37%, #E8221C 72%, #FD4B16 100%)",
        boxShadow: "0px 4px 4px rgba(176, 23, 33, 0.25), 4px 4px 12px #7A0A12 inset",
        outline: "2px solid #E3E3E3",
        outlineOffset: "-3px",
      }}
    >
      {children}
    </a>
  );
}

export function OutlineButton({ href, children, download = false }: { href: string; children: ReactNode; download?: boolean }) {
  return (
    <a
      href={href}
      {...(download ? { download: "" } : { target: "_blank", rel: "noreferrer" })}
      className="inline-flex select-none items-center justify-center whitespace-nowrap rounded-full border-2 border-ink px-8 py-3 text-xs font-medium uppercase tracking-widest text-ink transition-colors duration-200 hover:bg-ink hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:scale-[0.97] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
    >
      {children}
    </a>
  );
}

export function LiveProjectButton({ href, children = "Live Project" }: { href: string; children?: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex select-none items-center justify-center whitespace-nowrap rounded-full border-2 border-ink px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-ink transition-colors duration-200 hover:bg-ink/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:px-10 sm:py-3.5 sm:text-base"
    >
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* AnimatedText: each character fades from 20% to 100% with scroll    */
/* ------------------------------------------------------------------ */

function Char({
  progress,
  char,
  index,
  total,
}: {
  progress: MotionValue<number>;
  char: string;
  index: number;
  total: number;
}) {
  const start = Math.max(0, index / total - 0.1);
  const end = Math.min(1, Math.max(start + 0.001, index / total + 0.05));
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  const c = char === " " ? "\u00A0" : char;
  return (
    <span className="relative inline-block">
      <span className="opacity-0">{c}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {c}
      </motion.span>
    </span>
  );
}

export function AnimatedText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const words = text.split(" ");
  const total = text.length;
  let index = 0;

  return (
    <p ref={ref} className={className}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch) => (
            <Char key={index} progress={scrollYProgress} char={ch} index={index++} total={total} />
          ))}
          {wi < words.length - 1 ? (
            <Char progress={scrollYProgress} char=" " index={index++} total={total} />
          ) : null}
        </span>
      ))}
    </p>
  );
}

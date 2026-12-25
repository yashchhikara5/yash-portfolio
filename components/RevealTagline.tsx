"use client";

import { useEffect, useRef } from "react";

/**
 * Tagline reveal: each word goes from muted to full colour as it enters
 * the viewport. Without JavaScript (or with reduced motion) the text is
 * shown at full colour.
 */
export function RevealTagline({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(/\s+/);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spans = Array.from(el.querySelectorAll<HTMLElement>(".tagline-word"));
    if (reduce) return;

    el.classList.add("tagline-armed");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-on");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -14% 0px", threshold: 0.1 },
    );
    spans.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      el.classList.remove("tagline-armed");
    };
  }, [text]);

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="tagline-word inline-block mr-[0.24em]">
          {w}
        </span>
      ))}
    </p>
  );
}

"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin gradient rail on the left edge that fills as you scroll. */
export function ProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-[75] h-full w-[3px] origin-top bg-gradient-to-b from-ink via-flame to-ember"
      style={{ scaleY }}
    />
  );
}

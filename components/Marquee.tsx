"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MARQUEE, type MarqueeTile } from "@/lib/content";

/** Three copies so the row never runs out of tiles while it shifts with scroll. */
const TRIPLE = <T,>(arr: T[]): T[] => [...arr, ...arr, ...arr];

function Tile({ tile, index }: { tile: MarqueeTile; index: number }) {
  if (tile.image) {
    return (
      <div className="relative h-[150px] w-[240px] shrink-0 overflow-hidden rounded-2xl bg-ink sm:h-[200px] sm:w-[320px] md:h-[270px] md:w-[420px]">
        <img src={tile.image} alt={tile.label} loading="lazy" className="h-full w-full object-cover" />
      </div>
    );
  }

  const tone = index % 3;
  const skin =
    tone === 0
      ? "bg-ink text-bg"
      : tone === 1
        ? "text-white [background:linear-gradient(135deg,#2A0004_0%,#B01721_48%,#FD4B16_100%)]"
        : "border border-ink/15 bg-card text-ink";

  return (
    <div
      className={`relative flex h-[150px] w-[240px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-4 sm:h-[200px] sm:w-[320px] sm:p-5 md:h-[270px] md:w-[420px] md:p-6 ${skin}`}
    >
      {tone === 0 && (
        <span aria-hidden className="pointer-events-none absolute -bottom-10 -right-10 size-36 rounded-full bg-flame/50 blur-2xl" />
      )}
      {tone === 2 && (
        <span aria-hidden className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-flame/15 blur-xl" />
      )}
      <span className="relative flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] opacity-70">
        <span className="truncate">{tile.sub}</span>
        <ArrowUpRight className="size-4 shrink-0" />
      </span>
      <span className="relative font-display text-[clamp(26px,7vw,52px)] uppercase leading-[0.92] tracking-tight">
        {tile.label}
      </span>
    </div>
  );
}

export function Marquee() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - top + window.innerHeight) * 0.3);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const topTiles = TRIPLE(MARQUEE.top);
  const bottomTiles = TRIPLE(MARQUEE.bottom);
  const shift = offset - 200;

  return (
    <section ref={ref} aria-label="Highlights" className="relative overflow-x-clip bg-bg pb-10 pt-24 sm:pt-32 md:pt-40">
      <div data-build="wipe" className="flex flex-col gap-3">
        <div className="-ml-[200px] flex w-max gap-3 will-change-transform" style={{ transform: `translate3d(${shift}px, 0, 0)` }}>
          {topTiles.map((tile, i) => (
            <Tile key={`t-${i}`} tile={tile} index={i % MARQUEE.top.length} />
          ))}
        </div>
        <div className="-ml-[200px] flex w-max gap-3 will-change-transform" style={{ transform: `translate3d(${-shift}px, 0, 0)` }}>
          {bottomTiles.map((tile, i) => (
            <Tile key={`b-${i}`} tile={tile} index={i % MARQUEE.bottom.length} />
          ))}
        </div>
      </div>
    </section>
  );
}

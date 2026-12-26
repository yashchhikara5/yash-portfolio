"use client";

import { useEffect, useRef, useState } from "react";
import { HOME } from "@/lib/content";

const RADIUS_X = 37;
const RADIUS_Y = 33;

export function SystemsGraph() {
  const nodes = HOME.graph.nodes;
  const [angle, setAngle] = useState(0);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ startX: number; startAngle: number } | null>(null);
  const paused = useRef(false);
  const visible = useRef(true);
  const fieldRef = useRef<HTMLDivElement>(null);

  // Gentle rotation while visible. Stopped under reduced motion and while dragging or paused.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const field = fieldRef.current;
    if (reduce || !field) return;
    const io = new IntersectionObserver((entries) => {
      visible.current = entries[0]?.isIntersecting ?? true;
    });
    io.observe(field);
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (!drag.current && !paused.current && visible.current) {
        setAngle((a) => a + dt * 0.005);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const rad = (angle * Math.PI) / 180;
  const points = nodes.map((_, i) => {
    const a = (i / nodes.length) * Math.PI * 2 + rad;
    return {
      x: 50 + RADIUS_X * Math.cos(a),
      y: 50 + RADIUS_Y * Math.sin(a),
    };
  });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current = { startX: e.clientX, startAngle: angle };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setAngle(drag.current.startAngle + (e.clientX - drag.current.startX) * 0.45);
  };
  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  const current = nodes[active] ?? nodes[0];

  return (
    <div
      className="relative w-full max-w-[630px] overflow-hidden rounded-[26px] border border-[#344760] bg-[linear-gradient(145deg,#132541_0%,#0b172b_45%,#0a1d2b_100%)] text-bg shadow-[0_32px_90px_rgba(0,0,0,0.45)] lg:ml-auto"
      onPointerEnter={() => {
        paused.current = true;
      }}
      onPointerLeave={() => {
        paused.current = false;
      }}
      onFocus={() => {
        paused.current = true;
      }}
      onBlur={() => {
        paused.current = false;
      }}
    >
      <span
        aria-hidden
        className="absolute left-[20%] top-0 h-px w-[60%] bg-[linear-gradient(90deg,transparent,#91acff,transparent)]"
      />

      <div className="flex items-center justify-between gap-3 px-6 pt-6 sm:px-7">
        <p className="text-base font-semibold tracking-[-0.025em] text-[#e4ebfa]">{HOME.graph.title}</p>
        <p className="shrink-0 font-mono text-xs tracking-[0.08em] text-[#95aaca]">{HOME.graph.code}</p>
      </div>

      <div
        ref={fieldRef}
        role="group"
        aria-label="Systems map. Drag to rotate and pick a node."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`relative mx-auto aspect-square w-full touch-none select-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full">
          <defs>
            <radialGradient id="orb-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4c7dff" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#1d3a7a" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#07111f" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="orb-core" cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#6ea2ff" />
              <stop offset="100%" stopColor="#122a63" />
            </radialGradient>
          </defs>

          <circle cx="50" cy="50" r="43" fill="none" stroke="rgb(245 247 251 / 0.07)" strokeWidth="0.3" />
          <ellipse cx="50" cy="50" rx="44" ry="17" fill="none" stroke="rgb(76 125 255 / 0.35)" strokeWidth="0.35" transform="rotate(-26 50 50)" />
          <ellipse cx="50" cy="50" rx="44" ry="17" fill="none" stroke="rgb(45 226 197 / 0.28)" strokeWidth="0.35" transform="rotate(32 50 50)" />

          {points.map((p, i) => {
            const next = points[(i + 1) % points.length];
            return (
              <g key={i}>
                <line x1="50" y1="50" x2={p.x} y2={p.y} stroke="rgb(76 125 255 / 0.3)" strokeWidth="0.32" />
                <line x1={p.x} y1={p.y} x2={next.x} y2={next.y} stroke="rgb(245 247 251 / 0.08)" strokeWidth="0.25" />
              </g>
            );
          })}

          <circle cx="50" cy="50" r="16" fill="url(#orb-glow)" />
          <circle cx="50" cy="50" r="8.4" fill="url(#orb-core)" stroke="rgb(145 172 255 / 0.85)" strokeWidth="0.5" />
          <text
            x="50"
            y="49.7"
            textAnchor="middle"
            fill="#eaf1ff"
            fontFamily="var(--font-mono, monospace)"
            fontSize="4.4"
            letterSpacing="0.2"
          >
            YA
          </text>
          <text
            x="50"
            y="55.4"
            textAnchor="middle"
            fill="#b9c9e6"
            fontFamily="var(--font-sans, sans-serif)"
            fontSize="2.1"
            letterSpacing="0.15"
          >
            Systems
          </text>
        </svg>

        {nodes.map((node, i) => {
          const p = points[i];
          const isActive = i === active;
          return (
            <button
              key={node.label}
              type="button"
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-pressed={isActive}
              className={`absolute hidden -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[10px] border px-3 py-2 font-mono text-xs leading-none transition-[background-color,border-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua active:scale-95 sm:block ${
                isActive
                  ? "border-aqua bg-aqua text-navy shadow-[0_0_24px_rgba(45,226,197,0.35)]"
                  : "border-[#344760] bg-[#0d1b31]/90 text-[#c8d5ea] shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:border-[#7d9bff]/70 hover:text-white"
              }`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      {/* Small screens: the ring labels overlap, so show them as wrapped chips instead. */}
      <div className="flex flex-wrap gap-2 px-6 pb-5 sm:hidden">
        {nodes.map((node, i) => {
          const isActive = i === active;
          return (
            <button
              key={node.label}
              type="button"
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-pressed={isActive}
              className={`rounded-[10px] border px-2.5 py-2 font-mono text-[11px] leading-none transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua active:scale-95 ${
                isActive
                  ? "border-aqua bg-aqua text-navy"
                  : "border-[#344760] bg-[#0d1b31]/90 text-[#c8d5ea]"
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      <div className="mx-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-bg/10 px-0 py-4 sm:mx-7">
        <span className="font-mono text-xs tracking-[0.08em] text-aqua">
          {String(active + 1).padStart(2, "0")} / {String(nodes.length).padStart(2, "0")}
        </span>
        <span className="text-sm font-semibold">{current.label}</span>
        <span className="text-sm text-bg/60">— {current.detail}</span>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-bg/10 px-6 py-3 font-mono text-xs tracking-[0.06em] text-bg/45 sm:px-7">
        <span>Explore a node</span>
        <span>Drag to rotate →</span>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";

const STEPS = [
  { n: "01", title: "Files land in S3", text: "Consolidated archives up to ~8 GB zipped, ~750 files a weekday." },
  { n: "02", title: "Events, filtered", text: "EventBridge rules route what matters into SQS queues with DLQs." },
  { n: "03", title: ".NET workers process", text: "Streaming, bounded batching, distributed locks — effectively once." },
  { n: "04", title: "Reports stay right", text: "Reconciled, dispatched, and runbooked when production pushes back." },
];

const STACK = ["C# · .NET 10", "AWS S3 · SQS · Lambda", "MySQL", "Docker · Helm", "GitHub Actions"];

export function ProductionShape() {
  const [active, setActive] = useState(0);
  return (
    <div className="overflow-hidden rounded-[26px] border border-bg/12 bg-white/[0.04] p-6 shadow-[0_34px_80px_rgba(0,0,0,0.35)] backdrop-blur sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-aqua">— The shape of my production work</p>
      <ol className="mt-7 space-y-0">
        {STEPS.map((s, i) => (
          <li key={s.n} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} className={`relative flex cursor-pointer gap-5 rounded-2xl px-3 py-3 pb-7 transition-all duration-300 last:pb-3 ${active === i ? "bg-white/[0.06]" : "opacity-60 hover:opacity-90"}`}>
            {i < STEPS.length - 1 ? (
              <span aria-hidden className="absolute left-[19px] top-11 h-[calc(100%-2.4rem)] w-px bg-bg/15" />
            ) : null}
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-aqua/40 bg-navy font-mono text-xs text-aqua">
              {s.n}
            </span>
            <div className="pt-1.5">
              <h3 className="text-xl font-bold tracking-[-0.03em] text-bg">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-bg/60">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap gap-2 border-t border-bg/10 pt-6">
        {STACK.map((t) => (
          <span key={t} className="rounded-full border border-bg/20 px-3.5 py-1.5 font-mono text-xs text-bg/80">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

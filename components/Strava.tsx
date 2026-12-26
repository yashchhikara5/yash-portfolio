"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { FadeIn, Eyebrow } from "@/components/primitives";
import { BEYOND, type LiveStrava, STRAVA_FALLBACK } from "@/lib/content";

const WEEK_COLORS = {
  runs: "bg-bg",
  rides: "bg-aqua",
  strength: "bg-blue",
} as const;

const LEGEND = [
  { key: "runs", label: "Runs" },
  { key: "rides", label: "Rides" },
  { key: "strength", label: "Gym" },
] as const;

function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.round((seconds % 3600) / 60);
  return minutes === 60 ? `${hours + 1}h 0m` : `${hours}h ${minutes}m`;
}

function weekLabel(start: string) {
  const d = new Date(`${start}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

export function Strava() {
  const [live, setLive] = useState<LiveStrava>(STRAVA_FALLBACK);

  useEffect(() => {
    let alive = true;
    fetch(`/strava.json?t=${Date.now()}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (alive && data?.stats) setLive(data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const stats = live.stats ?? STRAVA_FALLBACK.stats!;
  const year = stats.year ?? "";
  const weeks = stats.weeks ?? [];
  const totals = weeks.map((w) => w.runs + w.rides + w.strength);
  const maxWeek = Math.max(1, ...totals);
  const hasWeeks = totals.some((t) => t > 0);
  const half = stats.best_efforts?.find((e) => e.label === "Half")?.time;

  const date = live.updated_at ? new Date(live.updated_at) : null;
  const synced =
    date && !Number.isNaN(date.getTime())
      ? date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
      : null;

  const counters = [
    {
      value: String(stats.strength_sessions ?? 0),
      label: `gym sessions in ${year} · ${formatDuration(stats.strength_seconds ?? 0)}`,
    },
    {
      value: String(stats.runs ?? 0),
      label: `runs · ${(stats.run_km ?? 0).toFixed(1)} km all time · ${(stats.run_km_this_year ?? 0).toFixed(1)} km in ${year}`,
    },
    {
      value: String(stats.rides ?? 0),
      label: `rides · ${(stats.ride_km ?? 0).toFixed(1)} km`,
    },
    {
      value: half ?? "—",
      label: "half marathon best effort in a training run",
    },
  ];

  return (
    <section id="training" className="scroll-mt-20 bg-navy text-bg">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <Eyebrow dark>— {BEYOND.label} · {BEYOND.eyebrow}</Eyebrow>
              <h2 className="mt-5 text-[clamp(2.2rem,4.4vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.05em]">
                {BEYOND.titleLead} <span className="text-aqua">{BEYOND.titleAccent}</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-bg/65">{BEYOND.intro}</p>
          </div>
        </FadeIn>

        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
          {counters.map((c) => (
            <FadeIn key={c.label}>
              <div>
                <dt className="text-4xl font-bold leading-none tracking-tight sm:text-5xl">{c.value}</dt>
                <dd className="mt-2.5 max-w-[16rem] text-sm leading-relaxed text-bg/70">{c.label}</dd>
              </div>
            </FadeIn>
          ))}
        </dl>

        {hasWeeks ? (
          <FadeIn className="mt-10">
            <div className="rounded-2xl border border-bg/12 bg-navy-2 p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-bg/75">Last 12 weeks</h3>
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-bg/70">
                  {LEGEND.map((item) => (
                    <li key={item.key} className="flex items-center gap-2">
                      <span className={`size-2.5 rounded-sm ${WEEK_COLORS[item.key]}`} /> {item.label}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <div className="flex h-24 items-end gap-1.5 sm:gap-3">
                  {weeks.map((w, i) => {
                    const total = totals[i];
                    const height = Math.max(4, Math.round((total / maxWeek) * 100));
                    return (
                      <div key={w.start} className="flex h-full flex-1 flex-col items-center justify-end">
                        <div
                          className="flex w-full max-w-8 flex-col-reverse justify-end gap-px overflow-hidden rounded-t-md"
                          style={{ height: `${height}%` }}
                          title={`${weekLabel(w.start)}: ${w.runs} runs, ${w.rides} rides, ${w.strength} gym`}
                        >
                          {LEGEND.map(({ key }) =>
                            w[key] > 0 ? (
                              <span key={key} className={WEEK_COLORS[key]} style={{ flexGrow: w[key] }} />
                            ) : null,
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2.5 flex gap-1.5 sm:gap-3">
                  {weeks.map((w, i) => (
                    <span
                      key={w.start}
                      className="flex-1 text-center font-mono text-xs uppercase tracking-[0.06em] text-bg/55"
                    >
                      {i % 2 === 0 ? weekLabel(w.start) : ""}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        ) : null}

        <FadeIn>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <a
              href={BEYOND.stravaProfile}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 border-b border-bg/40 pb-1 text-sm font-semibold text-bg transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-aqua hover:text-aqua focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
            >
              {BEYOND.stravaLabel}
              <ExternalLink className="size-3.5" />
            </a>
            {synced ? (
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-bg/55">
                Strava numbers synced {synced}
              </p>
            ) : null}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

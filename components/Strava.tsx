"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { GymArt, RunArt, TravelArt } from "@/components/art";
import { Photo } from "@/components/Photo";
import { FadeIn, SectionIntro, TextLink } from "@/components/primitives";
import { BEYOND, type LiveStrava, STRAVA_FALLBACK } from "@/lib/content";

const LIFE_ART = { gym: GymArt, run: RunArt, travel: TravelArt } as const;

const WEEK_COLORS = {
  runs: "bg-[#f6f2e9]",
  rides: "bg-[#e0a13a]",
  strength: "bg-[#2f9e78]",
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
      ? date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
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
      label: "half marathon best effort",
    },
  ];

  return (
    <section id="off-the-clock" className="scroll-mt-20 border-t border-line">
      <div className="bg-ink text-bg">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20">
          <SectionIntro
            dark
            label={BEYOND.eyebrow}
            title={
              <>
                {BEYOND.titleLead} <em className="italic text-gold">{BEYOND.titleAccent}</em>
              </>
            }
            intro={BEYOND.intro}
          />

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
            {counters.map((c) => (
              <FadeIn key={c.label}>
                <div>
                  <dt className="font-display text-4xl leading-none text-bg sm:text-5xl">{c.value}</dt>
                  <dd className="mt-2.5 max-w-[16rem] text-sm leading-relaxed text-bg/80">{c.label}</dd>
                </div>
              </FadeIn>
            ))}
          </dl>

          {hasWeeks ? (
            <FadeIn className="mt-10">
              <div className="rounded-2xl border border-bg/15 bg-bg/[0.04] p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-bg/75">Last 12 weeks</h3>
                  <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-bg/75">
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
                        className="flex-1 text-center font-mono text-[10px] uppercase tracking-[0.08em] text-bg/65"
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
              <TextLink href={BEYOND.stravaProfile} external className="border-bg/40 text-bg hover:border-bg">
                {BEYOND.stravaLabel}
                <ExternalLink className="size-3.5" />
              </TextLink>
              {synced ? (
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-bg/65">
                  Strava numbers synced {synced}
                </p>
              ) : null}
            </div>
          </FadeIn>

          {/* Life outside work: compact row inside the same band. */}
          <div className="mt-10 border-t border-bg/15 pt-7">
            <FadeIn>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">{BEYOND.label}</p>
            </FadeIn>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {BEYOND.life.map((b) => {
                const Art = LIFE_ART[b.id];
                return (
                  <FadeIn key={b.id} className="h-full">
                    <article className="flex h-full items-center gap-4 rounded-xl border border-bg/15 bg-bg/[0.04] p-3">
                      <div className="size-[72px] shrink-0 overflow-hidden rounded-lg bg-ink">
                        <Photo src={b.photo} alt={b.title}>
                          <Art />
                        </Photo>
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">{b.label}</p>
                        <h4 className="mt-0.5 font-display text-lg italic leading-tight text-bg">{b.title}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-bg/80">{b.text}</p>
                      </div>
                    </article>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

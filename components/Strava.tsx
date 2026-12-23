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

function formatDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.round((seconds % 3600) / 60);
  return minutes === 60 ? `${hours + 1}h 0m` : `${hours}h ${minutes}m`;
}

function formatKm(km: number) {
  return km.toFixed(1);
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
        if (!alive || !data || typeof data !== "object") return;
        setLive((prev) => ({
          ...prev,
          ...data,
          stats: data.stats ?? prev.stats,
        }));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const stats = live.stats ?? STRAVA_FALLBACK.stats!;
  const date = live.updated_at ? new Date(live.updated_at) : null;
  const synced =
    date && !Number.isNaN(date.getTime())
      ? date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
      : null;

  const weeks = stats.weeks ?? [];
  const maxWeek = Math.max(1, ...weeks.map((w) => w.runs + w.rides + w.strength));
  const hasWeeks = weeks.some((w) => w.runs + w.rides + w.strength > 0);

  const counters = [
    {
      value: String(stats.strength_sessions ?? 0),
      label: `gym sessions in ${stats.year ?? ""} · ${formatDuration(stats.strength_seconds ?? 0)}`,
    },
    {
      value: String(stats.runs ?? 0),
      label: `runs all time · ${formatKm(stats.run_km ?? 0)} km (${formatKm(stats.run_km_this_year ?? 0)} km in ${stats.year ?? ""})`,
    },
    {
      value: String(stats.rides ?? 0),
      label: `rides · ${formatKm(stats.ride_km ?? 0)} km`,
    },
    {
      value: stats.best_efforts?.find((e) => e.label === "Half")?.time ?? "—",
      label: "half marathon best effort",
    },
  ];

  return (
    <section id="off-the-clock" className="scroll-mt-20 border-t border-line">
      <div className="bg-ink text-bg">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
          <SectionIntro
            dark
            label={BEYOND.eyebrow}
            title={
              <>
                The training <em className="italic text-gold">log.</em>
              </>
            }
            intro={BEYOND.intro}
          />

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
            {counters.map((c, i) => (
              <FadeIn key={c.label} delay={i * 0.06}>
                <div>
                  <dt className="font-display text-5xl leading-none text-bg sm:text-6xl">{c.value}</dt>
                  <dd className="mt-3 max-w-[16rem] text-sm leading-relaxed text-bg/70">{c.label}</dd>
                </div>
              </FadeIn>
            ))}
          </dl>

          <FadeIn className="mt-14">
            <div className="rounded-2xl border border-bg/15 bg-bg/[0.04] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-bg/60">Last 12 weeks</h3>
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-bg/60">
                  <li className="flex items-center gap-2">
                    <span className={`size-2.5 rounded-sm ${WEEK_COLORS.runs}`} /> Runs
                  </li>
                  <li className="flex items-center gap-2">
                    <span className={`size-2.5 rounded-sm ${WEEK_COLORS.rides}`} /> Rides
                  </li>
                  <li className="flex items-center gap-2">
                    <span className={`size-2.5 rounded-sm ${WEEK_COLORS.strength}`} /> Gym
                  </li>
                </ul>
              </div>

              {hasWeeks ? (
                <div className="mt-6">
                  <div className="flex h-36 items-end gap-1.5 sm:gap-3">
                    {weeks.map((w) => {
                      const total = w.runs + w.rides + w.strength;
                      const height = Math.max(4, Math.round((total / maxWeek) * 100));
                      return (
                        <div key={w.start} className="flex h-full flex-1 flex-col items-center justify-end">
                          <div
                            className="flex w-full max-w-8 flex-col-reverse justify-end gap-px overflow-hidden rounded-t-md"
                            style={{ height: `${height}%` }}
                            title={`${weekLabel(w.start)}: ${w.runs} runs, ${w.rides} rides, ${w.strength} gym`}
                          >
                            {w.runs > 0 ? (
                              <span className={WEEK_COLORS.runs} style={{ flexGrow: w.runs }} />
                            ) : null}
                            {w.rides > 0 ? (
                              <span className={WEEK_COLORS.rides} style={{ flexGrow: w.rides }} />
                            ) : null}
                            {w.strength > 0 ? (
                              <span className={WEEK_COLORS.strength} style={{ flexGrow: w.strength }} />
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex gap-1.5 sm:gap-3">
                    {weeks.map((w, i) => (
                      <span
                        key={w.start}
                        className="flex-1 text-center font-mono text-[10px] uppercase tracking-[0.08em] text-bg/45"
                      >
                        {i % 2 === 0 ? weekLabel(w.start) : ""}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="mt-5 text-sm leading-relaxed text-bg/60">
                  The weekly chart appears after the next Strava sync.
                </p>
              )}

              {stats.best_efforts?.length ? (
                <ul className="mt-8 flex flex-wrap gap-2">
                  {stats.best_efforts.map((e) => (
                    <li
                      key={e.label}
                      className="rounded-full border border-bg/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-bg/75"
                    >
                      {e.label} · {e.time}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </FadeIn>

          <FadeIn>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <TextLink href={BEYOND.stravaProfile} external className="border-bg/40 text-bg hover:border-bg">
                {BEYOND.stravaLabel}
                <ExternalLink className="size-3.5" />
              </TextLink>
              {synced ? (
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-bg/45">
                  Strava numbers synced {synced}
                </p>
              ) : null}
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24">
        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{BEYOND.label}</p>
          <h3 className="mt-4 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl">
            A little more <em className="italic text-accent">human.</em>
          </h3>
        </FadeIn>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {BEYOND.life.map((b, i) => {
            const Art = LIFE_ART[b.id as keyof typeof LIFE_ART] ?? GymArt;
            return (
              <FadeIn key={b.id} delay={i * 0.08} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card">
                  <div className="aspect-[4/3] overflow-hidden border-b border-line bg-ink">
                    <Photo src={b.photo} alt={b.title}>
                      <Art />
                    </Photo>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{b.label}</p>
                    <h4 className="mt-2 font-display text-2xl italic leading-tight text-ink">{b.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{b.text}</p>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { FadeIn, SectionIntro, TextLink } from "@/components/primitives";
import { BEYOND, BEYOND_INTRO } from "@/lib/content";

/**
 * Live activity numbers. scripts/sync_garmin.py writes public/fitness.json
 * from Garmin Connect. If the file is missing, the static card text stays.
 */
type LiveFitness = {
  updated_at?: string;
  cards?: Partial<Record<string, string>>;
};

export function Beyond() {
  const [live, setLive] = useState<LiveFitness | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(`/fitness.json?t=${Date.now()}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (alive && data && typeof data === "object") setLive(data);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const date = live?.updated_at ? new Date(live.updated_at) : null;
  const synced =
    date && !Number.isNaN(date.getTime())
      ? date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
      : null;

  return (
    <section id="beyond" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-24 md:py-28">
        <SectionIntro
          index="07"
          label="Beyond work"
          title={
            <>
              A little more <em className="italic text-rust">human.</em>
            </>
          }
          intro={BEYOND_INTRO}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {BEYOND.map((b, i) => (
            <FadeIn key={b.id} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-rust">{b.label}</p>
                <h3 className="mt-3 font-display text-3xl italic leading-tight text-ink">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{live?.cards?.[b.id] ?? b.text}</p>
                {b.href ? (
                  <div className="mt-auto pt-5">
                    <TextLink href={b.href} external>
                      {b.linkLabel ?? "View more"}
                    </TextLink>
                  </div>
                ) : null}
              </article>
            </FadeIn>
          ))}
        </div>

        {synced ? (
          <p className="mt-6 text-right font-mono text-xs uppercase tracking-[0.14em] text-faint">
            Garmin numbers synced {synced}
          </p>
        ) : null}
      </div>
    </section>
  );
}

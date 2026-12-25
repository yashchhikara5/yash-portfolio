import type { ReactNode } from "react";
import { Eyebrow } from "@/components/primitives";

/** Dark navy page header used by the inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  meta,
  action,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string | readonly string[];
  meta?: string;
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-bg">
      <div className="atmosphere" aria-hidden />
      <div className="relative mx-auto max-w-[1480px] px-6 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <div
          className={
            children
              ? "grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16"
              : "max-w-4xl"
          }
        >
          <div>
            <Eyebrow dark>{eyebrow}</Eyebrow>
            <h1 className="mt-6 text-[clamp(2.6rem,5.4vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.055em]">
              {title}
            </h1>
            {intro ? (
              <div className="mt-7 max-w-[720px] space-y-4 text-base leading-relaxed text-bg/65 sm:text-lg">
                {(Array.isArray(intro) ? intro : [intro]).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ) : null}
            {action ? <div className="mt-9">{action}</div> : null}
            {meta ? (
              <p className="mt-10 font-mono text-xs uppercase tracking-[0.12em] text-bg/45">{meta}</p>
            ) : null}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}

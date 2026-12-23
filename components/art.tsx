/**
 * Code-drawn art for the site. Each piece uses the site palette
 * (ivory #f6f2e9, ink #10241c, accent #0f6b4f, gold #d99a2b) and
 * scales to fill its frame.
 */

import type { ReactNode } from "react";

const CREAM = "#f6f2e9";
const INK = "#10241c";
const ACCENT = "#0f6b4f";
const GOLD = "#d99a2b";

function Frame({
  viewBox,
  label,
  className = "",
  children,
}: {
  viewBox: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
      className={`h-full w-full ${className}`}
    >
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Hero portrait placeholder (swap with public/photos/portrait.jpg)    */
/* ------------------------------------------------------------------ */

export function PortraitArt({ className = "" }: { className?: string }) {
  const dots = [];
  for (let y = 0; y < 20; y++) {
    for (let x = 0; x < 15; x++) {
      dots.push(<circle key={`${x}-${y}`} cx={20 + x * 40} cy={20 + y * 40} r="2.4" />);
    }
  }
  return (
    <Frame viewBox="0 0 600 800" label="Editorial portrait illustration" className={className}>
      <rect width="600" height="800" fill={INK} />
      <g fill={CREAM} opacity="0.09">
        {dots}
      </g>
      <circle cx="300" cy="340" r="252" fill={ACCENT} opacity="0.72" />
      <circle cx="300" cy="340" r="252" fill="none" stroke={GOLD} strokeWidth="2" opacity="0.7" />
      <circle cx="300" cy="340" r="292" fill="none" stroke={CREAM} strokeWidth="1" opacity="0.18" />
      {/* shoulders and torso */}
      <path d="M96 800 C104 640 196 566 300 566 C404 566 496 640 504 800 Z" fill={CREAM} />
      <path d="M238 566 L300 690 L362 566 Z" fill={INK} opacity="0.9" />
      {/* neck */}
      <rect x="264" y="452" width="72" height="120" rx="28" fill="#e7dcc8" />
      {/* head */}
      <ellipse cx="300" cy="330" rx="108" ry="132" fill="#eee4cf" />
      {/* hair */}
      <path d="M196 302 C196 208 246 168 302 168 C366 168 408 214 406 306 C390 254 350 232 300 232 C250 232 212 256 196 302 Z" fill={INK} />
      {/* rim light */}
      <path d="M406 250 C424 300 418 372 384 420" fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round" />
      {/* simple features: calm, editorial */}
      <circle cx="262" cy="322" r="7" fill={INK} />
      <circle cx="338" cy="322" r="7" fill={INK} />
      <path d="M256 288 Q264 280 274 284" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M326 284 Q336 280 344 288" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M276 390 Q300 406 324 390" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <rect x="330" y="690" width="120" height="40" rx="20" fill={ACCENT} opacity="0.9" />
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Off the clock art (swap with public/photos/*.jpg)                   */
/* ------------------------------------------------------------------ */

export function GymArt({ className = "" }: { className?: string }) {
  return (
    <Frame viewBox="0 0 800 600" label="Gym illustration with a barbell" className={className}>
      <rect width="800" height="600" fill={INK} />
      <defs>
        <radialGradient id="gym-glow" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor={ACCENT} stopOpacity="0.85" />
          <stop offset="100%" stopColor={INK} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#gym-glow)" />
      <ellipse cx="400" cy="470" rx="300" ry="34" fill={CREAM} opacity="0.08" />
      <rect x="120" y="330" width="560" height="14" rx="7" fill={CREAM} />
      <g>
        <rect x="176" y="250" width="34" height="174" rx="10" fill={ACCENT} />
        <rect x="222" y="274" width="28" height="126" rx="9" fill={CREAM} opacity="0.86" />
        <rect x="590" y="250" width="34" height="174" rx="10" fill={ACCENT} />
        <rect x="550" y="274" width="28" height="126" rx="9" fill={CREAM} opacity="0.86" />
      </g>
      <g fill={CREAM} opacity="0.4">
        <circle cx="520" cy="180" r="3" />
        <circle cx="544" cy="148" r="2" />
        <circle cx="484" cy="140" r="2.4" />
        <circle cx="560" cy="206" r="1.8" />
        <circle cx="450" cy="196" r="2" />
      </g>
    </Frame>
  );
}

export function RunArt({ className = "" }: { className?: string }) {
  return (
    <Frame viewBox="0 0 800 600" label="Runner on a road at dawn" className={className}>
      <defs>
        <linearGradient id="run-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7efd9" />
          <stop offset="100%" stopColor="#e3c98f" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#run-sky)" />
      <circle cx="560" cy="210" r="86" fill={GOLD} />
      <path d="M0 360 L180 250 L330 360 Z" fill={INK} opacity="0.22" />
      <path d="M260 360 L480 220 L680 360 Z" fill={INK} opacity="0.3" />
      <rect y="360" width="800" height="240" fill={INK} opacity="0.88" />
      <path d="M330 360 L470 360 L800 600 L0 600 Z" fill={CREAM} opacity="0.2" />
      <g fill={CREAM} opacity="0.75">
        <rect x="394" y="390" width="12" height="40" rx="6" />
        <rect x="392" y="452" width="16" height="52" rx="8" />
        <rect x="388" y="524" width="24" height="58" rx="10" />
      </g>
      {/* runner */}
      <g fill={INK}>
        <circle cx="360" cy="404" r="12" />
        <path d="M344 420 L378 420 L386 466 L370 466 L364 442 L352 468 L336 464 Z" />
        <path d="M344 466 L358 504 L348 506 L330 470 Z" />
        <path d="M366 466 L382 500 L392 494 L376 462 Z" />
      </g>
    </Frame>
  );
}

export function TravelArt({ className = "" }: { className?: string }) {
  return (
    <Frame viewBox="0 0 800 600" label="Mountain road at sunset" className={className}>
      <defs>
        <linearGradient id="travel-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={INK} />
          <stop offset="55%" stopColor={ACCENT} />
          <stop offset="100%" stopColor="#e3c98f" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#travel-sky)" />
      <circle cx="420" cy="300" r="64" fill={CREAM} />
      <path d="M0 600 L0 420 L170 290 L330 420 L470 310 L640 420 L800 330 L800 600 Z" fill={INK} opacity="0.72" />
      <path d="M0 600 L0 490 L210 380 L390 490 L560 400 L800 500 L800 600 Z" fill={INK} opacity="0.92" />
      <path d="M470 600 C440 540 500 510 420 470 C380 450 440 430 410 410" fill="none" stroke={CREAM} strokeWidth="10" strokeLinecap="round" opacity="0.65" />
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Project covers                                                      */
/* ------------------------------------------------------------------ */

function FraudCover({ className = "" }: { className?: string }) {
  const hot = new Set([34, 35, 50, 51, 52, 67, 68, 69, 84, 85, 101, 118]);
  const cells = [];
  for (let row = 0; row < 11; row++) {
    for (let col = 0; col < 16; col++) {
      const i = row * 16 + col;
      const isHot = hot.has(i);
      cells.push(
        <rect
          key={i}
          x={48 + col * 44}
          y={52 + row * 44}
          width="34"
          height="34"
          rx="6"
          fill={isHot ? (i % 3 === 0 ? GOLD : ACCENT) : "#173328"}
        />,
      );
    }
  }
  return (
    <Frame viewBox="0 0 800 600" label="Fraud risk heat grid" className={className}>
      <rect width="800" height="600" fill={INK} />
      {cells}
    </Frame>
  );
}

function StravaCover({ className = "" }: { className?: string }) {
  const nodes = [
    { x: 46, label: "WEBHOOK" },
    { x: 240, label: "SQS + DLQ" },
    { x: 440, label: "WORKER" },
    { x: 628, label: "S3 JSON" },
  ];
  return (
    <Frame viewBox="0 0 800 600" label="Strava sync pipeline: webhook to SQS to worker to S3" className={className}>
      <rect width="800" height="600" fill={INK} />
      <g opacity="0.2" stroke={CREAM} strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={60 + i * 60} x2="800" y2={60 + i * 60} />
        ))}
      </g>
      {nodes.map((n, i) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y="236"
            width="126"
            height="92"
            rx="18"
            fill={i === 2 ? ACCENT : "#173328"}
            stroke={i === 3 ? GOLD : CREAM}
            strokeOpacity={i === 3 ? 1 : 0.22}
            strokeWidth="2"
          />
          <text
            x={n.x + 63}
            y="289"
            textAnchor="middle"
            fill={CREAM}
            fontFamily="ui-monospace, monospace"
            fontSize="16"
            letterSpacing="1.5"
          >
            {n.label}
          </text>
          {i < nodes.length - 1 ? (
            <path
              d={`M${n.x + 132} 282 h46 m-12 -10 l12 10 l-12 10`}
              fill="none"
              stroke={GOLD}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
        </g>
      ))}
      <rect x="290" y="386" width="220" height="62" rx="14" fill="none" stroke={CREAM} strokeOpacity="0.25" strokeWidth="2" />
      <text
        x="400"
        y="423"
        textAnchor="middle"
        fill={CREAM}
        fillOpacity="0.7"
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        letterSpacing="1.5"
      >
        DYNAMODB
      </text>
      <path d="M503 386 V330" fill="none" stroke={CREAM} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="5 6" />
      <text
        x="400"
        y="132"
        textAnchor="middle"
        fill={GOLD}
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        letterSpacing="2.5"
      >
        STRAVA → SITE
      </text>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Work story diagrams                                                 */
/* ------------------------------------------------------------------ */

export function SpeedDiagram() {
  return (
    <div className="flex h-full flex-col justify-center gap-6 px-6 py-8 sm:px-10">
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Before</span>
          <span className="font-display text-3xl leading-none text-ink sm:text-4xl">7h 21m</span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-ink/10">
          <div className="h-full w-full rounded-full bg-ink/35" />
        </div>
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">After</span>
          <span className="font-display text-3xl leading-none text-accent sm:text-4xl">2h 11m</span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-ink/10">
          <div className="h-full w-[30%] rounded-full bg-accent" />
        </div>
      </div>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
        1.4 GB test archive · production archives reach ~8 GB zipped
      </p>
    </div>
  );
}

export function LockDiagram() {
  const steps = [
    { k: "01", t: "Acquire", d: "Insert one row, keyed by the S3 file key" },
    { k: "02", t: "Heartbeat", d: "Renew the lease while the batch runs" },
    { k: "03", t: "Takeover", d: "Only a stale lease can change owner" },
  ];
  return (
    <ol className="flex h-full flex-col justify-center gap-3 px-6 py-8 sm:px-10">
      {steps.map((s) => (
        <li key={s.k} className="flex gap-4">
          <span className="mt-1 font-mono text-[11px] tracking-[0.18em] text-accent">{s.k}</span>
          <div>
            <p className="font-display text-xl leading-tight text-ink">{s.t}</p>
            <p className="text-xs leading-relaxed text-muted">{s.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function PipelineDiagram() {
  const steps = ["S3 upload", "SQS event", "Lambda worker", "Report ready"];
  return (
    <div className="flex h-full flex-col justify-center px-6 py-8 sm:px-10">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {steps.map((s, i) => (
          <div key={s} className="rounded-xl border border-line bg-bg/50 px-3 py-3">
            <p className="font-mono text-[10px] tracking-[0.16em] text-accent">0{i + 1}</p>
            <p className="mt-1 text-sm font-medium leading-tight text-ink">{s}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
        Failed delivery → DLQ → replay
      </p>
    </div>
  );
}

function HisabCover({ className = "" }: { className?: string }) {
  const sources = [
    { y: 150, label: "PAYOUTS" },
    { y: 268, label: "BANK" },
    { y: 386, label: "ORDERS" },
  ];
  return (
    <Frame viewBox="0 0 800 600" label="Hisab matching: payouts, bank credits and orders reconciled, exceptions flagged" className={className}>
      <rect width="800" height="600" fill={INK} />
      <g opacity="0.2" stroke={CREAM} strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={60 + i * 60} x2="800" y2={60 + i * 60} />
        ))}
      </g>
      {sources.map((n) => (
        <g key={n.label}>
          <rect x="70" y={n.y} width="150" height="72" rx="16" fill="#173328" stroke={CREAM} strokeOpacity="0.22" strokeWidth="2" />
          <text x="145" y={n.y + 44} textAnchor="middle" fill={CREAM} fontFamily="ui-monospace, monospace" fontSize="17" letterSpacing="1.5">
            {n.label}
          </text>
          <path d={`M228 ${n.y + 36} C 300 ${n.y + 36}, 300 300, 368 300`} fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <rect x="376" y="248" width="170" height="104" rx="18" fill={ACCENT} stroke={CREAM} strokeOpacity="0.25" strokeWidth="2" />
      <text x="461" y="306" textAnchor="middle" fill={CREAM} fontFamily="ui-monospace, monospace" fontSize="18" letterSpacing="1.5">
        MATCH
      </text>
      <path d="M554 282 h52 m-12 -10 l12 10 l-12 10" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M554 332 h52 m-12 -10 l12 10 l-12 10" fill="none" stroke={CREAM} strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="618" y="238" width="132" height="72" rx="16" fill="#173328" stroke={GOLD} strokeWidth="2" />
      <text x="684" y="282" textAnchor="middle" fill={CREAM} fontFamily="ui-monospace, monospace" fontSize="15" letterSpacing="1">
        MATCHED
      </text>
      <rect x="618" y="330" width="132" height="72" rx="16" fill="none" stroke={CREAM} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="6 6" />
      <text x="684" y="374" textAnchor="middle" fill={CREAM} fillOpacity="0.75" fontFamily="ui-monospace, monospace" fontSize="14" letterSpacing="1">
        EXCEPTION
      </text>
      <text x="400" y="96" textAnchor="middle" fill={GOLD} fontFamily="ui-monospace, monospace" fontSize="15" letterSpacing="2.5">
        HISAB · EVERY RUPEE ACCOUNTED FOR
      </text>
    </Frame>
  );
}

export function coverArt(kind: "hisab" | "strava" | "fraud") {
  if (kind === "hisab") return <HisabCover />;
  if (kind === "fraud") return <FraudCover />;
  return <StravaCover />;
}


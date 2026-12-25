/**
 * Code-drawn art for the site. Each piece uses the site palette
 * (paper #f5f7fb, navy #07111f, blue #386fe8, aqua #2de2c5) and
 * scales to fill its frame.
 */

import type { ReactNode } from "react";

const CREAM = "#f5f7fb";
const INK = "#07111f";
const ACCENT = "#386fe8";
const GOLD = "#2de2c5";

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

export function CampusArt({ className = "" }: { className?: string }) {
  return (
    <Frame viewBox="0 0 800 600" label="Campus building illustration" className={className}>
      <defs>
        <linearGradient id="campus-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={INK} />
          <stop offset="100%" stopColor="#162942" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#campus-sky)" />
      <circle cx="632" cy="130" r="62" fill={GOLD} opacity="0.85" />
      <rect x="150" y="250" width="500" height="240" fill="#162942" />
      <path d="M120 250 L400 120 L680 250 Z" fill={INK} />
      <path d="M120 250 L400 120 L680 250 Z" fill="none" stroke={CREAM} strokeOpacity="0.25" strokeWidth="3" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={200 + i * 90}
          y="300"
          width="46"
          height="150"
          rx="6"
          fill={ACCENT}
          opacity={i === 2 ? 0.85 : 0.35}
        />
      ))}
      <rect x="150" y="470" width="500" height="14" fill={CREAM} opacity="0.18" />
      <rect y="490" width="800" height="110" fill={INK} opacity="0.9" />
    </Frame>
  );
}

export function OfficeArt({ className = "" }: { className?: string }) {
  const towers = [
    { x: 180, y: 170, w: 150, h: 360 },
    { x: 360, y: 90, w: 180, h: 440 },
    { x: 570, y: 230, w: 130, h: 300 },
  ];
  return (
    <Frame viewBox="0 0 800 600" label="Office towers illustration" className={className}>
      <defs>
        <linearGradient id="office-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={INK} />
          <stop offset="100%" stopColor="#123a6b" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#office-sky)" />
      {towers.map((t) => (
        <g key={t.x}>
          <rect x={t.x} y={t.y} width={t.w} height={t.h} rx="10" fill="#162942" />
          {Array.from({ length: Math.floor((t.h - 40) / 36) }, (_, r) =>
            Array.from({ length: Math.floor((t.w - 30) / 34) }, (_, c) => {
              const hot = (r + c + t.x) % 5 === 0;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={t.x + 18 + c * 34}
                  y={t.y + 20 + r * 36}
                  width="18"
                  height="20"
                  rx="3"
                  fill={hot ? ACCENT : CREAM}
                  opacity={hot ? 0.85 : 0.14}
                />
              );
            }),
          )}
        </g>
      ))}
      <rect y="520" width="800" height="80" fill={INK} />
    </Frame>
  );
}

export const lifeArt = {
  gym: GymArt,
  run: RunArt,
  travel: TravelArt,
  campus: CampusArt,
  office: OfficeArt,
} as const;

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
          fill={isHot ? (i % 3 === 0 ? GOLD : ACCENT) : "#162942"}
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
            fill={i === 2 ? ACCENT : "#162942"}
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

function HisabCover({ className = "" }: { className?: string }) {
  const sources = [
    { y: 150, label: "PAYOUTS" },
    { y: 268, label: "BANK" },
    { y: 386, label: "ORDERS" },
  ];
  return (
    <Frame
      viewBox="0 0 800 600"
      label="Hisab matching: payouts, bank credits and orders reconciled, exceptions flagged"
      className={className}
    >
      <rect width="800" height="600" fill={INK} />
      <g opacity="0.2" stroke={CREAM} strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={60 + i * 60} x2="800" y2={60 + i * 60} />
        ))}
      </g>
      {sources.map((n) => (
        <g key={n.label}>
          <rect
            x="70"
            y={n.y}
            width="150"
            height="72"
            rx="16"
            fill="#162942"
            stroke={CREAM}
            strokeOpacity="0.22"
            strokeWidth="2"
          />
          <text
            x="145"
            y={n.y + 44}
            textAnchor="middle"
            fill={CREAM}
            fontFamily="ui-monospace, monospace"
            fontSize="17"
            letterSpacing="1.5"
          >
            {n.label}
          </text>
          <path
            d={`M228 ${n.y + 36} C 300 ${n.y + 36}, 300 300, 368 300`}
            fill="none"
            stroke={GOLD}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ))}
      <rect x="376" y="248" width="170" height="104" rx="18" fill={ACCENT} stroke={CREAM} strokeOpacity="0.25" strokeWidth="2" />
      <text
        x="461"
        y="306"
        textAnchor="middle"
        fill={CREAM}
        fontFamily="ui-monospace, monospace"
        fontSize="18"
        letterSpacing="1.5"
      >
        MATCH
      </text>
      <path d="M554 282 h52 m-12 -10 l12 10 l-12 10" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M554 332 h52 m-12 -10 l12 10 l-12 10" fill="none" stroke={CREAM} strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="618" y="238" width="132" height="72" rx="16" fill="#162942" stroke={GOLD} strokeWidth="2" />
      <text
        x="684"
        y="282"
        textAnchor="middle"
        fill={CREAM}
        fontFamily="ui-monospace, monospace"
        fontSize="15"
        letterSpacing="1"
      >
        MATCHED
      </text>
      <rect x="618" y="330" width="132" height="72" rx="16" fill="none" stroke={CREAM} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="6 6" />
      <text
        x="684"
        y="374"
        textAnchor="middle"
        fill={CREAM}
        fillOpacity="0.75"
        fontFamily="ui-monospace, monospace"
        fontSize="14"
        letterSpacing="1"
      >
        EXCEPTION
      </text>
      <text
        x="400"
        y="96"
        textAnchor="middle"
        fill={GOLD}
        fontFamily="ui-monospace, monospace"
        fontSize="15"
        letterSpacing="2.5"
      >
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

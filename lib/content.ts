/**
 * Portfolio content — edit this file to update text, links and images.
 * Every section on the page reads its text, links and images from here.
 */

export const PROFILE = {
  first: "Yash",
  fullName: "Yash Chhikara",
  role: "Software Development Engineer (.NET)",
  company: "S&P Global Market Intelligence",
  email: "yashchhikara5@gmail.com",
  phone: "+91 99103 56769",
  /** Put your CV at public/cv.pdf (or change this path). */
  cv: "/cv.pdf",
  location: "Gurugram, India",
  metaDescription:
    "Portfolio of Yash Chhikara, .NET Software Development Engineer at S&P Global Market Intelligence in Gurugram. Regulatory reconciliation reporting with C#, .NET, AWS, MySQL and DevOps.",
  /** Transparent PNG or SVG cut-out in /public. Replace it with your own (1920 x 2160 works best). */
  portrait: "/portrait-placeholder.svg",
  portraitAlt: "Yash Chhikara portrait placeholder",
  links: {
    github: "https://github.com/yashchhikara5",
    linkedin: "https://www.linkedin.com/in/yash-c-0b6203121/",
  },
} as const;

export const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const HERO = {
  /** Big gradient heading = `${greeting} ${PROFILE.first}` */
  greeting: "Hi, I’m",
  tagline: ".NET engineer at S&P Global Market Intelligence, building reliable regulatory reconciliation systems",
  ctaLabel: "Contact Me",
  ctaHref: "#contact",
  cvLabel: "Download CV",
};

/* ------------------------------------------------------------------ */
/* Scroll marquee: two rows of tiles.                                  */
/* Add `image: "/work/your-shot.png"` to a tile to show a screenshot.  */
/* ------------------------------------------------------------------ */

export interface MarqueeTile {
  label: string;
  sub?: string;
  image?: string;
}

export const MARQUEE: { top: MarqueeTile[]; bottom: MarqueeTile[] } = {
  top: [
    { label: "C# & .NET", sub: "Backend services" },
    { label: "Regulatory Reporting", sub: "S&P Global · Cappitech" },
    { label: "Reconciliation", sub: "TSR and position reports" },
    { label: "EMIR Refit", sub: "FCA · SFTR · CFTC" },
    { label: "ASIC · MiFID · HKMA", sub: "Cross-jurisdiction" },
    { label: "AWS", sub: "S3 · SQS · Lambda" },
    { label: "MySQL", sub: "Queries and migrations" },
    { label: "Distributed Systems", sub: "Locks and idempotency" },
    { label: "Performance", sub: "Batching and streaming" },
    { label: "Docker & Helm", sub: "Deployments" },
    { label: "GitHub Actions", sub: "CI/CD" },
  ],
  bottom: [
    { label: ".NET 8 → .NET 10", sub: "Runtime upgrade" },
    { label: "DevSecOps", sub: "SonarQube · Mend · Fortify" },
    { label: "Observability", sub: "Logs and metrics" },
    { label: "Runbooks", sub: "Support guides" },
    { label: "Python", sub: "ML and data projects" },
    { label: "FastAPI", sub: "Model serving" },
    { label: "LightGBM", sub: "Fraud scoring" },
    { label: "Next.js", sub: "This site" },
    { label: "Code Review", sub: "35 PRs reviewed" },
    { label: "Ship, then polish", sub: "Principle" },
  ],
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  heading: "About me",
  paragraph:
    "I’m a Software Development Engineer at S&P Global Market Intelligence in Gurugram. I work in the Market Intelligence division on the Cappitech Reconciliation platform (Recon) and the Task Coordinator (TC) service. Recon produces regulatory reconciliation reports for clients across EMIR Refit, FCA EMIR Refit, SFTR, CFTC, ASIC, MiFID and HKMA. My work covers C# and .NET services, AWS, MySQL and CI/CD. I like to find the root cause, fix it cleanly and make systems faster and more reliable. Outside of work, I build Python projects in fraud detection and machine learning. Let’s build something reliable together!",
  ctaLabel: "Contact Me",
};

/** Decorative corner glyphs. Change the glyphs or their corners (tl, bl, tr, br). */
export const PROPS: { glyph: string; corner: "tl" | "bl" | "tr" | "br"; rotate: number }[] = [
  { glyph: "</>", corner: "tl", rotate: -8 },
  { glyph: "{ }", corner: "bl", rotate: 6 },
  { glyph: "=>", corner: "tr", rotate: 8 },
  { glyph: "( )", corner: "br", rotate: -6 },
];

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const EXPERIENCE = {
  role: "Software Development Engineer (.NET)",
  company: "S&P Global Market Intelligence",
  period: "Jan 2026 – Present",
  location: "Gurugram, India",
  summary:
    "Market Intelligence division · Cappitech Reconciliation platform (Recon) and Task Coordinator (TC) service. Recon produces regulatory reconciliation reports, including TSR and position reports, for clients across EMIR Refit, FCA EMIR Refit, SFTR, CFTC, ASIC, MiFID and HKMA.",
  stats: [
    { value: "188", label: "PRs raised" },
    { value: "153", label: "PRs merged" },
    { value: "35", label: "Teammate PRs reviewed" },
    { value: "2.55 → 2.69", label: "Recon releases supported" },
  ],
  work: [
    {
      title: "Production incidents",
      desc: "Resolved high-priority client incidents, including TSR files not consumed or routed to S3, daily files missing from S3, and e-recon files not generating. Several were fixed within one working day with minimal supervision.",
    },
    {
      title: "Performance and memory",
      desc: "The batch file-write phase took 320–336 s per 25,000-item batch because AutoFlush=true forced a disk flush on every record across 60+ open files. Buffered writes and flush-on-close cut it to about 2 min per batch (about 60% faster, estimated). I also released output files after upload for about 50% lower peak memory (estimated), moved report preparation to bounded batches for clients above 200 GB, streamed TSR ZIP consolidation to disk and fixed ZIP files over 2 GB.",
    },
    {
      title: "Idempotent file processing",
      desc: "SQS delivers messages at least once, so a second instance could reprocess a file and create duplicate break rows or overwrite reports. I built a distributed lock table keyed on the S3 object key, with InFlight, Completed and Failed states, a 5-minute heartbeat, 20-minute stale-lock takeover, race-safe insert, instance-scoped release, a nightly cleanup job and a takeover metric.",
    },
    {
      title: "Notification Service for Task Coordinator",
      desc: "Designed and delivered the service end to end: code, DB migration, queue handling, deployment config, runbook and design docs. One PR with 93 files and about 6,000 lines. It replaces a manual S3 retrieval step for QA and AD teams. The DLQ and relay are optional, and receive limits, client mapping and queue settings are set by configuration without code changes.",
    },
    {
      title: "Regulatory and platform delivery",
      desc: "Moved EMIR Refit and FCA EMIR Refit to the enhanced reconciliation platform, covering Event Date, Valuation Amount, Price and zero-value logic across DTCC, Regis and Unavista. Added a regression suite for all three vendors for the PIR and e-recon paths. Improved Task Coordinator with an S3 client factory for cross-account and cross-region transfers, ATFX external-bucket integration, InputLoadOnlyNewFiles controls, a watermark fix, concurrency work and JP node configuration. Reworked the previous-valuation query with a T-2 compliance check and partition pruning.",
    },
    {
      title: "Runtime, CI and documentation",
      desc: "Upgraded the Reconciliation results Lambda from .NET 8 to .NET 10 in production and coordinated the matching infrastructure runtime change. Migrated Task Coordinator CI to central reusable workflows: 3 workflows (about 420 lines) to one entrypoint, about 140 lines of inline secrets and scan plumbing removed, and a Sonar exclusions bug fixed. I wrote 6 Confluence pages, including the Notification Service, the Recon Aggregate File Splitting flow and a troubleshooting guide update.",
    },
  ],
  certifications: [
    {
      title: "OCI 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      year: "2025",
      href: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=33ECABB0FC2B02AFE2B5FB1E3F6F14764148CB5E564250346550F7D086FE579E",
    },
    {
      title: "OCI 2025 Certified Generative AI Professional",
      issuer: "Oracle",
      year: "2025",
      href: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=15EB268BEC4679DC8E2CF543F7781B01546B495BD98FB13BD9C50A4F3F1D983E",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Skills: the dark numbered list + grouped skills + stack marquee.    */
/* ------------------------------------------------------------------ */

export const SERVICES = [
  {
    n: "01",
    title: "Backend & Distributed Systems",
    desc: "C# and .NET services for high-volume batch processing, with idempotent file handling, SQS queues, distributed locks and reliable retries.",
  },
  {
    n: "02",
    title: "Performance & Reliability",
    desc: "Log-driven root-cause analysis, streaming, batching and memory fixes for services under heavy client load, plus runbooks and support guides.",
  },
  {
    n: "03",
    title: "Cloud, CI/CD & DevSecOps",
    desc: "AWS (S3, SQS, Lambda, Secrets Manager), Docker, Helm, GitHub Actions reusable workflows, SonarQube, Mend, Fortify and JFrog.",
  },
  {
    n: "04",
    title: "Regulatory Reconciliation",
    desc: "TSR and position reports for EMIR Refit, FCA EMIR Refit, SFTR, CFTC, ASIC, MiFID and HKMA, including T/T-2 reporting rules.",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Languages & Runtime",
    items: ["C#", ".NET 8", ".NET 10", "SQL", "Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Backend & Distributed Systems",
    items: ["Distributed locking", "Idempotency", "SQS", "DLQ & relay design", "REST APIs", "FastAPI"],
  },
  {
    title: "Data",
    items: ["MySQL", "Schema & migrations", "Query optimisation", "Partition pruning", "Streaming", "Batching"],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS S3",
      "AWS SQS",
      "AWS Lambda",
      "Secrets Manager",
      "Docker",
      "Helm",
      "GitHub Actions",
      "SonarQube",
      "Mend",
      "Fortify",
      "JFrog",
    ],
  },
  {
    title: "Domain",
    items: [
      "Regulatory reporting",
      "TSR reconciliation",
      "Position reports",
      "EMIR Refit",
      "FCA EMIR Refit",
      "SFTR",
      "CFTC",
      "ASIC",
      "MiFID",
      "HKMA",
      "T/T-2 rules",
    ],
  },
  {
    title: "Practices",
    items: [
      "Observability",
      "Runbooks",
      "Troubleshooting guides",
      "Regression testing",
      "Code review",
      "AI-assisted engineering",
    ],
  },
];

export const TOOLS = [
  "C#",
  ".NET 8/10",
  "AWS",
  "S3",
  "SQS",
  "Lambda",
  "MySQL",
  "Docker",
  "Helm",
  "GitHub Actions",
  "SonarQube",
  "Mend",
  "Fortify",
  "JFrog",
  "Python",
  "FastAPI",
  "LightGBM",
  "React",
  "Next.js",
  "TypeScript",
  "Git",
];

/* ------------------------------------------------------------------ */
/* Projects: the sticky stack. `images` is optional:                   */
/* [small top, small bottom, tall right] — put files in /public/work.  */
/* ------------------------------------------------------------------ */

export interface Project {
  n: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  live?: string;
  code?: string;
  images?: [string, string, string];
}

export const PROJECTS: Project[] = [
  {
    n: "01",
    title: "Fraud Risk Scoring",
    category: "Personal Project · Machine Learning · IEEE-CIS",
    summary:
      "An end-to-end pipeline that scores card transactions for fraud. It builds 40+ device, velocity and email-domain features, trains a gradient-boosted classifier, adds Isolation Forest anomaly detection and explains each score with SHAP. A FastAPI service returns the risk score and the top reasons.",
    stack: ["Python", "LightGBM", "SHAP", "FastAPI", "Docker"],
    code: "https://github.com/yashchhikara5/fraud-risk-project",
  },
  {
    n: "02",
    title: "Graph Fraud",
    category: "Personal Project · Graph Analytics · Fraud rings",
    summary:
      "An entity graph of cards, devices, email domains and addresses that finds fraud rings and mule networks. It adds graph features like PageRank, degree and component fraud rate to a LightGBM model, raising AUC from 0.911 to 0.937, and renders the largest ring as an interactive HTML graph.",
    stack: ["Python", "NetworkX", "LightGBM", "PyVis"],
    code: "https://github.com/yashchhikara5/graph-fraud-project",
  },
  {
    n: "03",
    title: "Bot Detection",
    category: "Personal Project · Behavioural Biometrics · ML",
    summary:
      "A bot detection pipeline that learns from typing cadence, click patterns, scroll rhythm, mouse movement and session timing. It trains a LightGBM classifier on 50,000 sessions and adds Isolation Forest and DBSCAN to catch new bot types without labels.",
    stack: ["Python", "LightGBM", "Isolation Forest", "DBSCAN", "SHAP"],
    code: "https://github.com/yashchhikara5/bot-detection-project",
  },
];

/* ------------------------------------------------------------------ */
/* Contact + footer                                                    */
/* ------------------------------------------------------------------ */

export const CONTACT = {
  heading: "Let’s talk",
  blurb:
    "Open to software engineering roles and interesting data projects. The fastest way to reach me is email or phone.",
  ctaLabel: "Email Me",
  channels: [
    { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: "mail" },
    { label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, "")}`, icon: "phone" },
    { label: "GitHub", value: "yashchhikara5", href: PROFILE.links.github, icon: "github" },
    { label: "LinkedIn", value: "in/yash-c-0b6203121", href: PROFILE.links.linkedin, icon: "linkedin" },
  ] as const,
  footerNote: "",
};

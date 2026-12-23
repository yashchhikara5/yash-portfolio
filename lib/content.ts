/**
 * Portfolio content — edit this file to update text and links.
 * The page reads every section from here.
 * Rule: each fact appears once. Hero carries the headline numbers;
 * sections below add depth, not repetition.
 */

export const PROFILE = {
  first: "Yash",
  fullName: "Yash Chhikara",
  role: "Software Development Engineer (.NET)",
  company: "S&P Global Market Intelligence",
  email: "work@yashchhikara.com",
  /** CV file in public/. Built by resume/build_resume.py. */
  cv: "/Yash-Chhikara-Backend-DotNet-CV.pdf",
  location: "Gurugram, India",
  metaDescription:
    "Yash Chhikara is a .NET backend engineer at S&P Global Market Intelligence (Cappitech). He owns the Notification Service and production reliability for reconciliation services handling ~8 GB production archives, and cut a 1.4 GB test archive from 7h 21m to 2h 11m (~70%). Skills: C#, .NET 8/10, ASP.NET Core, AWS (S3, SQS, Lambda), MySQL, Docker, Kubernetes, Helm, GitHub Actions, distributed systems, idempotency.",
  links: {
    github: "https://github.com/yashchhikara5",
    linkedin: "https://www.linkedin.com/in/yashchhikara/",
  },
} as const;

export const NAV = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "approach", label: "How I work" },
  { id: "background", label: "Background" },
  { id: "off-the-clock", label: "Off the clock" },
  { id: "contact", label: "Contact" },
] as const;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const HERO = {
  name: "Yash Chhikara",
  eyebrow: "Backend engineer at S&P Global (Cappitech) · 2.5+ years",
  titleLead: "Slow systems,",
  titleAccent: "made fast.",
  summary:
    "I own the Notification Service and production reliability for reconciliation services that process ~8 GB production archives — and cut a 1.4 GB test archive from 7h 21m to 2h 11m. Reliable C# and .NET, for regulatory reporting.",
  chips: [
    "C#",
    ".NET 8 / 10",
    "ASP.NET Core",
    "AWS S3 · SQS · Lambda",
    "MySQL",
    "Docker · Kubernetes",
    "GitHub Actions",
    "Distributed systems",
  ],
  primaryLabel: "See the work",
  primaryHref: "#work",
  cvLabel: "Download CV",
} as const;

export const PROOF = [
  { value: "~70%", label: "faster: a 1.4 GB test archive went from 7h 21m to 2h 11m" },
  { value: "~8 GB", label: "production consolidated archives, zipped" },
  { value: "60+", label: "schema files generated from one 25,000-item batch" },
  { value: "154", label: "production issues resolved in 2026, 82 high priority" },
] as const;

/* ------------------------------------------------------------------ */
/* Work: role, ownership map, three stories                            */
/* ------------------------------------------------------------------ */

export interface CaseStudy {
  n: string;
  title: string;
  area: string;
  ownership: string;
  blocks: { label: string; text: string }[];
}

export const WORK = {
  label: "Selected work",
  title: "Three problems from my day job.",
  role: "Software Development Engineer (.NET)",
  company: "S&P Global Market Intelligence",
  period: "Jun 2024 – Present",
  location: "Gurugram, India",
  summary:
    "Cappitech Recon and Task Coordinator (Scheduler, Delivery, API, Notification): regulatory reconciliation reports across EMIR Refit, SFTR, CFTC, ASIC, MiFID II and HKMA, where a wrong or duplicate report is a regulatory problem, not just a bug.",
  platform:
    "Cappitech platform: 650+ capital-markets clients, >10% of EU trading volume, 10+ regulatory regimes (public S&P Global / Cappitech figures).",
  stack: ["C#", ".NET 8 → .NET 10", "AWS S3 · SQS · Lambda", "MySQL", "Docker", "Helm", "GitHub Actions"],
  scopeLabel: "Ownership map",
  scopeTitle: "Where I own, and where I contribute.",
  scope: [
    {
      area: "Notification Service",
      status: "Owned",
      detail: "Primary author, end to end: internals, data model, outbox and DLQ, Helm chart, runbook, QA and UAT.",
    },
    {
      area: "Production reliability",
      status: "Owned",
      detail: "Incident fixes plus the logging, CloudWatch SQS-age and DLQ alerts, and runbooks that stop repeats.",
    },
    {
      area: "Releases and CI/CD",
      status: "Owned",
      detail:
        "GitHub Actions with SonarQube, Mend and Fortify gates; releases every 2–3 weeks; upgraded the Recon Lambda .NET 8 → 10.",
    },
    {
      area: "Recon platform",
      status: "Contributed",
      detail: "Performance and correctness on the large-file pipeline: streaming, bounded batching, the distributed lock, zip handling above 2 GB.",
    },
    {
      area: "Task Coordinator",
      status: "Contributed",
      detail: "Scheduler, Delivery and API services, including configurable parallel message processing and Price / Valuation / Event Date logic with Product.",
    },
  ],
  stories: [
    {
      n: "01",
      title: "Performance at production scale",
      area: "Recon pipeline",
      ownership: "Contributor: I diagnosed and fixed the write path inside the existing service.",
      blocks: [
        {
          label: "Problem",
          text: "Consolidated client archives reach ~8 GB zipped in production and fan out into schema files for reconciliation reports. A slow write path meant hours of backlog: a 1.4 GB test archive took 7h 21m end to end.",
        },
        {
          label: "What I did",
          text: "Per-phase timing logs pinned it down: writes cost 320–336s per 25,000-item batch, the database ~2s. I streamed the input instead of holding it in memory, buffered writes, bounded the batch size, and fixed zip handling above 2 GB. Trade-off: predictable memory in exchange for more, smaller writes.",
        },
        {
          label: "Result",
          text: "The 1.4 GB test archive now finishes in 2h 11m — about 70% faster, same output, one batch still fanning out to 60+ schema files. The phase logs stayed in, so the next slow phase is visible without a profiler.",
        },
      ],
    },
    {
      n: "02",
      title: "Correctness under redelivery",
      area: "Recon pipeline",
      ownership: "Contributor: I designed and built the lock inside the existing worker.",
      blocks: [
        {
          label: "Problem",
          text: "SQS delivers at least once, so the same file can arrive twice — and a duplicate reconciliation run is not acceptable. Client and regulator must see the same report, even when workers restart mid-run.",
        },
        {
          label: "What I did",
          text: "A distributed lock in MySQL with Dapper, keyed by the S3 file key: insert-based acquire, heartbeat lease renewal, takeover only when the lease is stale, instance-scoped release. A cap of two large files in flight adds backpressure. MySQL was already the coordination point, so no new infrastructure. Trade-off: heartbeat traffic and takeover edge cases, for correctness.",
        },
        {
          label: "Result",
          text: "Each file is processed effectively once over at-least-once delivery, with lock-takeover metrics so operators can see when ownership moves.",
        },
      ],
    },
    {
      n: "03",
      title: "The Notification Service",
      area: "Task Coordinator",
      ownership: "Primary author: I led the service end to end.",
      blocks: [
        {
          label: "Problem",
          text: "QA and operations fetched Trade Repository reports from S3 by hand, one at a time. Notifications had to reach the right people automatically — and a status saying “sent” when nothing was delivered misleads the team.",
        },
        {
          label: "What I did",
          text: "Data-driven subscriptions in MySQL, event and delivery ledgers, lease-based dispatch with an outbox relay, DLQ handling and replay, and status wording matched to the true delivery state. Helm chart and runbook included. Trade-off: more moving parts, in exchange for no lost notifications and a full audit trail.",
        },
        {
          label: "Result",
          text: "Passed QA and UAT end-to-end tests and removed manual report fetching from S3 for QA and operations teams.",
        },
      ],
    },
  ] satisfies CaseStudy[],
} as const;

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export interface Project {
  n: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  code: string;
  /** Cover image in public/photos/. Code art shows if the field or file is missing. */
  cover?: string;
  art: "hisab" | "strava" | "fraud";
}

export const PROJECTS_INTRO =
  "A .NET payment-matching product in progress, the service behind this page's live numbers, and one ML pipeline.";

export const PROJECTS: Project[] = [
  {
    n: "01",
    title: "Hisab",
    category: ".NET 10 · In progress",
    summary:
      "Payment matching for Indian businesses: compares gateway payouts, bank credits and orders, and flags every exception with a reason. Matching engine, streaming CSV parsers and PostgreSQL schema are built and tested; auth and the exceptions inbox are next.",
    stack: [".NET 10", "PostgreSQL", "Matching engine", "Docker", "CI"],
    code: "https://github.com/yashchhikara5/hisab",
    art: "hisab",
  },
  {
    n: "02",
    title: "Strava Sync",
    category: ".NET 10 · AWS serverless",
    summary:
      "Keeps the Training numbers on this page current: Strava webhook → SQS with DLQ → DynamoDB → strava.json in the site bucket. Terraform provisions the stack; 33 NUnit tests cover the core logic.",
    stack: [".NET 10", "AWS Lambda", "SQS + DLQ", "DynamoDB", "Terraform"],
    code: "https://github.com/yashchhikara5/strava-sync",
    art: "strava",
  },
  {
    n: "03",
    title: "Fraud Risk Scoring",
    category: "Machine learning · IEEE-CIS",
    summary:
      "Scores card transactions for fraud: 40+ device, velocity and email-domain features, LightGBM plus Isolation Forest anomaly detection, SHAP explanations, served by FastAPI with the top reasons per score.",
    stack: ["Python", "LightGBM", "SHAP", "FastAPI", "Docker"],
    code: "https://github.com/yashchhikara5/fraud-risk-project",
    cover: "/photos/project-fraud.jpg",
    art: "fraud",
  },
];

/* ------------------------------------------------------------------ */
/* How I work                                                          */
/* ------------------------------------------------------------------ */

export const APPROACH = {
  label: "How I work",
  title: "Measure first. Then fix the cause.",
  habits: [
    { n: "01", title: "Measure", text: "Find the real cost before changing code." },
    { n: "02", title: "Design", text: "Smallest safe fix; idempotency and locking are design choices." },
    { n: "03", title: "Ship", text: "Small PRs, quality gates in CI, no release by memory." },
    { n: "04", title: "Operate", text: "Watch the DLQ, fix the cause, leave a runbook." },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Background                                                          */
/* ------------------------------------------------------------------ */

export const BACKGROUND = {
  label: "Background",
  title: "From a classroom in Delhi to production.",
  journeyLabel: "Timeline",
  journey: [
    {
      when: "2024",
      title: "B.Tech, Computer Science and Engineering",
      text: "GGSIPU, Delhi — CGPA 9.2/10. Then six months as a Full Stack Developer Intern at SS Web Solutions (JavaScript/TypeScript, REST APIs, SQL).",
    },
    {
      when: "Jun 2024",
      title: "Software Development Engineer (.NET)",
      text: "Joined S&P Global Market Intelligence and the Cappitech team; learned the reconciliation platform from its hardest files.",
    },
    {
      when: "2026",
      title: "Ownership at production scale",
      text: "Own the Notification Service, production reliability and releases for the services above.",
    },
  ],
  skillsLabel: "Toolkit",
  skillGroups: [
    { title: "Languages", items: ["C#", "SQL", "Python"] },
    { title: "Backend", items: [".NET 8 / 10", "ASP.NET Core", "Dapper", "MySQL · PostgreSQL"] },
    { title: "Distributed", items: ["Idempotency", "Distributed locking", "Outbox · DLQ", "Batch processing"] },
    { title: "Cloud & DevOps", items: ["AWS S3 · SQS · Lambda", "Docker · Kubernetes · Helm", "GitHub Actions"] },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Off the clock: Strava numbers and life outside work                 */
/* ------------------------------------------------------------------ */

export const BEYOND = {
  label: "Off the clock",
  eyebrow: "Strava · live",
  titleLead: "The training",
  titleAccent: "log.",
  intro: "I lift, run and cycle — and these numbers update by themselves when I log a session.",
  stravaProfile: "https://www.strava.com/athletes/yash_chhikara",
  stravaLabel: "Follow me on Strava",
  life: [
    {
      id: "gym",
      label: "Fitness",
      title: "The gym is my reset.",
      text: "Weight training, most weeks.",
      photo: "/photos/gym.jpg",
    },
    {
      id: "run",
      label: "Running",
      title: "A run clears my head.",
      text: "Road and trail runs near Gurugram.",
      photo: "/photos/run.jpg",
    },
    {
      id: "travel",
      label: "Travel",
      title: "New map, new view.",
      text: "New places, new food, new points of view.",
      photo: "/photos/travel.jpg",
    },
  ],
} as const;

export interface LiveStrava {
  updated_at?: string;
  stats?: StravaStats;
}

export interface StravaStats {
  year?: number;
  strength_sessions?: number;
  strength_seconds?: number;
  runs?: number;
  run_km?: number;
  run_km_this_year?: number;
  rides?: number;
  ride_km?: number;
  best_efforts?: { label: string; time: string }[];
  weeks?: { start: string; runs: number; rides: number; strength: number }[];
}

/** Shown until /strava.json answers, and if it is missing. */
export const STRAVA_FALLBACK: LiveStrava = {
  updated_at: "2026-12-23T19:03:57Z",
  stats: {
    year: 2026,
    strength_sessions: 33,
    strength_seconds: 130320,
    runs: 74,
    run_km: 593.3,
    run_km_this_year: 584.6,
    rides: 20,
    ride_km: 628.4,
    best_efforts: [
      { label: "5K", time: "24:15" },
      { label: "10K", time: "49:19" },
      { label: "Half", time: "1:46:21" },
    ],
    weeks: [],
  },
};

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const CONTACT = {
  label: "Contact",
  title: "Say hi.",
  blurb:
    "Questions, roles, or just want to compare notes on .NET and distributed systems? Email is the fastest way to reach me.",
  ctaLabel: "Email me",
  channels: [
    { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { label: "GitHub", value: "yashchhikara5", href: PROFILE.links.github },
    { label: "LinkedIn", value: "in/yashchhikara", href: PROFILE.links.linkedin },
  ],
} as const;

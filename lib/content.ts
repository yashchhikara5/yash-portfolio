/**
 * Portfolio content — edit this file to update text and links.
 * The page reads every section from here.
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
    "Yash Chhikara is a .NET backend engineer at S&P Global Market Intelligence (Cappitech). He works on reconciliation services that handle ~8 GB production archives and cut a 1.4 GB test archive from 7h 21m to 2h 11m (~70%) with streaming, buffered writes and bounded batching. He led the Notification Service to production and resolved 154 production issues in 2026. Skills: C#, .NET 8/10, ASP.NET Core, AWS (S3, SQS, Lambda), MySQL, Docker, Kubernetes, Helm, GitHub Actions, distributed systems, idempotency.",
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
    "I own reconciliation services that process ~8 GB production archives, and cut a 1.4 GB test archive from 7h 21m to 2h 11m. I build reliable C# and .NET services for regulatory reporting, where a wrong or duplicate report is a problem, not just a bug.",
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
/* Work: platform context, ownership, three stories from production    */
/* ------------------------------------------------------------------ */

export const PLATFORM = {
  label: "The platform",
  stats: [
    { value: "650+", label: "capital-markets clients" },
    { value: ">10%", label: "of EU trading volume" },
    { value: "10+", label: "regulatory regimes" },
  ],
  text: "Cappitech is S&P Global's regulatory-reporting SaaS. I work on its reconciliation and task-coordination services, where a wrong or duplicate report is a regulatory problem, not just a bug.",
  source: "Platform figures: public Cappitech and S&P Global product materials.",
} as const;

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
  intro:
    "I work on the Cappitech Reconciliation platform (Recon) and Task Coordinator (TC) at S&P Global Market Intelligence. The platform compares trade data and files regulatory reports across EMIR Refit, SFTR, CFTC, ASIC, MiFID II, HKMA and other regimes. These three projects show how I work from diagnosis to production, and where my ownership starts and ends.",
  role: "Software Development Engineer (.NET)",
  company: "S&P Global Market Intelligence",
  period: "Jun 2024 – Present",
  location: "Gurugram, India",
  summary:
    "Cappitech Recon and Task Coordinator: Scheduler, Delivery, API and Notification services. They produce regulatory reconciliation reports for global financial institutions across EMIR Refit, SFTR, CFTC, ASIC, MiFID II and HKMA.",
  stack: ["C#", ".NET 8 → .NET 10", "AWS S3 · SQS · Lambda", "MySQL", "Docker", "Helm", "GitHub Actions"],
  scopeLabel: "Ownership map",
  scopeTitle: "Where I own, and where I contribute.",
  scope: [
    {
      area: "Notification Service",
      status: "Owned",
      detail:
        "Primary author. Led the service end to end: architecture input, internals, data model, outbox and DLQ, Helm chart, runbook, QA and UAT.",
    },
    {
      area: "Production reliability",
      status: "Owned",
      detail:
        "154 issues in 2026, including 82 high priority and 14 TechOps escalations. Added logging, CloudWatch SQS-age and DLQ alerts, and runbooks.",
    },
    {
      area: "Releases and CI/CD",
      status: "Owned",
      detail:
        "GitHub Actions pipelines with SonarQube, Mend and Fortify gates; 34 pull requests across Helm deployment repos; releases every 2 to 3 weeks.",
    },
    {
      area: "Recon platform",
      status: "Contributed",
      detail:
        "Performance and correctness on the large-file pipeline: streaming, bounded batching, the distributed lock and zip handling above 2 GB.",
    },
    {
      area: "Task Coordinator",
      status: "Contributed",
      detail:
        "Work across Scheduler, Delivery and API services, including configurable parallel message processing, and with Product on Price, Valuation and Event Date logic.",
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
          label: "Context and stakes",
          text: "Consolidated client archives arrive zipped and reach about 8 GB in production. Each archive is split into batches and fanned out into schema files for reconciliation reports, so a slow write path turns into hours of backlog.",
        },
        {
          label: "My role and scope",
          text: "Contributor. I measured the phases, found the write path and changed it. The pipeline design, schema and output format stayed with the team.",
        },
        {
          label: "Diagnosis",
          text: "On a 1.4 GB test archive, end-to-end processing took 7h 21m. Per-phase timing logs showed the write phase at 320 to 336 seconds per 25,000-item batch, while the database phase took about 2 seconds. The cost was in the write path, not the database.",
        },
        {
          label: "Design decisions and trade-offs",
          text: "Stream the input instead of holding it in memory. Buffer writes and bound the batch size. One 25,000-item batch still fans out to 60+ schema files. Fix zip handling above 2 GB so production-sized archives work. Trade-off: bounded batches give predictable memory in exchange for more, smaller writes.",
        },
        {
          label: "Ship",
          text: "Merged into the existing reconciliation pipeline through the team review and CI checks, with phase-level timing logs in place to prove the effect.",
        },
        {
          label: "Operate",
          text: "The phase timing logs stayed in the service, so the next slow phase is visible without attaching a profiler.",
        },
        {
          label: "Result",
          text: "The 1.4 GB test archive finishes in 2h 11m, about 70% faster, with the same output. Production archives reach about 8 GB zipped and use the same path; I do not have before-and-after timings for archives of that size yet.",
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
          label: "Context and stakes",
          text: "SQS delivers at least once, so the same file can arrive twice. A duplicate reconciliation run is not acceptable: the client and the regulator must see the same report.",
        },
        {
          label: "My role and scope",
          text: "Contributor. I owned the lock design and its implementation inside the existing worker; queue topology and deployment stayed with the team.",
        },
        {
          label: "Diagnosis",
          text: "Retries and duplicate events could start a second run for the same S3 file key while the first was still in flight. The pipeline needed one owner per file, even when workers restart or stop mid-run.",
        },
        {
          label: "Design decisions and trade-offs",
          text: "A distributed lock in MySQL with Dapper, keyed by the S3 file key: insert-based acquire, a heartbeat that renews the lease, conditional takeover only when the lease is stale, and instance-scoped release so one worker cannot free another worker's lock. A cap of two large files in flight gives backpressure over raw throughput. MySQL was already the coordination point, so this added no new infrastructure to run. Trade-off: a lease adds heartbeat traffic and takeover edge cases in exchange for correctness.",
        },
        {
          label: "Ship",
          text: "Shipped inside the existing worker with lock-takeover metrics so operators can see when ownership moves.",
        },
        {
          label: "Operate",
          text: "Lock-takeover metrics and logs show when a worker stopped and another took over. The file key keeps release safe across restarts.",
        },
        {
          label: "Result",
          text: "Each file is processed effectively once over at-least-once delivery, with lock-takeover metrics for observability.",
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
          label: "Context and stakes",
          text: "QA and operations teams fetched Trade Repository reports from S3 by hand, one report at a time. Notifications had to reach the right people automatically, and every status had to match what really happened.",
        },
        {
          label: "My role and scope",
          text: "Primary author. I led the service end to end: architecture input, service internals, MySQL data model, SQS and lease-based dispatch, outbox relay and DLQ handling, Helm chart, runbook, and QA and UAT sign-off.",
        },
        {
          label: "Diagnosis",
          text: "Manual fetching was slow and easy to get wrong. A notification could also be lost if a delivery failed or a consumer restarted, and a status label that says sent when nothing was delivered misleads the team.",
        },
        {
          label: "Design decisions and trade-offs",
          text: "Data-driven subscriptions in MySQL. Event and delivery ledgers so every notification has a record. Lease-based dispatch with an outbox relay, DLQ handling and replay for failed deliveries. Status wording matched to the true delivery state. Trade-off: more tables and moving parts in exchange for no lost notifications and a full audit trail.",
        },
        {
          label: "Ship",
          text: "Helm chart for deployment, QA and UAT end-to-end tests, and a runbook for operations.",
        },
        {
          label: "Operate",
          text: "DLQ alerts, delivery ledgers and a runbook. Delivery state is visible, and a failed message can be replayed.",
        },
        {
          label: "Result",
          text: "Passed QA and UAT end-to-end tests, is in production, and removed manual report fetching from S3 for QA and operations teams.",
        },
      ],
    },
  ] satisfies CaseStudy[],
  productionLabel: "Production ownership",
  productionTitle: "Production is part of the job.",
  productionIntro:
    "Handling incidents taught me to fix the cause and leave the next person a way to see it.",
  production: [
    { value: "154", label: "production issues handled in 2026" },
    { value: "82", label: "high or highest priority" },
    { value: "14", label: "TechOps escalations" },
    { value: "34", label: "pull requests across Helm deployment repos" },
  ],
  productionNote:
    "I added phase-level logging, CloudWatch SQS-age and DLQ alerts, and runbooks so the same issue does not come back. Releases ship every 2 to 3 weeks, and I upgraded the Reconciliation Lambda from .NET 8 to .NET 10. I also tune MySQL queries, schemas and partitioning.",
  earlierLabel: "Before S&P Global",
  earlier: {
    role: "Full Stack Developer Intern",
    company: "SS Web Solutions",
    period: "2024 · 6 months",
    text: "Built responsive full-stack features with JavaScript/TypeScript, REST APIs and SQL-backed data for client projects.",
  },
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
  art: "strava" | "fraud" | "graph";
}

export const PROJECTS_INTRO =
  "A .NET service that powers the live numbers lower on this page, plus personal projects in Python and machine learning.";

export const PROJECTS: Project[] = [
  {
    n: "01",
    title: "Strava Sync",
    category: ".NET 10 · AWS serverless",
    summary:
      "A .NET 10 Lambda service that keeps the Training numbers on this site current. A Strava webhook lands on a Function URL, SQS buffers events with a DLQ, DynamoDB stores one item per activity, and the worker rewrites strava.json in the site bucket. Terraform provisions the stack, and 33 NUnit tests cover the core logic and event flow.",
    stack: [".NET 10", "AWS Lambda", "SQS + DLQ", "DynamoDB", "S3", "Terraform"],
    code: "https://github.com/yashchhikara5/strava-sync",
    art: "strava",
  },
  {
    n: "02",
    title: "Fraud Risk Scoring",
    category: "Machine learning · IEEE-CIS",
    summary:
      "An end-to-end pipeline that scores card transactions for fraud. It builds 40+ device, velocity and email-domain features, trains a gradient-boosted classifier (LightGBM), adds Isolation Forest anomaly detection and explains each score with SHAP. A FastAPI service returns the score and the top reasons.",
    stack: ["Python", "LightGBM", "SHAP", "FastAPI", "Docker"],
    code: "https://github.com/yashchhikara5/fraud-risk-project",
    cover: "/photos/project-fraud.jpg",
    art: "fraud",
  },
  {
    n: "03",
    title: "Graph Fraud Detection",
    category: "Graph analytics · Fraud rings",
    summary:
      "An entity graph of cards, devices, email domains and addresses that finds fraud rings and mule networks. Graph features like PageRank, degree and component fraud rate raised AUC from 0.911 to 0.937.",
    stack: ["Python", "NetworkX", "LightGBM", "PyVis"],
    code: "https://github.com/yashchhikara5/graph-fraud-project",
    cover: "/photos/project-graph.jpg",
    art: "graph",
  },
];

/* ------------------------------------------------------------------ */
/* Off the clock: Strava numbers and life outside work                 */
/* ------------------------------------------------------------------ */

export const BEYOND = {
  label: "Off the clock",
  eyebrow: "Strava · live",
  titleLead: "The training",
  titleAccent: "log.",
  intro:
    "I lift, run and cycle. Strava keeps the score, and the numbers below update by themselves when I log a session.",
  stravaProfile: "https://www.strava.com/athletes/yash_chhikara",
  stravaLabel: "Follow me on Strava",
  life: [
    {
      id: "gym",
      label: "Fitness",
      title: "The gym is my reset.",
      text: "Weight training, most weeks. It keeps my head clear for hard problems.",
      photo: "/photos/gym.jpg",
    },
    {
      id: "run",
      label: "Running",
      title: "A run clears my head.",
      text: "Road and trail runs near Gurugram. Best efforts: 5K 24:15, 10K 49:19, half marathon 1:46:21.",
      photo: "/photos/run.jpg",
    },
    {
      id: "travel",
      label: "Travel",
      title: "New map, new view.",
      text: "New places, new food and new points of view. Every problem looks different from another corner of the world.",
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
/* How I work                                                          */
/* ------------------------------------------------------------------ */

export const APPROACH = {
  label: "How I work",
  title: "Measure first. Then fix the cause.",
  intro:
    "I like the part where the cause is still unknown: a slow job, a lock that behaves oddly, a queue that redelivers. I measure first, fix the cause, then leave a runbook so the next person does not have to guess.",
  habits: [
    {
      n: "01",
      title: "Measure",
      text: "Find the real cost before I change code. Per-phase timing logs showed the write path at 336 seconds per batch and the database phase at about 2.",
    },
    {
      n: "02",
      title: "Design",
      text: "Pick the smallest safe fix. Idempotency, distributed locking and retries are design choices, not afterthoughts.",
    },
    {
      n: "03",
      title: "Ship",
      text: "Keep pull requests small and put quality checks in CI, so a release does not depend on memory.",
    },
    {
      n: "04",
      title: "Operate",
      text: "Watch logs, metrics and DLQ alerts. When something breaks, fix the cause and leave a runbook behind.",
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Background: timeline, toolkit, education, certifications            */
/* ------------------------------------------------------------------ */

export const BACKGROUND = {
  label: "Background",
  title: "From a classroom in Delhi to production.",
  intro: "The short version of how I got here, and the tools I use along the way.",
  journeyLabel: "Timeline",
  journey: [
    {
      when: "2024",
      title: "B.Tech, Computer Science and Engineering",
      text: "Guru Gobind Singh Indraprastha University (GGSIPU), Delhi. Graduated with CGPA 9.2/10.",
    },
    {
      when: "2024",
      title: "Full Stack Developer Intern",
      text: "SS Web Solutions, for six months. Built responsive full-stack features with JavaScript/TypeScript, REST APIs and SQL-backed data.",
    },
    {
      when: "Jun 2024",
      title: "Software Development Engineer (.NET)",
      text: "Joined S&P Global Market Intelligence and the Cappitech team. Learned the reconciliation platform from its hardest files.",
    },
    {
      when: "2025",
      title: "Oracle OCI certifications",
      text: "Certified Generative AI Professional and AI Foundations Associate.",
    },
    {
      when: "2026",
      title: "Ownership at production scale",
      text: "Cut processing of a 1.4 GB reconciliation test archive from 7h 21m to 2h 11m, about 70%; production archives reach ~8 GB zipped. Led the Notification Service to production and handled 154 production issues.",
    },
  ],
  skillsLabel: "Toolkit",
  skillGroups: [
    { title: "Languages", items: ["C#", "SQL", "Python", "TypeScript"] },
    {
      title: "Backend and APIs",
      items: [".NET 8", ".NET 10", "ASP.NET Core", "REST APIs", "async / await", "concurrency", "MediatR", "Dapper", "Polly"],
    },
    {
      title: "Distributed systems",
      items: ["event-driven architecture", "batch processing", "idempotency", "distributed locking", "retries", "dead-letter queues (DLQ)", "outbox pattern"],
    },
    {
      title: "Data",
      items: ["MySQL", "PostgreSQL", "query optimisation", "partition pruning", "streaming and buffered I/O"],
    },
    {
      title: "Cloud and DevOps",
      items: ["AWS S3", "SQS FIFO", "Lambda", "EventBridge", "Secrets Manager", "CloudWatch", "Docker", "Kubernetes", "Helm", "GitHub Actions", "CI/CD"],
    },
    {
      title: "Quality and observability",
      items: ["NUnit", "MSTest", "Moq", "SonarQube", "Mend", "Fortify", "NLog", ".NET metrics", "health probes", "runbooks"],
    },
  ],
  educationLabel: "Education",
  education: {
    degree: "B.Tech, Computer Science and Engineering",
    school: "Guru Gobind Singh Indraprastha University (GGSIPU), Delhi",
    year: "2024",
    detail: "CGPA 9.2 / 10",
  },
  certsLabel: "Certifications",
  certifications: [
    {
      title: "OCI 2025 Certified Generative AI Professional",
      issuer: "Oracle",
      year: "2025",
      href: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=15EB268BEC4679DC8E2CF543F7781B01546B495BD98FB13BD9C50A4F3F1D983E",
    },
    {
      title: "OCI 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      year: "2025",
      href: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=33ECABB0FC2B02AFE2B5FB1E3F6F14764148CB5E564250346550F7D086FE579E",
    },
  ],
} as const;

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

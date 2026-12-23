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
  phone: "+91 99103 56769",
  /** Put your CV at public/cv.pdf (or change this path). */
  cv: "/cv.pdf",
  location: "Gurugram, India",
  metaDescription:
    "Yash Chhikara is a .NET backend engineer at S&P Global Market Intelligence. He cut a 1.4 GB regulatory reconciliation file from 7h 21m to 2h 11m, led the Notification Service to production and handled 154 production issues in 2026. Skills: C#, .NET 8/10, ASP.NET Core, AWS (S3, SQS, Lambda), MySQL, Docker, Kubernetes, Helm, GitHub Actions.",
  links: {
    github: "https://github.com/yashchhikara5",
    linkedin: "https://www.linkedin.com/in/yashchhikara/",
  },
} as const;

export const NAV = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "off-the-clock", label: "Off the clock" },
  { id: "approach", label: "How I work" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
] as const;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const HERO = {
  name: "Yash Chhikara",
  eyebrow: "Software Development Engineer (.NET) · Gurugram, India",
  titleLead: "Slow systems,",
  titleAccent: "made fast.",
  summary:
    "Software development engineer with two years of experience building backend services in C# and .NET for financial software. I work on large-scale data processing and regulatory reporting: designing reliable services, improving performance, and keeping systems stable in production. I use AWS, MySQL, Docker, Kubernetes, CI/CD and observability tools, with a focus on distributed systems, idempotency, clean APIs and maintainable code.",
  chips: [
    "C#",
    ".NET 8 / 10",
    "ASP.NET Core",
    "AWS S3 · SQS · Lambda",
    "MySQL",
    "Docker · Kubernetes",
    "GitHub Actions",
  ],
  primaryLabel: "See the work",
  primaryHref: "#work",
  cvLabel: "Download CV",
} as const;

export const PROOF = [
  { value: "~70%", label: "faster on the largest client file, 1.4 GB" },
  { value: "600+", label: "financial institutions on the platform" },
  { value: "154", label: "production issues handled in 2026, 82 high priority" },
  { value: "60+", label: "schema files generated from one 25,000-item batch" },
] as const;

/* ------------------------------------------------------------------ */
/* Work: the role and three stories from production                    */
/* ------------------------------------------------------------------ */

export const WORK = {
  label: "Selected work",
  title: "Three problems from my day job.",
  intro:
    "I work on Cappitech Reconciliation (Recon) and Task Coordinator (TC) at S&P Global Market Intelligence. Our services compare trade data and produce regulatory reports for EMIR Refit, SFTR, CFTC, ASIC, MiFID II and HKMA. Banks and asset managers depend on these reports for their filings. These three projects show how I think about performance, correctness and ownership.",
  role: "Software Development Engineer (.NET)",
  company: "S&P Global Market Intelligence",
  period: "Jun 2024 – Present",
  location: "Gurugram, India",
  summary:
    "Cappitech Recon and Task Coordinator: Scheduler, Delivery, API and Notification services. They produce regulatory reconciliation reports for global financial institutions across EMIR Refit, SFTR, CFTC, ASIC, MiFID II and HKMA.",
  stack: ["C#", ".NET 8 → .NET 10", "AWS S3 · SQS · Lambda", "MySQL", "Docker", "Helm", "GitHub Actions"],
  stories: [
    {
      n: "01",
      title: "The 1.4 GB file",
      problem:
        "One consolidated client file took 7 hours 21 minutes to process. Timing logs showed the write phase at 320 to 336 seconds per 25,000-item batch, while the database phase took about 2 seconds.",
      work: "I replaced the slow write path with buffered writes, streaming I/O and bounded batching. I also fixed zip handling for archives above 2 GB.",
      result: "The file now finishes in 2h 11m, about 70% faster. One batch still fans out to 60+ schema files.",
    },
    {
      n: "02",
      title: "Safe under redelivery",
      problem:
        "SQS delivers at least once. A duplicate run on a regulatory file is not acceptable, because the client and the regulator must see the same report.",
      work: "I built a distributed lock in MySQL with Dapper, keyed by the S3 file key: insert-based acquire, a heartbeat with conditional takeover, instance-scoped release, and a cap of 2 large files in flight.",
      result: "The pipeline processes each file effectively once over at-least-once delivery, with lock-takeover metrics for observability.",
    },
    {
      n: "03",
      title: "The Notification Service",
      problem:
        "QA and operations teams fetched Trade Repository reports from S3 by hand, one report at a time.",
      work: "I led the service end to end: data-driven subscriptions, event and delivery ledgers, lease-based dispatch, an outbox relay and dead-letter queue (DLQ) handling, plus the Helm chart and runbook.",
      result: "It passed QA and UAT end-to-end tests and removed manual report fetching for QA and operations.",
    },
  ],
  moreLabel: "The rest of the job",
  more: [
    {
      label: "Production",
      text: "Handled 154 production issues in 2026, including 82 high or highest priority and 14 TechOps escalations. I added phase-level logging, CloudWatch SQS-age and DLQ alerts, and runbooks to stop repeats.",
    },
    {
      label: "Releases",
      text: "I maintain GitHub Actions CI/CD pipelines with SonarQube, Mend and Fortify quality gates, and raised 34 pull requests across Helm deployment repos. Releases ship every 2 to 3 weeks.",
    },
    {
      label: "Services",
      text: "I contribute across TC's four deployable services (Scheduler, Delivery, API and Notification) and work with Product on Price, Valuation and Event Date logic.",
    },
    {
      label: "Platform",
      text: "I upgraded the Reconciliation Lambda from .NET 8 to .NET 10, and tuned MySQL queries, schemas and partitioning.",
    },
  ],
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
  /** Cover image in public/photos/. Code art shows if the file is missing. */
  cover: string;
  art: "fraud" | "graph" | "bot";
}

export const PROJECTS_INTRO =
  "Personal projects in Python and machine learning. They keep my data skills sharp and teach me tools I do not use at work.";

export const PROJECTS: Project[] = [
  {
    n: "01",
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
    n: "02",
    title: "Graph Fraud Detection",
    category: "Graph analytics · Fraud rings",
    summary:
      "An entity graph of cards, devices, email domains and addresses that finds fraud rings and mule networks. Graph features like PageRank, degree and component fraud rate raised AUC from 0.911 to 0.937.",
    stack: ["Python", "NetworkX", "LightGBM", "PyVis"],
    code: "https://github.com/yashchhikara5/graph-fraud-project",
    cover: "/photos/project-graph.jpg",
    art: "graph",
  },
  {
    n: "03",
    title: "Bot Detection",
    category: "Behavioural biometrics · ML",
    summary:
      "A model that learns from typing cadence, mouse, click, scroll and session timing across 50,000 sessions. Isolation Forest and DBSCAN catch new bot types without labels.",
    stack: ["Python", "LightGBM", "Isolation Forest", "DBSCAN", "SHAP"],
    code: "https://github.com/yashchhikara5/bot-detection-project",
    cover: "/photos/project-bot.jpg",
    art: "bot",
  },
];

/* ------------------------------------------------------------------ */
/* Off the clock: Strava numbers and life outside work                 */
/* ------------------------------------------------------------------ */

export const BEYOND = {
  label: "Off the clock",
  eyebrow: "Strava · live",
  title: "The training log.",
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
  source?: string;
  cards?: Partial<Record<string, string>>;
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
  source: "strava",
  cards: {
    fitness:
      "33 weight-training sessions in 2026, 36h 12m in total. On the bike: 20 rides and 628.4 km all time.",
    runner:
      "74 runs and 593.3 km on Strava all time, 584.6 km of it in 2026. Best efforts: 5K in 24:15, 10K in 49:19 and a half marathon in 1:46:21.",
  },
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
      text: "Find the real cost before I change code. Per-phase timing logs showed the write path at 336 seconds and the database at about 2.",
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
  lookingForLabel: "What I am looking for",
  lookingFor:
    "Backend and cloud engineering roles where reliability and scale matter. I work with C#, .NET 8/10, ASP.NET Core, REST APIs, AWS (S3, SQS, Lambda, EventBridge, CloudWatch), MySQL, Docker, Kubernetes, Helm and GitHub Actions.",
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
      title: "Ownership at scale",
      text: "Cut the largest reconciliation file by about 70%, led the Notification Service to production, and handled 154 production issues.",
    },
  ],
  skillsLabel: "Toolkit",
  skillGroups: [
    { title: "Languages", items: ["C#", "SQL", "Python", "JavaScript", "TypeScript"] },
    {
      title: "Backend & APIs",
      items: [
        ".NET 8",
        ".NET 10",
        "ASP.NET Core",
        "REST APIs",
        "JWT",
        "Swagger / OpenAPI",
        "FluentValidation",
        "LINQ",
        "async / await",
        "concurrency",
        "MediatR",
        "Dapper",
        "Polly",
      ],
    },
    {
      title: "Distributed systems",
      items: [
        "event-driven architecture",
        "batch processing",
        "idempotency",
        "distributed locking",
        "retries",
        "dead-letter queues (DLQ)",
        "outbox pattern",
        "state machines",
      ],
    },
    {
      title: "Data",
      items: [
        "MySQL",
        "PostgreSQL",
        "Npgsql",
        "DbUp migrations",
        "schema design",
        "query optimisation",
        "partition pruning",
        "streaming and buffered I/O",
      ],
    },
    {
      title: "Cloud & DevOps",
      items: [
        "AWS S3",
        "SQS FIFO",
        "Lambda",
        "EventBridge",
        "Amazon MQ",
        "Secrets Manager",
        "CloudWatch",
        "Docker",
        "Kubernetes",
        "Helm",
        "GitHub Actions",
        "CI/CD",
        "JFrog",
      ],
    },
    {
      title: "Quality & observability",
      items: [
        "NUnit",
        "MSTest",
        "Moq",
        "coverlet",
        "SonarQube",
        "Mend",
        "Fortify",
        "NLog",
        ".NET metrics",
        "health probes",
        "code review",
        "runbooks",
      ],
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
    "I am open to .NET backend and cloud roles where reliability and scale matter. The fastest way to reach me is email or phone.",
  ctaLabel: "Email me",
  channels: [
    { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, "")}` },
    { label: "GitHub", value: "yashchhikara5", href: PROFILE.links.github },
    { label: "LinkedIn", value: "in/yashchhikara", href: PROFILE.links.linkedin },
  ],
} as const;

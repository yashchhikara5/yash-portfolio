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
    "Portfolio of Yash Chhikara, .NET engineer at S&P Global Market Intelligence. He cut a 1.4 GB regulatory reconciliation file from 7h 21m to 2h 11m, led the Notification Service, and works with C#, .NET, AWS, Kubernetes and GitHub Actions.",
  links: {
    github: "https://github.com/yashchhikara5",
    linkedin: "https://www.linkedin.com/in/yashchhikara/",
  },
} as const;

export const NAV = [
  { id: "story", label: "Story" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "beyond", label: "Life" },
] as const;

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const HERO = {
  eyebrow: "Software development engineer · .NET · AWS",
  titleLead: "I make big financial data",
  titleAccent: "reliable and fast.",
  intro:
    "I'm Yash. I build the backend services at S&P Global Market Intelligence that turn 1.4 GB client files into on-time regulatory reports for more than 600 clients.",
  primaryLabel: "See the work",
  primaryHref: "#work",
  cvLabel: "Download CV",
} as const;

export const HERO_FIGURE = {
  label: "One consolidated client file · 1.4 GB",
  before: { label: "Before", time: "7h 21m", width: 100 },
  after: { label: "After", time: "2h 11m", width: 30 },
  note: "Same file, same result. Buffered writes, streaming and bounded batching did the work.",
} as const;

/* ------------------------------------------------------------------ */
/* Story: the statement and the short bio                              */
/* ------------------------------------------------------------------ */

export const STORY = {
  tagline: "A missed filing deadline is never just a bug. It is a client problem, and I make sure it does not happen.",
  paragraphs: [
    "I work on regulatory reconciliation at S&P Global Market Intelligence. Clients across the EU, US, SG and JP send trade data to our platform. Our services compare it and produce reports for EMIR Refit, SFTR, CFTC, ASIC, MiFID II and HKMA. When a file is late or a run repeats, the client feels it. So I care about speed, correctness and the quiet work that keeps production calm.",
    "I joined in June 2024 and learned the platform from its hardest files. I like the part where the cause is still unknown: a slow job, a lock that behaves oddly, a queue that redelivers. I measure first, fix the cause, then leave a runbook so the next person does not have to guess.",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Experience: the role and three stories from it                      */
/* ------------------------------------------------------------------ */

export const EXPERIENCE = {
  role: "Software Development Engineer (.NET)",
  company: "S&P Global Market Intelligence",
  period: "Jun 2024 – Present",
  location: "Gurugram, India",
  intro:
    "I joined the Cappitech platform in June 2024. Three problems from that work show how I think about performance, correctness and ownership.",
  summary:
    "Cappitech Reconciliation (Recon) and Task Coordinator (TC): Scheduler, Delivery, API and Notification services. They produce regulatory reconciliation reports for global financial institutions across EMIR Refit, SFTR, CFTC, ASIC, MiFID II and HKMA.",
  stack: ["C#", ".NET 8 → .NET 10", "AWS S3 · SQS · Lambda", "MySQL", "Docker", "Helm", "GitHub Actions"],
  stories: [
    {
      n: "01",
      title: "The 1.4 GB file",
      problem:
        "One consolidated client file took 7 hours 21 minutes. Timing logs showed the write phase at 320 to 336 seconds per 25,000-item batch, while the database phase took about 2 seconds.",
      work: "Buffered writes, streaming and bounded batching replaced the slow path. I also fixed zip handling for archives above 2 GB.",
      result: "The file now finishes in 2h 11m, about 70% faster. One batch still fans out to 60+ schema files.",
    },
    {
      n: "02",
      title: "Safe under redelivery",
      problem: "SQS delivers at least once. A duplicate run on a regulatory file is not acceptable.",
      work: "I built a MySQL and Dapper lock keyed by S3 file key: an insert-based acquire, a heartbeat with conditional takeover, instance-scoped release, and a cap of 2 large files in flight.",
      result: "The pipeline gets effectively-once processing over at-least-once delivery, with lock-takeover metrics for observability.",
    },
    {
      n: "03",
      title: "The Notification Service",
      problem: "QA and operations teams fetched Trade Repository reports from S3 by hand, one report at a time.",
      work: "I led the service end to end: data-driven subscriptions, event and delivery ledgers, lease-based dispatch, an outbox relay and DLQ handling, plus the Helm chart and runbook.",
      result: "It passed QA and UAT end-to-end tests and removed manual report fetching for QA and operations.",
    },
  ],
  more: [
    {
      label: "Production",
      text: "Handled 154 production bugs in 2026, including 82 high or highest priority and 14 TechOps escalations. I added phase-level logging, CloudWatch SQS-age and DLQ alerts, and runbooks to stop repeats.",
    },
    {
      label: "Releases",
      text: "I maintain GitHub Actions pipelines with SonarQube, Mend and Fortify gates, and raised 34 pull requests across Helm deployment repos. Releases ship every 2 to 3 weeks.",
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
  earlier: {
    role: "Full Stack Developer Intern",
    company: "SS Web Solutions",
    period: "2024 · 6 months",
    text: "Built responsive full-stack features with JavaScript/TypeScript and SQL-backed data for client projects.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Impact: the dark band with four numbers                             */
/* ------------------------------------------------------------------ */

export const IMPACT = {
  stats: [
    { value: "~70%", label: "faster on the largest consolidated client file, from 7h 21m to 2h 11m" },
    { value: "600+", label: "SaaS clients on the reconciliation platform I build and support" },
    { value: "60+", label: "schema files generated from a single 25,000-item batch" },
    { value: "154", label: "production bugs handled in 2026, 82 of them high priority" },
  ],
  note: "Figures come from my own work on the Cappitech platform at S&P Global Market Intelligence.",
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
}

export const PROJECTS_INTRO =
  "Personal projects in Python and machine learning. They keep my data skills sharp and teach me tools I do not use at work.";

export const PROJECTS: Project[] = [
  {
    n: "01",
    title: "Fraud Risk Scoring",
    category: "Machine learning · IEEE-CIS",
    summary:
      "An end-to-end pipeline that scores card transactions for fraud. It builds 40+ device, velocity and email-domain features, trains a gradient-boosted classifier, adds Isolation Forest anomaly detection and explains each score with SHAP. A FastAPI service returns the score and the top reasons.",
    stack: ["Python", "LightGBM", "SHAP", "FastAPI", "Docker"],
    code: "https://github.com/yashchhikara5/fraud-risk-project",
  },
  {
    n: "02",
    title: "Graph Fraud Detection",
    category: "Graph analytics · Fraud rings",
    summary:
      "An entity graph of cards, devices, email domains and addresses that finds fraud rings and mule networks. Graph features like PageRank, degree and component fraud rate raised AUC from 0.911 to 0.937.",
    stack: ["Python", "NetworkX", "LightGBM", "PyVis"],
    code: "https://github.com/yashchhikara5/graph-fraud-project",
  },
  {
    n: "03",
    title: "Bot Detection",
    category: "Behavioural biometrics · ML",
    summary:
      "A model that learns from typing cadence, mouse, click, scroll and session timing across 50,000 sessions. Isolation Forest and DBSCAN catch new bot types without labels.",
    stack: ["Python", "LightGBM", "Isolation Forest", "DBSCAN", "SHAP"],
    code: "https://github.com/yashchhikara5/bot-detection-project",
  },
];

/* ------------------------------------------------------------------ */
/* Approach: how I work                                               */
/* ------------------------------------------------------------------ */

export const APPROACH_INTRO = "Four habits I follow on every task, from a small bug fix to a new service.";

export const APPROACH = [
  {
    n: "01",
    title: "Measure",
    text: "Find the real cost before I change code. Per-phase timing logs showed the write path at 336 seconds and the database at about 2.",
  },
  {
    n: "02",
    title: "Design",
    text: "Pick the smallest safe fix. Idempotency, locks and retries are design choices, not afterthoughts.",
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
] as const;

/* ------------------------------------------------------------------ */
/* Toolkit, education, certifications                                  */
/* ------------------------------------------------------------------ */

export const SKILL_GROUPS = [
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
] as const;

export const BACKGROUND = {
  education: {
    degree: "B.Tech, Computer Science and Engineering",
    school: "Guru Gobind Singh Indraprastha University (GGSIPU), Delhi",
    year: "2024",
    detail: "CGPA 9.2 / 10",
  },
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
/* Journey: how I got here                                             */
/* ------------------------------------------------------------------ */

export const JOURNEY_INTRO = "The short version of how I got here, from a classroom in Delhi to production.";

export const JOURNEY = [
  {
    when: "2024",
    title: "B.Tech, Computer Science and Engineering",
    text: "Guru Gobind Singh Indraprastha University (GGSIPU), Delhi. Graduated with CGPA 9.2/10.",
  },
  {
    when: "2024",
    title: "Full Stack Developer Intern",
    text: "SS Web Solutions, for six months. Built responsive full-stack features with JavaScript/TypeScript and SQL-backed data.",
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
    text: "Cut the largest reconciliation file by about 70%, led the Notification Service to production, and handled 154 production bugs.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Beyond work: who I am off the clock                                 */
/* ------------------------------------------------------------------ */

export const BEYOND_INTRO =
  "The person behind the pull requests. Time away from a screen keeps me sharp for the work.";

export type BeyondItem = {
  /** Key used in public/strava.json for live Strava numbers. */
  id: string;
  label: string;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
};

export const BEYOND: BeyondItem[] = [
  {
    id: "fitness",
    label: "Fitness enthusiast",
    title: "The gym is my reset.",
    text: "33 weight-training sessions in 2026, 38h 12m in total. On the bike: 20 rides and 628.3 km all time.",
    href: "https://www.strava.com/athletes/yash_chhikara",
    linkLabel: "See my Strava",
  },
  {
    id: "runner",
    label: "Runner",
    title: "A run clears my head.",
    text: "74 runs and 593.2 km on Strava all time, 584.6 km of it in 2026. Best efforts: 5K in 24:15, 10K in 49:19 and a half marathon in 1:46:21.",
    href: "https://www.strava.com/athletes/yash_chhikara",
    linkLabel: "See my Strava",
  },
  {
    id: "travel",
    label: "Travel geek",
    title: "New map, new view.",
    text: "New places, new food and new points of view. Travel reminds me that every problem looks different from another corner of the world.",
  },
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const CONTACT = {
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

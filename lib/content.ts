/**
 * Portfolio content — edit this file to update text and links.
 * The pages read every section from here.
 */

export const PROFILE = {
  fullName: "Yash Chhikara",
  email: "work@yashchhikara.com",
  /** CV file in public/. Built by resume/build_resume.py. */
  cv: "/Yash-Chhikara-Backend-DotNet-CV.pdf?v=8",
  location: "Gurugram, India",
  metaDescription:
    "Yash Chhikara is a .NET backend engineer at S&P Global Market Intelligence (Cappitech). He owns the Notification Service and production reliability for reconciliation services handling ~8 GB production archives, and cut a 1.4 GB test archive from 7h 21m to 2h 11m (~70%). Skills: C#, .NET 8/10, ASP.NET Core, AWS (S3, SQS, Lambda), MySQL, Docker, Kubernetes, Helm, GitHub Actions, distributed systems, idempotency.",
  links: {
    github: "https://github.com/yashchhikara5",
    linkedin: "https://www.linkedin.com/in/yashchhikara/",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Platform context                                                    */
/* ------------------------------------------------------------------ */

export const PLATFORM = {
  label: "The platform",
  stats: [
    { value: "650+", label: "capital-markets clients" },
    { value: ">10%", label: "of EU trading volume" },
    { value: "10+", label: "regulatory regimes" },
  ],
  text: "Cappitech is S&P Global's regulatory-reporting SaaS. I work on its reconciliation and task-coordination services — ~750 files on a typical weekday, peaks above 3,000, across five trade-repository vendors — where a wrong or duplicate report is a regulatory problem, not just a bug.",
  source: "Platform figures: public Cappitech and S&P Global product materials.",
} as const;

/* ------------------------------------------------------------------ */
/* Work at S&P Global (used by the home and experience pages)          */
/* ------------------------------------------------------------------ */

export const WORK = {
  role: "Software Development Engineer (.NET)",
  company: "S&P Global Market Intelligence",
  period: "Jun 2024 – Present",
  location: "Gurugram, India",
  summary:
    "Cappitech Recon and Task Coordinator (Scheduler, Delivery, API, Notification): regulatory reconciliation reports across EMIR Refit, SFTR, CFTC, ASIC, MiFID II and HKMA, where a wrong or duplicate report is a regulatory problem, not just a bug.",
  stack: ["C#", ".NET 8 → .NET 10", "AWS S3 · SQS · Lambda", "MySQL", "Docker", "Helm", "GitHub Actions"],
  earlier: {
    role: "Full Stack Developer Intern",
    company: "SS Web Solutions",
    period: "2024 · 6 months",
    text: "Built responsive full-stack features with JavaScript/TypeScript, REST APIs and SQL-backed data for client projects.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Site pages and home hero                                            */
/* ------------------------------------------------------------------ */

export const PAGES = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const HOME = {
  eyebrow: `${PROFILE.fullName} · ${PROFILE.location}`,
  status: "Software engineer at S&P Global Market Intelligence",
  titleLead: "Backend systems that hold up.",
  titleAccent: "Reports that stay right.",
  intro:
    "I own the Notification Service and production reliability for reconciliation services at S&P Global Market Intelligence. I like the hard parts: slow jobs, duplicate messages, and the runbooks that keep production quiet.",
  primary: { label: "Explore selected work", href: "/projects" },
  secondary: { label: "View experience", href: "/experience" },
  stats: [
    { value: "2.5+", label: "Years building .NET backend systems" },
    { value: "~70%", label: "Faster on a 1.4 GB reconciliation archive" },
    { value: "~750", label: "Files processed per weekday on the Recon platform" },
    { value: "188", label: "Pull requests merged in 2026" },
  ],
  graph: {
    code: "YA / 01",
    title: "Everything connects.",
    nodes: [
      { label: ".NET 8 · 10", detail: "Daily driver. Reconciliation and task services, upgraded from .NET 8 to .NET 10." },
      { label: "C#", detail: "Async services, bounded batching, buffered IO and careful concurrency." },
      { label: "ASP.NET Core", detail: "REST APIs with retries, health probes and honest status wording." },
      { label: "AWS S3", detail: "Archives up to about 8 GB zipped, including zip handling above 2 GB." },
      { label: "SQS · DLQ", detail: "At least once delivery with a DLQ, replay and effectively once processing." },
      { label: "Lambda", detail: "Webhook and worker functions on .NET 10, provisioned with Terraform." },
      { label: "MySQL · Dapper", detail: "Distributed locks with leases, heartbeats and conditional takeover." },
      { label: "Docker · Kubernetes", detail: "Helm charts, runbooks and releases every 2 to 3 weeks." },
      { label: "Terraform", detail: "Infrastructure as code for the Strava Sync stack." },
      { label: "Observability", detail: "Phase timing logs, CloudWatch SQS age and DLQ alerts, and runbooks." },
      { label: "GitHub Actions", detail: "Pipelines with SonarQube, Mend and Fortify quality and security gates." },
      { label: "Distributed systems", detail: "Idempotency, outbox, leases and backpressure in production." },
    ],
  },
} as const;

export const HOME_TAGLINE =
  "A wrong or duplicate report is a problem, not just a bug. I measure first, fix the cause, and leave a runbook behind.";

/* ------------------------------------------------------------------ */
/* Project case studies                                                */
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

export interface ProjectCase extends Project {
  slug: string;
  status: string;
  period: string;
  overview: string;
  sections: { label: string; paragraphs?: string[]; bullets?: string[] }[];
  screenshots?: { src: string; alt: string; caption: string }[];
  metrics: { value: string; label: string }[];
  links: { label: string; href: string }[];
}

export const PROJECTS_INTRO =
  "A .NET payment-matching product with a live dashboard, the service behind this page's live numbers, and one ML pipeline.";

export const PROJECT_CASES: ProjectCase[] = [
  {
    n: "01",
    slug: "hisab",
    title: "Hisab",
    category: ".NET 10 · Payment matching",
    status: "Working product · demo data",
    period: "2026",
    summary:
      "Payment matching for Indian businesses: gateway payouts, bank credits and orders compared automatically, every exception flagged with a reason and an amount at stake. Built end to end — auth, ingestion, matching engine, exceptions inbox, dashboard, alerts — and proven with benchmarks and chaos tests.",
    overview:
      "Indian businesses lose money in the gaps between three records: what the gateway says it paid out, what actually landed in the bank, and what customers ordered. Hisab ingests all three, matches them deterministically, and turns everything that does not match into an exception with a reason, an owner and a rupee amount at stake. On the bundled sample data it matches 99.58% of net gateway value, settles 29 of 30 settlements into the bank, and leaves exactly 5 open exceptions totalling ₹81,327.63 — each one explainable.",
    stack: [".NET 10", "PostgreSQL (core data)", "EF Core + SQL Server (reports read model)", "Angular", "Azure", "Terraform"],
    code: "https://github.com/yashchhikara5/hisab",
    cover: "/photos/hisab-overview.jpg",
    art: "hisab",
    screenshots: [
      {
        src: "/photos/hisab-overview.jpg",
        alt: "Hisab dashboard overview with matched percentage, money-flow bars and amount at risk",
        caption: "Overview — money in, money matched, money at risk (sample data)",
      },
      {
        src: "/photos/hisab-exceptions.jpg",
        alt: "Hisab exceptions inbox listing unmatched items with reasons and amounts at stake",
        caption: "Exceptions inbox — decide what happens to money that did not match",
      },
    ],
    sections: [
      {
        label: "What is built",
        bullets: [
          "Auth and workspaces with owner / finance / viewer roles; membership is checked in the database on every request, not trusted from the token.",
          "Streaming CSV ingestion for gateway settlements, bank statements and orders, deduplicated by file hash — re-uploading the same file is a no-op.",
          "A deterministic matching engine: exact ID match, fee/GST/TDS drift checks, UTR matching, amount-and-date-window matching, duplicate and orphan-refund detection. Money is integer paise end to end, never floats.",
          "Settlement grouping and bank matching, an exceptions inbox with investigate / resolve / write-off lifecycle, manual match and unmatch, and CSV export.",
          "Outbox alerts with a delivery ledger and dead-letter replay, a professional dashboard, Docker demo and a Helm chart.",
        ],
      },
      {
        label: "Decisions and trade-offs",
        bullets: [
          "Effectively-once over at-least-once: a PostgreSQL lease lock claims files, idempotent upserts absorb redelivery, and hash dedupe makes re-uploads safe. Killing the worker mid-file changes nothing in the final state.",
          "Per-workspace matching serialisation: bulk inserts alone made 10k rows slower (61.6s) through lock thrash; serialising matching per workspace brought it to 10.6s. Measured, not guessed.",
          "Explainability over cleverness: every match names its rule and every exception its reason, because a finance user must defend each number.",
        ],
      },
      {
        label: "Proof, not claims",
        bullets: [
          "Sample data: 99.58% of net gateway value matched (450 payments, ₹5,81,883.96), 29/30 settlements settled, 479 total matches, 5 open exceptions — asserted by an acceptance script, not eyeballed.",
          "Benchmarks: 10,000 rows ingested and matched in 10.6s; 100,000 rows completed with exact counts — 100,000 payment matches, 100 settlement matches, 0 open exceptions.",
          "Chaos tests at 100k rows: kill -9 the worker mid-processing and restart, two workers concurrently, identical re-upload — all three converge to identical final state.",
        ],
      },
      {
        label: "What comes next",
        bullets: [
          "Validating the wedge with real D2C businesses — interviews and concierge pilots before building gateway connectors or billing.",
          "More gateways and bank formats once a pilot business needs them.",
        ],
      },
    ],
    metrics: [
      { value: "99.58%", label: "of net gateway value matched on sample data" },
      { value: "100k", label: "rows matched with exact counts, 0 open exceptions" },
      { value: "3/3", label: "chaos scenarios converge to identical final state" },
    ],
    links: [
      { label: "Live demo on Azure", href: "https://hisab-e27fxl-api.orangeplant-d0c29346.centralindia.azurecontainerapps.io" },
      { label: "View code on GitHub", href: "https://github.com/yashchhikara5/hisab" },
      { label: "Benchmarks and chaos results", href: "https://github.com/yashchhikara5/hisab/blob/main/docs/BENCHMARKS.md" },
    ],
  },
  {
    n: "02",
    slug: "strava-sync",
    title: "Strava Sync",
    category: ".NET 10 · AWS serverless",
    status: "Live",
    period: "2026",
    summary:
      "A .NET 10 Lambda service that keeps the Training numbers on this site current. A Strava webhook lands on a Function URL, SQS buffers events with a DLQ, DynamoDB stores one item per activity, and the worker rewrites strava.json in the site bucket.",
    overview:
      "The Training band on this site updates itself when I log a run, ride or gym session. Strava calls a webhook, the service stores the activity and rewrites /strava.json in the site bucket. The page reads that file on load.",
    stack: [".NET 10", "AWS Lambda", "SQS + DLQ", "DynamoDB", "S3", "Terraform"],
    code: "https://github.com/yashchhikara5/strava-sync",
    cover: "/photos/project-strava.jpg",
    art: "strava",
    sections: [
      {
        label: "What I built",
        bullets: [
          "A webhook Lambda on a Function URL verifies the token, checks the athlete id and pushes each event to SQS.",
          "SQS buffers events and moves a message to the DLQ after three failed receives, so one bad event does not block the queue.",
          "A worker Lambda reads the event, fetches the activity from Strava, upserts one DynamoDB item and republishes the JSON.",
          "Cards, totals, best efforts and one bucket per week for the 12-week chart live in one strava.json file.",
          "The refresh token rotates on every refresh and is saved back to SSM Parameter Store.",
          "Terraform provisions the Function URL, both Lambdas, SQS, DynamoDB, SSM, IAM and CloudWatch alarms.",
        ],
      },
      {
        label: "Decisions and trade-offs",
        bullets: [
          "Create and update events upsert by activity id, and a delete event removes the item. Redelivery is safe.",
          "One JSON file in S3 instead of a live database call from the browser keeps the site static and fast.",
          "A reconcile run reloads every activity from Strava and rewrites the file, so the store can be rebuilt at any time.",
        ],
      },
      {
        label: "How it is tested and shipped",
        paragraphs: [
          "33 NUnit tests cover the core logic and the event flow. Every deploy runs the tests, publishes both Lambdas and applies Terraform.",
        ],
      },
    ],
    metrics: [
      { value: "33", label: "NUnit tests on the core logic and event flow" },
      { value: "12", label: "weeks in the training chart" },
      { value: "3", label: "failed receives before a message moves to the DLQ" },
    ],
    links: [{ label: "View code on GitHub", href: "https://github.com/yashchhikara5/strava-sync" }],
  },
  {
    n: "03",
    slug: "fraud-risk-scoring",
    title: "Fraud Risk Scoring",
    category: "Machine learning · IEEE-CIS · Breadth project",
    status: "Built after hours",
    period: "Project",
    summary:
      "An end-to-end pipeline that scores card transactions for fraud. It builds 40+ device, velocity and email-domain features, trains a gradient-boosted classifier (LightGBM), adds Isolation Forest anomaly detection and explains each score with SHAP. A FastAPI service returns the score and the top reasons.",
    overview:
      "An end-to-end pipeline that scores card transactions for fraud, explains each score, and serves the result from an API. It runs on the IEEE-CIS fraud data and goes from raw transactions to a served prediction.",
    stack: ["Python", "LightGBM", "SHAP", "FastAPI", "Docker"],
    code: "https://github.com/yashchhikara5/fraud-risk-project",
    cover: "/photos/project-fraud.jpg",
    art: "fraud",
    sections: [
      {
        label: "What I built",
        bullets: [
          "A feature pipeline that builds 40+ device, velocity and email-domain features from raw transactions.",
          "A LightGBM gradient-boosted classifier trained on the IEEE-CIS transaction data.",
          "An Isolation Forest model that adds anomaly detection alongside the supervised score.",
          "SHAP values that explain each score, so a reviewer can see the top reasons behind it.",
          "A FastAPI service that returns the score and the top reasons from one call, packaged with Docker.",
        ],
      },
      {
        label: "Decisions and trade-offs",
        bullets: [
          "Two models answer two questions: LightGBM scores patterns learned from labels, and Isolation Forest flags outliers that match no labelled pattern.",
          "Features are grouped by signal type (device, velocity, email domain), so each group can be checked on its own.",
          "A score without reasons is hard to act on, so explanation is part of the API response, not a separate report.",
        ],
      },
      {
        label: "Result",
        paragraphs: [
          "One API call returns a fraud score and its top reasons. The pipeline runs from raw transaction data to a served prediction.",
        ],
      },
    ],
    metrics: [
      { value: "40+", label: "device, velocity and email-domain features" },
      { value: "2", label: "models: LightGBM and Isolation Forest" },
      { value: "1", label: "API call returns the score and the top reasons" },
    ],
    links: [{ label: "View code on GitHub", href: "https://github.com/yashchhikara5/fraud-risk-project" }],
  },
];

/* ------------------------------------------------------------------ */
/* Experience page                                                     */
/* ------------------------------------------------------------------ */

export const EXPERIENCE = {
  title: "Backend, cloud, and reliability, with a production point of view.",
  intro:
    "Reconciliation services, distributed locks, notification pipelines and production operations at S&P Global Market Intelligence, plus an internship before that.",
  resumeLabel: "Download résumé",
  bullets: [
    "Performance at production scale: Contributor inside the existing service. Production consolidated archives reach ~8 GB zipped. Measured the write path at 320 to 336 seconds per 25,000-item batch against a ~2 second database phase, then cut a 1.4 GB test archive from 7h 21m to 2h 11m (~70%) with streaming, buffered writes and bounded batching. Also fixed zip handling above 2 GB.",
    "Effectively once processing: Contributor inside the existing worker. Designed and built a MySQL/Dapper distributed lock keyed by the S3 file key, with insert-based acquire, heartbeat with conditional takeover, instance-scoped release and a cap of 2 large files in flight over SQS at-least-once delivery.",
    "Ownership end to end: Designed and led the Notification Service — design reviewed and approved, then built event-driven: S3 object events filtered by EventBridge rules into an ingestion SQS queue, an intake worker that persists every event to the database first, and a dispatch worker delivering to SQS or Apache ActiveMQ. DLQ with configurable retries, database-backed dedupe and manual replay, Helm chart, runbook and full Confluence docs. Passed QA/UAT end to end; production launch is gated on the downstream platform it notifies.",
    "Production reliability: Resolved 154 production issues in 2026, including 82 high priority and 14 TechOps escalations, typically within a week of assignment — field and mapping fixes, late-file bugs, reconciliation discrepancies. Added phase-level logging, CloudWatch SQS-age and DLQ alerts, and authored the reconciliation troubleshooting guide covering the whole platform.",
    "Delivery at pace: Main contributor to both the Task Coordinator and Reconciliation repos in 2026 — 188 pull requests merged (including 34 across Helm deployment repos), 62 reviewed, and 15 bi-weekly releases driven (2.55–2.69). Sonar coverage: 87% Task Coordinator, 82% Reconciliation.",
    "Platform work: Led a cross-account, cross-region S3 file integration (SFTP pickup through delivery across AWS accounts and regions) and the Task Coordinator CI migration. Work across Scheduler, Delivery and API services with TechOps, Infra, DevOps and Product; mentored an intern for three months; three kudos in 2026.",
    "Modernisation: Upgraded the Reconciliation Lambda from .NET 8 to .NET 10, and tuned MySQL queries, schemas and partitioning.",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* About page                                                          */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  label: "About",
  title: "From Sonipat to production systems.",
  intro: [
    "I grew up in Sonipat, Haryana, where my favourite memories are school friends, studying together, and cricket. Tech pulled me in early — YouTube tutorials, sci-fi shows and films — and I learned to program in school.",
    "At GGSIPU in Delhi (B.Tech CSE, 2024, CGPA 9.2/10), I did hackathons, the college fest, and organised IEEE talks on RAG architectures, AI and machine learning. S&P Global came through campus placement: a coding assessment and four interview rounds. Since June 2024 I have worked on Cappitech, its regulatory reporting platform — my first big team, and a domain that was completely new to me.",
    "I was overweight for most of my life, peaking around 120 kg. Through the gym, running and cycling, I lost about 50 kg. It taught me what hard work and consistency actually mean, and how to balance work with health.",
    "I lost 50 kg the same way I fix production systems: measure honestly, show up daily, and don't quit when it's slow.",
  ],
  journeyLabel: "01 / Journey",
  journeyTitle: "A route that is still unfolding.",
  journeyIntro:
    "Three places shape how I work: the classroom where I learned the basics, the platform where I ship to production, and the road outside work.",
  places: [
    {
      n: "01",
      tag: "Delhi NCR",
      place: "Delhi",
      title: "Roots and education",
      text: "Sonipat is where I grew up; Delhi is home now. B.Tech CSE at GGSIPU, graduated 2024 with CGPA 9.2/10 — hackathons, the college fest, and IEEE talks on RAG, AI and ML along the way.",
      photo: "/photos/delhi.jpg",
      alt: "Yash in Delhi at golden hour",
      art: "campus" as const,
    },
    {
      n: "02",
      tag: "Gurugram",
      place: "Gurugram",
      title: "Production systems",
      text: "Joined S&P Global through campus placement — a coding assessment and four interview rounds. Cappitech team: reconciliation and task-coordination services for regulatory reporting.",
      photo: "/photos/gurugram-office.jpg",
      alt: "Office towers in Gurugram",
      art: "office" as const,
    },
    {
      n: "03",
      tag: "Off the clock",
      place: "On the road",
      title: "Fitness, running, travel",
      text: "I lost about 50 kg through the gym, running and cycling. My favourite trip was the UAE: my sister in Dubai, Abu Dhabi, and snorkelling in Fujairah.",
      photo: "/photos/shangarh.jpg",
      alt: "A meadow in Shangarh with a dog",
      art: "travel" as const,
    },
  ],
  galleryLabel: "02 / Off the clock",
  galleryTitle: "Proof of life outside the terminal.",
  galleryIntro:
    "A half marathon in 1h 52m, 50 km rides, a Royal Enfield at sunset and the mountains whenever I can get to them. The training numbers on the home page update themselves; these are the moments behind them.",
  gallery: [
    { photo: "/photos/team.jpg", caption: "The Cappitech team · Gurugram", alt: "Yash with his Cappitech team colleagues" },
    { photo: "/photos/run-half-marathon.jpg", caption: "Half marathon · 22.31 km · 1h 52m", alt: "Yash lying on the road with his half marathon medal, Strava stats showing 22.31 km in 1h 52m" },
    { photo: "/photos/cycle-50k.jpg", caption: "50.38 km ride · Delhi", alt: "Yash's bicycle on a wet Delhi road as a plane takes off overhead" },
    { photo: "/photos/bullet-sunset.jpg", caption: "Royal Enfield · golden hour", alt: "A Royal Enfield Classic 350 parked by the road at sunset" },
    { photo: "/photos/deoria-tal.jpg", caption: "Deoria Tal, Uttarakhand", alt: "Yash in front of Himalayan ridges at Deoria Tal" },
    { photo: "/photos/auroville.jpg", caption: "Matrimandir, Auroville", alt: "Yash looking up at the golden Matrimandir sphere in Auroville" },
    { photo: "/photos/dubai.jpg", caption: "Dubai · Burj Al Arab", alt: "Yash on the Dubai waterfront at night with the Burj Al Arab behind him" },
    { photo: "/photos/pool.jpg", caption: "Pool night, Delhi", alt: "Yash laughing at a pool table in Delhi" },
    { photo: "/photos/office-plaza.jpg", caption: "Gurugram, weekday", alt: "Glass office towers in Gurugram in morning light" },
  ],
  languagesLabel: "03 / Languages",
  languagesTitle: "Two languages, one clear style",
  languagesText:
    "English and Hindi, mostly. I dabble in German and French on Duolingo — nothing serious yet.",
  languages: [
    { name: "English", level: "Professional" },
    { name: "Hindi", level: "Native" },
  ],
  curiosityLabel: "04 / Curiosity",
  curiosityTitle: "What keeps me exploring",
  curiosityText:
    "I like learning topics I know little about. Sci-fi, on screen and on the page, and keeping up with what is happening in the world.",
  curiosity: [
    "Distributed systems",
    "Performance under load",
    "Idempotency and retries",
    "Observability and runbooks",
    "Science fiction",
    "Strength training",
    "Running",
    "Travel",
  ],
  quote:
    "A wrong or duplicate report is a problem, not just a bug. I measure first, fix the cause, and leave a runbook behind.",
} as const;

/* ------------------------------------------------------------------ */
/* Contact page                                                        */
/* ------------------------------------------------------------------ */

export const CONTACT_PAGE = {
  label: "Contact",
  title: "Let's talk about what comes next.",
  intro:
    "If you are building a team, or working through a backend problem with queues, files or deadlines, email is the fastest way to reach me.",
  emailLabel: "Email",
  ctaLabel: "Send an email",
  elsewhereLabel: "Elsewhere",
  channelsLabel: "You can also find me on",
  reachLabel: "Reach",
  bestLabel: "Email is the best way to reach me.",
  location: "India · Open to relocation · India Standard Time",
  privacyLabel: "Privacy",
  privacy:
    "No contact forms, no cookies and no ad trackers. This site uses Cloudflare Web Analytics, which counts visits without cookies.",
} as const;

/* ------------------------------------------------------------------ */
/* Off the clock: Strava band and life cards                           */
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
      alt: "Yash training in the gym",
    },
    {
      id: "run",
      label: "Running",
      title: "A run clears my head.",
      text: "Half marathon in 1h 52m, and counting.",
      photo: "/photos/run-half-marathon.jpg",
      alt: "Yash with his half marathon medal",
    },
    {
      id: "travel",
      label: "Travel",
      title: "New map, new view.",
      text: "Mountains whenever I can: Shangarh, Deoria Tal, Rishikesh.",
      photo: "/photos/shangarh.jpg",
      alt: "A meadow in Shangarh with a dog",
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
  title: "The unknown part is the fun part.",
  intro:
    "I like the moment when the cause is still unknown: a slow job, a lock that behaves oddly, a queue that redelivers. Good debugging is mostly patience and good notes.",
  habits: [
    { n: "01", statement: "Measure before changing code." },
    { n: "02", statement: "Design for the failure case." },
    { n: "03", statement: "Ship small, tested changes." },
    { n: "04", statement: "Operate with logs and runbooks." },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Production work tiles (/projects) and toolkit categories            */
/* ------------------------------------------------------------------ */

export const PRODUCTION_WORK = [
  {
    n: "01",
    title: "Reconciliation pipeline",
    text: "Contributor inside the existing service: cut a 1.4 GB test archive from 7h 21m to 2h 11m (~70%) with streaming, buffered writes and bounded batching. Fixed zip handling above 2 GB for archives that reach ~8 GB zipped in production.",
    tags: ["C#", ".NET", "S3", "MySQL"],
  },
  {
    n: "02",
    title: "Effectively once processing",
    text: "Contributor inside the existing worker: built a MySQL/Dapper distributed lock keyed by the S3 file key, with insert-based acquire, heartbeat, conditional takeover and instance-scoped release over SQS at-least-once delivery.",
    tags: ["MySQL", "Dapper", "SQS", "Locks"],
  },
  {
    n: "03",
    title: "Notification Service",
    text: "Designed and led end to end: S3 events filtered by EventBridge into SQS, intake worker persists every event first, dispatch worker delivers to SQS or Apache ActiveMQ. DLQ, configurable retries, database-backed dedupe and manual replay. Passed QA/UAT; launch gated on the downstream platform.",
    tags: ["EventBridge", "SQS", "ActiveMQ", "DLQ"],
  },
] as const;

export const TOOLKIT = [
  {
    n: "01",
    title: "Backend and APIs",
    text: "Services and APIs in C# and .NET 8/10, with async, concurrency, retries and clean boundaries between services.",
    items: ["C#", "ASP.NET Core", ".NET 8 / 10", "REST APIs", "MediatR", "Dapper", "Polly"],
  },
  {
    n: "02",
    title: "Distributed systems",
    text: "Delivery that stays correct under redelivery, restarts and duplicate events. Idempotency, locks, outbox and dead-letter queues.",
    items: ["idempotency", "distributed locking", "outbox", "DLQ", "retries", "batch processing"],
  },
  {
    n: "03",
    title: "Data and storage",
    text: "MySQL as the coordination and reporting store, with query tuning, schemas, partitioning and streaming file IO.",
    items: ["MySQL", "PostgreSQL", "query optimisation", "partition pruning", "streaming IO", "SQL"],
  },
  {
    n: "04",
    title: "Cloud and delivery",
    text: "AWS services provisioned with Terraform, containers on Kubernetes, and CI pipelines with quality and security gates.",
    items: ["AWS S3", "SQS", "Lambda", "EventBridge", "CloudWatch", "Docker", "Kubernetes", "Helm", "Terraform", "GitHub Actions"],
  },
] as const;

/* ------------------------------------------------------------------ */
/* Background: toolkit, education, certifications                      */
/* ------------------------------------------------------------------ */

export const BACKGROUND = {
  skillGroups: [
    { title: "Backend", items: ["C#", ".NET 8 / 10", "ASP.NET Core", "REST APIs", "MediatR", "Dapper"] },
    { title: "Distributed systems", items: ["event-driven architecture", "idempotency", "distributed locking", "outbox", "DLQ + replay", "batch processing"] },
    { title: "Data", items: ["MySQL", "PostgreSQL", "query optimisation", "streaming and buffered I/O"] },
    { title: "Cloud and delivery", items: ["AWS S3 · SQS · Lambda · EventBridge", "Docker", "Kubernetes · Helm", "GitHub Actions", "Terraform"] },
    { title: "Quality", items: ["NUnit · Moq", "SonarQube", "CloudWatch alerts", "runbooks"] },
  ],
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
    {
      title: "McKinsey Forward Program",
      issuer: "McKinsey & Company",
      year: "2026",
      href: "https://www.linkedin.com/in/yashchhikara",
    },
    {
      title: "14 Google Cloud Skill Badges",
      issuer: "Google Cloud",
      year: "2026",
      href: "https://www.linkedin.com/in/yashchhikara",
    },
  ],
} as const;

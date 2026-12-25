/**
 * Portfolio content — edit this file to update text and links.
 * The pages read every section from here.
 */

export const PROFILE = {
  fullName: "Yash Chhikara",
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
  text: "Cappitech is S&P Global's regulatory-reporting SaaS. I work on its reconciliation and task-coordination services, where a wrong or duplicate report is a regulatory problem, not just a bug.",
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
    "Cappitech Recon and Task Coordinator: Scheduler, Delivery, API and Notification services. They produce regulatory reconciliation reports for global financial institutions across EMIR Refit, SFTR, CFTC, ASIC, MiFID II and HKMA.",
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
  status: "Backend engineer at S&P Global Market Intelligence",
  titleLead: "Backend systems that hold up.",
  titleAccent: "Reports that stay right.",
  intro:
    "I build C# and .NET backend services for regulatory reporting at S&P Global Market Intelligence. I like the hard parts: slow jobs, duplicate messages, and the runbooks that keep production quiet.",
  primary: { label: "Explore selected work", href: "/projects" },
  secondary: { label: "View experience", href: "/experience" },
  stats: [
    { value: "2.5+", label: "Years building .NET backend systems" },
    { value: "~70%", label: "Faster on a 1.4 GB reconciliation archive" },
    { value: "~8 GB", label: "Production archives processed, zipped" },
    { value: "154", label: "Production issues handled in 2026" },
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
  art: "strava" | "fraud" | "graph";
}

export interface ProjectCase extends Project {
  slug: string;
  status: string;
  period: string;
  overview: string;
  sections: { label: string; paragraphs?: string[]; bullets?: string[] }[];
  metrics: { value: string; label: string }[];
  links: { label: string; href: string }[];
}

export const PROJECTS_INTRO =
  "A .NET service that powers the live Training numbers on the home page, plus personal projects in Python and machine learning.";

export const PROJECT_CASES: ProjectCase[] = [
  {
    n: "01",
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
    n: "02",
    slug: "fraud-risk-scoring",
    title: "Fraud Risk Scoring",
    category: "Machine learning · IEEE-CIS",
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
  {
    n: "03",
    slug: "graph-fraud-detection",
    title: "Graph Fraud Detection",
    category: "Graph analytics · Fraud rings",
    status: "Built after hours",
    period: "Project",
    summary:
      "An entity graph of cards, devices, email domains and addresses that finds fraud rings and mule networks. Graph features like PageRank, degree and component fraud rate raised AUC from 0.911 to 0.937.",
    overview:
      "An entity graph of cards, devices, email domains and addresses that finds fraud rings and mule networks. Graph features are joined with transaction features and fed into a LightGBM model.",
    stack: ["Python", "NetworkX", "LightGBM", "PyVis"],
    code: "https://github.com/yashchhikara5/graph-fraud-project",
    cover: "/photos/project-graph.jpg",
    art: "graph",
    sections: [
      {
        label: "What I built",
        bullets: [
          "An entity graph of cards, devices, email domains and addresses built with NetworkX.",
          "Graph features: PageRank, degree and component fraud rate for each entity.",
          "A LightGBM model that combines graph features with transaction features.",
          "A PyVis view of the graph, so a fraud ring can be seen, not only scored.",
        ],
      },
      {
        label: "Decisions and trade-offs",
        bullets: [
          "Fraud rings show up as structure, not as single transactions. Shared devices and email domains tie accounts together.",
          "Graph features are added to the tabular model, so both views of the data feed one score.",
          "The graph is rendered for review, so a person can check the suspected ring behind a flag.",
        ],
      },
      {
        label: "Result",
        paragraphs: ["Graph features raised AUC from 0.911 to 0.937 on the fraud detection task."],
      },
    ],
    metrics: [
      { value: "0.937", label: "AUC after graph features" },
      { value: "0.911", label: "AUC before graph features" },
      { value: "4", label: "entity types: cards, devices, email domains, addresses" },
    ],
    links: [{ label: "View code on GitHub", href: "https://github.com/yashchhikara5/graph-fraud-project" }],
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
    "Performance at production scale: production consolidated archives reach ~8 GB zipped. Measured the write path at 320 to 336 seconds per 25,000-item batch against a ~2 second database phase, then cut a 1.4 GB test archive from 7h 21m to 2h 11m (~70%) with streaming, buffered writes and bounded batching. Also fixed zip handling above 2 GB.",
    "Effectively once processing: built a MySQL/Dapper distributed lock keyed by the S3 file key, with insert-based acquire, heartbeat with conditional takeover, instance-scoped release and a cap of 2 large files in flight over SQS at-least-once delivery.",
    "Ownership end to end: led the Notification Service as primary author, with data-driven subscriptions, event and delivery ledgers, lease-based dispatch, outbox relay, DLQ handling, Helm chart, runbook and QA/UAT sign-off.",
    "Production reliability: handled 154 production issues in 2026, including 82 high priority and 14 TechOps escalations. Added phase-level logging, CloudWatch SQS-age and DLQ alerts, and runbooks.",
    "CI/CD and releases: maintain GitHub Actions pipelines with SonarQube, Mend and Fortify gates, and raised 34 pull requests across Helm deployment repos supporting releases every 2 to 3 weeks.",
    "Platform work: contribute across the Task Coordinator's Scheduler, Delivery and API services, including configurable parallel message processing, and work with Product on Price, Valuation and Event Date logic.",
    "Modernisation: upgraded the Reconciliation Lambda from .NET 8 to .NET 10, and tuned MySQL queries, schemas and partitioning.",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* About page                                                          */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  label: "About",
  title: "From a Delhi classroom to production systems.",
  intro: [
    "I am a .NET backend engineer in Gurugram, India. I studied computer science at Guru Gobind Singh Indraprastha University in Delhi, and graduated in 2024 with a CGPA of 9.2 out of 10.",
    "Since June 2024 I have worked at S&P Global Market Intelligence on Cappitech, its regulatory reporting platform. My days sit inside reconciliation services, task coordination, queues, locks and production incidents.",
    "Outside work I lift, run and travel. This site is my own project too: I built it, and the Strava service that keeps its numbers current.",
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
      text: "B.Tech in Computer Science and Engineering at GGSIPU, Delhi. Graduated in 2024 with CGPA 9.2/10, then six months as a full stack intern before joining S&P Global.",
      art: "campus" as const,
    },
    {
      n: "02",
      tag: "Gurugram",
      place: "Gurugram",
      title: "Production systems",
      text: "S&P Global Market Intelligence, Cappitech team. Reconciliation and Task Coordinator services that file regulatory reports for capital-markets clients.",
      art: "office" as const,
    },
    {
      n: "03",
      tag: "Off the clock",
      place: "On the road",
      title: "Fitness, running, travel",
      text: "The gym is my reset. Road and trail runs near Gurugram clear my head. A new map and a new view change how a problem looks.",
      photo: "/photos/travel.jpg",
      art: "travel" as const,
    },
  ],
  languagesLabel: "02 / Languages",
  languagesTitle: "Two languages, one clear style",
  languagesText:
    "I work in English and think in Hindi. Moving between them taught me to explain hard decisions in plain words, without losing precision.",
  languages: [
    { name: "English", level: "Professional" },
    { name: "Hindi", level: "Native" },
  ],
  curiosityLabel: "03 / Curiosity",
  curiosityTitle: "What keeps me exploring",
  curiosityText:
    "I am drawn to systems that must be right under failure, and to the tools that show what really happens in production.",
  curiosity: [
    "Distributed systems",
    "Performance under load",
    "Idempotency and retries",
    "Observability and runbooks",
    "Fraud and graph analytics",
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
  channelsLabel: "You can also find me on",
  bestLabel: "Email is the best way to reach me.",
  location: `${PROFILE.location} · India Standard Time`,
  privacyLabel: "Privacy",
  privacy:
    "No contact forms and no trackers. This site loads no analytics scripts and sets no cookies.",
} as const;

/* ------------------------------------------------------------------ */
/* Off the clock: Strava band and life cards                           */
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
    text: "Cut a 1.4 GB test archive from 7h 21m to 2h 11m (~70%) with streaming, buffered writes and bounded batching. Fixed zip handling above 2 GB for archives that reach ~8 GB zipped in production.",
    tags: ["C#", ".NET", "S3", "MySQL"],
  },
  {
    n: "02",
    title: "Effectively once processing",
    text: "Built a MySQL/Dapper distributed lock keyed by the S3 file key: insert-based acquire, heartbeat, conditional takeover and instance-scoped release over SQS at-least-once delivery.",
    tags: ["MySQL", "Dapper", "SQS", "Locks"],
  },
  {
    n: "03",
    title: "Notification Service",
    text: "Led the service end to end: data-driven subscriptions, event and delivery ledgers, lease-based dispatch, outbox relay, DLQ handling, Helm chart, runbook and QA/UAT sign-off.",
    tags: ["SQS", "MySQL", "Helm", "Outbox"],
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

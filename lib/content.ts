/**
 * Portfolio content — edit this file to update text, links and images.
 * Every section on the page reads its text, links and images from here.
 */

export const PROFILE = {
  first: "Yash",
  fullName: "Yash Chhikara",
  role: "Software Engineer",
  email: "55747425+yashchhikara5@users.noreply.github.com",
  location: "New Delhi, India",
  metaDescription:
    "Portfolio of Yash Chhikara, software engineer in New Delhi. Python and JavaScript projects in fraud risk scoring, graph fraud detection and bot detection.",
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
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const HERO = {
  /** Big gradient heading = `${greeting} ${PROFILE.first}` */
  greeting: "Hi, i'm",
  tagline: "a software engineer building fraud detection, bot detection and data tools that work",
  ctaLabel: "Contact Me",
  ctaHref: "#contact",
};

/* ------------------------------------------------------------------ */
/* Scroll marquee: two rows of tiles.                                  */
/* Add `image: "/work/your-shot.png"` to a tile to show a screenshot.  */
/* Tiles without an image render as branded text cards.               */
/* ------------------------------------------------------------------ */

export interface MarqueeTile {
  label: string;
  sub?: string;
  image?: string;
}

export const MARQUEE: { top: MarqueeTile[]; bottom: MarqueeTile[] } = {
  top: [
    { label: "Fraud Risk", sub: "IEEE-CIS ML pipeline" },
    { label: "Python", sub: "ML and data" },
    { label: "LightGBM", sub: "Fraud scoring" },
    { label: "Graph Fraud", sub: "Fraud ring detection" },
    { label: "Bot Detection", sub: "Behavioural biometrics" },
    { label: "FastAPI", sub: "Model serving" },
    { label: "Docker", sub: "Containers" },
    { label: "SHAP", sub: "Explainable AI" },
    { label: "JavaScript", sub: "Web" },
    { label: "TypeScript", sub: "Types" },
    { label: "NetworkX", sub: "Graph analytics" },
  ],
  bottom: [
    { label: "Isolation Forest", sub: "Anomaly detection" },
    { label: "DBSCAN", sub: "Clustering" },
    { label: "UMAP", sub: "Visualisation" },
    { label: "scikit-learn", sub: "Machine learning" },
    { label: "Pandas", sub: "Data pipelines" },
    { label: "Git", sub: "Version control" },
    { label: "GitHub", sub: "Code hosting" },
    { label: "Vercel", sub: "Deploy" },
    { label: "Next.js", sub: "Web" },
    { label: "Ship, then polish", sub: "Principle" },
  ],
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  heading: "About me",
  paragraph:
    "I'm a software engineer in New Delhi. I build data and machine learning projects with Python, including fraud risk scoring, fraud ring detection and bot detection. I like to turn messy data into clear tools that work. Let's build something incredible together!",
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
/* Highlights: the timeline rows.                                      */
/* ------------------------------------------------------------------ */

export const TIMELINE = [
  { title: "Fraud Risk Scoring", sub: "IEEE-CIS dataset · LightGBM, SHAP and FastAPI serving", tag: "AUC 0.91" },
  { title: "Graph Fraud Detection", sub: "Entity graph and fraud ring analysis with NetworkX", tag: "+0.026" },
  { title: "Bot Detection", sub: "Behavioural biometrics · Isolation Forest and DBSCAN", tag: "AUC 0.99" },
  { title: "Open Source", sub: "github.com/yashchhikara5 · Python, JavaScript and TypeScript", tag: "GitHub" },
];

/* ------------------------------------------------------------------ */
/* Services: the dark numbered list + the looping stack marquee.       */
/* ------------------------------------------------------------------ */

export const SERVICES = [
  {
    n: "01",
    title: "Software & Web Development",
    desc: "Websites and dashboards with JavaScript, TypeScript, React and Next.js, built to load quickly and stay easy to use.",
  },
  {
    n: "02",
    title: "Machine Learning & Data",
    desc: "Supervised and unsupervised models in Python with LightGBM, scikit-learn, SHAP and Pandas, from raw data to clear results.",
  },
  {
    n: "03",
    title: "Backend & APIs",
    desc: "REST APIs and model serving with FastAPI, Python and Docker, built to run reliably.",
  },
  {
    n: "04",
    title: "Fraud & Risk Analytics",
    desc: "Feature engineering, graph analytics and anomaly detection to find fraud rings, risky transactions and bot sessions.",
  },
];

export const TOOLS = [
  "Python",
  "LightGBM",
  "XGBoost",
  "scikit-learn",
  "Pandas",
  "NumPy",
  "SHAP",
  "FastAPI",
  "Docker",
  "NetworkX",
  "PyVis",
  "UMAP",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Git",
  "GitHub",
  "Vercel",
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
    category: "Machine Learning · IEEE-CIS",
    summary:
      "An end-to-end pipeline that scores card transactions for fraud. It builds 40+ device, velocity and email-domain features, trains a gradient-boosted classifier, adds Isolation Forest anomaly detection and explains each score with SHAP. A FastAPI service returns the risk score and the top reasons.",
    stack: ["Python", "LightGBM", "SHAP", "FastAPI", "Docker"],
    code: "https://github.com/yashchhikara5/fraud-risk-project",
  },
  {
    n: "02",
    title: "Graph Fraud",
    category: "Graph Analytics · Fraud rings",
    summary:
      "An entity graph of cards, devices, email domains and addresses that finds fraud rings and mule networks. It adds graph features like PageRank, degree and component fraud rate to a LightGBM model, raising AUC from 0.911 to 0.937, and renders the largest ring as an interactive HTML graph.",
    stack: ["Python", "NetworkX", "LightGBM", "PyVis"],
    code: "https://github.com/yashchhikara5/graph-fraud-project",
  },
  {
    n: "03",
    title: "Bot Detection",
    category: "Behavioural Biometrics · ML",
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
    "Open to software engineering roles and interesting data projects. The fastest way to reach me is email.",
  ctaLabel: "Email Me",
  channels: [
    { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: "mail" },
    { label: "GitHub", value: "yashchhikara5", href: PROFILE.links.github, icon: "github" },
    { label: "LinkedIn", value: "in/yash-c-0b6203121", href: PROFILE.links.linkedin, icon: "linkedin" },
  ] as const,
  footerNote: "Built by an agent swarm",
};

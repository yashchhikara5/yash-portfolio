/**
 * Portfolio content — edit this file to update text, links and images.
 * Every section on the page reads its text, links and images from here.
 */

export const PROFILE = {
  first: "Yash",
  fullName: "Yash Chhikara",
  role: "Software Development Engineer",
  company: "S&P Global",
  email: "yashchhikara5@gmail.com",
  phone: "+91 99103 56769",
  /** Put your CV at public/cv.pdf (or change this path). */
  cv: "/cv.pdf",
  location: "Gurugram, India",
  metaDescription:
    "Portfolio of Yash Chhikara, Software Development Engineer at S&P Global in Gurugram. Regulatory reporting (trade and transaction reporting), Python and data engineering, with projects in fraud risk scoring, graph fraud detection and bot detection.",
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
  greeting: "Hi, I’m",
  tagline: "a software development engineer at S&P Global, building regulatory reporting systems and data tools that work",
  ctaLabel: "Contact Me",
  ctaHref: "#contact",
  cvLabel: "Download CV",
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
    { label: "Regulatory Reporting", sub: "S&P Global" },
    { label: "Trade Reporting", sub: "EMIR · MiFID II · SFTR" },
    { label: "CFTC · ASIC · MAS", sub: "Cross-jurisdiction" },
    { label: "Python", sub: "Data and automation" },
    { label: "SQL", sub: "Data quality" },
    { label: "Fraud Risk", sub: "IEEE-CIS ML pipeline" },
    { label: "Graph Fraud", sub: "Fraud ring detection" },
    { label: "Bot Detection", sub: "Behavioural biometrics" },
    { label: "FastAPI", sub: "Model serving" },
    { label: "Docker", sub: "Containers" },
    { label: "LightGBM", sub: "Fraud scoring" },
  ],
  bottom: [
    { label: "Reconciliation", sub: "Reporting breaks" },
    { label: "Exception Management", sub: "Rejections and fixes" },
    { label: "Anomaly Detection", sub: "Isolation Forest" },
    { label: "Clustering", sub: "DBSCAN" },
    { label: "Explainable AI", sub: "SHAP" },
    { label: "scikit-learn", sub: "Machine learning" },
    { label: "Pandas", sub: "Data pipelines" },
    { label: "Git", sub: "Version control" },
    { label: "GitHub", sub: "Code hosting" },
    { label: "Ship, then polish", sub: "Principle" },
  ],
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  heading: "About me",
  paragraph:
    "I'm a Software Development Engineer at S&P Global in Gurugram, working in regulatory reporting. I help build the systems that capture, validate and report trade and transaction data across regimes like EMIR, MiFID II, SFTR, CFTC, ASIC, MAS, HKMA and JFSA. I care about data quality, reconciliation and automation, so reports reach regulators on time and without errors. Outside of work, I build Python projects in fraud risk scoring, graph fraud detection and bot detection. Let's build something incredible together!",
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
  { title: "S&P Global", sub: "Software Development Engineer · Regulatory Reporting", tag: "SDE" },
  { title: "Regulatory Reporting", sub: "Trade and transaction reporting · EMIR, MiFID II, SFTR, CFTC, ASIC, MAS, HKMA, JFSA", tag: "Domain" },
  { title: "Fraud Risk Scoring", sub: "IEEE-CIS dataset · LightGBM, SHAP and FastAPI serving", tag: "AUC 0.91" },
  { title: "Graph Fraud Detection", sub: "Entity graph and fraud ring analysis with NetworkX", tag: "+0.026" },
  { title: "Bot Detection", sub: "Behavioural biometrics · Isolation Forest and DBSCAN", tag: "AUC 0.99" },
  { title: "Certified in AI", sub: "Oracle Cloud Infrastructure 2025 · AI Foundations and Generative AI Professional", tag: "Oracle" },
];

/* ------------------------------------------------------------------ */
/* Services: the dark numbered list + the looping stack marquee.       */
/* ------------------------------------------------------------------ */

export const SERVICES = [
  {
    n: "01",
    title: "Regulatory Reporting Systems",
    desc: "Trade and transaction reporting pipelines that capture, validate, enrich and submit data to regulators across multiple jurisdictions.",
  },
  {
    n: "02",
    title: "Data Quality & Automation",
    desc: "Reconciliation, exception management and automated checks with Python and SQL, so reporting breaks are found and fixed early.",
  },
  {
    n: "03",
    title: "Backend & APIs",
    desc: "REST APIs and model serving with FastAPI, Python and Docker, built to run reliably.",
  },
  {
    n: "04",
    title: "Machine Learning & Fraud Analytics",
    desc: "Supervised and unsupervised models with LightGBM, scikit-learn and SHAP, plus graph and anomaly detection to find fraud rings and bot sessions.",
  },
];

export const TOOLS = [
  "Python",
  "SQL",
  "Regulatory Reporting",
  "EMIR · MiFID II · SFTR",
  "Reconciliation",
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

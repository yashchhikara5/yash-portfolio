#!/usr/bin/env python3
"""Build Yash Chhikara's ATS-friendly resume as a one-page text PDF.

Run from the project root:
    python3 resume/build_resume.py

Outputs:
    resume/Yash_Chhikara_Resume.pdf
    public/cv.pdf
"""

from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parent.parent
OUT_RESUME = ROOT / "resume" / "Yash_Chhikara_Resume.pdf"
OUT_CV = ROOT / "public" / "cv.pdf"

INK = HexColor("#111111")
MUTED = HexColor("#444444")
RULE = HexColor("#999999")

BODY_SIZE = 9.2
BODY_LEADING = 11.3

NAME = ParagraphStyle(
    "Name",
    fontName="Helvetica-Bold",
    fontSize=19,
    leading=22,
    textColor=INK,
    spaceAfter=1,
)
ROLE = ParagraphStyle(
    "Role",
    fontName="Helvetica-Bold",
    fontSize=9.6,
    leading=12,
    textColor=INK,
    spaceAfter=3,
)
CONTACT = ParagraphStyle(
    "Contact",
    fontName="Helvetica",
    fontSize=8.2,
    leading=10,
    textColor=MUTED,
    spaceAfter=1,
)
SECTION = ParagraphStyle(
    "Section",
    fontName="Helvetica-Bold",
    fontSize=9.6,
    leading=11,
    textColor=INK,
    spaceBefore=4,
    spaceAfter=1,
)
BODY = ParagraphStyle(
    "Body",
    fontName="Helvetica",
    fontSize=BODY_SIZE,
    leading=BODY_LEADING,
    textColor=INK,
    spaceAfter=1,
)
JOB_TITLE = ParagraphStyle(
    "JobTitle",
    fontName="Helvetica-Bold",
    fontSize=9.6,
    leading=11.2,
    textColor=INK,
    spaceBefore=2,
    spaceAfter=0,
)
JOB_SUB = ParagraphStyle(
    "JobSub",
    fontName="Helvetica",
    fontSize=8.8,
    leading=10.4,
    textColor=MUTED,
    spaceAfter=1,
)
BULLET = ParagraphStyle(
    "Bullet",
    fontName="Helvetica",
    fontSize=BODY_SIZE,
    leading=BODY_LEADING,
    textColor=INK,
    leftIndent=10,
    bulletIndent=0,
    spaceAfter=0.6,
)


def section(title: str):
    return [
        Paragraph(title.upper(), SECTION),
        HRFlowable(width="100%", thickness=0.6, color=RULE, spaceBefore=0, spaceAfter=3),
    ]


def bullets(items):
    return [Paragraph(t, BULLET, bulletText="\u2022") for t in items]


def link(url: str, text: str) -> str:
    return f'<link href="{url}" color="#111111">{text}</link>'


def build():
    story = []

    # ---------- Header ----------
    story.append(Paragraph("YASH CHHIKARA", NAME))
    story.append(
        Paragraph(
            "Software Development Engineer (.NET) &nbsp;|&nbsp; Backend &nbsp;|&nbsp; Cloud &amp; DevOps",
            ROLE,
        )
    )
    story.append(Paragraph("Gurugram, India &nbsp;|&nbsp; +91 99103 56769 &nbsp;|&nbsp; work@yashchhikara.com", CONTACT))
    story.append(
        Paragraph(
            link("https://www.linkedin.com/in/yashchhikara/", "linkedin.com/in/yashchhikara")
            + " &nbsp;|&nbsp; "
            + link("https://github.com/yashchhikara5", "github.com/yashchhikara5")
            + " &nbsp;|&nbsp; "
            + link("https://yashchhikara.com", "yashchhikara.com"),
            CONTACT,
        )
    )

    # ---------- Summary ----------
    story += section("Professional Summary")
    story.append(
        Paragraph(
            "Software Development Engineer (.NET) with 2.5+ years of experience building backend services, "
            "data pipelines and cloud infrastructure for regulatory reconciliation at S&amp;P Global Market "
            "Intelligence. Handled reconciliation data for 600+ SaaS clients and cut processing time by ~70% "
            "with streaming, batching and SQL tuning. Strong in C#, .NET, AWS, Docker, Kubernetes/Helm and "
            "CI/CD with GitHub Actions, plus hands-on DevSecOps tooling.",
            BODY,
        )
    )

    # ---------- Skills ----------
    story += section("Technical Skills")
    skill_lines = [
        ("Languages:", "C#, SQL, Python, JavaScript, TypeScript"),
        (
            "Backend &amp; APIs:",
            ".NET 8, .NET 10, ASP.NET Core, REST APIs, FastAPI, distributed systems, idempotency, "
            "distributed locking, retries, dead-letter queues (DLQ), event-driven architecture, batch processing",
        ),
        ("Data:", "MySQL, schema design, migrations, query optimisation, partition pruning, streaming"),
        ("Cloud (AWS):", "S3, SQS, Lambda, Secrets Manager"),
        ("DevOps &amp; CI/CD:", "Docker, Kubernetes, Helm, GitHub Actions, JFrog, Git, CI/CD"),
        ("DevSecOps &amp; Quality:", "SonarQube, Mend, Fortify, regression testing, code review"),
        (
            "Observability &amp; Domain:",
            "logging, metrics, root-cause analysis, incident management, runbooks; regulatory reporting, "
            "reconciliation, EMIR Refit, FCA EMIR Refit, SFTR, CFTC, ASIC, MiFID II, HKMA",
        ),
    ]
    for label, items in skill_lines:
        story.append(Paragraph(f"<b>{label}</b> {items}", BODY))

    # ---------- Experience ----------
    story += section("Experience")
    story.append(
        Paragraph(
            "Software Development Engineer (.NET) &nbsp;|&nbsp; S&amp;P Global Market Intelligence",
            JOB_TITLE,
        )
    )
    story.append(Paragraph("Gurugram, India &nbsp;|&nbsp; Jun 2024 – Present", JOB_SUB))
    story.append(
        Paragraph(
            "Market Intelligence division · Cappitech Reconciliation platform (Recon) and Task Coordinator (TC) "
            "service. Recon produces regulatory reconciliation reports for global clients across EMIR Refit, "
            "FCA EMIR Refit, SFTR, CFTC, ASIC, MiFID II and HKMA.",
            JOB_SUB,
        )
    )
    story += bullets(
        [
            "Built and maintained <b>C#/.NET</b> services for high-volume <b>batch processing</b> and "
            "file-based data pipelines, handling reconciliation data for <b>600+ SaaS clients</b>.",
            "Cut reconciliation processing time by <b>~70%</b> using buffered I/O, streaming and bounded "
            "batching, removing memory spikes and timeouts on very large client files.",
            "Designed idempotent, queue-driven processing with <b>AWS SQS</b>, distributed locking, retries "
            "and <b>dead-letter queues (DLQ)</b> to prevent duplicate work and make recovery from failures safe.",
            "Delivered an event-driven <b>notification service</b> end to end: .NET service code, MySQL "
            "migration, SQS queue handling, Docker/Helm deployment configuration and a runbook. Reduced "
            "manual steps for QA and operations teams.",
            "Upgraded production services from <b>.NET 8 to .NET 10</b>, tuned <b>MySQL</b> queries, schemas "
            "and partitioning (partition pruning), and wrote regression tests and technical documentation.",
            "Built and maintained <b>CI/CD</b> pipelines in <b>GitHub Actions</b> with reusable workflows; "
            "integrated <b>SonarQube</b>, <b>Mend</b> and <b>Fortify</b> for code quality and security "
            "scanning, and managed build artifacts in <b>JFrog</b>.",
            "Operated services on <b>AWS</b> (S3, SQS, Lambda, Secrets Manager) with <b>Docker</b> and "
            "<b>Kubernetes/Helm</b>; resolved high-priority production incidents using logs and metrics, "
            "then added monitoring and documentation to prevent repeat issues.",
        ]
    )

    story.append(Paragraph("Full Stack Developer Intern &nbsp;|&nbsp; SS Web Solutions", JOB_TITLE))
    story.append(Paragraph("2024 &nbsp;|&nbsp; 6-month internship", JOB_SUB))
    story += bullets(
        [
            "Built and maintained responsive full-stack web features for client projects with "
            "JavaScript/TypeScript and SQL-backed data.",
            "Fixed bugs, reviewed requirements with designers and senior developers, and supported releases.",
        ]
    )

    # ---------- Projects ----------
    story += section("Projects")
    story.append(
        Paragraph(
            "<b>Fraud Risk Scoring</b> &nbsp;|&nbsp; Python, LightGBM, SHAP, FastAPI, Docker",
            JOB_TITLE,
        )
    )
    story += bullets(
        [
            "Built an end-to-end card fraud detection pipeline with 40+ device, velocity and email-domain "
            "features, a gradient-boosted classifier and Isolation Forest anomaly detection. Explained each "
            "score with SHAP and served risk scores and top reasons through a FastAPI service.",
        ]
    )
    story.append(
        Paragraph(
            "<b>Graph Fraud</b> &nbsp;|&nbsp; Python, NetworkX, LightGBM, PyVis",
            JOB_TITLE,
        )
    )
    story += bullets(
        [
            "Built an entity graph of cards, devices, email domains and addresses to find fraud rings and "
            "mule networks. Added graph features (PageRank, degree, component fraud rate), raising AUC from "
            "<b>0.911 to 0.937</b>, and rendered the largest ring as an interactive HTML graph.",
        ]
    )
    story.append(
        Paragraph(
            "<b>Bot Detection</b> &nbsp;|&nbsp; Python, LightGBM, Isolation Forest, DBSCAN, SHAP",
            JOB_TITLE,
        )
    )
    story += bullets(
        [
            "Trained a behavioural biometrics classifier on <b>50,000 sessions</b> using typing cadence, "
            "mouse, click, scroll and session timing features; used Isolation Forest and DBSCAN to catch "
            "new bot types without labels.",
        ]
    )

    # ---------- Certifications ----------
    story += section("Certifications")
    story.append(
        Paragraph(
            "Oracle OCI 2025 Certified Generative AI Professional &nbsp;|&nbsp; "
            "Oracle OCI 2025 Certified AI Foundations Associate",
            BODY,
        )
    )

    # ---------- Education ----------
    story += section("Education")
    story.append(Paragraph("B.Tech in Computer Science and Engineering", JOB_TITLE))
    story.append(
        Paragraph(
            "Guru Gobind Singh Indraprastha University (GGSIPU), Delhi &nbsp;|&nbsp; 2024 &nbsp;|&nbsp; CGPA 9.2/10",
            JOB_SUB,
        )
    )

    doc = SimpleDocTemplate(
        str(OUT_RESUME),
        pagesize=A4,
        leftMargin=0.55 * inch,
        rightMargin=0.55 * inch,
        topMargin=0.45 * inch,
        bottomMargin=0.35 * inch,
        title="Yash Chhikara - Software Development Engineer (.NET)",
        author="Yash Chhikara",
        subject="Resume",
        creator="Resume builder",
    )
    doc.build(story)

    OUT_CV.write_bytes(OUT_RESUME.read_bytes())
    print(f"Wrote {OUT_RESUME}")
    print(f"Wrote {OUT_CV}")


if __name__ == "__main__":
    build()

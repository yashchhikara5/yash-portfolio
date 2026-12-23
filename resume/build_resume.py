#!/usr/bin/env python3
"""Build Yash Chhikara's ATS-friendly resume as a one-page text PDF.

Run from the project root:
    python3 resume/build_resume.py

Outputs:
    resume/Yash_Chhikara_SDE2_Backend_DotNet_Resume_v4.pdf
    public/Yash-Chhikara-Backend-DotNet-CV.pdf
"""

from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parent.parent
OUT_RESUME = ROOT / "resume" / "Yash_Chhikara_SDE2_Backend_DotNet_Resume_v4.pdf"
OUT_CV = ROOT / "public" / "Yash-Chhikara-Backend-DotNet-CV.pdf"

INK = HexColor("#111111")
MUTED = HexColor("#444444")
RULE = HexColor("#999999")

BODY_SIZE = 8.8
BODY_LEADING = 10.5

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
    fontSize=9.4,
    leading=11.6,
    textColor=INK,
    spaceAfter=2,
)
CONTACT = ParagraphStyle(
    "Contact",
    fontName="Helvetica",
    fontSize=8.0,
    leading=9.8,
    textColor=MUTED,
    spaceAfter=1,
)
SECTION = ParagraphStyle(
    "Section",
    fontName="Helvetica-Bold",
    fontSize=9.3,
    leading=10.6,
    textColor=INK,
    spaceBefore=5,
    spaceAfter=1,
)
BODY = ParagraphStyle(
    "Body",
    fontName="Helvetica",
    fontSize=BODY_SIZE,
    leading=BODY_LEADING,
    textColor=INK,
    spaceAfter=1.5,
)
JOB_TITLE = ParagraphStyle(
    "JobTitle",
    fontName="Helvetica-Bold",
    fontSize=9.3,
    leading=10.8,
    textColor=INK,
    spaceBefore=2,
    spaceAfter=0,
)
JOB_SUB = ParagraphStyle(
    "JobSub",
    fontName="Helvetica",
    fontSize=8.4,
    leading=9.9,
    textColor=MUTED,
    spaceAfter=1,
)
BULLET = ParagraphStyle(
    "Bullet",
    fontName="Helvetica",
    fontSize=BODY_SIZE,
    leading=BODY_LEADING,
    textColor=INK,
    leftIndent=9,
    bulletIndent=0,
    spaceAfter=0.8,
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
            "Backend Software Engineer (.NET) &nbsp;|&nbsp; Distributed Systems &nbsp;|&nbsp; AWS &amp; Kubernetes",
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
            "Backend engineer with 2.5+ years at S&amp;P Global Market Intelligence (Cappitech), building C#/.NET "
            "distributed services for regulatory reconciliation across EU, US, SG and JP environments (EMIR Refit, "
            "SFTR, CFTC, ASIC, MiFID II, HKMA). Production consolidated archives reach <b>~8 GB zipped</b>; on a "
            "<b>1.4 GB test archive</b> I cut end-to-end processing from <b>7h 21m to 2h 11m (~70%)</b> with "
            "streaming, buffered writes and bounded batching. Led an event-driven notification service end to end; "
            "strong in effectively-once processing, concurrency, performance diagnosis and production reliability.",
            BODY,
        )
    )

    # ---------- Skills ----------
    story += section("Technical Skills")
    skill_lines = [
        ("Languages:", "C#, SQL, Python, TypeScript"),
        (
            "Backend &amp; APIs:",
            ".NET 8/.NET 10, ASP.NET Core, REST APIs, JWT, Swagger/OpenAPI, FluentValidation, LINQ, async/await, "
            "concurrency, MediatR, Dapper, Polly",
        ),
        (
            "Distributed Systems:",
            "Event-driven architecture, batch processing, idempotency, distributed locking, retries, dead-letter "
            "queues (DLQ), outbox pattern, state machines, Factory/Strategy patterns",
        ),
        (
            "Data:",
            "MySQL, PostgreSQL (Npgsql, DbUp migrations), schema design, query optimisation, partition pruning, "
            "streaming / buffered I/O",
        ),
        (
            "Cloud &amp; DevOps:",
            "AWS (S3, SQS FIFO, Lambda, EventBridge, Amazon MQ, Secrets Manager, CloudWatch), Docker, Kubernetes, "
            "Helm, GitHub Actions, CI/CD, JFrog",
        ),
        (
            "Quality &amp; Observability:",
            "NUnit, MSTest, Moq, coverlet, SonarQube, Mend, Fortify, NLog, .NET metrics, health probes, code review, "
            "runbooks",
        ),
    ]
    for label, items in skill_lines:
        story.append(Paragraph(f"<b>{label}</b> {items}", BODY))

    # ---------- Experience ----------
    story += section("Experience")
    story.append(
        Paragraph(
            "Software Development Engineer (.NET) — S&amp;P Global Market Intelligence, Gurugram &nbsp;|&nbsp; "
            "Jun 2024 – Present",
            JOB_TITLE,
        )
    )
    story.append(
        Paragraph(
            "Cappitech Reconciliation platform (Recon) and Task Coordinator (TC) — Scheduler, Delivery, API and "
            "Notification services producing regulatory reconciliation reports for global financial institutions; "
            "the platform serves 650+ capital-markets clients.",
            JOB_SUB,
        )
    )
    story += bullets(
        [
            "<b>Performance at production scale:</b> Production consolidated archives reach <b>~8 GB zipped</b>. "
            "Diagnosed the write path on a <b>1.4 GB test archive</b> via per-phase timing logs (write phase "
            "320–336s per 25,000-item batch vs ~2s DB phase); fixed with streaming, buffered writes and bounded "
            "batching, cutting end-to-end processing from <b>7h 21m to 2h 11m (~70%)</b>. Also fixed zip handling "
            "above 2 GB; 25,000-item batches fan out to 60+ schema files.",
            "<b>Effectively-once processing:</b> Built a MySQL/Dapper distributed lock keyed by S3 file key — "
            "insert-based acquire, heartbeat with conditional takeover, instance-scoped release, and a cap of 2 large "
            "files in flight — giving effectively-once processing over SQS at-least-once delivery, with lock-takeover "
            "metrics for observability.",
            "<b>Feature leadership:</b> Led the Notification Service as primary author — data-driven subscriptions, "
            "event/delivery ledgers, lease-based dispatch, outbox relay and DLQ handling, plus Helm chart and runbook; "
            "passed QA/UAT end-to-end tests and removes manual Trade Repository report fetching from S3 for QA and "
            "operations teams.",
            "<b>Backend services:</b> Contribute across TC's four deployable services (Scheduler, Delivery, API, "
            "Notification) with configurable parallel message processing; worked directly with Product on Price, "
            "Valuation and Event Date logic.",
            "<b>Production reliability:</b> Handled 154 production issues in 2026, including 82 High/Highest priority "
            "and 14 Support/TechOps escalations; added phase-level logging, CloudWatch SQS-age/DLQ alerts and runbooks "
            "to prevent repeat incidents.",
            "<b>CI/CD &amp; releases:</b> Maintain GitHub Actions pipelines with SonarQube/Mend/Fortify quality and "
            "security gates; raised 34 PRs across Helm deployment repos supporting releases roughly every 2–3 weeks.",
            "<b>Platform modernisation:</b> Upgraded the Reconciliation Lambda from .NET 8 to .NET 10; tuned MySQL "
            "queries, schemas and partitioning.",
        ]
    )

    story.append(
        Paragraph(
            "Full Stack Developer Intern — SS Web Solutions &nbsp;|&nbsp; 2024 (6 months) — Built responsive "
            "full-stack features with JavaScript/TypeScript and SQL-backed data for client projects.",
            JOB_SUB,
        )
    )

    # ---------- Projects ----------
    story += section("Projects")
    projects = [
        (
            "Strava Sync &nbsp;|&nbsp; .NET 10, AWS Lambda, SQS + DLQ, DynamoDB, SSM, S3, Terraform",
            "Serverless .NET 10 service that keeps the live training totals on yashchhikara.com current: Strava "
            "webhook to Function URL to SQS with DLQ, worker Lambda, DynamoDB and strava.json in S3; refresh-token "
            "rotation in SSM; 33 NUnit tests.",
        ),
        (
            "Fraud Risk Scoring &nbsp;|&nbsp; Python, LightGBM, SHAP, FastAPI, Docker",
            "End-to-end card-fraud pipeline with 40+ device, velocity and email-domain features, gradient-boosted "
            "classifier and Isolation Forest anomaly detection; SHAP-explained scores served via FastAPI.",
        ),
        (
            "Graph Fraud Detection &nbsp;|&nbsp; Python, NetworkX, LightGBM, PyVis",
            "Entity graph to surface fraud rings; graph features raised AUC from 0.911 to 0.937.",
        ),
    ]
    for title, text in projects:
        story.append(Paragraph(f"<b>{title}</b>", JOB_TITLE))
        story += bullets([text])

    # ---------- Education ----------
    story += section("Education")
    story.append(Paragraph("B.Tech, Computer Science and Engineering", JOB_TITLE))
    story.append(
        Paragraph(
            "Guru Gobind Singh Indraprastha University (GGSIPU), Delhi &nbsp;|&nbsp; 2024 &nbsp;|&nbsp; CGPA 9.2/10",
            JOB_SUB,
        )
    )

    doc = SimpleDocTemplate(
        str(OUT_RESUME),
        pagesize=A4,
        leftMargin=0.5 * inch,
        rightMargin=0.5 * inch,
        topMargin=0.4 * inch,
        bottomMargin=0.3 * inch,
        title="Yash Chhikara - Backend Software Engineer (.NET)",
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

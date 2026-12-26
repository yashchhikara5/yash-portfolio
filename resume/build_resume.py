#!/usr/bin/env python3
"""Build Yash Chhikara's ATS-friendly resume as a one-page text PDF.

Run from the project root:
    python3 resume/build_resume.py

Outputs:
    resume/Yash_Chhikara_SDE2_Backend_DotNet_Resume_v8.pdf
    public/Yash-Chhikara-Backend-DotNet-CV.pdf
"""

from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parent.parent
OUT_RESUME = ROOT / "resume" / "Yash_Chhikara_SDE2_Backend_DotNet_Resume_v8.pdf"
OUT_CV = ROOT / "public" / "Yash-Chhikara-Backend-DotNet-CV.pdf"

INK = HexColor("#111111")
MUTED = HexColor("#333333")
ACCENT = HexColor("#1F4E79")
RULE = HexColor("#999999")

BODY_SIZE = 8.8
BODY_LEADING = 10.5

NAME = ParagraphStyle(
    "Name",
    fontName="Helvetica-Bold",
    fontSize=19,
    leading=22,
    alignment=TA_CENTER,
    textColor=INK,
    spaceAfter=2,
)
ROLE = ParagraphStyle(
    "Role",
    fontName="Helvetica-Bold",
    fontSize=9.4,
    leading=11.6,
    alignment=TA_CENTER,
    textColor=ACCENT,
    spaceAfter=2,
)
CONTACT = ParagraphStyle(
    "Contact",
    fontName="Helvetica",
    fontSize=8.0,
    leading=9.8,
    alignment=TA_CENTER,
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
    return f'<link href="{url}" color="#1F4E79">{text}</link>'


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
    story.append(
        Paragraph(
            "India (open to relocation) &nbsp;|&nbsp; +91 99103 56769 &nbsp;|&nbsp; "
            + f'<link href="mailto:work@yashchhikara.com" color="#333333">work@yashchhikara.com</link>',
            CONTACT,
        )
    )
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
            "Backend engineer with 2.5+ years at S&amp;P Global Market Intelligence (Cappitech), a 650+-client "
            "regulatory-reporting SaaS handling over 10% of EU trading volume. Main contributor in 2026 to both "
            "the Task Coordinator and Reconciliation services (~750 files per weekday across five trade-repository "
            "vendors). Cut large-archive processing ~70%, designed and led an event-driven Notification Service "
            "end to end, and resolved 154 production issues in 2026. Strong in effectively once processing, "
            "concurrency, performance diagnosis and production ownership.",
            BODY,
        )
    )

    # ---------- Skills ----------
    story += section("Technical Skills")
    skill_lines = [
        (
            "Backend &amp; APIs:",
            "C#, .NET 8/.NET 10, ASP.NET Core, REST APIs, async/await, concurrency, MediatR, Dapper, Polly, SQL, "
            "Python, TypeScript",
        ),
        (
            "Distributed systems:",
            "Event-driven architecture, idempotency, distributed locking, outbox pattern, dead-letter queues, "
            "retries, batch processing",
        ),
        (
            "Data:",
            "MySQL, PostgreSQL, schema design, query optimisation, partition pruning, streaming/buffered I/O",
        ),
        (
            "Cloud, DevOps &amp; quality:",
            "AWS (S3, SQS, Lambda, EventBridge, Amazon MQ, CloudWatch), Docker, Kubernetes, Helm, GitHub Actions, "
            "Terraform; NUnit, Moq, SonarQube, Mend, Fortify, runbooks",
        ),
    ]
    for label, items in skill_lines:
        story.append(Paragraph(f"<b>{label}</b> {items}", BODY))

    # ---------- Experience ----------
    story += section("Experience")
    story.append(
        Paragraph(
            "Software Development Engineer (.NET) — S&amp;P Global (Cappitech) &nbsp;|&nbsp; Jun 2024 – Present",
            JOB_TITLE,
        )
    )
    story.append(
        Paragraph(
            "Recon and Task Coordinator services for regulatory reporting (EMIR Refit, SFTR, CFTC, ASIC, MiFID II, "
            "HKMA). 2026: 188 PRs merged, 62 reviewed, 15 bi-weekly releases driven (2.55–2.69); Sonar coverage "
            "87% / 82%.",
            JOB_SUB,
        )
    )
    story += bullets(
        [
            "<b>Performance at production scale:</b> Diagnosed slow archive splitting with per-phase timing "
            "(write phase 320–336s per 25,000-item batch vs ~2s database phase); streaming, buffered writes and "
            "bounded batching cut a 1.4 GB test archive from 7h 21m to 2h 11m (~70%). Fixed zip handling above "
            "2 GB for production archives reaching ~8 GB zipped; each batch fans out to 60+ schema files.",
            "<b>Notification Service — designed and led end to end:</b> Authored the initial design (reviewed and "
            "approved) and built it event-driven: S3 events filtered by EventBridge rules into SQS; intake worker "
            "persists every event first, dispatch worker delivers to SQS or Apache ActiveMQ. DLQ, configurable "
            "retries, database-backed dedupe and manual replay, Helm chart, runbook and Confluence docs. Passed "
            "QA/UAT; launch gated on the downstream platform.",
            "<b>Effectively once processing:</b> Built a MySQL/Dapper distributed lock keyed by S3 file key — "
            "insert-based acquire, heartbeat with conditional takeover, instance-scoped release, cap of 2 large "
            "files in flight — over SQS at-least-once delivery.",
            "<b>Production reliability:</b> Resolved 154 production issues in 2026, including 82 high priority and "
            "14 TechOps escalations, typically within a week of assignment. Authored the reconciliation "
            "troubleshooting guide covering the whole platform; added phase-level logging and CloudWatch "
            "SQS-age/DLQ alerts.",
            "<b>Platform and delivery:</b> Led a cross-account, cross-region S3 file integration (SFTP pickup "
            "through delivery across AWS accounts and regions) and the Task Coordinator CI migration. Upgraded the "
            "reconciliation results-handler Lambda from .NET 8 to .NET 10. Mentored an intern for three months; "
            "three kudos in 2026; work across TechOps, Infra, DevOps and Product.",
        ]
    )
    story.append(
        Paragraph(
            "<b>Full Stack Developer Intern — SS Web Solutions &nbsp;|&nbsp; 2024 (6 months)</b><br/>"
            "JavaScript/TypeScript and SQL full-stack features for client projects.",
            JOB_SUB,
        )
    )

    # ---------- Projects ----------
    story += section("Projects")
    projects = [
        (
            "Hisab — Payment Matching for Indian Businesses &nbsp;|&nbsp; C#/.NET 10, ASP.NET Core, PostgreSQL, "
            "Docker, Helm &nbsp;|&nbsp; "
            + link("https://github.com/yashchhikara5/hisab", "github.com/yashchhikara5/hisab"),
            [
                "Multi-tenant platform matching gateway settlements, bank credits and orders: 99.58% matched by "
                "net value on sample data, 29/30 settlements settled, exceptions inbox with manual match/unmatch.",
                "Hash-deduped uploads, outbox alerts with DLQ replay; 100k rows with exact counts; chaos-tested "
                "(kill -9 restart, dual workers, re-upload dedupe) with identical final state. Docker demo + Helm.",
            ],
        ),
        (
            "Strava Sync — Live Training Pipeline &nbsp;|&nbsp; .NET 10, AWS Lambda, SQS, DynamoDB, Terraform "
            "&nbsp;|&nbsp; "
            + link("https://github.com/yashchhikara5/strava-sync", "github.com/yashchhikara5/strava-sync"),
            [
                "Serverless webhook pipeline (Strava webhook to SQS with a DLQ, then a worker Lambda to DynamoDB "
                "and S3) that keeps the training data on my website live with no manual edits; 33 NUnit tests, "
                "Terraform-provisioned.",
            ],
        ),
    ]
    for title, items in projects:
        story.append(Paragraph(title, JOB_TITLE))
        story += bullets(items)

    # ---------- Education ----------
    story += section("Education &amp; Certifications")
    story.append(
        Paragraph(
            "B.Tech CSE, GGSIPU Delhi (2024), CGPA 9.2/10. Oracle OCI 2025 Generative AI Professional and AI "
            "Foundations Associate; McKinsey Forward (2026); 14 Google Cloud Skill Badges (2026).",
            BODY,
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

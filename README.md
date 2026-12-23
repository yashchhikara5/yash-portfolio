# Yash Chhikara — Portfolio

A one-page portfolio for Yash Chhikara, .NET Software Development Engineer at S&P Global Market Intelligence (Cappitech).

## Page structure

1. **Hero** — name, role line, summary, skill chips, CV/GitHub/LinkedIn links, portrait, and a proof strip with four personal numbers.
2. **Selected work** — the role, a platform context strip (attributed, platform-wide figures), an ownership map, three case studies (context, scope, diagnosis, design, ship, operate, result), a production ownership band, and the earlier internship.
3. **Projects** — Strava Sync first, then Fraud Risk Scoring and Graph Fraud Detection. Each whole card links to its code.
4. **How I work** — four habits: Measure, Design, Ship, Operate.
5. **Background** — timeline, trimmed toolkit, education and certifications.
6. **Off the clock** — a compact dark Strava band with four live numbers, a 12-week chart, and three small life cards.
7. **Contact** — email, GitHub, LinkedIn, CV. No phone number.

Look: emerald and ivory theme. Ivory `#F6F2E9` background, deep forest ink `#10241C` text, emerald `#0F6B4F` accents, amber `#D99A2B` highlights. Instrument Serif for headings and Geist for body text. Reveal motion uses CSS scroll-driven animation only: content stays visible without JavaScript or with reduced motion.

## Run

```bash
npm install
npm run dev        # http://localhost:3210/
npm run build      # static export to ./out
```

## Edit content

Everything is in **`lib/content.ts`**:

| Export | What it controls |
| --- | --- |
| `PROFILE` | Name, role, email, location, CV path, links, SEO text |
| `NAV` | Header links (desktop and mobile menu) |
| `HERO` / `PROOF` | Headline, summary, chips, buttons and the proof strip |
| `PLATFORM` | Platform context strip under Selected work (platform-wide, attributed) |
| `WORK` | Role, ownership map, three case studies, production band, earlier internship |
| `PROJECTS` | Project cards, cover paths and code links |
| `BEYOND` / `STRAVA_FALLBACK` | Training band text, life cards, fallback numbers |
| `APPROACH` | Four habits |
| `BACKGROUND` | Timeline, toolkit, education, certifications |
| `CONTACT` | Contact blurb and channels |

## CV

`python3 resume/build_resume.py` writes `resume/Yash_Chhikara_SDE2_Backend_DotNet_Resume_v4.pdf` and copies it to `public/Yash-Chhikara-Backend-DotNet-CV.pdf`, the file the site links to. Rebuild it on every resume edit.

## Photos

Every image slot has code-drawn art as a fallback if a file is missing. Drop a file into `public/photos/` with one of these names to replace it:

| File | Where it shows |
| --- | --- |
| `portrait.jpg` | Hero portrait (3:4) |
| `gym.jpg` | Off the clock, Fitness card (4:3) |
| `run.jpg` | Off the clock, Running card (4:3) |
| `travel.jpg` | Off the clock, Travel card (4:3) |
| `project-fraud.jpg` | Fraud Risk Scoring cover (4:3) |
| `project-graph.jpg` | Graph Fraud Detection cover (4:3) |

The Strava Sync card uses code art. Keep each photo under about 250 KB (compress to WebP or JPEG quality 80).

## Live Strava numbers

The Strava sync service writes `/strava.json` to the site bucket after each activity. The site reads it on load, and falls back to `STRAVA_FALLBACK` in `lib/content.ts` if the file is missing. The file carries both text (`cards`) and numbers (`stats`: totals, best efforts and 12 weekly buckets for the chart).

The deploy workflow never uploads or deletes `strava.json`, because the worker owns that file.

## Deploy

The site is static (`output: "export"`), hosted on AWS S3 behind Cloudflare at `https://yashchhikara.com`. Every push to `main` runs `.github/workflows/deploy.yml`, which builds `out/` and syncs it to the S3 bucket.

Repository secrets: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET`, and optionally `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ZONE_ID` for the cache purge.

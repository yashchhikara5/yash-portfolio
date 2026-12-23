# Yash Chhikara — Portfolio

A one-page portfolio for Yash Chhikara, .NET Software Development Engineer at S&P Global Market Intelligence.

## Page structure

1. **Hero** — headline, summary, skill chips, portrait, and a proof strip with four numbers.
2. **Selected work** — the role and three production stories, each with a diagram (speed, lock, pipeline).
3. **Projects** — three personal ML projects with cover art and code links.
4. **Off the clock** — a dark Strava band with four live numbers and a 12-week chart, then three life cards.
5. **How I work** — four habits (Measure, Design, Ship, Operate) and what Yash is looking for.
6. **Background** — timeline, toolkit chips, education and certifications.
7. **Contact** — email, phone, GitHub, LinkedIn.

Look: emerald and ivory theme. Ivory `#F6F2E9` background, deep forest ink `#10241C` text, emerald `#0F6B4F` accents, amber `#D99A2B` highlights. Instrument Serif for headings and Geist for body text. Motion is light: sections fade up once.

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
| `PROFILE` | Name, role, email, location, links, SEO text |
| `NAV` | Header links |
| `HERO` / `PROOF` | Headline, summary, skill chips, buttons and the proof strip |
| `WORK` | Role, three stories, "the rest of the job", the earlier internship |
| `PROJECTS` | Project cards, cover paths and code links |
| `BEYOND` / `STRAVA_FALLBACK` | Strava section text, life cards, fallback numbers |
| `APPROACH` | Four habits and the "what I am looking for" note |
| `BACKGROUND` | Timeline, toolkit, education, certifications |
| `CONTACT` | Contact blurb and channels |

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
| `project-bot.jpg` | Bot Detection cover (4:3) |

Keep each photo under about 250 KB (compress to WebP or JPEG quality 80).

## Live Strava numbers

The Strava sync service writes `/strava.json` to the site bucket after each activity. The site reads it on load, and falls back to `STRAVA_FALLBACK` in `lib/content.ts` if the file is missing. The file carries both text (`cards`) and numbers (`stats`: totals, best efforts and 12 weekly buckets for the chart).

The deploy workflow never uploads or deletes `strava.json`, because the worker owns that file.

## Deploy

The site is static (`output: "export"`), hosted on AWS S3 behind Cloudflare at `https://yashchhikara.com`. Every push to `main` runs `.github/workflows/deploy.yml`, which builds `out/` and syncs it to the S3 bucket.

Repository secrets: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET`, and optionally `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ZONE_ID` for the cache purge.

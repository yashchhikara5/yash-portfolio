# Yash Chhikara — Portfolio

A multi-page portfolio for Yash Chhikara, .NET Software Development Engineer at S&P Global Market Intelligence (Cappitech).

## Pages

| Route | What it shows |
| --- | --- |
| `/` | Hero with a rotating systems map, four headline numbers, three selected case studies, career preview, how I work, tagline reveal, life cards, live Strava band, contact call to action. |
| `/projects` | All three case studies, the production work at S&P Global, and the GitHub link. |
| `/projects/hisab` | Case study: the .NET 10 payment-matching product in progress. |
| `/projects/strava-sync` | Case study: the .NET 10 Lambda service that keeps the Training numbers current. |
| `/projects/fraud-risk-scoring` | Case study: LightGBM, Isolation Forest and SHAP, served from FastAPI. |
| `/experience` | Role, seven work highlights, platform context, internship, toolkit, education and certifications. |
| `/about` | Story, three places, languages, curiosity list and quote. |
| `/contact` | Email with a copy button, LinkedIn, GitHub, résumé, time zone and privacy note. |
| Any other path | Branded 404 page. |

Shared header (status pill, page links, CV, mobile full-height menu) and footer sit in `app/layout.tsx`.

Look: dark navy heroes and footers (`#07111F`), paper `#F5F7FB` body, blue `#386FE8` primary actions, aqua `#2DE2C5` highlights. Manrope for text, IBM Plex Mono for uppercase labels and buttons. Motion uses CSS scroll-driven reveals, a per-word tagline reveal on scroll, and a draggable systems map that pauses under reduced motion.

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
| `PAGES` | Header links |
| `HOME` / `HOME_TAGLINE` | Hero copy, system map nodes, stats, tagline reveal |
| `PROJECTS_INTRO` / `PROJECT_CASES` | Projects page intro, project cards and case study pages (slug, sections, metrics, links) |
| `PRODUCTION_WORK` / `TOOLKIT` | Production work tiles and toolkit categories on the projects page |
| `EXPERIENCE` | Experience page intro, résumé label and bullets |
| `WORK` / `PLATFORM` | Current role, experience entry, internship, platform figures |
| `BEYOND` / `STRAVA_FALLBACK` | Training band text, life cards, fallback numbers |
| `ABOUT` | Story, places, languages, curiosity, quote |
| `APPROACH` | Four habits |
| `BACKGROUND` | Toolkit, education, certifications |
| `CONTACT_PAGE` | Contact copy and privacy note |
| `lib/seo.ts` | Per-page title, description, canonical, Open Graph and Twitter tags, plus the default share image `public/og.jpg` |

## CV

`python3 resume/build_resume.py` writes `resume/Yash_Chhikara_SDE2_Backend_DotNet_Resume_v4.pdf` and copies it to `public/Yash-Chhikara-Backend-DotNet-CV.pdf`, the file the site links to. Rebuild it on every resume edit.

## Photos

Every image slot has code-drawn art as a fallback if a file is missing. Drop a file into `public/photos/` with one of these names to replace it:

| File | Where it shows |
| --- | --- |
| `portrait.jpg` | Hero portrait (3:4) |
| `gym.jpg` | Home life card, Fitness (4:3) |
| `run.jpg` | Home life card, Running (4:3) |
| `travel.jpg` | Home life card and about card, Travel (4:3) |
| `project-fraud.jpg` | Fraud Risk Scoring cover and case study (4:3) |

The Hisab and Strava Sync cards, and the Delhi and Gurugram about cards, use code art. Keep each photo under about 250 KB (compress to WebP or JPEG quality 80).

## Live Strava numbers

The Strava sync service writes `/strava.json` to the site bucket after each activity. The site reads it on load, and falls back to `STRAVA_FALLBACK` in `lib/content.ts` if the file is missing. The file carries both text (`cards`) and numbers (`stats`: totals, best efforts and 12 weekly buckets for the chart).

The deploy workflow never uploads or deletes `strava.json`, because the worker owns that file.

## Deploy

The site is static (`output: "export"`, `trailingSlash: true`) hosted on AWS S3 behind Cloudflare at `https://yashchhikara.com`. Every push to `main` runs `.github/workflows/deploy.yml`, which builds `out/` and syncs it to the S3 bucket.

Repository secrets: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET`, and optionally `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ZONE_ID` for the cache purge.

The build writes `sitemap.xml` and `robots.txt` from `app/sitemap.ts` and `app/robots.ts`.

### One-time hosting settings (outside this repo)

- **S3 static website hosting:** set the error document to `404.html`, so missing paths serve the branded page instead of the S3 XML error. The index document is `index.html`.
- **Cloudflare Email Address Obfuscation:** turn it off (Scrape Shield). It rewrites `mailto:` links and email text, which causes a React page-load error on every page.
- **Cloudflare managed robots.txt:** if Cloudflare still serves the Content Signals Policy file, turn off the managed robots.txt rule (AI Crawl Control, or Security Settings filtered by Bot traffic), so the `robots.txt` from this build is served.
- **Cloudflare Web Analytics:** the privacy note on `/contact/` says Cloudflare Web Analytics counts visits without cookies. If you turn Web Analytics off, update `CONTACT_PAGE.privacy` to match.

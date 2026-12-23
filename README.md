# Yash Chhikara — Portfolio

A one-page story portfolio for Yash Chhikara, .NET Software Development Engineer at S&P Global Market Intelligence.

The page reads like a short editorial story:

1. **Hero** — who he is, what he makes faster, and one proof point (1.4 GB file, 7h 21m to 2h 11m).
2. **Story** — the belief and a short bio. The statement reveals word by word as you scroll.
3. **01 Experience** — three production stories (the 1.4 GB file, safe redelivery, the Notification Service), then the rest of the job and the earlier internship.
4. **02 Impact** — a dark band with four numbers.
5. **03 Projects** — three personal projects, each with a code link.
6. **04 Approach** — four habits: Measure, Design, Ship, Operate.
7. **05 Toolkit** — grouped skills, education and certifications.
8. **06 Journey** — a short timeline: university, internship, S&P Global, certifications, 2026 results.
9. **07 Beyond work** — fitness, running and travel.
10. **08 Contact** — email and channels.

Look: cream `#F9EBE7` background, ink `#2A0A0C` text, rust `#B01721` accents, an editorial serif (Instrument Serif) for headings and Geist for body text. Motion is light: sections fade up once, the statement reveals word by word. No robots, no marquee, no boot loader.

## Run

```bash
npm install
npm run dev        # http://localhost:3210/
```

## Edit content

Everything you need to edit is in **`lib/content.ts`**:

| Export | What it controls |
| --- | --- |
| `PROFILE` | Name, role, email, location, links, SEO text |
| `NAV` | Header links |
| `HERO` / `HERO_FIGURE` | Headline, intro, buttons and the before/after time card |
| `STORY` | The statement and the two bio paragraphs |
| `EXPERIENCE` | Role, three stories, "the rest of the job", the internship |
| `IMPACT` | The four numbers in the dark band |
| `PROJECTS` / `PROJECTS_INTRO` | Project cards and their code links |
| `APPROACH` / `APPROACH_INTRO` | The four steps in "how I work" |
| `SKILL_GROUPS` / `BACKGROUND` | Skills, education, certifications |
| `JOURNEY` / `JOURNEY_INTRO` | The timeline in the Journey section |
| `BEYOND` / `BEYOND_INTRO` | The three cards in Beyond work |
| `CONTACT` | Contact blurb and channels |

Put your CV at `public/cv.pdf` for the Download CV button.

## Live activity numbers (Garmin)

The Fitness and Runner cards read `public/fitness.json` in the browser and fall back to the static text in `BEYOND` if the file is missing. `.github/workflows/sync-garmin.yml` refreshes it every 15 minutes with the free Garmin Connect Personal API:

1. Create a Personal API key at https://connect.garmin.com/app/settings/personalApiToken (one year expiry).
2. Add it as the repository secret `GARMIN_API_KEY`.
3. The workflow runs `scripts/sync_garmin.py`, which exchanges the key for a 24-hour token, reads all activities, builds the card text and commits `public/fitness.json` only when the numbers change. It then starts `deploy.yml`.

Run it by hand: `GARMIN_API_KEY=... python3 scripts/sync_garmin.py --dry-run`.
Offline tests: `python3 -m unittest scripts/test_sync_garmin.py`.

File format:

```json
{
  "updated_at": "2026-12-23T10:32:10Z",
  "source": "garmin",
  "cards": {
    "fitness": "33 weight-training sessions in 2026, 38h 12m in total. On the bike: 20 rides and 628.3 km all time.",
    "runner": "74 runs and 593.2 km on Garmin all time, 584.6 km of it in 2026. Best efforts: 5K in 24:15, 10K in 49:19 and a half marathon in 1:46:21."
  }
}
```

Keys in `cards` match `BEYOND[].id` (`fitness`, `runner`, `travel`). The best-effort sentence lives in `BEST_EFFORTS` at the top of `scripts/sync_garmin.py`.

## Deploy

The site is static (`output: "export"`), hosted on AWS S3 behind Cloudflare at `https://yashchhikara.com`. Every push to `main` runs `.github/workflows/deploy.yml`, which builds `out/` and syncs it to the S3 bucket.

Add these repository secrets under GitHub → Settings → Secrets and variables → Actions:

| Secret | Value |
| --- | --- |
| `AWS_ACCESS_KEY_ID` | Access key of the IAM user that can write to the bucket |
| `AWS_SECRET_ACCESS_KEY` | Secret key of that IAM user |
| `AWS_REGION` | Bucket region, for example `ap-south-1` |
| `S3_BUCKET` | Bucket name, for example `yashchhikara.com` |
| `CLOUDFLARE_API_TOKEN` | Optional. Token with Zone → Cache Purge permission |
| `CLOUDFLARE_ZONE_ID` | Optional. Zone ID from the Cloudflare dashboard |

S3 setup: bucket named after the domain, Block Public Access off, static website hosting on (index `index.html`, error `404.html`), and this bucket policy (replace the bucket name if it differs):

```json
{
  "Version": "2012-10-08",
  "Statement": [
    {
      "Sid": "PublicRead",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::yashchhikara.com/*"
    }
  ]
}
```

Cloudflare setup: add `yashchhikara.com`, move the nameservers from Spaceship to the two Cloudflare nameservers, keep the existing MX and TXT records for Spacemail, then add a proxied CNAME `@` → `yashchhikara.com.s3-website.<region>.amazonaws.com`. Set a configuration rule that uses Flexible SSL for this host, because the S3 website endpoint does not serve HTTPS. Add `www` as a proxied CNAME to the root and a redirect rule from `www` to the root.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Motion · lucide-react

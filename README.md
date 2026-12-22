# Yash Chhikara — Portfolio

A one-page portfolio for Yash Chhikara, .NET Software Development Engineer at S&P Global Market Intelligence working on regulatory reconciliation reporting. It combines two styles:

- **Light editorial look:** cream `#F9EBE7` background, ink `#2A0A0C` text, red gradient display headings (Anton), a magnetic hero portrait, a two-row scroll marquee, character-by-character About text, a dark Services band with a looping stack marquee, and sticky-stacking project cards.
- **Live build animation:** the page starts empty and a swarm of robot cursors builds it as you scroll. Each bot flies to a block, drags out a wireframe, then the text types in, pops in or wipes in.

The cursors are part of the site's own code, so it works in any browser, phones included.

## Run

```bash
npm install
npm run dev        # http://localhost:3210/
```

## Edit content

Everything you need to edit is in **`lib/content.ts`**:

| Export | What it controls |
| --- | --- |
| `PROFILE` | Name, role, email, location, links, SEO text, portrait image |
| `NAV` | The 4 hero nav links |
| `HERO` | Greeting, tagline, Contact button |
| `MARQUEE` | The two scroll rows. Add `image: "/work/shot.png"` to a tile to show a screenshot |
| `ABOUT` / `PROPS` | About paragraph, button, corner glyphs |
| `EXPERIENCE` | Role, tech stack, focus areas (with their tech) and certifications |
| `SERVICES` / `SKILL_GROUPS` / `TOOLS` | Dark band list, grouped skills and the looping stack marquee |
| `PROJECTS` | Sticky cards. Add `live`, `code`, and `images: [small, small, tall]` |
| `CONTACT` | Contact heading, blurb, channels, footer note |

The agent cursors are on by default. Add `?agents=off` to the URL to see the page fully built with no animation. Add your CV at `public/cv.pdf` for the Download CV button.

## Record a reel

1. Open `http://localhost:3210/` in Chrome, full screen (F11), 100% zoom.
2. Start recording, then press `T` to start the tour.
3. The page reloads empty, the bots build the hero, then it scrolls by itself.

Keys: `T` tour · `A` agents on/off · `P` pause.

Images go in `public/`. The hero uses `public/portrait-placeholder.svg` until you add your own transparent PNG cut-out (1920 x 2160 works best), then set `PROFILE.portrait` to the new file.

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

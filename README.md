# EduEncrafters Website (Redesign)

Next.js 16 (App Router) + Tailwind CSS v4 + Framer Motion. Light/dark theme follows the device setting by default (toggle in the header: Light / System / Dark).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

If `npm install` fails with an `EACCES` error in `~/.npm/_cacache`, your npm cache has root-owned files. Fix it once with `sudo chown -R $(whoami) ~/.npm`.

## Structure

| Path | What |
|---|---|
| `src/app/` | Pages: home, courses, `courses/[slug]`, coe, college-partnerships, corporate-partnerships, assessment-platform, about, contact, privacy, terms |
| `src/components/` | Header, footer, hero, reusable sections (`blocks.tsx`), forms, animations (`motion.tsx`) |
| `src/data/courses.ts` | All 8 programs: fees, modules, instructors |
| `src/data/site.ts` | Navigation, footer links, offices, contact details |
| `src/app/globals.css` | Colour tokens (light + dark), keyframe animations |
| `EDUENCRAFTERS-SITE-CONTENT.md` | Content scanned from the old site |

## Before going live

- **Testimonial quotes and FAQ answers are drafts.** Replace them with the client's approved text. Search the code for `NOTE:`.
- **Privacy and Terms pages are short summaries.** Replace them with the full legal text.
- **Forms send real email.** Every form posts to `src/app/api/enquiry/route.ts`, which sends one email to the team inbox (`MAIL_TO`, with Reply-To set to the visitor) and a confirmation copy to the visitor. Copy `.env.example` to `.env.local` and fill in the SMTP settings, then restart the server. Without them, forms show "Email service is not configured". On Vercel or another host, add the same variables in the project's environment settings.
- **Course photos** in `public/courses/` are free Unsplash photos (Unsplash License, no attribution required). To swap one, replace the `.webp` file (1600×900).
- **Logo mark** (`public/logo-mark.png`) was cut out of a 840×266 screenshot of the logo, so it is low-resolution. Replace it with the original high-res/SVG file when available. The wordmark is rendered as text in the logo colours (blue `#0963D3`, orange `#FB6B09`).
- **Robotics, IoT, Gen AI, Blockchain, AR/VR, Embedded, Drones** etc. appear in the hero animation and tickers only (`src/data/domains.ts`). They are not course pages yet.
- **Enterprise Java & Microservices** has no fee, modules or instructor (not captured from the old site).
- Confirm the stats with the client; some numbers conflict between pages (see section 15 of the content file).

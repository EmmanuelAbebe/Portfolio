# Portfolio: Emmanuel Abebe

Source for [emmanuelabebe.com](https://www.emmanuelabebe.com): my projects with detailed case studies, a resume generated from the same content, and a contact form.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, MDX, `@react-pdf/renderer`, Vitest. Deployed on Vercel.

## What's on the site

| Route | What it is |
| --- | --- |
| `/` | About, skills, the three featured projects, and the contact form |
| `/projects` | Every project, most complete first |
| `/projects/[slug]` | A case study per project: problem, contributions, architecture diagram, data model, decisions and tradeoffs, testing, and known gaps |
| `/resume` | A one-page resume built from the site's content, with a PDF preview and download |
| `/resume.pdf` | The PDF itself, rendered on the server. Options live in the query string, so every variant has a stable, cacheable URL |
| `/sitemap.xml`, `/robots.txt`, Open Graph images, favicon | Generated from the same content |

## How it's built

**One source of content.** Everything the site and the resume say lives in typed data under [`lib/content/`](lib/content/):

- `profile.ts`: name, summary, links, education, and resume-only fields (email, experience, location, certifications)
- `skills.ts`: skill groups, each skill tagged with focus areas
- `projects.ts`: per-project facts: status, dates, role, team, stack, highlights, resume bullets, links, and images

The long-form case studies are MDX in [`content/projects/`](content/projects/), one file per project slug. Icons for skills and stack items come from a single registry, [`common/techIcons.ts`](common/techIcons.ts), which matches labels at word boundaries.

**Pages are static where they can be.** Case studies are prerendered with `generateStaticParams` and `dynamicParams = false`, so an unknown slug is a real 404. The home page is a server component; only the scroll-spy (`common/HomeShell.tsx`), the header, and the contact form run on the client.

**The resume is rendered on the server.** `lib/resume/` turns content into resume data (`select.ts`), and `ResumeDocument.tsx` lays it out as a PDF in Geist Sans. The email appears only in the PDF: the HTML preview leaves it out, and client components import only `options.ts`, which never touches the profile.

**Contact form.** [`app/api/contact/route.ts`](app/api/contact/route.ts) is a spam-resistant endpoint:

- Cloudflare Turnstile, verified server-side before anything is sent
- a honeypot field; requests that fill it get a fake success
- rate limiting at 5 requests/minute per IP with Upstash Redis, skipped (not failing) if Redis isn't configured
- Resend for delivery, with `replyTo` set when the sender left an email address
- validation shared with the client ([`lib/contactValidation.ts`](lib/contactValidation.ts)) and re-checked on the server

## Editing content

**Add a project:**

1. Add an entry to `lib/content/projects.ts` (the `Project` type in `lib/content/types.ts` lists every field).
2. Write `content/projects/<slug>.mdx`. Start at `##` headings (the page supplies the `<h1>`) and include `## The problem`, `## Architecture` and `## Key decisions and tradeoffs`. Team projects also need `## My contributions`.
3. Put screenshots in `public/projects/<slug>/` (WebP) and reference them in `media`.
4. Run `npm test`. The content tests fail on missing case studies or sections, images that don't exist, stack items without an icon, stack technologies that are neither a skill nor explicitly excluded, and resume presets that no longer fit on one page.

**Architecture diagrams** are fenced `` ```text `` blocks. Use only ASCII and box-drawing characters (`─│┌┐└┘├┤┬┴┼`). Arrows such as `→` or `▶` render at a different width and push the box borders out of line, so a test rejects them.

## Running locally

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # Vitest: content, routes, resume PDF, contact API
npm run lint
npm run typecheck
npm run build
```

The contact form needs these environment variables in `.env.local`:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | Verified sender address, e.g. `Portfolio <contact@mail.example.com>` (no quotes) |
| `TURNSTILE_SECRET_KEY` | Turnstile server secret |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Turnstile site key |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Optional: enables rate limiting |

Everything else, including the resume PDF, works without any configuration.

## Fonts

Geist and Geist Mono TTFs for the resume PDF, Open Graph images and favicon are in [`assets/fonts/`](assets/fonts/), under the SIL Open Font License ([`OFL.txt`](assets/fonts/OFL.txt)). The site itself loads Geist Mono through `next/font`.

# Plan: resume builder, project pages, cleanup

Branch: `feat/resume-and-project-pages`, with one commit per phase.

Decisions made:

- The resume is public. It has a default version and a tailoring panel.
- The resume shows an email but no phone number. The website pages show neither.
- Screenshots come from the live demos via Playwright. The Salon screenshots come from a local run or are supplied by Emmanuel.
- The resume PDF uses Geist Sans. The website stays all Geist Mono.

## Dependencies

**Remove**

| Package | Why |
| --- | --- |
| `pdfjs-dist` | Nothing imports it; it's left over from the old resume viewer. |
| `react-aria` | Nothing imports it. |
| `react-aria-components` | It's only used for `Link`. `next/link` and plain `<a>` do the same job, and `next/link` adds client-side navigation. |

**Add**

| Package | Why |
| --- | --- |
| `@react-pdf/renderer` | Builds a real PDF on the server, with selectable, ATS-readable text. Visitors don't download a PDF library and Vercel doesn't need a headless browser. Chosen over Puppeteer (too heavy for serverless) and print CSS (output varies by browser, no stable URL). |
| `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx` | For the long project write-ups. |
| `vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom` | Unit and component tests. |
| `playwright` (dev only, optional) | Screenshot capture, and possibly a smoke test later. |

**Keep:** `react-icons`, `clsx`, Turnstile, Resend, Upstash, and Vercel Analytics.

**Tooling:** a `test` script, and an optional GitHub Actions workflow that runs lint, typecheck, test and build.

## Phase 0: Baseline cleanup

1. Remove the unused dependencies. Switch `Header` and `ProjectCard` to `next/link` or `<a>`.
2. Set `reactStrictMode: true`. Check that the IntersectionObserver and Turnstile behave when React runs effects twice in dev.
3. Set up Vitest and add the first tests for the existing code.

## Phase 1: One source of content for the site and the resume

Move all the content into typed data under `lib/content/`:

- **`profile.ts`:** name, headline, summary, links, email (used only on the resume), education, target roles.
- **`skills.ts`:** skill groups as data. Icons are mapped separately so the PDF can use the data without them.
- **`projects.ts`:** the current project data plus new fields:
  - `tags` for focus areas (frontend, backend, data, ML)
  - `resumeBullets`, short versions written for the resume
  - `status`, `period` and `role`
  - `media`: thumbnail, gallery and captions

`About.tsx` then renders from this data.

## Phase 2: Project pages

- **`/`:** becomes a server component. The scroll-spy moves into a small client component. Project cards show thumbnails and a "Read case study" link.
- **`/projects`:** an index of all work, built from data.
- **`/projects/[slug]`:** an MDX case study for each project:
  - Problem, role and contributions
  - Architecture (with a diagram where useful)
  - Data model
  - Decisions and tradeoffs, and what I'd change
  - Testing and deployment
  - Status, an image gallery, and links
- **Build:** pages are pre-rendered with `generateStaticParams` and have their own `generateMetadata`. An unknown slug calls `notFound()`.
- **Header:** works on every page. Links go to `/#section` from subpages, and Projects and Resume are real routes.
- **Extras:** `sitemap.ts`, `robots.ts`, and a generated Open Graph image.
- **Thumbnails:** stored as WebP in `public/projects/<slug>/` and reviewed before committing.

## Phase 3: 404 and error pages

- `not-found.tsx` and `error.tsx` use the site's styling, with links to Home, Projects and Resume, and a retry button on the error page.
- Add `global-error.tsx` for errors in the layout itself.

## Phase 4: Resume builder

- **`lib/resume/select.ts`:** a pure function, `(content, options) → resume data`. Options are a role preset (full-stack, frontend or backend) and project and skill toggles on top of it.
- **`lib/resume/ResumeDocument.tsx`:** the one-page PDF layout in Geist Sans, with working links and the email (no phone).
- **`app/resume.pdf/route.ts`:** produces the PDF from query parameters (`?preset=frontend&projects=chess,studio`). The URL is shareable and cacheable. It sets `Content-Disposition` and returns a page-count header.
- **`/resume` page:**
  - a tailoring panel that writes its state to the URL
  - a PDF preview in an iframe on desktop, and an HTML version on mobile
  - a "Download PDF" button
  - a warning when the selection runs past one page

## Phase 5: Tests

- `contactValidation`: emails, phone numbers, length limits.
- Contact API route: honeypot, missing fields, missing configuration.
- Content checks: unique slugs, every thumbnail file exists, HTTPS links.
- `resume/select`: presets and toggles.
- PDF: the default resume and each preset render to exactly one page.
- One component test, for example the 404 page.

## Phase 6: Finish

Run lint, typecheck, test and a production build, then a local click-through. Update the README and open a PR. Nothing is pushed or deployed without approval.

## Open items

1. Which email goes on the resume.
2. Salon screenshots, or how to run it locally.
3. Resume details the site doesn't have (experience, location, certifications), or confirmation that it's projects plus education only.

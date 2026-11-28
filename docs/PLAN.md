# Plan: resume builder, project pages, cleanup

Branch: `feat/resume-and-project-pages`, with one commit per phase.

## Status

| Phase | State |
| --- | --- |
| 0: Baseline cleanup | Done (`d9d9769`), plus the npm audit fixes (`8630c38`) |
| 1: Content layer | Done (`63215dc`) |
| Merge of `main` (Gridline GP, ASL Translator, stack logos) | Done (`c2d2b32`) |
| 1.5: Content follow-ups | Done. `featured` is set in data; the home page starts filtering by it in Phase 2, once `/projects` exists |
| 2: Project pages | Done. Thumbnails are in for CoachMeChess and Studio; Gridline, ASL and Salon still need screenshots |
| 3: 404 and error pages | Done, plus a favicon (EA monogram: icon, Apple icon, favicon.ico) |
| 4: Resume builder | Done. Experience, location and certifications are empty slots in `lib/content/profile.ts` for Emmanuel to fill in |
| 5: Tests | Done: 141 tests across content, routes, resume and contact API, added with each phase |
| 6: Finish | Done locally: README, CI workflow, clean-clone CI run, full link check. Waiting on approval to push and open the PR |

**Revised 2026-11-26 after the merge:** the site now has five projects, including a team project (ASL) and a desktop app (Gridline). The changes are marked **(rev)** below.

## Decisions made

- The resume is public. It has a default version and a tailoring panel.
- The resume shows an email but no phone number. The website pages show neither.
- The resume PDF uses Geist Sans. The website stays all Geist Mono.
- **(rev)** Screenshots: CoachMeChess and Studio are captured from their live demos with Playwright. Gridline is attempted from its web build, falling back to screenshots from Emmanuel. ASL and Salon come from Emmanuel or a local run.

## Dependencies

**Removed in Phase 0:** `pdfjs-dist`, `react-aria`, `react-aria-components`.

**Still to add**

| Package | Why |
| --- | --- |
| `@react-pdf/renderer` | Builds a real PDF on the server, with selectable, ATS-readable text. Visitors don't download a PDF library and Vercel doesn't need a headless browser. Chosen over Puppeteer (too heavy for serverless) and print CSS (output varies by browser, no stable URL). |
| `@next/mdx`, `@mdx-js/loader`, `@mdx-js/react`, `@types/mdx` | For the long project write-ups. |

**Added already:** Vitest, Testing Library, jsdom, and Playwright (dev only).

**Keep:** `react-icons`, `clsx`, Turnstile, Resend, Upstash, and Vercel Analytics.

**Tooling:** an optional GitHub Actions workflow that runs lint, typecheck, test and build.

**(rev)** Next 16.4 ships its own docs in `node_modules/next/dist/docs/`. Check them before writing MDX, `generateStaticParams`, metadata or OG-image code.

## Phase 1.5 (rev): Content follow-ups from the merge

- **Who did what, as data:**
  - `team?: { size: number; contributions: string[] }`: ASL (team of six) gets an explicit contributions list.
  - `aiAssisted?: boolean`: set for CoachMeChess and Gridline.
  - The site note and the resume both read these fields. The "Claude (Claude Code)" pill stays on the site but is left out of the resume's stack.
- **`featured?: boolean`:** the home page shows the featured projects (3), and `/projects` shows all five in the same order.
- **Focus tags:** add a `systems` focus for Gridline (sim and physics). It's a tag only, not a new preset.
- **One icon registry:** merge `lib/techIcons.ts` (prefix match on stack labels) and `common/skillIcons.ts` into one module in `common/`.
- **Tests:**
  - every stack label resolves to an icon
  - stack items missing from Skills are reported for review (Three.js, Electron, Vite, PyTorch, MediaPipe and GitHub Actions currently). Emmanuel decides what to add; skills are only listed if he can defend them.

## Phase 2: Project pages

- **(rev) Research first:** clone each public repo read-only into the scratchpad. Read its README, schema, tests and CI so every claim in a case study can be traced to code.
- **`/`:** becomes a server component. The scroll-spy moves into a small client component. The featured cards show thumbnails and a "Read case study" link, followed by "All projects →".
- **`/projects`:** an index of all work, built from data.
- **`/projects/[slug]`:** an MDX case study for each project:
  - Problem, role and contributions (**(rev)** a required "My contributions" section for team projects)
  - Architecture (with a diagram where useful)
  - Data model
  - Decisions and tradeoffs, and what I'd change
  - Testing and deployment
  - Status, an image gallery, and links
  - **(rev)** Install/run steps when there's no web demo (Gridline: download, then pair the phone wheel)
- **Build:** pages are pre-rendered with `generateStaticParams` and have their own `generateMetadata`. An unknown slug calls `notFound()`.
- **Header:** works on every page. Links go to `/#section` from subpages, and Projects and Resume are real routes.
- **Extras:** `sitemap.ts`, `robots.ts`, and a generated Open Graph image.
- **Thumbnails:** stored as WebP in `public/projects/<slug>/` and reviewed before committing.

## Phase 3: 404 and error pages

- `not-found.tsx` and `error.tsx` use the site's styling, with links to Home, Projects and Resume, and a retry button on the error page.
- Add `global-error.tsx` for errors in the layout itself.

## Phase 4: Resume builder

- **`lib/resume/select.ts`:** a pure function, `(content, options) → resume data`. Options are a role preset and project and skill toggles on top of it.
- **(rev) One page with five projects:** each preset ranks the projects and shows the top 3 (4 if they fit). Any project can be toggled on.

  | Preset | Projects, in order |
  | --- | --- |
  | Full-stack | CoachMeChess, Studio, Salon |
  | Frontend | CoachMeChess, Gridline, ASL |
  | Backend | CoachMeChess, Salon, Studio |
- **`lib/resume/ResumeDocument.tsx`:** the one-page PDF layout in Geist Sans, with working links and the email (no phone). **(rev)** Team size and AI assistance appear consistently, based on the Phase 1.5 fields.
- **`app/resume.pdf/route.ts`:** produces the PDF from query parameters (`?preset=frontend&projects=coachmechess,gridline-gp`). The URL is shareable and cacheable. It sets `Content-Disposition` and returns a page-count header.
- **`/resume` page:**
  - a tailoring panel that writes its state to the URL
  - a PDF preview in an iframe on desktop, and an HTML version on mobile
  - a "Download PDF" button
  - a warning when the selection runs past one page

## Phase 5: Tests

Already in place: contact validation, the contact API route, content checks, and the 404 page. To add:

- `resume/select`: presets, ranking, and toggles.
- PDF: the default resume and each preset render to exactly one page.
- Project pages: every slug has a case study, and an unknown slug returns 404.
- **(rev)** Stack-icon coverage and skills drift (Phase 1.5).

## Phase 6: Finish

Run lint, typecheck, test and a production build, then a local click-through. Update the README and open a PR. Nothing is pushed or deployed without approval.

## Revisit later: simplify the resume section

**Done 2026-11-27.** `/resume` opens on a "Best work" master version (preview, download, open in a new tab). Role versions are a line of links to send with applications, and the project/skill checkboxes sit in a collapsed "Customize" section. Kept: the PDF route, one-page tests, and the email staying off the site. Original request, for reference:


Requested 2026-11-26 after Phase 4. Replace the tailoring panel with a **simple view + downloadable PDF**. Which portfolio content goes onto the resume will be decided by **specific filtering requirements Emmanuel will provide**, instead of visitor-facing presets and toggles. Phase 4's building blocks (the PDF renderer, the `/resume.pdf` route, one-page tests, and keeping the email off the site) should carry over; the presets and `ResumeControls` are the parts likely to go.

## Open items

0. **Push the Salon backend.** It exists only as uncommitted changes in `~/MyFolder/Hiarsalon`; the public repo still has the placeholder login and an empty schema.
0. **CoachMeChess live demo:** the coach answers "Couldn't reach the coach right now" without a user key (the server's Google fallback isn't working).

2. Salon, ASL and (if the web build can't be captured) Gridline screenshots.
3. Resume details the site doesn't have (experience, location, certifications), or confirmation that it's projects plus education only.
5. **(rev)** Whether ASL has a live URL (its CI deploys to a VPS).
6. Commit `AGENTS.md` (Next.js recreates it on every `next dev`) or add it to `.gitignore`.

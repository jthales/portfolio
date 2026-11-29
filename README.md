# Thales Silva — Portfolio

A project-based portfolio for a Senior Software Engineer: case studies, expertise and writing, built with
Next.js, React, TypeScript, Tailwind CSS and MDX. Fully static, no backend.

**Live:** https://thales-silva-portfolio.vercel.app

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000 — preview mode: drafts visible, marked in amber
```

| Script                  | What it does                                                            |
| ----------------------- | ----------------------------------------------------------------------- |
| `npm run dev`           | Development server (preview mode)                                       |
| `npm run build`         | Production build — only published / verified content                    |
| `npm run build:preview` | Production build that includes drafts (`noindex`)                       |
| `npm run check`         | Typecheck, lint, format check and unit tests                            |
| `npm test`              | Unit, component and content tests (Vitest)                              |
| `npm run test:e2e`      | End-to-end and accessibility tests (Playwright + axe, desktop + mobile) |
| `npm run screenshots`   | Full-page screenshots of the main routes (needs a running server)       |
| `npm run format`        | Prettier, with Tailwind class sorting                                   |

Playwright uses the locally installed Google Chrome. In CI, run `npx playwright install chromium` and set
`PW_CHANNEL=chromium`.

## Structure

```
src/
  app/                    Routes: /, /work, /work/[slug], /expertise, /about, /review (preview only)
  components/             UI, layout, project, MDX and review-marker components
  content/
    site.ts               Name, links, email, "at a glance" facts — each with a `verified` flag
    projects/index.ts     Case study metadata (typed)
    projects/<slug>.mdx   Case study narratives
    expertise.ts          Expertise areas, each tied to real projects
    articles.ts           Medium articles
    about.mdx             About page
  lib/                    Content access, preview mode, MDX parsing helpers
docs/case-study-template.mdx
tests/unit, tests/e2e
```

## Content workflow

Nothing is published until it has been confirmed.

- **Case studies** have a `status`: `draft` → `review` → `published`. Production builds render only
  `published` ones; drafts appear in development and preview builds with an amber badge.
- **Site details** (email, links, location, languages…) have `verified: true | false`. Unverified details
  are left out of production builds.
- **Review markers** inside MDX:
  - `<Pending>question</Pending>` — something the author still needs to answer. Hidden in production.
  - `<Confirm note="…">fact</Confirm>` — drafted fact awaiting approval. Plain text in production.
  - `<Draft>…</Draft>` — drafted wording to review. Hidden in production.
- **`/review`** (preview only) lists every open question and unconfirmed detail across the site.

A test blocks any `published` case study that still contains `<Pending>` or `<Confirm>`.

### Adding a case study

1. Copy `docs/case-study-template.mdx` to `src/content/projects/<slug>.mdx`.
2. Add an entry to `src/content/projects/index.ts` with `status: "draft"`.
3. Fill in what is known; turn gaps into `<Pending>` questions.
4. When every marker is resolved and the content is approved, set `status: "published"`.

Diagrams use `<FlowDiagram>`: real, accessible text, always labelled as a conceptual illustration.

## Privacy guard

The site presents projects, not employment history. `tests/unit/content/privacy.test.ts` fails the build if
site content contains:

- any term from the denylist — kept **outside the repository** in `private/privacy-denylist.txt`
  (git-ignored) or the `PRIVACY_DENYLIST` secret in CI;
- phone numbers;
- years in `src/content` (no dates, no timeline).

`/private/` and root-level PDFs are git-ignored. Never commit résumés or source documents.

## Deploying to Vercel

1. Import the repository in Vercel (framework preset: Next.js; no extra configuration needed).
2. Environment variables:
   - `NEXT_PUBLIC_SITE_URL` — the final domain (Production).
   - `CONTENT_PREVIEW=true` — **Preview environment only**, to review drafts on preview deployments.
   - `PRIVACY_DENYLIST` — if tests run in CI.
3. Before the first production deploy, confirm the items on `/review` and mark them as verified/published.

## Quality

- Static rendering for every route; no client-side data fetching.
- Security headers (CSP, frame-ancestors, nosniff, referrer and permissions policies) in `next.config.ts`.
- Accessibility: semantic landmarks, skip link, visible focus, reduced-motion support, axe checks in e2e.
- SEO: per-page metadata, canonical URLs, Open Graph images, sitemap, robots and Person JSON-LD.

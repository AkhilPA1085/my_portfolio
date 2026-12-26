# Akhil P A — Portfolio

A self-contained, responsive portfolio using Next.js App Router, TypeScript and custom CSS. No paid assets, external fonts, API keys, backend service or database required.

## Local development

Use Node.js 20.9 or newer (Node.js 22 LTS recommended).

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The home page contains work, professional experience, skills, education and contact sections. Case studies and a print-friendly résumé are separate routes.

## Customize

- **`lib/portfolio.ts`** — personal details, links, experience, projects and technical skills.
- **`app/page.tsx`** — homepage intro and key metrics.
- **`app/globals.css`** — theme colors, typography, spacing and responsive layout.
- **`app/layout.tsx`** — SEO metadata.
- **`public/icon.png`** — personal monogram favicon.
- **`app/resume/page.tsx`** — public résumé; print/save to PDF from the browser.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

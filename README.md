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

Project visuals are custom conceptual diagrams, not proprietary product screenshots. Production project case studies deliberately contain only non-confidential, resume-based information. Review the content and public contact links before publishing. A phone number is not included to avoid exposing it in a public repository.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Push to GitHub

1. Extract the ZIP and open a terminal in the folder containing `package.json`.
2. Create an empty GitHub repository, for example `akhil-portfolio`.
3. Run:

```bash
git init
git add .
git commit -m "Build personal portfolio with Next.js"
git branch -M main
git remote add origin https://github.com/AkhilPA1085/akhil-portfolio.git
git push -u origin main
```

Replace the remote URL if you choose a different repository name. GitHub may require authentication.

## Deploy to Vercel

1. Sign in to Vercel using GitHub.
2. Select **Add New → Project** and import the repository.
3. Use **Next.js** as the framework preset and the repository root as the root directory.
4. Deploy. No environment variables are required for the site itself.
5. For canonical URLs and a populated sitemap, set `NEXT_PUBLIC_SITE_URL` to your public deployment URL (e.g., `https://your-portfolio.vercel.app`) in project environment variables, then redeploy. The sitemap and robots routes are generated automatically.

Future pushes to the connected main branch trigger new deployments. The contact button uses a mailto link rather than a form, so no additional email service is needed.

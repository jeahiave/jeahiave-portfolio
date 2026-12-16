# Joshua Elikplim Ahiave — Portfolio

Personal engineering and analytics portfolio built with Astro, TypeScript, and Tailwind CSS v4, deployed to [jeahiave.promarketa.com](https://jeahiave.promarketa.com).

## Stack

- **Framework:** Astro (static output) + TypeScript
- **Styling:** Self-hosted typography (`Space Grotesk`, `Futura PT`, `JetBrains Mono`) and Tailwind CSS v4
- **Security & CI:** Automated build verification, SHA-256 Content Security Policy, `noindex` isolation on `/cv`, and GitHub Actions deployment

## Project Structure

```text
public/              Static assets, self-hosted fonts, case-study figures, CNAME, robots.txt
src/
  assets/            Optimized hero portrait, brand mark, and certificate thumbnails
  components/        Section components, cards, header, footer, and head metadata
  content/projects/  Markdown case studies loaded via Astro content collections
  data/profile.ts    Structured portfolio, experience, credentials, and contact data
  layouts/           Base shell, main layout, and case-study article layout
  pages/             Homepage, printable /cv route, project routes, and 404 page
  styles/global.css  Design tokens, typography, and layout primitives
```

## Local Development

```bash
npm ci
npm run dev      # Start local dev server
npm run check    # Run Astro & TypeScript checks
npm run build    # Build production static output to ./dist/
npm run preview  # Preview production build locally
```

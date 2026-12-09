# Phantom Reload 8-Bit Portfolio

A Persona 5 × Persona 3 Reload × 8-Bit portfolio built with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **GSAP**.

## Customize Your Content

All text, stats, skills, certifications, and social links live in a single typed file:

- `src/data/portfolioData.ts`

Swap the Lorem ipsum placeholders there to personalize the entire site.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Static output is generated in `dist/` (configured with `base: './'` for GitHub Pages, Netlify, Cloudflare Pages, or Vercel).

## Publishing to GitHub Pages

1. Commit and push to `main`.
2. In your GitHub repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) will automatically build and publish `dist/` on every push to `main`.

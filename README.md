# Nadeesha Nawagaththegama — Portfolio

Personal portfolio for [nadeeshadileen.github.io](https://nadeeshadileen.github.io), built with Next.js (App Router), TypeScript, Tailwind CSS, and a lazy-loaded Three.js (`@react-three/fiber`) hero depicting a stylised Anuradhapura horizon.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Before `dev` and `build`, `npm run prepare:content` automatically runs:
- `scripts/fetch-medium.mjs` — fetches `https://medium.com/feed/@nadeeshadileen` and merges it with the fallback list in `content/writing.ts` (never fails the build if Medium is unreachable).
- `scripts/check-assets.mjs` — checks `public/` for optional media assets (`photo.jpg`, `photo-cutout.png`, `hero-fallback.jpg`, `cv.pdf`, and `public/projects/*`).

## Production static build

```bash
npm run typecheck
npm run build
```

`npm run build` outputs the static site to `out/`.

## Editing content

All portfolio data lives in typed files under `content/` so you can update text, links, and projects without editing UI components:

- `content/profile.ts` — Name, headline, bio, email, social links, languages, interests
- `content/skills.ts` — Grouped technical skills
- `content/experience.ts` — Work timeline, lecturing, education, certifications
- `content/projects.ts` — Featured projects (with conditional case-study sections and architecture diagram nodes), earlier work list, and 3D map coordinates/tags
- `content/writing.ts` — Medium series metadata and fallback article list
- `content/repos.ts` — Public GitHub repositories to showcase (currently includes `airport-ride-ai` as an example layout)

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml` and `public/.nojekyll`.

1. Push the repository to `main` on `github.com/nadeeshaDileen/nadeeshaDileen.github.io`.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Each push to `main` builds `out/` and deploys it to `https://nadeeshadileen.github.io`.

## TODO for Nadeesha

- [ ] Add `public/photo.jpg` (landscape, at least 2000px wide, EXIF location metadata removed) for the 3D window frame.
- [ ] Optional: add `public/photo-cutout.png` (transparent background) for the layered foreground depth parallax.
- [ ] Add `public/hero-fallback.jpg` (static render from the 3D scene) for browsers without WebGL.
- [ ] Add `public/cv.pdf` (public CV with phone number and referee details removed). The CV download buttons remain hidden until this file exists.
- [ ] Add real project screenshots under `public/projects/` (named `<project-slug>.png` or `.jpg`, or linked via `screenshot` in `content/projects.ts`).
- [ ] Review `content/repos.ts` and add any public repositories you would like featured alongside `airport-ride-ai`.
- [ ] Review `content/projects.ts` and optionally fill in `problem` (for Musicbuff, QR Flash, DreamMeets) or `keyDecisions` (for DreamMeets) if you want those sections rendered on their detail pages.

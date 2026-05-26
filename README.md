# Holy Mood Bible — Marketing Site

Static marketing site for the Holy Mood Bible iOS app. Includes the Privacy Policy and Support pages required for App Store Connect.

- **Live**: https://chathushkarodrigo.github.io/HolyMoodBible/
- **Privacy Policy URL** (for App Store Connect): https://chathushkarodrigo.github.io/HolyMoodBible/privacy/
- **Support URL** (for App Store Connect): https://chathushkarodrigo.github.io/HolyMoodBible/support/

## Stack

- Next.js 14 (App Router) with static export (`output: "export"`)
- TypeScript + Tailwind CSS
- Framer Motion for the animations
- reactbits.dev-style components built inline (Aurora, SplitText, ShinyText, SpotlightCard, ScrollReveal, Magnet)

## Local development

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build

```bash
npm run build        # outputs to ./out
```

## Deploy

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds the static site and publishes it to GitHub Pages.

After the first deploy, enable Pages in **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## basePath

The site is served from `/HolyMoodBible/` on GitHub Pages, so `next.config.mjs` sets `basePath` and `assetPrefix` to `/HolyMoodBible` in production. Local dev runs at root.

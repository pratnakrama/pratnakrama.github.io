# ট্যাকা এক্সচেঞ্জ (`tekaxchg`)

A Bangladesh-focused calculator that estimates the BDT cost of a foreign-currency card
payment, shows every fee and tax line separately, and marks what it doesn't know.

> **Status: development demo.** The site runs on clearly labelled **fixture data**
> (`fixtures/demo/snapshot.json`). No bank rate or fee in it is real. Real source
> collection (brief Phase 0 / 3) has not started yet.

## Quick start

Requires Node 22.23+ (tested on Node 26.13, npm 11.20, Windows 11).

```powershell
npm install          # installs root + web/ dependencies
npm run dev          # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with fixture data |
| `npm run build` | Static build into `web/dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run typecheck` | `astro check` (TypeScript + Astro) |
| `npm test` | Calculation, parsing, comparison and snapshot tests (Vitest) |

## Layout

```
web/                 Astro site (React islands for the calculator and tools)
  src/domain/        Pure calculation engine, number parsing, freshness, validation
  src/islands/       Interactive React components
  src/views/         Page bodies (one per page, rendered in bn and en)
  src/pages/         Route files: / (Bangla) and /en/ (English)
  src/i18n/          Message catalog
fixtures/demo/       Synthetic snapshot used by the dev and demo builds
docs/                Plan and decisions
.github/workflows/   CI and GitHub Pages deployment
```

## Data modes

- `PUBLIC_DATA_MODE=fixture` (default): uses `fixtures/demo/snapshot.json`. Every page shows a
  demo banner and is `noindex`.
- `PUBLIC_DATA_MODE=verified`: requires `data/manifests/latest.json`. The build fails if that
  file is missing, fails validation, or contains any fixture record.

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`. `.github/workflows/deploy.yml` type-checks, tests, builds with the correct
   base path, and deploys. The site appears at `https://<user>.github.io/tekaxchg/`.

Free GitHub Pages needs a public repository (or a paid plan for private ones).

## Contact

synagogueofsodom@gmail.com

# ট্যাকা এক্সচেঞ্জ (`tekaxchg`)

A Bangladesh-focused calculator that estimates the BDT cost of a foreign-currency card
payment, shows every fee and tax line separately, and marks what it doesn't know.

> **Status: first real data.** The deployed site uses published rates collected from six
> banks — EBL, City Bank, BRAC Bank, MTB, Prime Bank and UCB (`data/manifests/latest.json`) —
> and hand-reviewed fee rules (`config/fee-rules.json`). Coverage: USD purchases on one debit
> card per bank; MTB and Prime debit cards are listed but not calculated because neither
> bank publishes a debit card rate. See
> `docs/source-audit.md` for what each number rests on and what is still open.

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
ingestion/           Python collector (python -m tekax collect) and its tests
config/              Banks, card profiles and hand-reviewed fee rules
data/manifests/      latest.json: the verified snapshot the site is built from
fixtures/demo/       Synthetic snapshot used by the default dev build
docs/                Plan, decisions, source audit
.github/workflows/   CI and GitHub Pages deployment
```

## Data modes

- `PUBLIC_DATA_MODE=fixture` (default): uses `fixtures/demo/snapshot.json`. Every page shows a
  demo banner and is `noindex`.
- `PUBLIC_DATA_MODE=verified`: requires `data/manifests/latest.json`. The build fails if that
  file is missing, fails validation, or contains any fixture record.

To preview real data locally: `npm --prefix web run build` with `PUBLIC_DATA_MODE=verified`
set, then `npm run preview`.

## Collecting rates

Requires Python 3.11+.

```powershell
python -m venv .venv
.venv\Scripts\pip install -r ingestion\requirements.txt
cd ingestion
..\.venv\Scripts\python -m pytest -q          # parser tests on saved bank documents
..\.venv\Scripts\python -m tekax collect      # fetch, validate, write data/manifests/latest.json
```

- Each bank's document is fetched (only from an allow-list of bank hosts), parsed, and checked
  (date, plausible range, sell ≥ buy, card rate near BC selling). A document that fails is
  `parse_failed` or `quarantined` and its numbers are not published.
- If a bank fails, its last good values are kept with their original date and the site shows
  them as stale. The command exits with code 2 so the scheduled job is flagged.
- Fetched documents are kept in `work/raw/` (git-ignored; uploaded as a workflow artifact in CI).
- Fee rules are **not** collected automatically. When a bank changes its schedule of charges,
  edit `config/fee-rules.json`, bump `version`, and update `reviewedAt`/`nextReviewDueAt`.

### Bank logos

Logos in `web/public/logos/` are white versions made from each bank's own logo file, so they
sit on the dark UI without a box. To redo one:

```powershell
.venv\Scripts\python scripts\whiten_logo.py <downloaded-logo.png|svg> web\public\logos\<bank>.png|svg
```

PNG: dark/coloured pixels become white with their strength kept as transparency; light
backgrounds drop out. SVG: rebuilt as a white shape with a mask, so white parts of the
original become holes. Start from the colour logo, not an already-white one.

`.github/workflows/collect.yml` runs the collector at 11:17 and 15:17 Dhaka time, Sunday to
Thursday, commits the snapshot, and dispatches a deploy.

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`. `.github/workflows/deploy.yml` type-checks, tests, builds with the correct
   base path and `PUBLIC_DATA_MODE=verified`, and deploys. This repository is a user site, so
   it is served at `https://kalrekha.github.io/`.

Free GitHub Pages needs a public repository (or a paid plan for private ones).

## Contact

synagogueofsodom@gmail.com

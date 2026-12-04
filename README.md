# ট্যাকা এক্সচেঞ্জ (`tekaxchg`)

A Bangladesh-focused calculator that estimates the BDT cost of a foreign-currency card
payment, shows every fee and tax line separately, and marks what it doesn't know.

> **Status: first real data.** The deployed site uses published rates collected from six
> banks — EBL, City Bank, BRAC Bank, MTB, Prime Bank and UCB (`data/manifests/latest.json`) —
> and hand-reviewed fee rules (`config/fee-rules.json`). Coverage: USD purchases on one debit
> card per bank. Neither MTB nor Prime publishes a debit card rate: MTB is calculated with its
> BC selling rate, labelled as an assumption and never ranked; Prime is listed but not
> calculated. See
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
data/history/        rates.csv: every sheet's rates by date (append-only), charted on bank pages
fixtures/demo/       Synthetic snapshot used by the default dev build
docs/                Plan, decisions, source audit, operations runbook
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
..\.venv\Scripts\python -m tekax refresh      # re-read config/ into the snapshot, keep collected rates (no fetching)
..\.venv\Scripts\python -m tekax manual ...   # publish USD rates typed in from a bank's document
..\.venv\Scripts\python -m tekax backfill     # add past City and Prime sheets to the history
```

- Each bank's document is fetched (only from an allow-list of bank hosts), parsed, and checked
  (date, plausible range, sell ≥ buy, card rate near BC selling). A document that fails is
  `parse_failed` or `quarantined` and its numbers are not published.
- If a bank fails, its last good values are kept with their original date and the site shows
  them as stale. The command exits with code 2 so the scheduled job is flagged.
- Fetched documents are kept in `work/raw/` (git-ignored; uploaded as a workflow artifact in CI).
- Every run also appends to `data/history/rates.csv` (one row per sheet date, bank, currency
  and rate type; a revised sheet replaces its day, nothing is deleted).
- What to do when a bank fails, manual entries, and undoing a bad publish:
  [`docs/operations.md`](docs/operations.md).
- Fee rules are **not** collected automatically. When a bank changes its schedule of charges,
  edit `config/fee-rules.json`, bump `version`, and update `reviewedAt`/`nextReviewDueAt`.

### Logos

`web/public/logos/` holds white, symbol-only SVGs of each bank's mark (no wordmark or
tagline), plus the card network logos (`net-*.svg`). They were made once by hand, not by a
build step:

| File | Made from |
| --- | --- |
| `ebl.svg` | Wikimedia Commons, "Logo of Eastern Bank (Bangladesh).svg" (symbol only) |
| `city.svg` | City Bank app icon supplied by the project owner (the white kite) |
| `brac.svg` | `bracbank.com/logo.svg`, symbol square redrawn as a white mask from its own paths |
| `mtb.svg` | `mutualtrustbank.com` og:image `mtb-logo.png` (symbol only) |
| `prime.svg` | `primebank.com.bd` header logo `new-logo-en.png` (symbol only) |
| `ucb.svg` | `ucb.com.bd` app icon `android-icon-192x192.png` |
| `net-visa.svg` | Wikimedia Commons, "Visa Inc. logo (2021–present).svg", recoloured white |
| `net-mastercard.svg` | Wikimedia Commons, "Mastercard 2019 logo.svg" |
| `net-amex.svg` | Short "AM EX" box logo supplied by the project owner, traced |

Raster sources were cut to the symbol, turned into a black-and-white mask, traced with
potrace and cleaned with svgo. To replace one, keep it a single white fill on a
transparent background with a tight `viewBox`.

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

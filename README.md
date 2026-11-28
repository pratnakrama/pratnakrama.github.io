# Pratnakrama (প্রত্নক্রম) — Factual Chronicling & Calendar-Date Engine

> **"প্রত্নক্রম" (Pratnakrama, also romanized Protnokrom)** is a bespoke, bilingual (English/Bengali) gazette-style chronological register of Bengal and Bangladesh from prehistoric archaeological horizons to contemporary history.

---

## Architectural Directive: The "Gazette-Style" Historiographical Engine

### 1. Strict Anti-Editorial Policy (Zero Adjectives, No Value Judgments)
- **Zero Rhetorical / Nationalist Spin:** Eliminates decorative, hyperbolic, and emotionally steering adjectives (e.g., *ঐতিহাসিক, রক্তাক্ত, চরম ঔদাসীন্য, প্রলয়ঙ্করী, ম্যাগনা কার্টা, বর্বর, ষড়যন্ত্র*).
- **Dry Telegraphic Register:** States solely *who, what, where, numbers cited in official records, and legal/statutory outcomes*.
- **Neutral Primary Evidence Only:** Grounded strictly in:
  - Official Gazettes & Government Orders (GOs)
  - Parliamentary & Legislative Assembly Hansards and Bills
  - Epigraphic copper-plates, coin inscriptions, and radiocarbon strata dates
  - Ceasefires, treaties, and verified judicial rulings
- **Multi-Perspective Contested Facts:** When body counts, turnout, or casualties are disputed between entities, the raw figures and their contesting sources are cited side-by-side: e.g., `Official estimate: X (Source A); Independent UN estimate: Y (Source B)`.

---

## Content Pipeline

Records live as bilingual YAML in [`content/`](content/README.md): one file per
event, one per primary source, plus epoch bands, domains and the editorial
vocabulary. `npm run content:build` validates every file (schema, calendar-valid
dates, cross-references, contiguous epochs), runs the editorial linter, and
writes `src/data/generated/content.json` for the app.

The linter enforces the policy above in code:

- **Banned evaluative terms** (English and Bengali) fail the build.
- **Length limits**: headlines over 8 words or records over 3 sentences are flagged.
- **EN/BN parity**: figures that appear in only one language, or a Bengali record much
  shorter than the English, are flagged for review. Bengali numerals and Indian-system
  units (হাজার, লক্ষ, কোটি) are normalised before comparison.
- **Sourcing**: every event cites at least one registered source; disputed figures need
  two or more. Sources carry a `verified` flag that is set only after checking against
  the holding repository.

See the [content guide](content/README.md) for the file format and every rule.

**Contributing:** corrections and proposals go through GitHub issue forms (linked from every record and source page); editors can use the browser editor at `/admin/`, where every save becomes a reviewed pull request. See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Reading Features

- **Simple view** (`/en/`, `/bn/`, the home page): every record in date order under epoch headings; tap a headline to read the short record. Plain HTML, no JavaScript needed.
- **Ledger** (`/{en,bn}/ledger/`): dense chronological table with epoch rail, domain filter and inline search. All rows are rendered into the HTML, so it reads without JavaScript; off-screen rows are skipped by `content-visibility`.
- **Timeline** (`/{en,bn}/timeline/`): records in domain lanes on a deep-time axis. Each epoch has its own scale (break marks show where it changes), ranges are bars, approximate dates are hollow or dashed. Zoom with the buttons or Ctrl + scroll; a mini-map shows the whole span. Rendered as SVG with real links, so it works without JavaScript too.
- **Parallel text** on record pages: an EN | বাং toggle shows every text beside its translation, which also makes divergence between the two versions visible. The choice is remembered.
- **Jump to… (Ctrl/⌘ K)** on every page: records, epochs and domains in either language; type a year (Arabic or Bengali digits) for the nearest records; switch language or theme.
- **On this day** on the home page: records sharing today's date, or the next anniversary.
- **Keyboard** on the ledger: `/` search, `L` language, `T` theme, `Esc` close.

---

## Look and type

Pratnakrama is a sister site of [প্রত্নকোষ (Pratnakoṣa)](https://pratna.vercel.app/) and shares its look: the mark 古, the favicon and app icons (`public/`), the cream-and-maroon palette (rose accent in dark mode), the thin top bar, and its text typefaces. Headings keep this site's own display faces. The mark's geometry is in `src/lib/mark.ts`, copied from প্রত্নকোষ's `src/components/brand/marks.ts`; change both together. The theme is light unless the reader picks dark.

| Role | Face | Files |
|---|---|---|
| Bengali headings, the name প্রত্নক্রম | Shokuntola (400 only; bold is never synthesised) | `fonts/` → woff2 subset |
| English headings | Instrument Serif | Fontsource (self-hosted) |
| Bengali text | Tiro Bangla (400 only), as on প্রত্নকোষ | Fontsource (self-hosted) |
| English text, record headlines | Newsreader (400, 500, 600, italic), as on প্রত্নকোষ | Fontsource (self-hosted) |
| Dates and short metadata | JetBrains Mono, as on প্রত্নকোষ | Fontsource (self-hosted) |

No sans-serif face is used anywhere. `npm run fonts:build` writes the Bengali subsets to `src/assets/fonts/` from the source files in `fonts/`. The Purno subsets there are no longer loaded.

---

## Site Structure

Static site built with [Astro](https://astro.build) and deployed to GitHub Pages.
The interactive ledger is a React island; every other page is plain HTML.

| URL | Page |
|---|---|
| `/` | Sends readers to `/en/` or `/bn/` (saved preference, then browser language), and to the ledger if that was the last view opened |
| `/{en,bn}/` | Home: simple view, every record grouped by epoch (works without JavaScript) |
| `/{en,bn}/ledger/` | Detailed ledger (interactive, filterable) |
| `/{en,bn}/records/` | Old address of the simple view; redirects home |
| `/{en,bn}/event/{id}/` | Record page: text, excerpt, outcomes, contested figures, sources, citation |
| `/{en,bn}/epoch/{id}/`, `/domain/{id}/`, `/tag/{tag}/` | Records by epoch, domain, tag |
| `/{en,bn}/source/{id}/` | Source entry with verification status and the records that cite it |
| `/{en,bn}/timeline/` | Chart: deep-time timeline |
| `/{en,bn}/search/` | Full-text search ([Pagefind](https://pagefind.app), built at deploy time, per language) |
| `/api/v1/` | Open data: `events.json`, `events/{id}.json`, `events.csv`, `sources.json`, `epochs.json` |
| `/admin/` | Content editor (Sveltia CMS, self-hosted; edits become pull requests) |

Every page has `hreflang` links to its other-language twin, a canonical URL, and
JSON-LD structured data on record pages. Record pages have a 1200×630 social preview
image (`/og/en/{id}.png`, rendered at build time with resvg, drawn like প্রত্নকোষ's cards: Instrument Serif headline, Newsreader text, the mark on the right). Previews are English only:
resvg mis-shapes Bengali with the site's fonts, so Bengali pages reuse the English image. `sitemap-index.xml` and `robots.txt` are
generated on build.

```
content/          records (YAML), see content/README.md
scripts/          content compiler CLI
src/pages/        routes (Astro)
src/layouts/      page shell, theme boot script, SEO tags
src/components/   React ledger island + site/ Astro components
src/lib/          content pipeline, i18n strings, registry, API helpers
src/styles/       global CSS and self-hosted fonts
```

---

## Running Locally

Requires Node.js 22.23 or newer.

```bash
npm install
npm run dev              # builds content, then starts the dev server (search needs a build)
npm run build            # builds content, the static site in dist/, and the search index
npm run preview          # serves dist/
npm test                 # content pipeline tests
npm run typecheck        # astro check
npm run content:report   # writes reports/content-report.md
```

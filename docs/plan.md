# ট্যাকা এক্সচেঞ্জ — Build plan and design direction

Source brief: `tekaxchg-project-initiator.md` v1.2 (1 Dec 2026).
Status: decisions in section 6 resolved on 4 Dec 2026 (see `docs/decisions.md`).

---

## 1. Design direction: flat, dark, Wise-inspired

Revised 4 Dec 2026 at the owner's request (replaces the earlier light "bank slip" direction).

- **Dark only.** No light mode. Near-black warm background (`#0E0C0C`), surfaces step up in
  lightness (`#181414`, `#221C1B`, `#2C2524`) instead of using borders or shadows.
- **Accent `#4B0101`** as a filled colour: the result panel, selected options, primary
  buttons, the brand mark. Text on it is `#FFE7E2`. For links, focus rings and icons on the
  dark background a light tint of the same hue (`#F3ABA1`) is used, because `#4B0101` itself
  is unreadable as text there.
- **Flat.** No gradients, shadows, blur or glow. Hierarchy comes from surface steps, size and weight.
- **Wise-like shapes and type.** Pill buttons and chips, large rounded cards (20px), heavy
  headings (Anek Bangla 800), big bold amounts in the inputs and the result.
- **Breakdown as arithmetic.** Each line of the result has a round operator (`×`, `+`, `?`,
  `=`) on a vertical rail, so the calculation reads top to bottom like a sum.
- **Status always in words + icon**, never colour alone: green (lowest, verified),
  amber (assumption, partial, unknown), red (stale, failed).
- **Demo data** is labelled by a site-wide banner and an accent "নমুনা / DEMO" pill on every
  result and rate table.
- One font: Anek Bangla (variable, OFL), self-hosted.

## 2. Technical stack (proposed)

| Concern | Choice | Note |
| --- | --- | --- |
| Site framework | **Astro** (static output) + React islands | Deviation from brief's "React + Vite SPA" — see section 6 |
| UI islands | React + TypeScript (calculator, comparison, tools) | |
| Styling | Plain CSS with tokens | No Tailwind; keeps the look deliberate |
| Money math | `big.js` (≈6 KB, explicit rounding modes) | |
| Schemas | JSON Schema + `ajv` (TS) / `jsonschema` (Python) | Shared contracts in `schemas/` |
| i18n | Message catalogs (`bn.json`, `en.json`), ICU-style | Bangla at `/`, English at `/en/` |
| Charts | Lightweight (uPlot or hand SVG), lazy-loaded | Only on history views |
| Tests | Vitest (domain), Playwright (E2E), pytest (ingestion) | |
| Ingestion | Python 3.11+; standard library `urllib`/`html.parser`, `pdfplumber` | Built 4 Dec 2026 (`ingestion/`) |
| CI / schedule | GitHub Actions | |
| Hosting | GitHub Pages (`kalrekha.github.io`) | Owner decision |

---

## 3. Phased build

### Phase 0 — Recon and source audit
- Init repo, README, `docs/decisions.md`, `docs/source-audit.md`.
- Recheck EBL (explicit card-payment rate, likely first real adapter), City Bank (owner's own card,
  FAQ + fee PDF), BRAC Bank; Prime as fallback. Record URL, format, date field, CI reachability.
- Output: supported-scope definition and list of open fee/tax questions.

### Phase 1 — Foundation + vertical slice (fixture mode)
- Astro scaffold, design tokens, fonts, header/footer, bn/en routing, 404.
- `domain/calculation`: pure engine (inputs → line items, subtotal, total|partial, warnings, evidence IDs).
- Regression fixtures: USD 100 @126 (12,889.80 / 12,852.00), Hostinger 155.88 (19,640.88 / 22,587.01),
  JPY per-100 normalization, Bangla digit parsing, zero vs blank.
- Homepage calculator with all states (empty, loading, partial, stale, unsupported, custom, error).
- Result slip, copy-as-text, demo stamp.
- First real source adapter (EBL) + one evidence-backed card profile if verifiable.

### Phase 2 — Core pages and coverage
- `/rates/`, `/banks/`, `/banks/{slug}/`, `/methodology/`, `/sources/`, `/status/`, `/about/`, `/privacy/`.
- Adapters for 3 banks; comparison with equivalence and winner-exclusion rules.
- Minimal history (line chart + table alternative), honest "tracking since" date.
- `/guides/atm-conversion/` with interactive fictional ATM screens.
- `/tools/actual-charge/` (needs no bank data — quick win).

### Phase 3 — Operations
- Snapshot + manifest publication, quarantine, manual import/correction, rollback CLI.
- `collect.yml` (cron `17 5,9 * * 0-4`), `ci.yml`, deploy workflow.
- `docs/operations.md` runbook.

### Phase 4 — Release gate and handoff
- Run section 16.5 gate, accessibility pass (keyboard, screen reader, 320px width), perf budget.
- Deploy when authorized.

### Phase 5 — Expansion (section 23 order)
- Checkout-currency, subscription budget, refund check, then precise ATM/DCC calculator, etc.

---

## 4. Repository layout

Follows brief section 12, with `web/` as the Astro app:

```
web/src/{pages,layouts,components,islands,domain,i18n,styles,content}
ingestion/  config/  data/  fixtures/  schemas/  docs/  .github/workflows/
```

---

## 5. Suggested improvements over the brief

1. **Astro instead of a Vite SPA.** The brief requires real HTML per route, bn/en mirrors, SEO,
   and a small JS budget. Astro gives all of that natively (still Vite + TS + React underneath);
   a Vite SPA would need a custom prerender step.
2. **Bangla digits + lakh grouping** in the Bangla UI. Feels native; the brief only requires
   accepting Bangla digits as input.
3. **Bank-slip result** with tabular monospace numbers: a distinctive, on-purpose identity rather
   than a generic card.
4. **Demo rubber stamp** for fixture data instead of a small banner people ignore.
5. **Ship the actual-charge checker early, alongside the calculator.** It needs no bank data, and
   once the owner pays the Hostinger renewal, their real debit becomes a personal sanity check
   for the City Bank profile (kept separate from official data).
6. **EBL as first real adapter** because it publishes an explicit card-payment rate; City Bank's
   card formula needs more evidence (VAT/MCC question) and may launch as partial.
7. **Inline glossary** for banking terms so users never need to know what "BC Selling" means.
8. **Relative + absolute freshness** ("৩ ঘণ্টা আগে যাচাই · ৪ ডিসেম্বর ২০২৬, ১১:১৭").
9. **Printable slip** (print stylesheet) — people screenshot/print these for spouses, accountants.
10. **Dark mode from the token layer** at no extra cost.

## 6. Decisions needed from the owner

| # | Decision | Default if no answer |
| --- | --- | --- |
| 1 | Astro (recommended) vs. plain React + Vite SPA | Astro |
| 2 | Host: Cloudflare Pages vs. GitHub Pages vs. existing host | Prepare both, deploy none |
| 3 | Public contact/correction channel (email or GitHub issues) | Show none |
| 4 | Domain / English transliteration | Keep `tekaxchg` |

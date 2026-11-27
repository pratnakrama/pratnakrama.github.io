# Content guide

Every record in the register is a YAML file in this folder. The site never
reads these files directly. `npm run content:build` validates them, runs
the editorial linter, and writes `src/data/generated/content.json`, which the app
imports. `npm run dev` and `npm run build` run this step automatically.

```
content/
  domains.yaml              thematic domains (filter + badge labels)
  epochs.yaml               contiguous epoch bands
  events/<id>.yaml          one file per event; file name = id
  sources/<id>.yaml         one file per primary source; file name = id
  style/banned-terms.yaml   evaluative vocabulary the linter rejects
```

You can also edit records and sources in the browser editor at `/admin/`; it writes
these same files. See [CONTRIBUTING.md](../CONTRIBUTING.md).

## Adding an event

1. Create or reuse a **source** in `sources/` (see below).
2. Create `events/<id>.yaml`. Ids are lowercase kebab-case and never change
   once published; they will become URLs.
3. Run `npm run content:check` and fix every error.

```yaml
id: surrender-dec-16-1971
date:
  start: { year: 1971, month: 12, day: 16 }
  # end: { year: 1971, month: 12, day: 17 }   # optional, for ranges
  # approx: true                              # for estimates ("c.", radiocarbon, regnal)
  display:
    en: 16 December 1971
    bn: ১৬ ডিসেম্বর ১৯৭১
domain: conflict_society          # an id from domains.yaml
tags: [instrument-of-surrender, liberation-war]
headline:                         # ≤ 8 words, who did what
  en: Pakistan Eastern Command signs Instrument of Surrender
  bn: ঢাকায় পাকিস্তান ইস্টার্ন কমান্ডের আনুষ্ঠানিক আত্মসমর্পণ
record:                           # ≤ 3 sentences: actors, actions, places, figures, outcomes
  en: ...
  bn: ...
sources: [instrument-of-surrender-1971]   # first = primary source
sourceLine:                       # optional short reference; defaults to the source title
  en: Instrument of Surrender, Dacca, 16 December 1971
  bn: আত্মসমর্পণ দলিল, ঢাকা, ১৬ ডিসেম্বর ১৯৭১
excerpt:                          # optional verbatim text from the source (exempt from style lint)
  text: { en: ..., bn: ... }
  language: { en: ..., bn: ... }
outcomes:                         # optional institutional consequences, same count in both languages
  en: [...]
  bn: [...]
disputed:                         # optional contested figures, ≥ 2 distinct sources
  metric: { en: Estimated mortality, bn: আনুমানিক প্রাণহানি }
  claims:
    - source: { en: ..., bn: ... }
      figure: { en: ..., bn: ... }
```

### Dates

- Years use historical numbering: `-450` is 450 BCE, and there is no year `0`.
- Month and day are optional and are checked against the calendar (29
  February only in leap years). They are not allowed for BCE dates.
- Ranges use `end`. The event is placed in the timeline by `start`.
- `display` is what readers see. Keep it consistent with `start`/`end`.

## Adding a source

```yaml
id: instrument-of-surrender-1971
kind: instrument      # constitution | statute | gazette | proceedings | executive-order |
                      # military-order | instrument | judgment | report | census | speech |
                      # broadcast | press | chronicle | epigraph | numismatic | excavation |
                      # archive-record | other
title: { en: ..., bn: ... }
authority: { en: ..., bn: ... }     # optional: signatory / issuing body / author
repository: { en: ..., bn: ... }    # optional: where the original is held
catalogNumber: BNM-MIL/1971-DEC-16  # optional, one canonical form (not transliterated)
url: https://...                    # optional digitised copy
citation: { en: ..., bn: ... }      # optional Chicago-style citation
verified: false
# verificationNote: Checked against the museum accession register, 2026-12.
```

**Set `verified: true` only after someone has checked the title, catalog number
and repository against the holding institution or a published edition.**
Write who checked it and how in `verificationNote`. All sources migrated from the
original dataset start as unverified.

One source file should describe one document. If a title names two documents
joined with a semicolon, split them into two sources and list both on the event.

## What the linter checks

Errors (block the build and deploy):

| Rule | Meaning |
|---|---|
| `schema`, `yaml` | Missing or misspelt fields, bad types, invalid dates |
| `filename` | `id` must equal the file name |
| `duplicate-id`, `unknown-domain`, `unknown-source` | Broken or ambiguous references |
| `epoch-contiguity`, `outside-epochs` | Epoch bands must tile the timeline with no gaps; every event must fall inside one |
| `banned-term` | An evaluative word from `style/banned-terms.yaml` appears in a headline, record, outcome or metric |
| `disputed-sources` | Disputed figures need at least two distinct sources |

Warnings (shown in the report and in CI, do not block):

| Rule | Meaning |
|---|---|
| `headline-length` | Headline over 8 words |
| `record-length` | Record over 3 sentences |
| `parity-numbers` | A figure (≥ 100, incl. years) appears in one language but not the other |
| `parity-length` | The Bengali record is much shorter or longer than the English one |
| `parity-outcomes` | Different number of outcomes per language |
| `unused-source`, `insecure-url` | Housekeeping |

Notes: `unverified-source`, `composite-source`, `parity-sentences`.

Proper names that contain a banned word (e.g. *Agartala Conspiracy Case*) go
in the `allow` list of `style/banned-terms.yaml`.

## Commands

```bash
npm run content:check     # validate + lint, no output file
npm run content:report    # also write reports/content-report.md
npm run content:build     # validate + lint + write src/data/generated/content.json
npm test                  # unit tests + whole-content integration test
```

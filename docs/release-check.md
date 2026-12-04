# Release check — 4 Dec 2026

Against the brief's sections 16.3, 16.4 and 16.5. Tested on a local `astro preview` of the
verified build (the same build the deploy workflow makes) in the Claude desktop browser
(Chromium), plus the live site at https://tekaxchg.github.io/ for routing.

## Measurements

| Check | Result |
| --- | --- |
| Home page JavaScript, gzip | ≈ 87 KB (React client 65.6, messages 9.3, calculator 6.7 + 5.4). Target ≤ 250 KB. |
| Fonts | Anek Bangla, Bengali subset 156 KB + Latin 43 KB (woff2), self-hosted. Full Bengali coverage kept. |
| Home page HTML, gzip | 13.8 KB (115.7 KB raw: the snapshot is embedded for the calculator). |
| History on the home page | None loaded; history is only on bank pages and is static SVG + a small script. |
| History chart | Checked on City (card rate, 123 sheets), Prime (BC selling, 28 sheets), UCB/MTB (one date → note instead of chart), Bangla and English. Phones (≤ 520 px) get a narrower chart so axis labels stay full size; no overflow at 320 px. Tooltip follows pointer and keyboard. |
| Horizontal overflow at 320 px | None on any of the 33 pages (Bangla and English, including 404). |
| One `h1` per page, `lang` set, images with `alt` | All pages pass. Logos are decorative (`alt=""`) next to the bank's name. |
| Keyboard | Tab reaches each group; arrow keys move within bank, network and card type; focus ring visible on tiles and chips. History chart: focusable, ←/→/Home/End move between dates. |
| Text contrast (dark surfaces) | Body and secondary text ≥ 7:1; muted text ≥ 4.5:1 on cards. Tile/chip notes moved to the secondary ink (was 4.0:1 on hover). |
| Amount leaves the browser? | No. Typing an amount makes no request containing it and doesn't change the URL. |
| Direct routes on the host | `/`, `/en/`, `/banks/city-bank/`, `/en/banks/ucb/`, `/words/`, `/rates/`, `/status/`, `/tools/actual-charge/` → 200; unknown path → 404 page. |

## Release gate (16.5)

| Item | Status |
| --- | --- |
| Supported profiles have verified rate semantics and fee/tax treatment | Met for USD on EBL Visa/Mastercard debit, City Mastercard debit, BRAC Visa/Mastercard debit, UCB Visa debit. VAT on the whole payment stays the user's choice where the bank doesn't document it. MTB Visa debit is calculated on an assumed rate (BC selling) and labelled as such; it is not counted as verified. |
| Every displayed observation has a source, date and evidence | Met (sources page, bank pages). |
| Unknown material charges prevent a verified all-in claim | Met: unknown VAT gives two conditional totals, never one "verified" total. |
| Stale/failure behaviour per bank | Met in tests (carry-forward with the original date). |
| Arithmetic and parser fixtures | Met: 29 web tests, 45 parser/collector/history tests. |
| History is real data only | Met: shown only in verified builds; backfilled sheets passed the same checks (one Prime sheet refused and left out). |
| No unlabeled fixture data in production | Met: the verified build refuses fixture records. |
| No credentials or visitor financial data leave the browser | Met (see above). |
| Public routes work on the host | Met. |
| Bangla typography, layout, keyboard, announcements | Inspected; the result has a polite live region. |
| Full collect → validate → persist → build → deploy path | **Not yet exercised in GitHub Actions.** The collector has only run locally. |
| Coverage limits described | Met (bank pages, methodology, source audit). |

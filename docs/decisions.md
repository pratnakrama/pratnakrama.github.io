# Decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-04 | Astro (static) + React islands instead of a Vite SPA | Real HTML per route in bn and en, no host rewrites, small JS. Owner approved. |
| 2026-12-04 | Host on GitHub Pages | Owner's choice. Static output with base path from `actions/configure-pages`. |
| 2026-12-04 | Public contact: synagogueofsodom@gmail.com | Owner supplied. |
| 2026-12-04 | Keep `tekaxchg` as the project identifier; no English transliteration of the brand | Owner's choice. The Bangla wordmark is shown on both language versions. |
| 2026-12-04 | Dark-only, flat UI inspired by Wise; accent `#4B0101` | Owner's direction. `#4B0101` is used for filled surfaces (result panel, selected options, primary buttons); a light tint (`#F3ABA1`) of the same hue is used for links and focus because `#4B0101` text fails contrast on a dark background. |
| 2026-12-04 | One font: Anek Bangla (variable, OFL), self-hosted via Fontsource | Covers Bangla and Latin, heavy weights for headings, no third-party font requests. |
| 2026-12-04 | `big.js` for money arithmetic | Small, explicit rounding modes; no floats. |
| 2026-12-04 | Rates/fees are a build-time snapshot; freshness is evaluated in the browser | Visitor calculations never hit a server, and a stopped pipeline still shows as stale. |
| 2026-12-04 | Comparison ignores the user's custom rate/fee | Custom values apply to the selected card only and can't win a ranking (brief 5.6). |
| 2026-12-04 | Transaction VAT on a custom route uses an illustrative 15 % labelled as the user's assumption | There is no rule to read a fraction from; it is never shown as verified. |
| 2026-12-04 | First real sources: EBL rate widget (HTML), City Bank and BRAC Bank daily rate sheets (text PDFs) | All three publish an explicit card rate; audit in `docs/source-audit.md`. |
| 2026-12-04 | Collector uses the Python standard library (`urllib`, `html.parser`) plus `pdfplumber` | No compiled dependencies; `uv`, `httpx` and `selectolax` from the plan weren't needed. |
| 2026-12-04 | Fetching is limited to an allow-list of bank hosts; parsers reject any change in table headers | Fetched pages are untrusted. A layout change should stop publication, not produce a guess. |
| 2026-12-04 | A failed source keeps its last good values with the original date | The site's freshness check then shows them as stale; nothing silently changes. |
| 2026-12-04 | Fee rules are hand-reviewed config with linked evidence and a review-due date | EBL's card schedule is a scanned image, and fee wording needs judgement. |
| 2026-12-04 | USD markup modelled as 0 % for EBL, City and BRAC debit cards | Each bank states its 3 % factor/markup applies only to non-USD transactions (City: "Free" for USD). |
| 2026-12-04 | Transaction VAT stays the user's choice for all three banks | Only City Bank documents it (by MCC). For EBL and BRAC no source says either way, so it is never assumed to be zero. |
| 2026-12-04 | Credit cards are listed as unsupported | Billing, repayment rate and fees work differently; not researched yet. |
| 2026-12-04 | Comparison differences are taken from totals rounded to 2 dp | The shown difference must equal the difference of the shown totals. |
| 2026-12-04 | Added MTB, Prime Bank and UCB | Owner's request. Audit in `docs/source-audit.md`. |
| 2026-12-04 | MTB and Prime Visa debit listed as unsupported | MTB publishes no card rate; Prime states a card rate (BC selling) only for credit cards. Using BC selling for debit cards would be a guess. |
| 2026-12-04 | UCB debit: 3 % markup on USD too, plus 15 % VAT on the markup | UCB's schedule says "International Transaction" with no non-USD exception, unlike the other five banks. |
| 2026-12-04 | Card-rate check in the collector is per bank | Banks without a card rate (MTB, Prime) can still publish their TT/BC/cash rates. |
| 2026-12-04 | White, self-hosted bank logos | Owner's request; fits the dark UI and keeps the no-third-party-requests rule. Made with `scripts/whiten_logo.py` from each bank's own file. Shown as decoration (`alt=""`) next to the bank's name. |
| 2026-12-04 | Bangla copy in plain modern standard Bangla | Owner's direction. Short sentences, everyday words; an English loanword is kept where it is what people actually say (ডলার, রেট, কার্ড, মার্কআপ, ভ্যাট, পেমেন্ট), and a Bangla word is used where it's natural (মোট খরচ, হিসাব, তারিখ). |
| 2026-12-04 | "অ্যাঁ?" glossary page (`/words/`, English "Huh?") in the header | Owner's request. Explains every banking term the site uses, with examples; content in `web/src/content/words.ts`. |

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
| 2026-12-04 | White, self-hosted, symbol-only SVG bank logos | Owner's request; fits the dark UI and keeps the no-third-party-requests rule. Wordmarks and taglines dropped; sources listed in the README. Shown as decoration (`alt=""`) next to the bank's name. |
| 2026-12-04 | Bangla copy in plain modern standard Bangla | Owner's direction. Short sentences, everyday words; an English loanword is kept where it is what people actually say (ডলার, রেট, কার্ড, মার্কআপ, ভ্যাট, পেমেন্ট), and a Bangla word is used where it's natural (মোট খরচ, হিসাব, তারিখ). |
| 2026-12-04 | "অ্যাঁ?" glossary page (`/words/`, English "Huh?") in the header | Owner's request. Explains every banking term the site uses, with examples; content in `web/src/content/words.ts`. |
| 2026-12-04 | Card choice in three steps (bank → network → debit/credit) instead of a dropdown | Owner's request. Each step only offers cards that exist for the earlier choices; banks with no calculable card say so on their tile. |
| 2026-12-04 | Network logos kept in brand colours except Visa (white) | Visa's blue disappears on the dark background; Mastercard's circles and the Amex box read as they are. |
| 2026-12-04 | Added EBL and BRAC Mastercard debit, using the same rate and fee rules as their Visa debit | EBL's card rate is "All Card Related Payment" and its card schedule isn't network-specific; BRAC's schedule names "VISA/Mastercard". |
| 2026-12-04 | Card notes split into separate conditions, each "info" or "warn" | Warnings that change the cost (e.g. UCB's markup on USD) also show in the result and in copied text; ones about VAT on the whole payment stay with the VAT question so they aren't shown twice. |
| 2026-12-04 | `tekax refresh` rebuilds the snapshot from config/ without fetching | Config edits (cards, fee rules, logos) shouldn't need a fresh request to every bank. |
| 2026-12-04 | Short "AM EX" box logo for American Express | Owner's request; reads at tile size where the full wordmark doesn't. |
| 2026-12-04 | Rate history as an append-only CSV in git (`data/history/rates.csv`) | Plain diffs, no database, survives a stopped pipeline; one row per sheet date, bank, currency and rate type, a revised sheet replaces its day. |
| 2026-12-04 | History is shown only in verified builds | Mixing real history with demo rates would mislead. |
| 2026-12-04 | Bank pages chart the card rate, or BC selling where there is none (MTB, Prime) | The card rate is what the calculator uses; BC selling is the nearest published rate otherwise, and the chart title says which it is. |
| 2026-12-04 | Backfill City and Prime from the past sheets they list; the same parser and checks apply | Their pages list past sheets. UCB, BRAC, EBL and MTB keep only today's, so their history starts on 3 Dec 2026. |
| 2026-12-04 | Manual entry (`tekax manual`) goes through the same checks and is labelled "entered by hand" | A fallback for when a bank blocks GitHub's servers or changes layout, without bypassing validation. |
| 2026-12-04 | Undo a bad publish with `git revert`, not a custom rollback command | Every data update is already a commit; a second mechanism would be one more thing to get wrong. |
| 2026-12-04 | Narrow history chart below 520 px | Scaling the wide chart down to a phone made its labels about 5 px; a second, narrower layout keeps them at full size. |
| 2026-12-04 | MTB debit calculated with BC selling as a labelled assumption (new support level `assumed`) | Owner's call: an estimate is more useful than none. Guarded: the snapshot gate requires a warning on the profile, the result is never "verified", and it can't be ranked lowest. |

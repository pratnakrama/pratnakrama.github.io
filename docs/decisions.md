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

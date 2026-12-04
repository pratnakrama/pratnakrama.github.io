# Source audit — EBL, City Bank, BRAC Bank, MTB, Prime Bank, UCB

Audited 4 Dec 2026 from a residential connection in Bangladesh with `curl` (no browser,
no JavaScript). Every document below was fetched and read by hand before any parser was
written. Values quoted are from the sheets dated 3 Dec 2026.

Scope of the first release: **a USD online purchase (e-commerce / POS) paid with a debit
card linked to a BDT account**. Credit cards, ATM withdrawals and non-USD transactions are
not modelled yet.

## Summary

| Bank | Rate source | Format | Card rate label | USD markup | Transaction VAT | Profile status |
| --- | --- | --- | --- | --- | --- | --- |
| EBL | `ebl.com.bd/forexrate` widget | HTML table (server-rendered) | "All Card Related Payment" | None stated for USD; 3 % only on non-USD | Not stated by the bank | Visa and Mastercard debit supported (tax is the user's choice) |
| City Bank | Daily rate sheet PDF, discovered from `citybankplc.com/exchange-rates` | Text PDF | "Card Settlement Rate — Payment Rate" | "Free" for USD; 3 % + VAT on non-USD | 15 % on some MCCs (bank FAQ) | Supported (tax is the user's choice, with the MCC list) |
| BRAC Bank | Daily rate sheet PDF, linked from the homepage | Text PDF | "Card Settlement Rate\*\*\*" | None for USD; 3 % only on non-USD | Not stated by the bank | Visa and Mastercard debit supported (tax is the user's choice) |
| MTB | Rate tables on the homepage `mutualtrustbank.com` | HTML tables (server-rendered) | None published | None for USD; 3 % only on non-USD | Not stated by the bank | Assumed rate: BC selling stands in, labelled, never ranked |
| Prime Bank | Daily rate sheet PDF, linked from `primebank.com.bd/exchange-rate` | Text PDF | None for debit cards (credit cards: BC selling) | None for USD; 3 % only on non-USD | Not stated by the bank | Unsupported (no debit card rate) |
| UCB | Daily rate sheet PDF, file name built from the date, page `ucb.com.bd/rates/fx-interest-rates/` | Text PDF | "All Card Related Payment — Payment Rate" | 3 % on all international transactions + 15 % VAT on it | Not stated by the bank | Supported (tax is the user's choice) |

All three publish an explicit card rate. None of them states a separate markup on USD
transactions, and all three say in writing that their 3 % foreign currency factor applies
only to non-USD transactions. That is what the zero-markup lines in the fee rules rest on.

## EBL (Eastern Bank PLC)

**Rates.** `https://www.ebl.com.bd/forexrate` (HTTP 200, behind Cloudflare; plain `curl`
with a browser User-Agent works). The raw HTML contains a widget,
`<span class="appslist exchangeratediv">`, with a table:

| Column | USD | Maps to |
| --- | --- | --- |
| T.T Clean Buying | 124.90 | `tt_clean_buy` |
| B.C Selling | 125.90 | `bc_sell` |
| `All Card Related Payment: USD 1 = 125.90` | 125.90 | `card_payment` |
| `As on 03 December, 2026` | — | effective date |

EUR and GBP rows are also present. The same page lists daily PDFs
(`assets/other/exchange/Exchange_Rate_03_December_2026.pdf`, revisions named
`..._Revised1.pdf`). The collector uses the widget because it is the only place the card
rate is printed in a stable, labelled form; the PDFs are a fallback that is not built yet.

**Fees.** `https://www.ebl.com.bd/charges` links *Card charges, effective 1 Nov 2026*
(`SoC-Cards_Effective_from-01_Nov-2026.pdf`). The PDF is a single **scanned page with no text
layer**, so it cannot be parsed automatically and was read by eye at 400 dpi.
- The fee table has no row for a foreign-currency markup or conversion fee on any card.
- Note 1: 15 % VAT applies to all fees and charges (except global lounge access and risk
  assurance fees).
- Note 18: card transactions in any currency **other than the billing currency (US dollar)**
  are converted to USD by Visa/Mastercard/Diners Club/UnionPay, and a 3 % foreign currency
  conversion factor applies to the converted amount.

**Open questions.**
- Note 18 is worded for cards billed in USD. It is the only conversion rule in the
  schedule, and the debit card columns sit in the same table, but the schedule does not
  explicitly say how a BDT-account debit card treats a USD purchase beyond using the card
  rate.
- The bank doesn't publish anything about transaction-level VAT on foreign digital services.

## City Bank PLC

**Rates.** `https://www.citybankplc.com/exchange-rates` is a Next.js page. The raw HTML
embeds JSON in `self.__next_f.push(...)`:
- `effective_date: "Dec 03, 2026"` and a short `forex_rates_data` list (buying 124.7,
  selling 125.7 for USD, rate types not labelled — **not used**);
- `forex_rates_report`: the daily sheet PDFs, newest first, for example
  `Daily Exchange Rate Sheet 03-12-2026` →
  `https://citybankplc.com/uploads/files//currency_files/17962774488077522.pdf`.
  Revised sheets are titled `Revised Daily Exchange Rate Sheet …`.

The PDF has a text layer (pdfplumber). Circular `TD/FER/2026/225 DATE 3/Dec/26`.

| Section / label | USD | Maps to |
| --- | --- | --- |
| Cash — Buying / Selling | 124.70 / 125.70 | `cash_buy` / `cash_sell` |
| Dealing rates — TT & OD selling | 125.7000 | `tt_od_sell` |
| Dealing rates — BC selling | 125.7000 | `bc_sell` |
| Dealing rates — TT Clean buying | 124.7000 | `tt_clean_buy` |
| Card Settlement Rate — Payment rate / Refund rate | 125.70 / 125.70 | `card_payment` (refund rate kept in the evidence note only) |

Parsing hazard: the card settlement table shares lines with the usance export bill table
(`USD 123.91 123.51 123.11 122.32 121.53 USD 125.70 125.70`). The parser reads only the
two numbers after the second currency code.

**Fees.**
- *Mastercard Debit Card FAQ* (`https://www.citybankplc.com/edm/city_mastercard_debit_card_faq/`):
  USD POS and e-commerce transactions have no markup ("Free"); non-USD transactions are
  charged 3 % + VAT; 15 % VAT is charged on the transaction amount for merchant category
  codes 7311 (advertising), 5968 (subscriptions), 4899 (cable/streaming) and 7841 (video),
  "list may change". The FAQ's example: a USD 10 Netflix payment is billed as USD 11.50.
  The FAQ is partly out of date (it still quotes a USD 12,000 travel quota).
- *Debit card fees and charges*, effective 1 Sep 2026 (`All-Debit-Card-Fees_Charges.pdf`):
  3 % currency conversion markup on any foreign currency except USD; 15 % VAT on all
  charges except NPSB and foreign ATM fees; pre-authorisations hold an extra 20 %
  temporarily; refunds may differ because of rate movement.

**Open questions.** Whether the MCC list in the FAQ is current; whether the transaction VAT
is calculated on the BDT amount at the card rate (assumed, as in the FAQ example).

## BRAC Bank PLC

**Rates.** `https://www.bracbank.com/en/exchange-rate` returns 404. The homepage (raw HTML)
has a "Forex Rates" link to the daily sheet on S3:
`https://brackweb.s3.ap-southeast-1.amazonaws.com/uploads/all/Daily_Exchange_Rate_as_on_03_Dec_20266b1102a07fdb7.pdf`.
The HTML also still contains a link to a 2025 sheet, so the collector picks the newest date
in the file name and then checks the date printed inside the PDF.

The PDF has a text layer. `SL Number 221/2026`, `Date 3-Dec-26`, `Time 11:11:09 AM`.

| Column | USD | Maps to |
| --- | --- | --- |
| Bank's Sell — Cash Notes | 125.9200 | `cash_sell` |
| Bank's Sell — TT & OD | 125.9200 | `tt_od_sell` |
| Bank's Sell — B.C. | 125.9200 | `bc_sell` |
| Bank's Buy — T.T. Clean | 124.9200 | `tt_clean_buy` |
| Bank's Buy — Cash Notes | 124.9200 | `cash_buy` |
| Card Settlement Rate\*\*\* — USD/BDT | 125.9200 | `card_payment` |

The `***` footnote on the card settlement rate is not defined anywhere on the sheet. Note 13
says that for credit card transactions, rates for currencies other than USD are indicative
only.

**Fees.** `https://www.bracbank.com/page/schedule-of-charges` lists the schedules.
*SoC Retail Deposits*, 13 Oct 2026 (`SoC_Retail_Deposits_13-10-2026….pdf`, text PDF):
- "All overseas transactions will be converted using VISA/Mastercard exchange rates. A
  foreign currency factor of 3 % will be applied in case of overseas transactions when the
  transaction currency is non US$."
- 15 % VAT on banking services, fees, commissions and charges.
The credit card schedule (`Updated_SOC_with_Visa_Cahback_credit_card_(1)….pdf`) has the
same 3 %-on-non-USD rule.

**Open questions.** The meaning of `***`; whether "converted using VISA/Mastercard exchange
rates" refers to the scheme's cross-currency step only (assumed: the USD→BDT step uses the
bank's card settlement rate).

## MTB (Mutual Trust Bank PLC)

**Rates.** The homepage `https://www.mutualtrustbank.com/` has server-rendered tables with
class `rev-exchange-currencry` and a date heading (`h5.rev-rates-date`, month first, e.g.
"December 3, 2026"). Two tables:

| Table / column | USD | Maps to |
| --- | --- | --- |
| Currency — Buying (TT) | 124.5300 | `tt_clean_buy` |
| Currency — Selling (BC) | 125.9300 | `bc_sell` |
| Cash Currency — Buying / Selling | 124.5300 / 125.9300 | `cash_buy` / `cash_sell` |

There is no card rate on the page or anywhere else found on the site.

**Fees.** *Schedule of Charges for Cards*, effective 15 Oct 2026
(`https://www.mutualtrustbank.com/wp-content/uploads/2026/11/Schedule-of-Charges-for-Cards-Effective-from-15th-October-2026v4.pdf`):
the 3 % markup on debit card transactions applies only when the transaction currency is
not USD.

**Status.** The MTB Visa debit profile is calculated with an **assumed** rate (support
level `assumed`, decided 4 Dec 2026): MTB's BC selling rate stands in for the card rate it
doesn't publish. The result carries an "Assumed rate" badge and a warning, the copied text
says so, it is never marked verified and never ranked against other banks. If MTB ever
publishes a card rate, switch the profile to `card_payment` and `supported`.

## Prime Bank PLC

**Rates.** `https://www.primebank.com.bd/exchange-rate` links the daily sheet as
`/assets/foreign-exchange/<timestamp>-Rate Sheet 03 Dec 2026.pdf` (spaces in the file name;
older sheets are listed too). The collector picks the newest date, then the newest
timestamp, and checks the date printed inside the PDF. Bold text in the PDF repeats each
character eight times; the parser collapses that before reading.

| Section / column | USD | Maps to |
| --- | --- | --- |
| Selling — TT & OD | 125.8500 | `tt_od_sell` |
| Selling — BC | 125.8500 | `bc_sell` |
| Buying — TT Clean | 124.8500 | `tt_clean_buy` |
| Cash foreign currency — Selling / Buying | 125.8500 / 124.8500 | `cash_sell` / `cash_buy` |

A footnote says credit card transactions are settled at the BC selling rate. Nothing on the
sheet says which rate debit cards use.

**Fees.** Debit card schedule (`https://www.primebank.com.bd/sub-schedule-of-charges/Debit-Card-&-Alternative-Delivery-Channels`):
3 % markup only on non-USD transactions.

**Status.** The Prime Visa debit profile is unsupported until the bank states a debit card
rate. Prime credit cards (which do have a stated rate) are out of scope with the other
credit cards.

## UCB (United Commercial Bank PLC)

**Rates.** `https://www.ucb.com.bd/rates/fx-interest-rates/` links the daily sheet at
`https://www.ucb.com.bd/reports/foreign-ex-rates/ucb-rate-sheetDDMMYYYY.pdf`. The collector
builds that address from the date and checks the date inside the PDF.

| Section / column | USD | Maps to |
| --- | --- | --- |
| Dealing rates — TT Clean buying | 124.6000 | `tt_clean_buy` |
| Dealing rates — TT & OD selling | 125.9500 | `tt_od_sell` |
| Dealing rates — BC selling | 125.9500 | `bc_sell` |
| Cash Foreign Currency Rate — Selling / Buying | 125.9500 / 125.4500 | `cash_sell` / `cash_buy` |
| All Card Related Payment — Payment Rate / Refund Rate | 125.9500 / (in note) | `card_payment` (refund rate kept in the evidence note only) |

**Fees.** *Schedule of charges*, effective 11 May 2026
(`https://www.ucb.com.bd/reports/schedule-of-charges/ucb-plc-conventional-soc-may2026.pdf`),
ATM / Debit Card section: "Mark-up Fee for International Transaction 3%". Unlike the other
five banks, it is **not** limited to non-USD transactions. The general note says 15 % VAT
applies to all fees and charges; items that already include VAT say so, and this one
doesn't. Modelled as rule `ucb-debit-usd` r1: 3 % markup, VAT exclusive at 15 %.

**Open questions.** Whether "international transaction" includes USD payments to foreign
online merchants made from Bangladesh (assumed yes: the schedule makes no exception).

## Transaction-level VAT on foreign digital services

Only City Bank documents it, as an MCC-based rule. It is applied at the bank but comes from
the VAT law rather than from the bank's own price list, so the other banks may apply it
too without publishing it. Until an official source is found, the calculator asks the
user, shows the amount both ways, and never counts it as zero. For City Bank the help text
shows the bank's MCC list.

## Reachability and collection notes

- All six rate sources were reachable with `curl` and a browser User-Agent; no
  JavaScript, cookies or login needed.
- Not yet tested from GitHub Actions runners (EBL is behind Cloudflare and may challenge
  datacentre IPs). The collector records `fetch_failed` and carries the last good values
  forward with their old date, so the site shows them as stale instead of silently wrong.
- Fee schedules are not collected automatically. They are reviewed by hand and recorded in
  `config/fee-rules.json` with links and a review-due date.
- Publication days: rate sheets are issued on banking days (Sunday–Thursday). A Thursday
  sheet is still the latest one on Saturday.

## Past sheets (history)

Checked on 4 Dec 2026 with `python -m tekax backfill`. Every past sheet went through the
same parser and checks as a live one.

| Bank | Past sheets available | In `data/history/rates.csv` |
| --- | --- | --- |
| City Bank | Listed on the exchange-rates page | 123 sheets, 8 Jun – 3 Dec 2026 (USD card rate 123.90–126.90) |
| Prime Bank | Listed on the exchange-rate page | 28 sheets from 26 Oct 2026. The 24 Nov 2026 sheet was refused ("circular header missing") and is left out. |
| UCB | Old dates in the URL return 404 | From 3 Dec 2026 |
| BRAC Bank, EBL, MTB | Only the current sheet is published | From 3 Dec 2026 |

Bank pages chart the card rate where the bank publishes one (City Bank), otherwise BC
selling, and say which. A bank with fewer than two dates shows a note instead of a chart.

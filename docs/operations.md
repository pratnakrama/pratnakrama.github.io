# Operations runbook

How the live data is kept up to date, and what to do when something goes wrong.
Commands run from `ingestion/` with the project's virtual environment:

```powershell
cd ingestion
..\.venv\Scripts\python -m tekax <command>
```

## What runs on its own

| Workflow | When | What it does |
| --- | --- | --- |
| `collect.yml` (Collect rates) | 11:17 and 15:17 Dhaka time, Sunday–Thursday; or by hand from the Actions tab | Runs the parser tests, fetches every bank, writes `data/manifests/latest.json` and appends to `data/history/rates.csv`, runs the site's tests on the result, commits both files to `main`, then starts a deploy. Fetched documents are kept as a workflow artifact for 90 days. |
| `deploy.yml` | Every push to `main`, and when `collect.yml` asks | Builds the site with `PUBLIC_DATA_MODE=verified` and publishes it to GitHub Pages. |
| `ci.yml` | Pull requests | Typecheck, web tests, verified build, parser tests. |

Because `collect.yml` commits to `main`, **pull before you push** after a scheduled run.

## The files

- `data/manifests/latest.json` — the snapshot the site is built from: banks, the latest
  sheet per bank, rates, card profiles and fee rules. Rewritten on every run.
- `data/history/rates.csv` — one row per sheet date, bank, currency and rate type. Only
  ever grows. A revised sheet for the same day replaces that day's values; nothing is deleted.
- `config/` — hand-maintained: banks, card profiles (with their conditions), fee rules.

## Reading a run

The collector prints one line per bank:

| Status | Meaning | Site shows |
| --- | --- | --- |
| `successful` | New sheet read and checked | New values |
| `unchanged` (in the snapshot) | Same sheet as last time | Same values, new "last checked" time |
| `fetch_failed` | Page or PDF couldn't be downloaded | Last good values with their own date; stale after 4 days |
| `parse_failed` | Document changed shape; the parser refused to guess | Same as above |
| `quarantined` | Read, but failed a check (date mismatch, out of range, card rate far from BC selling, sell below buy) | Same as above |
| `manual` | Entered by hand (see below) | The entered values, labelled "entered by hand" |

Exit code 2 means at least one bank failed. The workflow still publishes (the failed
bank keeps its last good values) and then marks the run as failed so it's noticed.

## When a bank fails

1. Open the failed run in the Actions tab and download `raw-documents-<run id>` to see
   what was actually fetched.
2. **`fetch_failed`** — check whether the page opens in a browser.
   - It opens normally: the bank may be blocking GitHub's servers. EBL is behind
     Cloudflare. Use a manual entry (below) until it's sorted.
   - It moved: update `PAGE_URL` in `ingestion/tekax/adapters/<bank>.py`, and add any new
     host to `ALLOWED_HOSTS` in `ingestion/tekax/net.py`.
3. **`parse_failed`** — the bank changed its page or sheet layout. Save the new document as
   a test fixture in `ingestion/tests/fixtures/`, update the adapter until its tests
   pass, and only then run the collector again. Never loosen a header check to make it pass.
4. **`quarantined`** — read the reason. If the bank really published odd numbers (a typo
   on their sheet), leave it: the site keeps showing the previous sheet.

## Entering rates by hand

When a sheet can be read by a person but not by the collector:

```powershell
..\.venv\Scripts\python -m tekax manual --bank ebl --date 2026-12-06 `
  --rate card_payment=126.10 --rate bc_sell=126.10 --rate tt_clean_buy=125.10 `
  --url https://www.ebl.com.bd/forexrate --note "Read from the rate table, USD row."
```

- `--url` must be the bank's own document on an allowed bank host.
- The values go through the same checks as a collected sheet; a failing entry is
  refused and nothing is written.
- Only USD rates are entered. The bank's other currencies drop out until the next
  successful collection.
- The source shows as "entered by hand" on the site, and the next successful automatic
  collection replaces it.

Then commit `data/manifests/latest.json` and `data/history/rates.csv` and push; the
deploy runs on push.

## After editing config

Changes to `config/` (cards, conditions, fee rules, logos) reach the site only through the
snapshot. Rebuild it without contacting any bank:

```powershell
..\.venv\Scripts\python -m tekax refresh
```

When a fee rule changes, bump its `version`, set `reviewedAt` and `nextReviewDueAt`, and
add the bank's document under `evidence`.

## Filling in past days

City Bank and Prime Bank list their past sheets; the others keep only the current one.

```powershell
..\.venv\Scripts\python -m tekax backfill                 # both
..\.venv\Scripts\python -m tekax backfill --bank city --since 2026-06-01
```

Each past sheet goes through the same parser and checks; ones that fail are listed and
left out. Dates already in the history are skipped, so it's safe to run again. It
changes only `data/history/rates.csv`, never the snapshot.

## Undoing a bad publish

Every data update is a commit, so undo it with git:

```powershell
git log --oneline -- data/manifests/latest.json      # find the bad "data: rates snapshot" commit
git revert <commit>
git push
```

The deploy runs on push. If the cause is still there, the next scheduled run will publish
it again — fix the adapter or disable the schedule (Actions → Collect rates → Disable
workflow) first.

## Regular checks

- **Weekly:** the Status page (`/status/`) — any bank stale or failing?
- **When `nextReviewDueAt` passes** for a fee rule: re-read the bank's schedule of charges
  and update `config/fee-rules.json`.
- **Monthly:** the bank pages for new card-related notes (e.g. a card rate appearing on
  MTB's or Prime's sheet).

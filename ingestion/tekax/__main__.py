"""python -m tekax collect | refresh | manual  (writes ../data/manifests/latest.json and ../data/history/rates.csv)"""
from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

from . import history, net
from .collect import BACKFILL, COLLECTORS, DHAKA, Collected, backfill, build_snapshot, manual_entry, save_raw

ROOT = Path(__file__).resolve().parents[2]


def _common(p: argparse.ArgumentParser) -> None:
    p.add_argument("--out", type=Path, default=ROOT / "data" / "manifests" / "latest.json")
    p.add_argument("--history", type=Path, default=ROOT / "data" / "history" / "rates.csv")
    p.add_argument("--config", type=Path, default=ROOT / "config")


def _rate(text: str) -> tuple[str, str]:
    name, sep, value = text.partition("=")
    if not sep or not name or not value:
        raise argparse.ArgumentTypeError("use TYPE=VALUE, e.g. card_payment=126.10")
    return name.strip(), value.strip()


def _write(args, snapshot: dict) -> None:
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    added = history.update(args.history, snapshot)
    print(f"wrote {args.out} ({snapshot['id']}); history: {added} new or changed row(s)")


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="tekax")
    sub = ap.add_subparsers(dest="cmd", required=True)

    c = sub.add_parser("collect", help="fetch all sources and write a verified snapshot")
    _common(c)
    c.add_argument("--raw-dir", type=Path, default=ROOT / "work" / "raw", help="where fetched documents are kept")
    c.add_argument("--bank", action="append", choices=sorted(COLLECTORS), help="only these banks (default: all)")

    r = sub.add_parser("refresh", help="rebuild the snapshot from config/ without fetching; keeps collected rates")
    _common(r)

    m = sub.add_parser("manual", help="publish USD rates typed in from a bank's document (when collection fails)")
    _common(m)
    m.add_argument("--bank", required=True, choices=sorted(COLLECTORS))
    m.add_argument("--date", required=True, help="date printed on the bank's document, YYYY-MM-DD")
    m.add_argument("--rate", required=True, action="append", type=_rate, help="TYPE=VALUE, repeatable (card_payment, bc_sell, tt_clean_buy, ...)")
    m.add_argument("--url", required=True, help="the bank's document the values were read from")
    m.add_argument("--note", default="", help="what was read and where on the document")

    b = sub.add_parser("backfill", help="add past sheets listed on a bank's page to the history (snapshot untouched)")
    b.add_argument("--history", type=Path, default=ROOT / "data" / "history" / "rates.csv")
    b.add_argument("--bank", action="append", choices=sorted(BACKFILL), help="default: all that list past sheets")
    b.add_argument("--since", help="skip sheets before this date, YYYY-MM-DD")

    args = ap.parse_args(argv)
    now = datetime.now(timezone.utc)

    if args.cmd == "backfill":
        import time

        problems = 0
        for bank_id in args.bank or sorted(BACKFILL):
            have = history.dates_for(history.read(args.history), bank_id)
            results = backfill(bank_id, net.fetch, have, now.astimezone(DHAKA).date(), args.since, pause=lambda: time.sleep(1))
            rows = [r for res in results for r in res.rows]
            added = history.add(args.history, rows)
            for res in results:
                if res.status != "added":
                    problems += 1
                    print(f"{bank_id:5} {res.date} {res.status:13} {res.error}")
            print(f"{bank_id:5} {sum(r.status == 'added' for r in results)} sheet(s) added, {added} row(s); {len(have)} date(s) already present")
        return 0 if problems == 0 else 2

    previous = json.loads(args.out.read_text(encoding="utf-8")) if args.out.exists() else None

    if args.cmd == "refresh":
        if previous is None:
            print(f"{args.out} does not exist; run collect first", file=sys.stderr)
            return 1
        # No results: every bank keeps its previous source and rates untouched.
        _write(args, build_snapshot([], args.config, previous, now))
        return 0

    if args.cmd == "manual":
        try:
            res = manual_entry(args.bank, args.date, dict(args.rate), args.url, args.note)
        except ValueError as e:
            print(f"refused: {e}", file=sys.stderr)
            return 1
        snapshot = build_snapshot([res], args.config, previous, now)
        if res.status != "manual":
            # The same checks as a collected sheet; a failing entry is never written.
            print(f"refused: {res.error}", file=sys.stderr)
            return 1
        _write(args, snapshot)
        return 0

    banks = args.bank or list(COLLECTORS)
    results: list[Collected] = [COLLECTORS[b](net.fetch) for b in banks]
    save_raw(results, args.raw_dir, now)
    snapshot = build_snapshot(results, args.config, previous, now)
    _write(args, snapshot)

    failed = 0
    for res in results:
        line = f"{res.bank_id:5} {res.status:13} {res.sheet.effective_date if res.sheet else '-':10} {res.url}"
        if res.error:
            line += f"\n      {res.error}"
            failed += 1
        print(line)
    # Exit 2 when any source failed, so a scheduled job can flag it; the snapshot is still written.
    return 2 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

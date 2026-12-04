"""python -m tekax collect | refresh  (writes ../data/manifests/latest.json)"""
from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

from . import net
from .collect import COLLECTORS, build_snapshot, save_raw

ROOT = Path(__file__).resolve().parents[2]


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="tekax")
    sub = ap.add_subparsers(dest="cmd", required=True)
    c = sub.add_parser("collect", help="fetch all sources and write a verified snapshot")
    c.add_argument("--out", type=Path, default=ROOT / "data" / "manifests" / "latest.json")
    c.add_argument("--config", type=Path, default=ROOT / "config")
    c.add_argument("--raw-dir", type=Path, default=ROOT / "work" / "raw", help="where fetched documents are kept")
    c.add_argument("--bank", action="append", choices=sorted(COLLECTORS), help="only these banks (default: all)")
    r = sub.add_parser("refresh", help="rebuild the snapshot from config/ without fetching; keeps collected rates")
    r.add_argument("--out", type=Path, default=ROOT / "data" / "manifests" / "latest.json")
    r.add_argument("--config", type=Path, default=ROOT / "config")
    args = ap.parse_args(argv)

    now = datetime.now(timezone.utc)
    previous = json.loads(args.out.read_text(encoding="utf-8")) if args.out.exists() else None
    if args.cmd == "refresh":
        if previous is None:
            print(f"{args.out} does not exist; run collect first", file=sys.stderr)
            return 1
        # No results: every bank keeps its previous source and rates untouched.
        snapshot = build_snapshot([], args.config, previous, now)
        args.out.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"wrote {args.out} ({snapshot['id']})")
        return 0
    banks = args.bank or list(COLLECTORS)
    results = [COLLECTORS[b](net.fetch) for b in banks]
    save_raw(results, args.raw_dir, now)

    snapshot = build_snapshot(results, args.config, previous, now)

    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    failed = 0
    for res in results:
        line = f"{res.bank_id:5} {res.status:13} {res.sheet.effective_date if res.sheet else '-':10} {res.url}"
        if res.error:
            line += f"\n      {res.error}"
            failed += 1
        print(line)
    print(f"wrote {args.out} ({snapshot['id']})")
    # Exit 2 when any source failed, so a scheduled job can flag it; the snapshot is still written.
    return 2 if failed else 0


if __name__ == "__main__":
    sys.exit(main())

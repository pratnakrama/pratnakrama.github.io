"""Append-only daily rate history, kept in git as data/history/rates.csv.

One row per (sheet date, bank, currency, rate type). A run that sees the same sheet
again changes nothing; a bank that re-issues a sheet for the same date (a revision)
replaces that day's values. Rows are never deleted, so the file only grows.
"""
from __future__ import annotations

import csv
import io
from pathlib import Path

FIELDS = ["date", "bank", "currency", "rate_type", "value", "source"]


def _key(row: dict) -> tuple[str, str, str, str]:
    return (row["date"], row["bank"], row["currency"], row["rate_type"])


def read(path: Path) -> list[dict]:
    if not path.exists():
        return []
    with path.open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def rows_from_snapshot(snapshot: dict) -> list[dict]:
    """Published, non-fixture rates of a verified snapshot, as history rows."""
    if snapshot.get("mode") != "verified":
        return []
    return [
        {
            "date": r["sourceEffectiveDate"],
            "bank": r["bankId"],
            "currency": r["baseCurrency"],
            "rate_type": r["rateType"],
            "value": r["normalizedQuotePerBaseUnit"],
            "source": r["sourceDocumentId"],
        }
        for r in snapshot.get("rates", [])
        if r.get("validationState") == "accepted" and not r.get("isFixture")
    ]


def rows_from_sheet(bank_id: str, sheet, source_id: str) -> list[dict]:
    """History rows for one parsed sheet (used by backfill, which never touches the snapshot)."""
    return [
        {
            "date": sheet.effective_date,
            "bank": bank_id,
            "currency": r.currency,
            "rate_type": r.rate_type,
            "value": r.normalized,
            "source": source_id,
        }
        for r in sheet.rates
    ]


def dates_for(rows: list[dict], bank_id: str) -> set[str]:
    return {r["date"] for r in rows if r["bank"] == bank_id}


def merge(existing: list[dict], new: list[dict]) -> tuple[list[dict], int]:
    """Upsert new rows; returns the sorted rows and how many were added or changed."""
    by_key = {_key(r): r for r in existing}
    changed = 0
    for r in new:
        old = by_key.get(_key(r))
        if old is None or old["value"] != r["value"] or old["source"] != r["source"]:
            by_key[_key(r)] = {k: r[k] for k in FIELDS}
            changed += 1
    return sorted(by_key.values(), key=_key), changed


def render(rows: list[dict]) -> str:
    buf = io.StringIO()
    w = csv.DictWriter(buf, fieldnames=FIELDS, lineterminator="\n")
    w.writeheader()
    w.writerows(rows)
    return buf.getvalue()


def update(path: Path, snapshot: dict) -> int:
    return add(path, rows_from_snapshot(snapshot))


def add(path: Path, new: list[dict]) -> int:
    rows, changed = merge(read(path), new)
    if changed:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(render(rows), encoding="utf-8", newline="")
    return changed

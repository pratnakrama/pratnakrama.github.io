"""Collect each bank's rate source and assemble a verified snapshot."""
from __future__ import annotations

import hashlib
import json
from dataclasses import dataclass, field
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Callable

from . import net
from .adapters import brac, city, ebl, mtb, prime, ucb
from .model import DIRECTION, ParsedSheet, ParseError
from .validate import check_sheet

DHAKA = timezone(timedelta(hours=6))
STALE_AFTER_DAYS = 4
Fetch = Callable[[str], net.Fetched]


@dataclass
class Collected:
    bank_id: str
    status: str  # successful | fetch_failed | parse_failed | quarantined
    url: str
    title: str = ""
    sheet: ParsedSheet | None = None
    sha256: str = ""
    evidence: str = ""
    error: str = ""
    documents: list[net.Fetched] = field(default_factory=list)
    require_card: bool = True


def _fail(bank_id: str, url: str, status: str, error: Exception | str, docs=None) -> Collected:
    return Collected(bank_id, status, url, error=str(error), documents=docs or [])


def _collect_html(bank_id: str, page_url: str, parse, fetch: Fetch, title: str, evidence) -> Collected:
    try:
        page = fetch(page_url)
    except Exception as e:  # network errors of any kind
        return _fail(bank_id, page_url, "fetch_failed", e)
    try:
        sheet = parse(page.text())
    except ParseError as e:
        return _fail(bank_id, page_url, "parse_failed", e, [page])
    # Page HTML changes on every request (tokens, ads), so hash the parsed content.
    digest = hashlib.sha256(json.dumps([sheet.effective_date, [r.__dict__ for r in sheet.rates]]).encode()).hexdigest()
    return Collected(
        bank_id,
        "successful",
        page_url,
        title=f"{title}, {sheet.effective_date}",
        sheet=sheet,
        sha256=digest,
        evidence=evidence(sheet),
        documents=[page],
    )


def collect_ebl(fetch: Fetch) -> Collected:
    def evidence(sheet: ParsedSheet) -> str:
        card = sheet.get("USD", "card_payment")
        return (
            "Read from the \"Currency Exchange Rate\" table in the page's HTML: "
            f"\"All Card Related Payment: USD 1 = {card.raw if card else '?'}\"."
        )

    return _collect_html("ebl", ebl.PAGE_URL, ebl.parse_widget, fetch, "EBL exchange rate table", evidence)


def collect_mtb(fetch: Fetch) -> Collected:
    res = _collect_html(
        "mtb",
        mtb.PAGE_URL,
        mtb.parse_home,
        fetch,
        "MTB exchange rate tables on the homepage",
        lambda s: "Read from the \"Exchange Rates\" tables on the homepage (TT buying, BC selling, cash). MTB publishes no card rate.",
    )
    res.require_card = False
    return res


def _collect_pdf(bank_id: str, page_url: str, adapter, fetch: Fetch, label: str) -> Collected:
    try:
        page = fetch(page_url)
    except Exception as e:
        return _fail(bank_id, page_url, "fetch_failed", e)
    try:
        found = adapter.discover(page.text())
    except ParseError as e:
        return _fail(bank_id, page_url, "parse_failed", e, [page])
    try:
        pdf = fetch(found.url)
    except Exception as e:
        return _fail(bank_id, found.url, "fetch_failed", e, [page])
    try:
        sheet = adapter.parse_sheet(net.pdf_text(pdf.body))
    except (ParseError, ValueError) as e:
        return _fail(bank_id, found.url, "parse_failed", e, [page, pdf])
    issues = [] if found.date == sheet.effective_date else [f"link date {found.date} != sheet date {sheet.effective_date}"]
    card = sheet.get("USD", "card_payment")
    card_note = (
        f"USD card rate {card.raw} from \"{card.label}\". " if card else "No separate card rate on this sheet. "
    )
    ref = f" ({sheet.reference})" if sheet.reference else ""
    return Collected(
        bank_id,
        "quarantined" if issues else "successful",
        found.url.replace(" ", "%20"),
        title=f"{label} daily exchange rate sheet, {sheet.effective_date}{ref}",
        sheet=sheet,
        sha256=pdf.sha256,
        evidence=(
            f"Text PDF linked as \"{found.title}\". {card_note}SHA-256 {pdf.sha256[:16]}…"
            + (" " + "; ".join(sheet.notes) + "." if sheet.notes else "")
        ),
        error="; ".join(issues),
        documents=[page, pdf],
        require_card=getattr(adapter, "HAS_CARD_RATE", True),
    )


def collect_city(fetch: Fetch) -> Collected:
    return _collect_pdf("city", city.PAGE_URL, city, fetch, "City Bank")


def collect_brac(fetch: Fetch) -> Collected:
    return _collect_pdf("brac", brac.PAGE_URL, brac, fetch, "BRAC Bank")


def collect_prime(fetch: Fetch) -> Collected:
    return _collect_pdf("prime", prime.PAGE_URL, prime, fetch, "Prime Bank")


def collect_ucb(fetch: Fetch) -> Collected:
    return _collect_pdf("ucb", ucb.PAGE_URL, ucb, fetch, "UCB")


COLLECTORS: dict[str, Callable[[Fetch], Collected]] = {
    "ebl": collect_ebl,
    "city": collect_city,
    "brac": collect_brac,
    "mtb": collect_mtb,
    "prime": collect_prime,
    "ucb": collect_ucb,
}


def _iso(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def build_snapshot(
    results: list[Collected],
    config_dir: Path,
    previous: dict | None,
    now: datetime,
) -> dict:
    banks = json.loads((config_dir / "banks.json").read_text(encoding="utf-8"))
    profiles = json.loads((config_dir / "profiles.json").read_text(encoding="utf-8"))
    fee_rules = json.loads((config_dir / "fee-rules.json").read_text(encoding="utf-8"))
    stamp = _iso(now)
    today = now.astimezone(DHAKA).date()

    sources: list[dict] = []
    rates: list[dict] = []
    prev_sources = {d["bankId"]: d for d in (previous or {}).get("sources", [])}
    prev_rates = (previous or {}).get("rates", [])

    for res in results:
        if res.sheet is not None and res.status == "successful":
            issues = check_sheet(res.sheet, today, require_card=res.require_card)
            if issues:
                res.status, res.error = "quarantined", "; ".join(issues)

        prev = prev_sources.get(res.bank_id)
        if res.status == "successful" and res.sheet is not None:
            sheet = res.sheet
            doc_id = f"{res.bank_id}-{sheet.effective_date}-{res.sha256[:8]}"
            unchanged = prev is not None and prev["id"] == doc_id
            sources.append(
                {
                    "id": doc_id,
                    "bankId": res.bank_id,
                    "url": res.url,
                    "title": res.title,
                    "sourceEffectiveDate": sheet.effective_date,
                    "retrievedAt": prev["retrievedAt"] if unchanged else stamp,
                    "lastAttemptAt": stamp,
                    "collectionStatus": "unchanged" if unchanged else "successful",
                    "staleAfterDays": STALE_AFTER_DAYS,
                    "evidenceNote": res.evidence,
                    "isFixture": False,
                }
            )
            for r in sheet.rates:
                rates.append(
                    {
                        "id": f"{doc_id}-{r.currency.lower()}-{r.rate_type}",
                        "bankId": res.bank_id,
                        "sourceDocumentId": doc_id,
                        "baseCurrency": r.currency,
                        "quoteCurrency": "BDT",
                        "rateType": r.rate_type,
                        "bankDirection": DIRECTION[r.rate_type],
                        "originalLabel": r.label,
                        "rawValue": r.raw,
                        "rawBaseUnits": r.units,
                        "normalizedQuotePerBaseUnit": r.normalized,
                        "sourceEffectiveDate": sheet.effective_date,
                        "validationState": "accepted",
                        "isFixture": False,
                    }
                )
        elif prev is not None:
            # Keep the last good values with their own date; the site shows them as stale.
            sources.append({**prev, "lastAttemptAt": stamp, "collectionStatus": res.status})
            rates.extend(r for r in prev_rates if r["sourceDocumentId"] == prev["id"])

    # Banks not collected in this run keep their previous records untouched.
    collected = {res.bank_id for res in results}
    for bank_id, prev in prev_sources.items():
        if bank_id not in collected:
            sources.append(prev)
            rates.extend(r for r in prev_rates if r["sourceDocumentId"] == prev["id"])

    snapshot = {
        "id": "",
        "schemaVersion": 1,
        "mode": "verified",
        "generatedAt": stamp,
        "trackingSince": (previous or {}).get("trackingSince") or today.isoformat(),
        "banks": banks,
        "sources": sources,
        "rates": rates,
        "profiles": profiles,
        "feeRules": fee_rules,
    }
    body = json.dumps({k: v for k, v in snapshot.items() if k not in ("id", "generatedAt")}, sort_keys=True)
    snapshot["id"] = f"v-{today.isoformat()}-{hashlib.sha256(body.encode()).hexdigest()[:8]}"
    return snapshot


def save_raw(results: list[Collected], raw_dir: Path, now: datetime) -> None:
    day = now.astimezone(DHAKA).date().isoformat()
    for res in results:
        for i, doc in enumerate(res.documents):
            ext = "pdf" if doc.body.startswith(b"%PDF") else "html"
            path = raw_dir / day / f"{res.bank_id}-{i}-{doc.sha256[:12]}.{ext}"
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(doc.body)

"""Snapshot assembly with a fake network."""
import json
from datetime import datetime, timezone
from decimal import Decimal
from pathlib import Path

import pytest

from tekax import collect, net

FIX = Path(__file__).parent / "fixtures"
CONFIG = Path(__file__).resolve().parents[2] / "config"
NOW = datetime(2026, 12, 4, 5, 17, tzinfo=timezone.utc)


def fake_fetch(pages: dict[str, bytes]):
    def fetch(url: str) -> net.Fetched:
        net.check_url(url)
        if url not in pages:
            raise OSError(f"unreachable {url}")
        return net.Fetched(url=url, body=pages[url], content_type="")

    return fetch


@pytest.fixture(autouse=True)
def text_pdfs(monkeypatch):
    # Tests feed the extracted text instead of real PDF bytes.
    monkeypatch.setattr(net, "pdf_text", lambda body: body.decode("utf-8"))


def all_pages():
    return {
        "https://www.ebl.com.bd/forexrate": (FIX / "ebl-forexrate.html").read_bytes(),
        "https://www.citybankplc.com/exchange-rates": (FIX / "city-exchange-rates.html").read_bytes(),
        "https://citybankplc.com/uploads/files//currency_files/17962774488077522.pdf": (FIX / "city-sheet-2026-12-03.txt").read_bytes(),
        "https://www.bracbank.com/": (FIX / "brac-home.html").read_bytes(),
        "https://brackweb.s3.ap-southeast-1.amazonaws.com/uploads/all/Daily_Exchange_Rate_as_on_03_Dec_20266b1102a07fdb7.pdf": (FIX / "brac-sheet-2026-12-03.txt").read_bytes(),
        "https://www.mutualtrustbank.com/": (FIX / "mtb-home.html").read_bytes(),
        "https://www.primebank.com.bd/exchange-rate": (FIX / "prime-exchange-rate.html").read_bytes(),
        "https://www.primebank.com.bd/assets/foreign-exchange/1796279058-Rate Sheet 03 Dec 2026.pdf": (FIX / "prime-sheet-2026-12-03.txt").read_bytes(),
        "https://www.ucb.com.bd/rates/fx-interest-rates/": (FIX / "ucb-fx-rates.html").read_bytes(),
        "https://www.ucb.com.bd/reports/foreign-ex-rates/ucb-rate-sheet03122026.pdf": (FIX / "ucb-sheet-2026-12-03.txt").read_bytes(),
    }


def run(pages, previous=None, now=NOW):
    fetch = fake_fetch(pages)
    results = [c(fetch) for c in collect.COLLECTORS.values()]
    return results, collect.build_snapshot(results, CONFIG, previous, now)


def card_rate(snap, bank):
    return next(r for r in snap["rates"] if r["bankId"] == bank and r["rateType"] == "card_payment")


def test_full_run():
    results, snap = run(all_pages())
    assert [r.status for r in results] == ["successful"] * 6
    assert snap["mode"] == "verified"
    assert snap["trackingSince"] == "2026-12-04"
    assert {d["bankId"]: d["collectionStatus"] for d in snap["sources"]} == {b: "successful" for b in ("ebl", "city", "brac", "mtb", "prime", "ucb")}
    assert card_rate(snap, "ebl")["normalizedQuotePerBaseUnit"] == "125.90"
    assert card_rate(snap, "city")["normalizedQuotePerBaseUnit"] == "125.70"
    assert card_rate(snap, "brac")["normalizedQuotePerBaseUnit"] == "125.9200"
    assert card_rate(snap, "ucb")["normalizedQuotePerBaseUnit"] == "125.9500"
    # MTB and Prime publish no card rate; none is invented.
    assert not [r for r in snap["rates"] if r["bankId"] in ("mtb", "prime") and r["rateType"] == "card_payment"]
    for r in snap["rates"]:
        assert Decimal(r["rawValue"]) / Decimal(r["rawBaseUnits"]) == Decimal(r["normalizedQuotePerBaseUnit"])
        assert r["isFixture"] is False
    ids = [x["id"] for k in ("sources", "rates", "profiles", "feeRules") for x in snap[k]]
    assert len(ids) == len(set(ids))


def test_supported_profiles_resolve():
    _, snap = run(all_pages())
    rules = {r["id"] for r in snap["feeRules"]}
    for p in snap["profiles"]:
        if p["support"] != "unsupported":
            assert p["feeRuleId"] in rules
            assert any(r["bankId"] == p["bankId"] and r["rateType"] == p["rateType"] and r["baseCurrency"] == "USD" for r in snap["rates"])


def test_rerun_marks_unchanged_and_keeps_id_stable():
    _, first = run(all_pages())
    _, second = run(all_pages(), previous=first, now=NOW.replace(hour=9))
    assert {d["collectionStatus"] for d in second["sources"]} == {"unchanged"}
    assert all(d["retrievedAt"] == "2026-12-04T05:17:00Z" for d in second["sources"])
    assert first["id"] != second["id"]  # lastAttemptAt changed


def test_failure_carries_last_good_values_forward():
    _, first = run(all_pages())
    pages = all_pages()
    del pages["https://www.ebl.com.bd/forexrate"]
    results, second = run(pages, previous=first, now=NOW.replace(hour=9))
    ebl_doc = next(d for d in second["sources"] if d["bankId"] == "ebl")
    assert ebl_doc["collectionStatus"] == "fetch_failed"
    assert ebl_doc["sourceEffectiveDate"] == "2026-12-03"
    assert ebl_doc["lastAttemptAt"] == "2026-12-04T09:17:00Z"
    assert card_rate(second, "ebl")["normalizedQuotePerBaseUnit"] == "125.90"


def test_failure_without_history_publishes_nothing_for_that_bank():
    pages = all_pages()
    pages["https://www.bracbank.com/"] = b"<html>maintenance</html>"
    results, snap = run(pages)
    assert results[2].status == "parse_failed"
    assert not [d for d in snap["sources"] if d["bankId"] == "brac"]
    assert not [r for r in snap["rates"] if r["bankId"] == "brac"]


def test_bad_values_are_quarantined():
    pages = all_pages()
    pages["https://www.ebl.com.bd/forexrate"] = pages["https://www.ebl.com.bd/forexrate"].replace(b"USD 1 = 125.90", b"USD 1 = 12.59")
    results, snap = run(pages)
    assert results[0].status == "quarantined"
    assert not [r for r in snap["rates"] if r["bankId"] == "ebl"]


def test_fetch_refuses_other_hosts():
    with pytest.raises(ValueError):
        net.check_url("https://example.com/rates.pdf")
    with pytest.raises(ValueError):
        net.check_url("http://www.ebl.com.bd/forexrate")


def test_config_is_valid_json():
    for name in ("banks.json", "profiles.json", "fee-rules.json"):
        json.loads((CONFIG / name).read_text(encoding="utf-8"))


def test_manual_entry_is_published_and_marked_manual():
    res = collect.manual_entry(
        "ebl", "2026-12-03", {"card_payment": "125.90", "bc_sell": "125.90", "tt_clean_buy": "124.90"},
        "https://www.ebl.com.bd/forexrate", "Read from the rate widget.",
    )
    snap = collect.build_snapshot([res], CONFIG, None, NOW)
    assert res.status == "manual"
    (src,) = snap["sources"]
    assert src["collectionStatus"] == "manual"
    assert "entered by hand" in src["evidenceNote"].lower()
    assert {r["rateType"]: r["normalizedQuotePerBaseUnit"] for r in snap["rates"]}["card_payment"] == "125.90"


def test_manual_entry_goes_through_the_same_checks():
    # A card rate far from BC selling is quarantined, exactly like a collected sheet.
    res = collect.manual_entry("ebl", "2026-12-03", {"card_payment": "140.00", "bc_sell": "125.90"}, "https://www.ebl.com.bd/forexrate", "")
    snap = collect.build_snapshot([res], CONFIG, None, NOW)
    assert res.status == "quarantined"
    assert snap["sources"] == [] and snap["rates"] == []


def test_manual_entry_needs_a_bank_document_and_known_rate_types():
    with pytest.raises(ValueError):
        collect.manual_entry("ebl", "2026-12-03", {"card_payment": "125.90"}, "https://example.com/rates", "")
    with pytest.raises(ValueError):
        collect.manual_entry("ebl", "2026-12-03", {"card": "125.90"}, "https://www.ebl.com.bd/forexrate", "")

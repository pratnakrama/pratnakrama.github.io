"""Daily rate history: upsert by (date, bank, currency, rate type)."""
from tekax import history


def snap(*rates, mode="verified"):
    return {
        "mode": mode,
        "rates": [
            {
                "sourceEffectiveDate": d,
                "bankId": b,
                "baseCurrency": "USD",
                "rateType": t,
                "normalizedQuotePerBaseUnit": v,
                "sourceDocumentId": f"{b}-{d}",
                "validationState": "accepted",
                "isFixture": False,
            }
            for d, b, t, v in rates
        ],
    }


def test_first_run_writes_sorted_rows(tmp_path):
    path = tmp_path / "rates.csv"
    n = history.update(path, snap(("2026-12-03", "ucb", "card_payment", "125.9500"), ("2026-12-03", "city", "card_payment", "125.70")))
    assert n == 2
    lines = path.read_text(encoding="utf-8").splitlines()
    assert lines[0] == "date,bank,currency,rate_type,value,source"
    assert lines[1].startswith("2026-12-03,city,")
    assert lines[2].startswith("2026-12-03,ucb,")


def test_same_sheet_again_changes_nothing(tmp_path):
    path = tmp_path / "rates.csv"
    s = snap(("2026-12-03", "ebl", "card_payment", "125.90"))
    history.update(path, s)
    before = path.read_text(encoding="utf-8")
    assert history.update(path, s) == 0
    assert path.read_text(encoding="utf-8") == before


def test_new_day_is_added_and_old_days_are_kept(tmp_path):
    path = tmp_path / "rates.csv"
    history.update(path, snap(("2026-12-03", "ebl", "card_payment", "125.90")))
    # The snapshot only holds the latest sheet; the archive must keep the earlier day.
    assert history.update(path, snap(("2026-12-06", "ebl", "card_payment", "126.10"))) == 1
    rows = history.read(path)
    assert [(r["date"], r["value"]) for r in rows] == [("2026-12-03", "125.90"), ("2026-12-06", "126.10")]


def test_revised_sheet_for_the_same_day_replaces_the_value(tmp_path):
    path = tmp_path / "rates.csv"
    history.update(path, snap(("2026-12-03", "ebl", "card_payment", "125.90")))
    assert history.update(path, snap(("2026-12-03", "ebl", "card_payment", "125.95"))) == 1
    assert [r["value"] for r in history.read(path)] == ["125.95"]


def test_fixture_and_quarantined_rates_are_never_archived(tmp_path):
    path = tmp_path / "rates.csv"
    assert history.update(path, snap(("2026-12-03", "ebl", "card_payment", "125.90"), mode="fixture")) == 0
    s = snap(("2026-12-03", "ebl", "card_payment", "125.90"))
    s["rates"][0]["validationState"] = "quarantined"
    assert history.update(path, s) == 0
    assert not path.exists()

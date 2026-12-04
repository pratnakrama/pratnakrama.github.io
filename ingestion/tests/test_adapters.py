"""Parsers against documents saved from the banks on 4 Dec 2026 (sheets dated 3 Dec 2026)."""
from datetime import date
from pathlib import Path

import pytest

from tekax.adapters import brac, city, ebl
from tekax.dates import parse_day_month_year
from tekax.model import ParseError
from tekax.validate import check_sheet

FIX = Path(__file__).parent / "fixtures"
TODAY = date(2026, 12, 4)


def read(name: str) -> str:
    return (FIX / name).read_text(encoding="utf-8")


def values(sheet, currency="USD"):
    return {r.rate_type: r.raw for r in sheet.rates if r.currency == currency}


@pytest.mark.parametrize(
    "text,expected",
    [
        ("As on 03 December, 2026", "2026-12-03"),
        ("DATE 3/Dec/26", "2026-12-03"),
        ("Date 3-Dec-26", "2026-12-03"),
        ("as_on_03_Dec_2026", "2026-12-03"),
        ("Daily Exchange Rate Sheet 03-12-2026", "2026-12-03"),
        ("1 Sept 2026", "2026-09-01"),
    ],
)
def test_dates(text, expected):
    assert parse_day_month_year(text) == expected


def test_dates_reject_nonsense():
    with pytest.raises(ValueError):
        parse_day_month_year("31 Feb 2026")


def test_ebl_widget():
    sheet = ebl.parse_widget(read("ebl-forexrate.html"))
    assert sheet.effective_date == "2026-12-03"
    assert values(sheet) == {"tt_clean_buy": "124.90", "bc_sell": "125.90", "card_payment": "125.90"}
    assert values(sheet, "EUR") == {"tt_clean_buy": "133.21", "bc_sell": "138.08"}
    assert check_sheet(sheet, TODAY) == []


def test_ebl_rejects_changed_header():
    html = read("ebl-forexrate.html").replace("B.C Selling", "TT Selling")
    with pytest.raises(ParseError, match="header"):
        ebl.parse_widget(html)


def test_ebl_rejects_missing_card_rate():
    html = read("ebl-forexrate.html").replace("All Card Related Payment", "Something else")
    with pytest.raises(ParseError):
        ebl.parse_widget(html)


def test_ebl_rejects_page_without_widget():
    with pytest.raises(ParseError, match="not found"):
        ebl.parse_widget("<html><body>Just a moment...</body></html>")


def test_city_discover_picks_newest_sheet():
    found = city.discover(read("city-exchange-rates.html"))
    assert found.date == "2026-12-03"
    assert found.url == "https://citybankplc.com/uploads/files//currency_files/17962774488077522.pdf"


def test_city_sheet():
    sheet = city.parse_sheet(read("city-sheet-2026-12-03.txt"))
    assert sheet.effective_date == "2026-12-03"
    assert sheet.reference == "circular TD/FER/2026/225"
    assert values(sheet) == {
        "cash_buy": "124.70",
        "cash_sell": "125.70",
        "tt_od_sell": "125.7000",
        "bc_sell": "125.7000",
        "tt_clean_buy": "124.7000",
        "card_payment": "125.70",
    }
    # The usance export rates on the same line must not leak in.
    assert "123.91" not in {r.raw for r in sheet.rates}
    assert sheet.notes == ["Card refund rate 125.70"]
    assert check_sheet(sheet, TODAY, expected_date="2026-12-03") == []


def test_city_rejects_missing_card_section():
    text = read("city-sheet-2026-12-03.txt").replace("CARD SETTLEMENT RATE", "SOMETHING")
    with pytest.raises(ParseError, match="card settlement"):
        city.parse_sheet(text)


def test_brac_discover_ignores_old_links():
    html = read("brac-home.html") + (
        '<a href="https://brackweb.s3.ap-southeast-1.amazonaws.com/uploads/all/'
        'Daily_Exchange_Rate_as_on_30_Oct_20256902fcc45ae83.pdf">old</a>'
    )
    found = brac.discover(html)
    assert found.date == "2026-12-03"
    assert found.url.endswith("Daily_Exchange_Rate_as_on_03_Dec_20266b1102a07fdb7.pdf")


def test_brac_discover_ignores_other_hosts():
    html = '<a href="https://evil.example/Daily_Exchange_Rate_as_on_04_Dec_2026x.pdf">x</a>'
    with pytest.raises(ParseError):
        brac.discover(html)


def test_brac_sheet():
    sheet = brac.parse_sheet(read("brac-sheet-2026-12-03.txt"))
    assert sheet.effective_date == "2026-12-03"
    assert sheet.reference == "SL 221/2026 11:11:09 AM"
    assert values(sheet) == {
        "cash_sell": "125.9200",
        "tt_od_sell": "125.9200",
        "bc_sell": "125.9200",
        "tt_clean_buy": "124.9200",
        "cash_buy": "124.9200",
        "card_payment": "125.9200",
    }
    assert check_sheet(sheet, TODAY, expected_date="2026-12-03") == []


def test_validation_flags_bad_values():
    sheet = brac.parse_sheet(read("brac-sheet-2026-12-03.txt"))
    sheet.rates = [r if r.rate_type != "card_payment" else type(r)("USD", "card_payment", r.label, "12.59") for r in sheet.rates]
    issues = check_sheet(sheet, TODAY)
    assert any("outside" in i for i in issues)
    assert any("below" in i for i in issues)


def test_validation_flags_date_mismatch_and_future():
    sheet = brac.parse_sheet(read("brac-sheet-2026-12-03.txt"))
    assert check_sheet(sheet, TODAY, expected_date="2026-12-02")
    assert check_sheet(sheet, date(2026, 12, 1))


# --- MTB, Prime, UCB (documents saved 4 Dec 2026, sheets dated 3 Dec 2026) ---
from tekax.adapters import mtb, prime, ucb  # noqa: E402


def test_dates_month_first():
    assert parse_day_month_year("Value Date:December 3, 2026") == "2026-12-03"
    assert parse_day_month_year("Thursday, December 03, 2026") == "2026-12-03"


def test_mtb_home():
    sheet = mtb.parse_home(read("mtb-home.html"))
    assert sheet.effective_date == "2026-12-03"
    assert values(sheet) == {"tt_clean_buy": "124.5300", "bc_sell": "125.9300", "cash_buy": "124.5300", "cash_sell": "125.9300"}
    assert check_sheet(sheet, TODAY, require_card=False) == []
    assert check_sheet(sheet, TODAY) == ["no USD card payment rate"]


def test_mtb_rejects_changed_header():
    with pytest.raises(ParseError, match="header"):
        mtb.parse_home(read("mtb-home.html").replace("Selling (BC)", "Selling"))


def test_prime_discover_picks_newest():
    found = prime.discover(read("prime-exchange-rate.html"))
    assert found.date == "2026-12-03"
    assert found.url.endswith("-Rate Sheet 03 Dec 2026.pdf")


def test_prime_sheet():
    sheet = prime.parse_sheet(read("prime-sheet-2026-12-03.txt"))
    assert sheet.effective_date == "2026-12-03"
    assert sheet.reference == "circular 222/2026"
    assert values(sheet) == {
        "tt_od_sell": "125.8500",
        "bc_sell": "125.8500",
        "tt_clean_buy": "124.8500",
        "cash_sell": "125.8500",
        "cash_buy": "124.8500",
    }
    assert sheet.notes == ["The sheet says credit card settlement uses the BC selling rate"]
    assert check_sheet(sheet, TODAY, expected_date="2026-12-03", require_card=False) == []


def test_ucb_discover():
    found = ucb.discover(read("ucb-fx-rates.html"))
    assert found.date == "2026-12-03"
    assert found.url == "https://www.ucb.com.bd/reports/foreign-ex-rates/ucb-rate-sheet03122026.pdf"


def test_ucb_sheet():
    sheet = ucb.parse_sheet(read("ucb-sheet-2026-12-03.txt"))
    assert sheet.effective_date == "2026-12-03"
    assert sheet.reference == "circular 2026/233"
    assert values(sheet) == {
        "tt_clean_buy": "124.6000",
        "tt_od_sell": "125.9500",
        "bc_sell": "125.9500",
        "cash_sell": "125.9500",
        "cash_buy": "125.4500",
        "card_payment": "125.9500",
    }
    assert sheet.notes == ["Card refund rate 124.9500"]
    assert check_sheet(sheet, TODAY, expected_date="2026-12-03") == []


def test_ucb_rejects_missing_card_section():
    with pytest.raises(ParseError, match="card"):
        ucb.parse_sheet(read("ucb-sheet-2026-12-03.txt").replace("All Card Related Payment", "Other"))


def test_prime_discover_all_lists_each_date_once_newest_first():
    html = (FIX / "prime-exchange-rate.html").read_text(encoding="utf-8")
    sheets = prime.discover_all(html)
    dates = [s.date for s in sheets]
    assert dates == sorted(set(dates), reverse=True)
    assert sheets[0] == prime.discover(html)


def test_city_discover_all_lists_each_date_once_newest_first():
    html = (FIX / "city-exchange-rates.html").read_text(encoding="utf-8")
    sheets = city.discover_all(html)
    dates = [s.date for s in sheets]
    assert len(dates) > 1 and dates == sorted(set(dates), reverse=True)
    assert sheets[0] == city.discover(html)

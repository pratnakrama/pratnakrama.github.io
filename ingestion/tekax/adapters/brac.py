"""BRAC Bank: daily rate sheet PDF linked from the homepage."""
from __future__ import annotations

import re

from ..dates import make, parse_day_month_year
from ..model import Discovered, ParsedRate, ParsedSheet, ParseError

PAGE_URL = "https://www.bracbank.com/"
N = r"(\d{1,4}\.\d{2,4}|N/A)"
LINK = re.compile(
    r"https://brackweb\.s3\.ap-southeast-1\.amazonaws\.com/uploads/all/"
    r"Daily_Exchange_Rate_as_on_(\d{1,2})_([A-Za-z]{3})_(\d{4})[A-Za-z0-9]*\.pdf"
)


def discover(html: str) -> Discovered:
    found = []
    for m in LINK.finditer(html):
        try:
            d = make(m.group(1), m.group(2), m.group(3))
        except ValueError:
            continue
        found.append(Discovered(url=m.group(0), date=d, title=f"Daily exchange rate as on {d}"))
    if not found:
        raise ParseError("BRAC: no daily rate sheet link on the homepage")
    return max(found, key=lambda x: x.date)


def parse_sheet(text: str) -> ParsedSheet:
    lines = [" ".join(line.split()) for line in text.splitlines()]
    blob = "\n".join(lines)

    sl = re.search(r"SL Number (\S+)", blob)
    dm = re.search(r"\bDate (\d{1,2}-[A-Za-z]{3}-\d{2,4})", blob)
    tm = re.search(r"\bTime (\d{1,2}:\d{2}:\d{2} [AP]M)", blob)
    if not dm:
        raise ParseError("BRAC: sheet date missing")
    try:
        effective = parse_day_month_year(dm.group(1))
    except ValueError as e:
        raise ParseError(f"BRAC: {e}") from e

    if "Cash Notes* TT & OD B.C. T.T. Clean T.T. Doc OD Sight Cash Notes" not in lines:
        raise ParseError("BRAC: main table header changed")

    rates: list[ParsedRate] = []
    for line in lines:
        m = re.fullmatch(r"([A-Z]{3}) " + N + " " + N + " " + N + r" \1 " + N + " " + N + " " + N + " " + N + r" \1", line)
        if not m or m.group(1) not in ("USD", "EUR", "GBP"):
            continue
        cur = m.group(1)
        cols = [
            ("cash_sell", "Bank's Sell — Cash Notes", m.group(2)),
            ("tt_od_sell", "Bank's Sell — TT & OD", m.group(3)),
            ("bc_sell", "Bank's Sell — B.C.", m.group(4)),
            ("tt_clean_buy", "Bank's Buy — T.T. Clean", m.group(5)),
            ("cash_buy", "Bank's Buy — Cash Notes", m.group(8)),
        ]
        for rt, label, value in cols:
            if value != "N/A":
                rates.append(ParsedRate(cur, rt, label, value))
    if not any(r.currency == "USD" for r in rates):
        raise ParseError("BRAC: USD row not found")

    try:
        i = next(i for i, l in enumerate(lines) if l.startswith("Card Settlement Rate"))
    except StopIteration as e:
        raise ParseError("BRAC: card settlement section missing") from e
    heads = lines[i + 1].split()
    values = lines[i + 2].split()
    if not heads or heads[0] != "USD/BDT" or len(heads) != len(values):
        raise ParseError("BRAC: card settlement table changed")
    if not re.fullmatch(r"\d{1,4}\.\d{2,4}", values[0]):
        raise ParseError("BRAC: bad card settlement value")
    rates.append(ParsedRate("USD", "card_payment", "Card Settlement Rate*** — USD/BDT", values[0]))

    ref = " ".join(x for x in [f"SL {sl.group(1)}" if sl else "", tm.group(1) if tm else ""] if x)
    return ParsedSheet(effective_date=effective, rates=rates, reference=ref)

"""City Bank: daily rate sheet PDF, discovered from the exchange-rates page."""
from __future__ import annotations

import json
import re

from ..dates import parse_day_month_year
from ..model import Discovered, ParsedRate, ParsedSheet, ParseError

PAGE_URL = "https://www.citybankplc.com/exchange-rates"
N = r"(\d{1,4}\.\d{2,4})"


def discover_all(html: str) -> list[Discovered]:
    """Every daily sheet in the `forex_rates_report` list of the Next.js payload, newest first.

    One entry per date: when a date was uploaded more than once, the entry listed first
    (the most recent upload) wins.
    """
    text = html.replace('\\"', '"').replace("\\/", "/")
    m = re.search(r'"forex_rates_report":(\[.*?\])', text)
    if not m:
        raise ParseError("City: forex_rates_report not found on the page")
    try:
        items = json.loads(m.group(1))
    except json.JSONDecodeError as e:
        raise ParseError(f"City: report list is not JSON: {e}") from e

    by_date: dict[str, Discovered] = {}
    for item in items:
        title = str(item.get("title", ""))
        url = str(item.get("file", ""))
        tm = re.fullmatch(r"(Revised )?Daily Exchange Rate Sheet (\d{2}-\d{2}-\d{4})", title.strip())
        if not tm or not url.lower().endswith(".pdf"):
            continue
        d = parse_day_month_year(tm.group(2))
        by_date.setdefault(d, Discovered(url=url, date=d, title=title))
    if not by_date:
        raise ParseError("City: no daily rate sheet in the report list")
    return [by_date[d] for d in sorted(by_date, reverse=True)]


def discover(html: str) -> Discovered:
    """Newest sheet."""
    return discover_all(html)[0]


def parse_sheet(text: str) -> ParsedSheet:
    lines = [" ".join(line.split()) for line in text.splitlines()]

    header = next((l for l in lines if "FEX RATE CIRCULAR NO." in l), None)
    if not header:
        raise ParseError("City: circular header missing")
    hm = re.search(r"CIRCULAR NO\. (\S+) DATE (\S+)", header)
    if not hm:
        raise ParseError(f"City: cannot read circular header {header!r}")
    try:
        effective = parse_day_month_year(hm.group(2))
    except ValueError as e:
        raise ParseError(f"City: {e}") from e

    rates: list[ParsedRate] = []

    # Cash: the first column is the US Dollar.
    try:
        cur_line = lines.index("CASH FOREIGN CURRENCIES")
    except ValueError as e:
        raise ParseError("City: cash section missing") from e
    if not any(l.startswith("US Dollar ") for l in lines[cur_line + 1 : cur_line + 4]):
        raise ParseError("City: cash currency header changed (US Dollar must be the first column)")
    for line in lines[cur_line : cur_line + 8]:
        m = re.match(r"(BUYING|SELLING) " + N + r" ", line)
        if m:
            rt = "cash_buy" if m.group(1) == "BUYING" else "cash_sell"
            rates.append(ParsedRate("USD", rt, f"Cash {m.group(1).title()}", m.group(2)))
    if len([r for r in rates if r.rate_type.startswith("cash")]) != 2:
        raise ParseError("City: cash USD buying/selling not found")

    # Dealing rates: "TT&OD  BC  CUR  TT_CLEAN  TT_DOC  OD_SIGHT".
    if "TT & OD BC SELLING CURRENCY TT CLEAN TT DOC OD SIGHT" not in lines:
        raise ParseError("City: dealing-rate header changed")
    for line in lines:
        m = re.fullmatch(N + " " + N + r" ([A-Z]{3}) " + N + " " + N + " " + N, line)
        if m and m.group(3) in ("USD", "EUR", "GBP"):
            cur = m.group(3)
            rates.append(ParsedRate(cur, "tt_od_sell", "TT & OD Selling", m.group(1)))
            rates.append(ParsedRate(cur, "bc_sell", "BC Selling", m.group(2)))
            rates.append(ParsedRate(cur, "tt_clean_buy", "TT Clean Buying", m.group(4)))

    # Card settlement: shares lines with the usance export table, so read only the
    # currency code and two numbers that end the line.
    try:
        start = next(i for i, l in enumerate(lines) if "CARD SETTLEMENT RATE" in l)
    except StopIteration as e:
        raise ParseError("City: card settlement section missing") from e
    if not any("PAYMENT" in l and "REFUND" in l for l in lines[start : start + 3]):
        raise ParseError("City: card settlement columns changed")
    refund = None
    for line in lines[start : start + 8]:
        m = re.fullmatch(r"[A-Z]{3}(?: \d{1,4}\.\d{2,4}){5} ([A-Z]{3}) " + N + " " + N, line)
        if m and m.group(1) == "USD":
            rates.append(ParsedRate("USD", "card_payment", "Card Settlement Rate — Payment Rate", m.group(2)))
            refund = m.group(3)
            break
    else:
        raise ParseError("City: USD card settlement rate not found")

    return ParsedSheet(
        effective_date=effective,
        rates=rates,
        reference=f"circular {hm.group(1)}",
        notes=[f"Card refund rate {refund}"],
    )

"""UCB (United Commercial Bank): daily rate sheet PDF listed on the FX rates page."""
from __future__ import annotations

import re

from ..dates import make, parse_day_month_year
from ..model import Discovered, ParsedRate, ParsedSheet, ParseError

PAGE_URL = "https://www.ucb.com.bd/rates/fx-interest-rates/"
HAS_CARD_RATE = True
N = r"(\d{1,4}\.\d{2,4})"
LINK = re.compile(r'href="(?:https://www\.ucb\.com\.bd/)?(reports/foreign-ex-rates/ucb-rate-sheet(\d{2})(\d{2})(\d{4})\.pdf)"', re.I)


def discover(html: str) -> Discovered:
    found = []
    for m in LINK.finditer(html):
        try:
            d = make(m.group(2), m.group(3), m.group(4))
        except ValueError:
            continue
        # The page sets <base href="https://www.ucb.com.bd/">.
        found.append(Discovered(url="https://www.ucb.com.bd/" + m.group(1), date=d, title=f"Exchange Rates {d}"))
    if not found:
        raise ParseError("UCB: no rate sheet link on the page")
    return max(found, key=lambda x: x.date)


def parse_sheet(text: str) -> ParsedSheet:
    lines = [" ".join(line.split()) for line in text.splitlines()]
    head = next((l for l in lines if l.startswith("Exchange Rate Circular No")), None)
    if not head:
        raise ParseError("UCB: circular header missing")
    hm = re.search(r"Circular No: (\S+) (.+)$", head)
    if not hm:
        raise ParseError(f"UCB: cannot read header {head!r}")
    try:
        effective = parse_day_month_year(hm.group(2))
    except ValueError as e:
        raise ParseError(f"UCB: {e}") from e

    if "INDICATIVE FOREIGN EXCHANGE RATES FOR CLIENTS" not in lines or "TT & OD BC Selling" not in " ".join(lines):
        raise ParseError("UCB: dealing-rate header changed")
    rates: list[ParsedRate] = []
    # TT clean, TT doc, OD sight export, OD transfer | TT & OD, BC selling | currency
    for line in lines:
        m = re.fullmatch(" ".join([N] * 6) + r" ([A-Z]{3})", line)
        if m and m.group(7) in ("USD", "EUR", "GBP"):
            cur = m.group(7)
            rates.append(ParsedRate(cur, "tt_clean_buy", "FC Buying — TT Clean", m.group(1)))
            rates.append(ParsedRate(cur, "tt_od_sell", "FC Selling — TT & OD", m.group(5)))
            rates.append(ParsedRate(cur, "bc_sell", "FC Selling — BC Selling", m.group(6)))

    cash_head = next((i for i, l in enumerate(lines) if l.startswith("Cash Foreign Currency Rate")), None)
    if cash_head is None or not lines[cash_head + 1].startswith("USD GBP EUR"):
        raise ParseError("UCB: cash section changed")
    for line in lines[cash_head + 2 : cash_head + 4]:
        m = re.match(r"(Selling|Buying) " + N + " ", line)
        if m:
            rt = "cash_sell" if m.group(1) == "Selling" else "cash_buy"
            rates.append(ParsedRate("USD", rt, f"Cash {m.group(1)}", m.group(2)))

    try:
        i = lines.index("All Card Related Payment")
    except ValueError as e:
        raise ParseError("UCB: card payment section missing") from e
    if lines[i + 1] != "Currency Payment Rate Refund Rate":
        raise ParseError("UCB: card payment columns changed")
    m = re.fullmatch(r"USD " + N + " " + N, lines[i + 2])
    if not m:
        raise ParseError("UCB: USD card payment rate not found")
    rates.append(ParsedRate("USD", "card_payment", "All Card Related Payment — Payment Rate", m.group(1)))
    return ParsedSheet(
        effective_date=effective,
        rates=rates,
        reference=f"circular {hm.group(1)}",
        notes=[f"Card refund rate {m.group(2)}"],
    )

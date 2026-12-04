"""Prime Bank: daily rate sheet PDF listed on https://www.primebank.com.bd/exchange-rate.

The sheet has no separate card rate. Its notes say credit card settlement uses the
BC selling rate; nothing is said about debit cards, so no card rate is recorded.
"""
from __future__ import annotations

import re

from ..dates import make, parse_day_month_year
from ..model import Discovered, ParsedRate, ParsedSheet, ParseError

PAGE_URL = "https://www.primebank.com.bd/exchange-rate"
HAS_CARD_RATE = False
N = r"(\d{1,4}\.\d{2,4})"
LINK = re.compile(
    r'href="(https://www\.primebank\.com\.bd/assets/foreign-exchange/(\d+)-Rate Sheet '
    r'(\d{1,2}) ([A-Za-z]{3,9}) (\d{4})[^"]*\.pdf)"'
)


def discover_all(html: str) -> list[Discovered]:
    """Every rate sheet linked on the page, newest first, one per date.

    The numeric prefix of the file name is an upload timestamp: a revised sheet for the
    same day wins.
    """
    best: dict[str, tuple[int, Discovered]] = {}
    for m in LINK.finditer(html):
        try:
            d = make(m.group(3), m.group(4), m.group(5))
        except ValueError:
            continue
        stamp = int(m.group(2))
        if d not in best or stamp > best[d][0]:
            best[d] = (stamp, Discovered(url=m.group(1), date=d, title=f"Rate Sheet {m.group(3)} {m.group(4)} {m.group(5)}"))
    if not best:
        raise ParseError("Prime: no rate sheet link on the page")
    return [best[d][1] for d in sorted(best, reverse=True)]


def discover(html: str) -> Discovered:
    """Newest sheet."""
    return discover_all(html)[0]


def _collapse(line: str) -> str:
    """Bold text in this PDF is extracted with every character repeated 8 times."""
    return re.sub(r"(.)\1{7}", r"\1", line)


def parse_sheet(text: str) -> ParsedSheet:
    lines = [" ".join(line.split()) for line in text.splitlines()]
    head = next((l for l in lines if l.startswith("EXCHANGE RATE CIRCULAR NO")), None)
    if not head:
        raise ParseError("Prime: circular header missing")
    hm = re.search(r"CIRCULAR NO: (\S+) Value Date:\s*(.+)$", head)
    if not hm:
        raise ParseError(f"Prime: cannot read header {head!r}")
    try:
        effective = parse_day_month_year(hm.group(2))
    except ValueError as e:
        raise ParseError(f"Prime: {e}") from e

    if "TT & OD BC TT CLEAN TT (DOC) OD SIGHT (EXP) OD TRANSFER" not in lines:
        raise ParseError("Prime: dealing-rate header changed")
    rates: list[ParsedRate] = []
    for line in lines:
        m = re.fullmatch(N + " " + N + r" ([A-Z]{3}) " + N + " " + N + " " + N + " " + N, line)
        if m and m.group(3) in ("USD", "EUR", "GBP"):
            cur = m.group(3)
            rates.append(ParsedRate(cur, "tt_od_sell", "TT & OD Selling", m.group(1)))
            rates.append(ParsedRate(cur, "bc_sell", "BC Selling", m.group(2)))
            rates.append(ParsedRate(cur, "tt_clean_buy", "TT Clean Buying", m.group(4)))

    try:
        i = lines.index("CASH FOREIGN CURRENCY:")
    except ValueError as e:
        raise ParseError("Prime: cash section missing") from e
    if lines[i + 1] != "SELLING CURRENCY BUYING":
        raise ParseError("Prime: cash header changed")
    for line in lines[i + 2 : i + 6]:
        m = re.fullmatch(N + r" ([A-Z]{3}) " + N, line)
        if m and m.group(2) in ("USD", "EUR", "GBP"):
            rates.append(ParsedRate(m.group(2), "cash_sell", "Cash Selling", m.group(1)))
            rates.append(ParsedRate(m.group(2), "cash_buy", "Cash Buying", m.group(3)))

    notes = []
    if any("CREDIT CARDS PAYMENT SETTLEMENT RATES WILL BE SAME AS BC SELLING RATES" in _collapse(l) for l in lines):
        notes.append("The sheet says credit card settlement uses the BC selling rate")
    return ParsedSheet(effective_date=effective, rates=rates, reference=f"circular {hm.group(1)}", notes=notes)

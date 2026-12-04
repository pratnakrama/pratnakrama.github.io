"""MTB (Mutual Trust Bank): the exchange-rate tables on the homepage.

MTB publishes TT buying, BC selling and cash rates only. There is no card rate,
so no card profile can be calculated from this source.
"""
from __future__ import annotations

import re
from html.parser import HTMLParser

from ..dates import parse_day_month_year
from ..model import ParsedRate, ParsedSheet, ParseError

PAGE_URL = "https://www.mutualtrustbank.com/"
HAS_CARD_RATE = False
NUM = r"\d{1,4}\.\d{2,4}"


class _Tables(HTMLParser):
    """Rows of every <table class="... rev-exchange-currencry ..."> plus the
    text of the <h5 class="rev-rates-date">."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.tables: list[list[list[str]]] = []
        self.date_text = ""
        self._in_table = False
        self._in_date = False
        self._row: list[str] | None = None
        self._cell: list[str] | None = None

    def handle_starttag(self, tag, attrs):
        classes = (dict(attrs).get("class") or "").split()
        if tag == "table" and "rev-exchange-currencry" in classes:
            self._in_table = True
            self.tables.append([])
        elif tag == "h5" and "rev-rates-date" in classes:
            self._in_date = True
        elif self._in_table and tag == "tr":
            self._row = []
        elif self._in_table and tag in ("td", "th"):
            self._cell = []

    def handle_endtag(self, tag):
        if tag == "h5":
            self._in_date = False
        elif not self._in_table:
            return
        elif tag in ("td", "th") and self._cell is not None and self._row is not None:
            self._row.append(" ".join("".join(self._cell).split()))
            self._cell = None
        elif tag == "tr" and self._row is not None:
            self.tables[-1].append(self._row)
            self._row = None
        elif tag == "table":
            self._in_table = False

    def handle_data(self, data):
        if self._cell is not None:
            self._cell.append(data)
        elif self._in_date:
            self.date_text += data


def parse_home(html: str) -> ParsedSheet:
    p = _Tables()
    p.feed(html)
    if len(p.tables) < 2:
        raise ParseError("MTB: exchange rate tables not found")
    dealing, cash = p.tables[0], p.tables[1]
    if dealing[0] != ["Currency", "Buying (TT)", "Selling (BC)"]:
        raise ParseError(f"MTB: unexpected header {dealing[0]!r}")
    if cash[0] != ["Cash Currency", "Buying", "Selling"]:
        raise ParseError(f"MTB: unexpected cash header {cash[0]!r}")
    try:
        effective = parse_day_month_year(p.date_text)
    except ValueError as e:
        raise ParseError(f"MTB: {e}") from e

    rates: list[ParsedRate] = []
    for table, (buy_type, buy_label, sell_type, sell_label) in (
        (dealing, ("tt_clean_buy", "Buying (TT)", "bc_sell", "Selling (BC)")),
        (cash, ("cash_buy", "Cash Buying", "cash_sell", "Cash Selling")),
    ):
        for row in table[1:]:
            if len(row) != 3 or not re.fullmatch(r"[A-Z]{3}", row[0]):
                raise ParseError(f"MTB: unexpected row {row!r}")
            if row[0] not in ("USD", "EUR", "GBP"):
                continue
            if not (re.fullmatch(NUM, row[1]) and re.fullmatch(NUM, row[2])):
                raise ParseError(f"MTB: bad numbers in {row!r}")
            rates.append(ParsedRate(row[0], buy_type, buy_label, row[1]))
            rates.append(ParsedRate(row[0], sell_type, sell_label, row[2]))
    return ParsedSheet(effective_date=effective, rates=rates)

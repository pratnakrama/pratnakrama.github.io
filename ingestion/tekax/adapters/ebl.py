"""EBL: the server-rendered rate widget on https://www.ebl.com.bd/forexrate."""
from __future__ import annotations

import re
from html.parser import HTMLParser

from ..dates import parse_day_month_year
from ..model import ParsedRate, ParsedSheet, ParseError

PAGE_URL = "https://www.ebl.com.bd/forexrate"
EXPECTED_HEADER = ["currency", "t.t clean buying", "b.c selling"]
NUM = r"(\d{2,4}\.\d{1,4})"


class _WidgetParser(HTMLParser):
    """Collects the header cells and the row cells of the first table inside the
    element whose class list contains `exchangeratediv`."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.depth = 0  # >0 while inside the widget
        self.in_table = False
        self.done = False
        self.header: list[str] = []
        self.rows: list[list[str]] = []
        self._cell: list[str] | None = None
        self._row: list[str] | None = None
        self._row_is_header = False

    def handle_starttag(self, tag, attrs):
        if self.done:
            return
        classes = (dict(attrs).get("class") or "").split()
        if self.depth == 0 and "exchangeratediv" in classes:
            self.depth = 1
            return
        if self.depth == 0:
            return
        self.depth += 1
        if tag == "table":
            self.in_table = True
        elif self.in_table and tag == "tr":
            self._row = []
            self._row_is_header = True
        elif self.in_table and tag in ("td", "th"):
            self._cell = []
            if tag == "td":
                self._row_is_header = False

    def handle_endtag(self, tag):
        if self.depth == 0 or self.done:
            return
        if tag in ("td", "th") and self._cell is not None and self._row is not None:
            text = " ".join("".join(self._cell).split())
            self._row.append(text)
            self._cell = None
        elif tag == "tr" and self._row is not None:
            if self._row_is_header and not self.header:
                self.header = self._row
            elif self._row:
                self.rows.append(self._row)
            self._row = None
        elif tag == "table":
            self.done = True
        self.depth -= 1

    def handle_data(self, data):
        if self._cell is not None:
            self._cell.append(data)


def parse_widget(html: str) -> ParsedSheet:
    p = _WidgetParser()
    p.feed(html)
    if not p.header:
        raise ParseError("EBL: rate widget not found")
    if [h.lower() for h in p.header] != EXPECTED_HEADER:
        raise ParseError(f"EBL: unexpected widget header {p.header!r}")

    rates: list[ParsedRate] = []
    card: str | None = None
    effective: str | None = None
    for row in p.rows:
        if len(row) == 3 and re.fullmatch(r"[A-Z]{3}", row[0]):
            if not (re.fullmatch(NUM, row[1]) and re.fullmatch(NUM, row[2])):
                raise ParseError(f"EBL: bad numbers in row {row!r}")
            rates.append(ParsedRate(row[0], "tt_clean_buy", "T.T Clean Buying", row[1]))
            rates.append(ParsedRate(row[0], "bc_sell", "B.C Selling", row[2]))
            continue
        if len(row) == 1:
            m = re.fullmatch(r"All Card Related Payment:\s*USD\s*1\s*=\s*" + NUM, row[0], re.I)
            if m:
                card = m.group(1)
                continue
            if row[0].lower().startswith("as on"):
                try:
                    effective = parse_day_month_year(row[0])
                except ValueError as e:
                    raise ParseError(f"EBL: {e}") from e
                continue
        raise ParseError(f"EBL: unexpected widget row {row!r}")

    if card is None:
        raise ParseError("EBL: card payment rate missing")
    if effective is None:
        raise ParseError("EBL: 'As on' date missing")
    rates.append(ParsedRate("USD", "card_payment", "All Card Related Payment", card))
    return ParsedSheet(effective_date=effective, rates=rates)

from __future__ import annotations

from dataclasses import dataclass, field
from decimal import Decimal

# Rate types and the bank's direction for each (from the bank's perspective).
DIRECTION = {
    "tt_clean_buy": "buys_foreign_currency",
    "cash_buy": "buys_foreign_currency",
    "tt_od_sell": "sells_foreign_currency",
    "bc_sell": "sells_foreign_currency",
    "cash_sell": "sells_foreign_currency",
    "card_payment": "sells_foreign_currency",
}


class ParseError(Exception):
    """The document did not have the expected shape. Never guess around it."""


@dataclass(frozen=True)
class ParsedRate:
    currency: str
    rate_type: str
    label: str
    raw: str
    units: str = "1"

    @property
    def normalized(self) -> str:
        value = Decimal(self.raw) / Decimal(self.units)
        return format(value.normalize(), "f") if self.units != "1" else self.raw


@dataclass
class ParsedSheet:
    effective_date: str  # YYYY-MM-DD
    rates: list[ParsedRate]
    reference: str = ""  # circular / serial number printed on the sheet
    notes: list[str] = field(default_factory=list)

    def get(self, currency: str, rate_type: str) -> ParsedRate | None:
        for r in self.rates:
            if r.currency == currency and r.rate_type == rate_type:
                return r
        return None


@dataclass
class Discovered:
    url: str
    date: str  # YYYY-MM-DD from the link, checked against the document later
    title: str

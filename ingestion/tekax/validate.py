"""Sanity checks on a parsed sheet before it can be published."""
from __future__ import annotations

from datetime import date, timedelta
from decimal import Decimal

from .model import ParsedSheet

USD_BOUNDS = (Decimal("80"), Decimal("200"))
# The card rate is a selling rate; it should sit close to the bank's BC selling rate.
CARD_VS_BC_TOLERANCE = Decimal("0.03")


def check_sheet(
    sheet: ParsedSheet, today: date, expected_date: str | None = None, require_card: bool = True
) -> list[str]:
    issues: list[str] = []
    eff = date.fromisoformat(sheet.effective_date)
    if eff > today + timedelta(days=1):
        issues.append(f"effective date {eff} is in the future")
    if expected_date and expected_date != sheet.effective_date:
        issues.append(f"link says {expected_date} but the document says {sheet.effective_date}")

    card = sheet.get("USD", "card_payment")
    if card is None and require_card:
        issues.append("no USD card payment rate")
    if not any(r.currency == "USD" for r in sheet.rates):
        issues.append("no USD rates")

    seen = set()
    for r in sheet.rates:
        key = (r.currency, r.rate_type)
        if key in seen:
            issues.append(f"duplicate {r.currency} {r.rate_type}")
        seen.add(key)
        value = Decimal(r.normalized)
        if value <= 0:
            issues.append(f"{r.currency} {r.rate_type} is not positive")
        if r.currency == "USD" and not (USD_BOUNDS[0] <= value <= USD_BOUNDS[1]):
            issues.append(f"USD {r.rate_type} {value} outside {USD_BOUNDS}")

    for cur in {r.currency for r in sheet.rates}:
        buy = sheet.get(cur, "tt_clean_buy")
        for sell_type in ("bc_sell", "tt_od_sell", "card_payment"):
            sell = sheet.get(cur, sell_type)
            if buy and sell and Decimal(sell.normalized) < Decimal(buy.normalized):
                issues.append(f"{cur} {sell_type} is below the TT clean buying rate")

    bc = sheet.get("USD", "bc_sell")
    if card and bc:
        gap = abs(Decimal(card.normalized) - Decimal(bc.normalized)) / Decimal(bc.normalized)
        if gap > CARD_VS_BC_TOLERANCE:
            issues.append(f"USD card rate differs from BC selling by {gap:.2%}")
    return issues

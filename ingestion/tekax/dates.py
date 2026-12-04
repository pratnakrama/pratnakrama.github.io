from __future__ import annotations

import re
from datetime import date

MONTHS = {
    m: i
    for i, names in enumerate(
        [
            ("jan", "january"),
            ("feb", "february"),
            ("mar", "march"),
            ("apr", "april"),
            ("may",),
            ("jun", "june"),
            ("jul", "july"),
            ("aug", "august"),
            ("sep", "sept", "september"),
            ("oct", "october"),
            ("nov", "november"),
            ("dec", "december"),
        ],
        start=1,
    )
    for m in names
}


def make(day: str | int, month: str | int, year: str | int) -> str:
    """Build an ISO date; two-digit years are 20xx. Raises ValueError on nonsense."""
    if isinstance(month, str) and not month.isdigit():
        key = month.strip().lower()
        if key not in MONTHS:
            raise ValueError(f"unknown month {month!r}")
        month = MONTHS[key]
    y = int(year)
    if y < 100:
        y += 2000
    return date(y, int(month), int(day)).isoformat()


_DMY_NAME = re.compile(r"(\d{1,2})[\s/_-]+([A-Za-z]{3,9})[\s,/_-]+(\d{2,4})")
_DMY_NUM = re.compile(r"(\d{1,2})-(\d{1,2})-(\d{4})")
_MDY_NAME = re.compile(r"([A-Za-z]{3,9})\s+(\d{1,2}),\s*(\d{4})")


def parse_day_month_year(text: str) -> str:
    """'03 December, 2026', '3/Dec/26', '3-Dec-26', '03_Dec_2026', '03-12-2026',
    'December 3, 2026'."""
    m = _MDY_NAME.search(text)
    if m and m.group(1).lower() in MONTHS:
        return make(m.group(2), m.group(1), m.group(3))
    m = _DMY_NAME.search(text)
    if m:
        return make(m.group(1), m.group(2), m.group(3)[:4])
    m = _DMY_NUM.search(text)
    if m:
        return make(m.group(1), m.group(2), m.group(3))
    raise ValueError(f"no date in {text!r}")

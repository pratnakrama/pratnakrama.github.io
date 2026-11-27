/**
 * Structured historical dates.
 *
 * Years use historical numbering: negative = BCE, positive = CE, and there is
 * no year 0 (1 BCE is followed by 1 CE). Months/days are only meaningful for
 * CE dates and are validated against the proleptic Gregorian calendar.
 */

export interface DatePoint {
  year: number;
  month?: number;
  day?: number;
}

export type Granularity = 'approximate' | 'year' | 'month' | 'exact_date';

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

/** Returns an error message, or null if the point is a valid calendar date. */
export function validateDatePoint(p: DatePoint): string | null {
  if (!Number.isInteger(p.year) || p.year === 0) {
    return 'year must be a non-zero integer (use -1 for 1 BCE)';
  }
  if (p.day !== undefined && p.month === undefined) return 'day given without month';
  if (p.month !== undefined) {
    if (!Number.isInteger(p.month) || p.month < 1 || p.month > 12) return 'month must be 1–12';
    if (p.year < 0) return 'month/day precision is not supported for BCE dates';
  }
  if (p.day !== undefined) {
    const max = daysInMonth(p.year, p.month!);
    if (!Number.isInteger(p.day) || p.day < 1 || p.day > max) {
      return `day must be 1–${max} for ${p.year}-${String(p.month).padStart(2, '0')}`;
    }
  }
  return null;
}

/**
 * Numeric chronological key, expressed in decimal years so it can be compared
 * directly with epoch boundaries: 1971-03-25 → 1971.0325, 450 BCE → -450.
 */
export function toSortKey(p: DatePoint): number {
  const month = p.month ?? 0;
  const day = p.day ?? 0;
  const frac = month / 100 + day / 10000;
  return Math.round((p.year + (p.year < 0 ? -frac : frac)) * 10000) / 10000;
}

export function compareDatePoints(a: DatePoint, b: DatePoint): number {
  return toSortKey(a) - toSortKey(b);
}

export function granularityOf(start: DatePoint, approx: boolean, hasEnd: boolean): Granularity {
  if (approx || hasEnd) return 'approximate';
  if (start.day !== undefined) return 'exact_date';
  if (start.month !== undefined) return 'month';
  return 'year';
}

/** ISO-8601-style string for CE dates (e.g. "0606", "1971-03-25"); undefined for BCE. */
export function toIso(p: DatePoint): string | undefined {
  if (p.year < 0) return undefined;
  const y = String(p.year).padStart(4, '0');
  if (p.month === undefined) return y;
  const m = String(p.month).padStart(2, '0');
  if (p.day === undefined) return `${y}-${m}`;
  return `${y}-${m}-${String(p.day).padStart(2, '0')}`;
}

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';

/** Converts Bengali numerals to ASCII digits, leaving other characters intact. */
export function bnDigitsToAscii(s: string): string {
  return s.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

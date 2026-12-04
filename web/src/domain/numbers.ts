import Big from 'big.js';
import type { Decimal, Lang } from './types';

/** Technical input limit for safe processing; not a legal transaction limit. */
export const MAX_INPUT = '10000000';

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';

export type ParseResult =
  | { kind: 'empty' }
  | { kind: 'ok'; value: Decimal }
  | { kind: 'error'; reason: 'format' | 'negative' | 'too_large' | 'precision' };

/** Convert Bangla digits to ASCII; leaves other characters untouched. */
export function toAsciiDigits(input: string): string {
  return input.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

/**
 * Parse a user-entered amount (English or Bangla digits) into a canonical
 * decimal string. Accepts plain numbers, optional thousands separators in a
 * valid international (1,234,567) or South Asian (12,34,567) pattern, and up
 * to `maxDecimals` fractional digits. Ambiguous strings are rejected.
 */
export function parseAmount(input: string, maxDecimals = 2): ParseResult {
  const s = toAsciiDigits(input).trim().replace(/\s+/g, '');
  if (s === '') return { kind: 'empty' };
  if (s.startsWith('-')) return { kind: 'error', reason: 'negative' };

  const plain = /^\d+(\.\d+)?$/;
  const intl = /^\d{1,3}(,\d{3})+(\.\d+)?$/;
  const southAsian = /^\d{1,2}(,\d{2})*,\d{3}(\.\d+)?$/;
  if (!(plain.test(s) || intl.test(s) || southAsian.test(s) || /^\.\d+$/.test(s))) {
    return { kind: 'error', reason: 'format' };
  }
  const clean = s.replace(/,/g, '');
  const frac = clean.split('.')[1];
  if (frac && frac.length > maxDecimals) return { kind: 'error', reason: 'precision' };

  const value = new Big(clean.startsWith('.') ? `0${clean}` : clean);
  if (value.gt(MAX_INPUT)) return { kind: 'error', reason: 'too_large' };
  return { kind: 'ok', value: value.toString() };
}

/** Rate input allows more precision than amounts. */
export function parseRate(input: string): ParseResult {
  const r = parseAmount(input, 6);
  if (r.kind === 'ok' && new Big(r.value).lte(0)) return { kind: 'error', reason: 'format' };
  return r;
}

function localizeDigits(s: string, lang: Lang): string {
  return lang === 'bn' ? s.replace(/\d/g, (d) => BN_DIGITS[Number(d)]) : s;
}

/** Group an integer string South-Asian style: 12,34,567. */
function groupSouthAsian(int: string): string {
  if (int.length <= 3) return int;
  const last3 = int.slice(-3);
  const rest = int.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${rest},${last3}`;
}

/**
 * Format a decimal string for display. Rounds half-up to `dp` places using
 * decimal arithmetic (no floats) and groups digits in lakh/crore style.
 */
export function formatDecimal(value: Decimal, lang: Lang, dp = 2): string {
  const fixed = new Big(value).round(dp, Big.roundHalfUp).toFixed(dp);
  const negative = fixed.startsWith('-');
  const [int, frac] = fixed.replace('-', '').split('.');
  const out = groupSouthAsian(int) + (frac ? `.${frac}` : '');
  return localizeDigits((negative ? '-' : '') + out, lang);
}

/** Show a rate with its original source precision. */
export function formatRate(value: Decimal, lang: Lang): string {
  return localizeDigits(value, lang);
}

export function formatPercent(fraction: Decimal, lang: Lang): string {
  const pct = new Big(fraction).times(100);
  const s = pct.round(2, Big.roundHalfUp).toString();
  return `${localizeDigits(s, lang)}%`;
}

export function localNumber(n: number | string, lang: Lang): string {
  return localizeDigits(String(n), lang);
}

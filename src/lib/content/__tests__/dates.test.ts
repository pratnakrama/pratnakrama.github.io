import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bnDigitsToAscii,
  granularityOf,
  toIso,
  toSortKey,
  validateDatePoint,
} from '../dates';

test('toSortKey encodes CE dates as decimal years', () => {
  assert.equal(toSortKey({ year: 1971, month: 3, day: 25 }), 1971.0325);
  assert.equal(toSortKey({ year: 1971, month: 12, day: 16 }), 1971.1216);
  assert.equal(toSortKey({ year: 606 }), 606);
});

test('toSortKey keeps BCE years ordered before CE', () => {
  assert.equal(toSortKey({ year: -450 }), -450);
  assert.ok(toSortKey({ year: -450 }) < toSortKey({ year: -100 }));
  assert.ok(toSortKey({ year: -1 }) < toSortKey({ year: 1 }));
});

test('sort keys preserve day order within a year', () => {
  const a = toSortKey({ year: 1952, month: 2, day: 21 });
  const b = toSortKey({ year: 1952, month: 2, day: 23 });
  const c = toSortKey({ year: 1952, month: 10, day: 1 });
  assert.ok(a < b && b < c);
});

test('validateDatePoint rejects impossible dates', () => {
  assert.equal(validateDatePoint({ year: 1956, month: 2, day: 29 }), null); // leap year
  assert.match(validateDatePoint({ year: 1955, month: 2, day: 29 })!, /day must be 1–28/);
  assert.match(validateDatePoint({ year: 1971, month: 4, day: 31 })!, /day must be 1–30/);
  assert.match(validateDatePoint({ year: 0 })!, /non-zero/);
  assert.match(validateDatePoint({ year: 1971, day: 3 })!, /without month/);
  assert.match(validateDatePoint({ year: -300, month: 1 })!, /BCE/);
  assert.match(validateDatePoint({ year: 1900, month: 13 })!, /1–12/);
});

test('granularityOf reflects precision and uncertainty', () => {
  assert.equal(granularityOf({ year: 1971, month: 3, day: 25 }, false, false), 'exact_date');
  assert.equal(granularityOf({ year: 1971, month: 3 }, false, false), 'month');
  assert.equal(granularityOf({ year: 1204 }, false, false), 'year');
  assert.equal(granularityOf({ year: 750 }, true, false), 'approximate');
  assert.equal(granularityOf({ year: -450 }, false, true), 'approximate');
});

test('toIso pads years and omits BCE', () => {
  assert.equal(toIso({ year: 606 }), '0606');
  assert.equal(toIso({ year: 1971, month: 3, day: 5 }), '1971-03-05');
  assert.equal(toIso({ year: -450 }), undefined);
});

test('bnDigitsToAscii converts Bengali numerals only', () => {
  assert.equal(bnDigitsToAscii('২১ ফেব্রুয়ারি ১৯৫২'), '21 ফেব্রুয়ারি 1952');
});

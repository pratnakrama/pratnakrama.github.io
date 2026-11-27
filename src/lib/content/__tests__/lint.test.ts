import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  collapseIndianNumbers,
  countBnSentences,
  countEnSentences,
  countWords,
  extractNumbers,
  findBannedTerms,
  lintEvent,
  stripAllowed,
} from '../lint';
import type { CompiledEvent } from '../schema';

test('countEnSentences ignores abbreviations, initials and decimals', () => {
  assert.equal(
    countEnSentences(
      'Lieutenant-General A.A.K. Niazi signed at 16:31. Approximately 93,000 personnel laid down arms.'
    ),
    2
  );
  assert.equal(countEnSentences('Maj. Gen. Rao Farman Ali signed. Lt. Gen. Tikka Khan approved.'), 2);
  assert.equal(countEnSentences('Weight standardised at 10.8 grams.'), 1);
  assert.equal(countEnSentences('c. 450 BCE settlement layers were dated.'), 1);
  assert.equal(countEnSentences('No terminal punctuation'), 1);
});

test('countBnSentences splits on the dari', () => {
  assert.equal(countBnSentences('প্রথম বাক্য। দ্বিতীয় বাক্য।'), 2);
  assert.equal(countBnSentences('একটি বাক্য'), 1);
});

test('countWords counts tokens with letters or digits', () => {
  assert.equal(countWords('United Nations admits Bangladesh as member'), 6);
  assert.equal(countWords('জাতিসংঘের ১৩৮তম সদস্য — বাংলাদেশ'), 4);
});

test('findBannedTerms matches English whole words case-insensitively', () => {
  assert.deepEqual(findBannedTerms('A Historic vote', ['historic'], 'en'), ['historic']);
  assert.deepEqual(findBannedTerms('historical records', ['historic'], 'en'), []);
});

test('findBannedTerms matches Bengali as substrings (suffixes attach)', () => {
  assert.deepEqual(findBannedTerms('ঐতিহাসিকভাবে স্বীকৃত', ['ঐতিহাসিক'], 'bn'), ['ঐতিহাসিক']);
});

test('stripAllowed exempts proper names', () => {
  const text = stripAllowed('Home Ministry files Agartala Conspiracy Case', ['Agartala Conspiracy Case']);
  assert.deepEqual(findBannedTerms(text, ['conspiracy'], 'en'), []);
});

test('collapseIndianNumbers sums compound figures', () => {
  assert.equal(collapseIndianNumbers('2 কোটি 20 লক্ষ টাকা'), '22000000 টাকা');
  assert.equal(collapseIndianNumbers('66 সহস্রাধিক নৌকা'), '66000 নৌকা');
});

test('extractNumbers normalises separators, Bengali digits and multipliers', () => {
  assert.deepEqual(extractNumbers('about 93,000 personnel'), ['93000']);
  assert.deepEqual(extractNumbers('প্রায় ৯৩,০০০ সেনা'), ['93000']);
  assert.deepEqual(extractNumbers('২ কোটি ২০ লক্ষ টাকা'), ['22000000']);
  assert.deepEqual(extractNumbers('22 million rupees'), ['22000000']);
  assert.deepEqual(extractNumbers('at 16:31 in 1971'), ['1971']);
});

function event(overrides: Partial<CompiledEvent> = {}): CompiledEvent {
  return {
    id: 'test-event',
    date: { start: { year: 1971 }, approx: false, display: { en: '1971', bn: '১৯৭১' } },
    domain: 'polity_law',
    tags: ['test'],
    headline: { en: 'Assembly adopts resolution', bn: 'পরিষদে প্রস্তাব গৃহীত' },
    record: {
      en: 'The assembly adopted the resolution by 160 votes.',
      bn: 'পরিষদ ১৬০ ভোটে প্রস্তাবটি গ্রহণ করে।',
    },
    sources: ['src'],
    sortKey: 1971,
    granularity: 'year',
    epochId: 'republic',
    ...overrides,
  };
}
const banned = { en: ['historic'], bn: ['ঐতিহাসিক'], allow: { en: [], bn: [] } };

test('lintEvent passes a clean record', () => {
  assert.deepEqual(
    lintEvent(event(), banned).filter((i) => i.level !== 'info'),
    []
  );
});

test('lintEvent flags banned terms as errors in either language', () => {
  const issues = lintEvent(
    event({ headline: { en: 'Historic resolution adopted', bn: 'ঐতিহাসিক প্রস্তাব গৃহীত' } }),
    banned
  );
  const fields = issues.filter((i) => i.rule === 'banned-term' && i.level === 'error').map((i) => i.field);
  assert.deepEqual(fields.sort(), ['headline.bn', 'headline.en']);
});

test('lintEvent flags figures present in only one language', () => {
  const issues = lintEvent(
    event({
      record: {
        en: 'The assembly adopted the resolution by 160 votes in the 300-seat house.',
        bn: 'পরিষদ ১৬০ ভোটে প্রস্তাবটি গ্রহণ করে।',
      },
    }),
    banned
  );
  const parity = issues.find((i) => i.rule === 'parity-numbers');
  assert.ok(parity);
  assert.match(parity!.message, /only in English: 300/);
});

test('lintEvent warns on over-long headlines', () => {
  const issues = lintEvent(
    event({
      headline: {
        en: 'The assembly formally adopts the long and detailed resolution today',
        bn: 'পরিষদে প্রস্তাব গৃহীত',
      },
    }),
    banned
  );
  assert.ok(issues.some((i) => i.rule === 'headline-length' && i.field === 'headline.en'));
});

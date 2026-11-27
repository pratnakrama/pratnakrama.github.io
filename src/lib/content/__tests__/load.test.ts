import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pruneEmpty } from '../load';
import { EventSchema } from '../schema';

test('pruneEmpty drops blank optional values left by the editor', () => {
  assert.deepEqual(
    pruneEmpty({
      id: 'x',
      sourceLine: { en: '', bn: '  ' },
      outcomes: { en: [], bn: [''] },
      date: { start: { year: 1971, month: null, day: undefined }, approx: false },
    }),
    { id: 'x', date: { start: { year: 1971 }, approx: false } }
  );
});

test('pruneEmpty keeps zero and false', () => {
  assert.deepEqual(pruneEmpty({ a: 0, b: false }), { a: 0, b: false });
});

test('a record with blank optional fields validates after pruning', () => {
  const raw = {
    id: 'blank-optionals',
    date: { start: { year: 1971, month: 3, day: 7 }, display: { en: '7 March 1971', bn: '৭ মার্চ ১৯৭১' } },
    domain: 'polity_law',
    tags: ['test'],
    headline: { en: 'Assembly adopts resolution', bn: 'পরিষদে প্রস্তাব গৃহীত' },
    record: { en: 'The assembly adopted it.', bn: 'পরিষদ এটি গ্রহণ করে।' },
    sources: ['src'],
    sourceLine: { en: '', bn: '' },
    excerpt: { text: { en: '', bn: '' }, language: { en: '', bn: '' } },
    disputed: { metric: { en: '', bn: '' }, claims: [] },
  };
  assert.equal(EventSchema.safeParse(raw).success, false);
  assert.equal(EventSchema.safeParse(pruneEmpty(raw)).success, true);
});

test('a required field left blank still fails', () => {
  const res = EventSchema.safeParse(pruneEmpty({ id: 'x', headline: { en: '', bn: '' } }));
  assert.equal(res.success, false);
});

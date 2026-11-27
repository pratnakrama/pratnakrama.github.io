/**
 * Integration test: the real /content tree must load, compile and lint
 * without errors.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadContent } from '../load';
import { compileContent } from '../compile';
import { lintContent } from '../lint';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');
const { loaded, issues: loadIssues } = loadContent(join(repoRoot, 'content'), repoRoot);
const { content, issues: compileIssues } = compileContent(loaded);
const lintIssues = lintContent(content, loaded.bannedTerms);
const errors = [...loadIssues, ...compileIssues, ...lintIssues].filter((i) => i.level === 'error');

test('content has no errors', () => {
  assert.deepEqual(
    errors.map((e) => `${e.rule} ${e.file ?? e.id} ${e.field ?? ''}: ${e.message}`),
    []
  );
});

test('content is non-trivial and sorted chronologically', () => {
  assert.ok(content.events.length > 0);
  for (let i = 1; i < content.events.length; i++) {
    assert.ok(content.events[i - 1].sortKey <= content.events[i].sortKey);
  }
});

test('every event belongs to an epoch and cites known sources', () => {
  const epochIds = new Set(content.epochs.map((e) => e.id));
  const sourceIds = new Set(content.sources.map((s) => s.id));
  for (const ev of content.events) {
    assert.ok(epochIds.has(ev.epochId), `${ev.id} has no epoch`);
    for (const s of ev.sources) assert.ok(sourceIds.has(s), `${ev.id} cites unknown ${s}`);
  }
});

test('epoch bands are contiguous', () => {
  for (let i = 1; i < content.epochs.length; i++) {
    assert.equal(content.epochs[i].startYear, content.epochs[i - 1].endYear);
  }
});

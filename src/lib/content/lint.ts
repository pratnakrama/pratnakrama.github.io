/**
 * Editorial lint for the register's style policy (see README):
 * no evaluative adjectives, telegraphic length limits, every record sourced,
 * and the English and Bengali texts saying the same thing.
 */
import { type BannedTerms, type BilingualText, type CompiledContent, type CompiledEvent } from './schema';
import { bnDigitsToAscii } from './dates';
import { type Issue, type IssueLevel } from './issues';

export const LIMITS = {
  headlineWords: 8,
  recordSentences: 3,
  /** Bengali record shorter than this fraction of the English (in characters) suggests an omission. */
  minBnToEnLengthRatio: 0.6,
  maxBnToEnLengthRatio: 1.6,
  /** Numbers below this are ignored by the parity check (clock times, small counts written as words). */
  parityMinNumber: 100,
};

// ---------- text utilities ----------

export function countWords(s: string): number {
  return s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

const EN_ABBREVIATIONS = new Set([
  'c', 'ca', 'approx', 'no', 'nos', 'vol', 'vols', 'art', 'sec', 'para', 'pp', 'p', 'ed', 'eds',
  'mr', 'mrs', 'ms', 'dr', 'prof', 'sk', 'st', 'mt', 'ft', 'gen', 'lt', 'maj', 'col', 'capt', 'brig',
  'cmdr', 'adm', 'sgt', 'gov', 'govt', 'hon', 'jr', 'sr', 'vs', 'etc', 'e.g', 'i.e', 'u.s', 'u.k', 'u.n',
]);

/** Counts sentences, ignoring abbreviations ("Lt.", "Maj. Gen.") and initials ("A.A.K."). */
export function countEnSentences(s: string): number {
  const text = s.trim();
  if (!text) return 0;
  let count = 0;
  const re = /([.!?])(["'”’)]*)(\s+|$)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const end = m.index + m[0].length;
    const before = text.slice(0, m.index);
    const lastToken = (before.split(/\s+/).pop() ?? '').toLowerCase();
    const isEndOfText = end >= text.length;
    if (!isEndOfText) {
      if (m[1] === '.' && (EN_ABBREVIATIONS.has(lastToken) || /^(?:[a-z]\.)*[a-z]$/.test(lastToken))) continue;
      const next = text.slice(end, end + 1);
      if (next && !/[A-Z0-9"“(]/.test(next)) continue;
    }
    count++;
  }
  // Text without terminal punctuation is still one sentence.
  if (!/[.!?]["'”’)]*\s*$/.test(text)) count++;
  return count;
}

/** Bengali sentences end with the dari (।) or ?/!. */
export function countBnSentences(s: string): number {
  const text = s.trim();
  if (!text) return 0;
  const parts = text.split(/[।?!]+/).filter((p) => p.trim().length > 0);
  return parts.length;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Removes allow-listed proper names (e.g. "Agartala Conspiracy Case") before matching. */
export function stripAllowed(text: string, allowed: string[] = []): string {
  let out = text;
  for (const phrase of allowed) {
    out = out.replace(new RegExp(escapeRegExp(phrase), 'giu'), ' ');
  }
  return out;
}

export function findBannedTerms(text: string, terms: string[], lang: 'en' | 'bn'): string[] {
  const hits: string[] = [];
  for (const term of terms) {
    if (lang === 'en') {
      const re = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(term)}(?![\\p{L}\\p{N}])`, 'iu');
      if (re.test(text)) hits.push(term);
    } else if (text.includes(term)) {
      hits.push(term);
    }
  }
  return hits;
}

const MULTIPLIERS: [RegExp, number][] = [
  [/^\s*(?:হাজার|সহস্র)/, 1_000],
  [/^\s*(?:লক্ষ|লাখ)/, 100_000],
  [/^\s*কোটি/, 10_000_000],
  [/^\s*thousand\b/i, 1_000],
  [/^\s*million\b/i, 1_000_000],
];

/**
 * Numbers ≥ parityMinNumber, with thousands separators removed, Bengali digits
 * normalised, and multiplier words applied ("৬৬ সহস্রাধিক" → 66000,
 * "1.5 million" → 1500000). Bengali number words ("চার") are not parsed.
 */
const BN_UNITS: Record<string, number> = {
  কোটি: 10_000_000,
  লক্ষ: 100_000,
  লাখ: 100_000,
  হাজার: 1_000,
  সহস্র: 1_000,
};
const BN_GROUP = String.raw`(\d+(?:\.\d+)?)\s*(কোটি|লক্ষ|লাখ|হাজার|সহস্র)[\p{L}\p{M}]*`;

/** Collapses compound Indian-system figures: "২ কোটি ২০ লক্ষ" → "22000000". */
export function collapseIndianNumbers(asciiDigits: string): string {
  const run = new RegExp(`${BN_GROUP}(?:\\s+${BN_GROUP})*`, 'gu');
  return asciiDigits.replace(run, (match) => {
    let total = 0;
    for (const g of match.matchAll(new RegExp(BN_GROUP, 'gu'))) {
      total += parseFloat(g[1]) * BN_UNITS[g[2]];
    }
    return String(Math.round(total));
  });
}

export function extractNumbers(s: string, min = LIMITS.parityMinNumber): string[] {
  const normalised = collapseIndianNumbers(
    bnDigitsToAscii(s).replace(/(\d)[,٬](?=\d{2,3}(?!\d))/g, '$1')
  );
  const out: string[] = [];
  for (const m of normalised.matchAll(/\d+(?:\.\d+)?/g)) {
    let value = parseFloat(m[0]);
    const after = normalised.slice(m.index! + m[0].length);
    const mult = MULTIPLIERS.find(([re]) => re.test(after));
    if (mult) value = Math.round(value * mult[1]);
    if (value >= min) out.push(String(value));
  }
  return out;
}

function multisetDiff(a: string[], b: string[]): string[] {
  const counts = new Map<string, number>();
  for (const x of b) counts.set(x, (counts.get(x) ?? 0) + 1);
  const missing: string[] = [];
  for (const x of a) {
    const n = counts.get(x) ?? 0;
    if (n > 0) counts.set(x, n - 1);
    else missing.push(x);
  }
  return missing;
}

// ---------- rules ----------

interface AuthoredField {
  field: string;
  value: BilingualText;
}

function authoredFields(ev: CompiledEvent): AuthoredField[] {
  const fields: AuthoredField[] = [
    { field: 'headline', value: ev.headline },
    { field: 'record', value: ev.record },
  ];
  ev.outcomes?.en.forEach((en, i) => {
    const bn = ev.outcomes!.bn[i];
    if (bn) fields.push({ field: `outcomes.${i}`, value: { en, bn } });
  });
  if (ev.disputed) fields.push({ field: 'disputed.metric', value: ev.disputed.metric });
  return fields;
}

export function lintEvent(ev: CompiledEvent, banned: BannedTerms): Issue[] {
  const issues: Issue[] = [];
  const file = `content/events/${ev.id}.yaml`;
  const add = (level: IssueLevel, rule: string, field: string, message: string) =>
    issues.push({ level, rule, file, id: ev.id, field, message });

  // Evaluative vocabulary
  for (const { field, value } of authoredFields(ev)) {
    for (const lang of ['en', 'bn'] as const) {
      const text = stripAllowed(value[lang], banned.allow?.[lang]);
      const hits = findBannedTerms(text, banned[lang], lang);
      if (hits.length) {
        add('error', 'banned-term', `${field}.${lang}`, `evaluative term(s): ${hits.map((h) => `"${h}"`).join(', ')}`);
      }
    }
  }

  // Length limits
  for (const lang of ['en', 'bn'] as const) {
    const words = countWords(ev.headline[lang]);
    if (words > LIMITS.headlineWords) {
      add('warning', 'headline-length', `headline.${lang}`, `${words} words (limit ${LIMITS.headlineWords})`);
    }
  }
  const enSentences = countEnSentences(ev.record.en);
  const bnSentences = countBnSentences(ev.record.bn);
  if (enSentences > LIMITS.recordSentences) {
    add('warning', 'record-length', 'record.en', `${enSentences} sentences (limit ${LIMITS.recordSentences})`);
  }
  if (bnSentences > LIMITS.recordSentences) {
    add('warning', 'record-length', 'record.bn', `${bnSentences} sentences (limit ${LIMITS.recordSentences})`);
  }

  // Bilingual parity: compare figures across headline + record together, since
  // translators often move a figure from one to the other.
  {
    const uniq = (xs: string[]) => Array.from(new Set(xs));
    const en = uniq(extractNumbers(`${ev.headline.en} ${ev.record.en}`));
    const bn = uniq(extractNumbers(`${ev.headline.bn} ${ev.record.bn}`));
    const missingInBn = multisetDiff(en, bn);
    const missingInEn = multisetDiff(bn, en);
    if (missingInBn.length || missingInEn.length) {
      const parts = [];
      if (missingInBn.length) parts.push(`only in English: ${missingInBn.join(', ')}`);
      if (missingInEn.length) parts.push(`only in Bengali: ${missingInEn.join(', ')}`);
      add('warning', 'parity-numbers', 'headline+record', `figures differ between languages (${parts.join('; ')})`);
    }
  }
  const ratio = ev.record.bn.length / ev.record.en.length;
  if (ratio < LIMITS.minBnToEnLengthRatio || ratio > LIMITS.maxBnToEnLengthRatio) {
    add(
      'warning',
      'parity-length',
      'record',
      `Bengali record is ${Math.round(ratio * 100)}% the length of the English; check for omitted or added detail`
    );
  }
  if (enSentences !== bnSentences) {
    add('info', 'parity-sentences', 'record', `English has ${enSentences} sentence(s), Bengali has ${bnSentences}`);
  }
  if (ev.outcomes && ev.outcomes.en.length !== ev.outcomes.bn.length) {
    add('warning', 'parity-outcomes', 'outcomes', `${ev.outcomes.en.length} English vs ${ev.outcomes.bn.length} Bengali outcomes`);
  }

  // Sourcing
  if (ev.disputed) {
    const named = new Set(ev.disputed.claims.map((c) => c.source.en.trim().toLowerCase()));
    if (named.size < 2) {
      add('error', 'disputed-sources', 'disputed.claims', 'disputed figures must come from at least two distinct sources');
    }
  }

  return issues;
}

export function lintContent(content: CompiledContent, banned: BannedTerms): Issue[] {
  const issues: Issue[] = [];
  for (const ev of content.events) issues.push(...lintEvent(ev, banned));

  const cited = new Set(content.events.flatMap((e) => e.sources));
  for (const src of content.sources) {
    const file = `content/sources/${src.id}.yaml`;
    if (!cited.has(src.id)) {
      issues.push({ level: 'warning', rule: 'unused-source', file, id: src.id, message: 'no event cites this source' });
    }
    if (src.url && src.url.startsWith('http://')) {
      issues.push({ level: 'warning', rule: 'insecure-url', file, id: src.id, field: 'url', message: 'use an https:// URL if the host supports it' });
    }
    if (/;/.test(src.title.en)) {
      issues.push({
        level: 'info',
        rule: 'composite-source',
        file,
        id: src.id,
        field: 'title',
        message: 'title names more than one document; consider splitting into separate source records',
      });
    }
    if (!src.verified) {
      issues.push({
        level: 'info',
        rule: 'unverified-source',
        file,
        id: src.id,
        message: src.catalogNumber
          ? `not yet verified (including catalog number ${src.catalogNumber})`
          : 'not yet verified against the holding repository',
      });
    }
  }
  return issues;
}

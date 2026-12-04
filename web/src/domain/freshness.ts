import type { SourceDocument } from './types';

export type SourceAge = 'current' | 'stale' | 'unknown';

/** Calendar date (YYYY-MM-DD) in Asia/Dhaka for an instant. */
export function dhakaDate(at: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Dhaka',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(at);
}

function daysBetween(fromIsoDate: string, toIsoDate: string): number {
  const a = Date.UTC(+fromIsoDate.slice(0, 4), +fromIsoDate.slice(5, 7) - 1, +fromIsoDate.slice(8, 10));
  const b = Date.UTC(+toIsoDate.slice(0, 4), +toIsoDate.slice(5, 7) - 1, +toIsoDate.slice(8, 10));
  return Math.round((b - a) / 86_400_000);
}

/**
 * Evaluated when the page is viewed, not when the snapshot was built, so an
 * unchanged site becomes visibly stale if collection stops. There is no
 * verified holiday calendar yet, so "current" only means "within the
 * per-source staleness window" — never an authoritative freshness claim.
 */
export function sourceAge(doc: SourceDocument | undefined, now: Date): { age: SourceAge; days: number | null } {
  if (!doc) return { age: 'unknown', days: null };
  const days = daysBetween(doc.sourceEffectiveDate, dhakaDate(now));
  if (days < 0) return { age: 'unknown', days };
  return { age: days > doc.staleAfterDays ? 'stale' : 'current', days };
}

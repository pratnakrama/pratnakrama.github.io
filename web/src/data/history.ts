import type { RateType } from '../domain/types';
import { snapshot } from './snapshot';

/**
 * Daily rate history (data/history/rates.csv), written by the collector. Real data
 * only: in fixture mode the site shows no history rather than mixing real and demo values.
 */
export interface HistoryPoint {
  date: string;
  value: string;
}

const files = import.meta.glob<string>('../../../data/history/rates.csv', { query: '?raw', import: 'default', eager: true });

interface Row {
  date: string;
  bank: string;
  currency: string;
  rate_type: string;
  value: string;
}

function parse(csv: string): Row[] {
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  const cols = header.split(',');
  return lines
    .filter((l) => l.trim())
    .map((l) => {
      const cells = l.split(',');
      return Object.fromEntries(cols.map((c, i) => [c, cells[i] ?? ''])) as unknown as Row;
    });
}

const rows: Row[] = snapshot.mode === 'verified' ? parse(Object.values(files)[0] ?? 'date') : [];

/** Oldest first. */
export function historyFor(bankId: string, rateType: RateType, currency = 'USD'): HistoryPoint[] {
  return rows
    .filter((r) => r.bank === bankId && r.currency === currency && r.rate_type === rateType && /^\d{4}-\d{2}-\d{2}$/.test(r.date))
    .map((r) => ({ date: r.date, value: r.value }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** The series a bank page charts: its card rate if it publishes one, otherwise BC selling. */
export function headlineSeries(bankId: string): { rateType: RateType; points: HistoryPoint[] } | null {
  for (const rateType of ['card_payment', 'bc_sell'] as const) {
    const points = historyFor(bankId, rateType);
    if (points.length > 0) return { rateType, points };
  }
  return null;
}

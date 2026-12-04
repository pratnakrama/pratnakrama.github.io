import Big from 'big.js';
import type { CalcResult } from './engine';

export interface CompareRow {
  profileId: string;
  result: CalcResult;
  stale: boolean;
}

export type Eligibility = 'eligible' | 'partial' | 'stale' | 'custom' | 'assumed' | 'unsupported';

export interface RankedRow extends CompareRow {
  eligibility: Eligibility;
  /** BDT more than the lowest eligible row; null if not comparable. */
  diff: string | null;
  isLowest: boolean;
}

function eligibility(row: CompareRow): Eligibility {
  const r = row.result;
  if (r.status === 'unsupported' || r.status === 'unavailable') return 'unsupported';
  if (r.mode === 'custom') return 'custom';
  if (r.mode === 'assumed') return 'assumed';
  if (row.stale) return 'stale';
  if (r.status !== 'complete' || r.total === null) return 'partial';
  return 'eligible';
}

/**
 * Rank outgoing-payment estimates by total BDT cost. All rows share the same
 * amount, intent and user-selected assumptions because they are computed from
 * one input set. A "lowest" designation needs at least two eligible rows;
 * stale, customized, assumed-rate and incomplete rows stay visible but cannot win.
 */
export function rankRows(rows: CompareRow[]): RankedRow[] {
  const withElig = rows.map((r) => ({ ...r, eligibility: eligibility(r) }));
  const eligible = withElig
    .filter((r) => r.eligibility === 'eligible')
    .sort((a, b) => new Big(a.result.total!).cmp(b.result.total!));
  const others = withElig.filter((r) => r.eligibility !== 'eligible');
  // Differences are taken between the totals as displayed (2 dp, half-up), so the
  // "X more" figure always matches the subtraction a reader does on screen.
  const shown = (v: string) => new Big(v).round(2, Big.roundHalfUp);
  const lowest = eligible[0] ? shown(eligible[0].result.total!) : null;
  const canWin = eligible.length >= 2;

  return [
    ...eligible.map((r, i) => ({
      ...r,
      diff: lowest ? shown(r.result.total!).minus(lowest).toString() : null,
      isLowest: canWin && i === 0,
    })),
    ...others.map((r) => ({ ...r, diff: null, isLowest: false })),
  ];
}

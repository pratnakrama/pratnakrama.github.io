import { describe, expect, it } from 'vitest';
import { calculate, type CalcInput } from './engine';
import { rankRows } from './compare';
import { formatDecimal, parseAmount, parseRate } from '../numbers';
import { validateSnapshot } from '../snapshot';
import type { CardProfile, FeeRule, RateObservation, Snapshot } from '../types';
import demo from '../../../../fixtures/demo/snapshot.json';

const profile: CardProfile = {
  id: 'p', bankId: 'b', name: { bn: 'p', en: 'p' }, network: 'visa', cardType: 'debit',
  fundingMode: 'bdt_account', transactionCurrencies: ['USD'], support: 'supported',
  rateType: 'card_payment', feeRuleId: 'r', conditions: [], isFixture: true,
};
const rate = (v: string): RateObservation => ({
  id: 'rate', bankId: 'b', sourceDocumentId: 'doc', baseCurrency: 'USD', quoteCurrency: 'BDT',
  rateType: 'card_payment', bankDirection: 'sells_foreign_currency', originalLabel: 'Card',
  rawValue: v, rawBaseUnits: '1', normalizedQuotePerBaseUnit: v, sourceEffectiveDate: '2026-12-01',
  validationState: 'accepted', isFixture: true,
});
const rule = (over: Partial<FeeRule['components'][0]> = {}, tx: FeeRule['transactionTax'] = { status: 'not_applicable', fraction: '0.15', basis: 'converted_principal', label: { bn: '', en: '' } }): FeeRule => ({
  id: 'r', version: 'r1', profileIds: ['p'], effectiveFrom: '2026-12-01', effectiveTo: null,
  reviewedAt: '2026-12-01', nextReviewDueAt: '2027-01-01', evidence: [], isFixture: true,
  transactionTax: tx,
  components: [{
    id: 'markup', label: { bn: '', en: '' }, kind: 'percentage', fraction: '0.02',
    basis: 'converted_principal', includedInRate: false, taxTreatment: 'exclusive', vatFraction: '0.15', ...over,
  }],
});
const base = (over: Partial<CalcInput> = {}): CalcInput => ({
  amount: parseAmount('100'), profile, rate: rate('126.00'), rule: rule(),
  amountKind: 'final', taxChoice: 'unknown', ...over,
});

describe('synthetic USD 100 card example (brief 6.4)', () => {
  it('converts the principal', () => {
    const r = calculate(base());
    expect(r.lines[0].amount).toBe('12600');
  });
  it('adds an exclusive 2% markup plus 15% VAT on the markup', () => {
    const r = calculate(base());
    expect(r.status).toBe('complete');
    expect(r.total).toBe('12889.8');
    expect(r.effectiveRate).toBe('128.898');
  });
  it('does not add VAT twice when the markup is VAT-inclusive', () => {
    const r = calculate(base({ rule: rule({ taxTreatment: 'inclusive', vatFraction: null }) }));
    expect(r.total).toBe('12852');
  });
  it('does not add a fee embedded in the rate', () => {
    const r = calculate(base({ rule: rule({ includedInRate: true }) }));
    expect(r.total).toBe('12600');
    expect(r.lines.find((l) => l.id === 'markup')?.status).toBe('embedded');
  });
  it('keeps unresolved fee VAT unknown instead of zero', () => {
    const r = calculate(base({ rule: rule({ taxTreatment: 'unresolved', vatFraction: null }) }));
    expect(r.status).toBe('partial');
    expect(r.total).toBeNull();
    expect(r.subtotal).toBe('12852');
    expect(r.unknowns).toContain('fee_vat');
  });
});

describe('Hostinger KVM 2 renewal, hypothetical BDT 126 (brief 24)', () => {
  const cityRule = rule(
    { fraction: '0', taxTreatment: 'not_applicable', vatFraction: null },
    { status: 'unresolved', fraction: '0.15', basis: 'converted_principal', label: { bn: '', en: '' } },
  );
  const hostinger = (over: Partial<CalcInput> = {}) =>
    calculate(base({ amount: parseAmount('155.88'), rule: cityRule, ...over }));

  it('produces BDT 19,640.88 principal', () => {
    expect(hostinger().lines[0].amount).toBe('19640.88');
  });
  it('unknown tax is partial with a conditional branch, not one verified total', () => {
    const r = hostinger();
    expect(r.status).toBe('partial');
    expect(r.total).toBeNull();
    expect(r.subtotal).toBe('19640.88');
    expect(r.conditionalTotal).toBe('22587.012');
    expect(formatDecimal(r.conditionalTotal!, 'en')).toBe('22,587.01');
  });
  it('VAT branch shows BDT 2,946.13 VAT and BDT 22,587.01 total', () => {
    const r = hostinger({ taxChoice: 'applies' });
    const vat = r.lines.find((l) => l.kind === 'tx_tax')!;
    expect(formatDecimal(vat.amount!, 'en')).toBe('2,946.13');
    expect(vat.origin).toBe('user_assumption');
    expect(formatDecimal(r.total!, 'en')).toBe('22,587.01');
  });
  it('no-additional-charge branch totals BDT 19,640.88', () => {
    expect(hostinger({ taxChoice: 'does_not_apply' }).total).toBe('19640.88');
  });
  it('does not impose a non-USD markup on the USD fixture', () => {
    const fees = hostinger({ taxChoice: 'does_not_apply' }).lines.filter((l) => l.kind === 'fee');
    expect(fees.every((l) => l.amount === '0')).toBe(true);
  });
  it('a before-tax listing produces a partial estimate', () => {
    const r = hostinger({ amountKind: 'before_tax', taxChoice: 'does_not_apply' });
    expect(r.status).toBe('partial');
    expect(r.unknowns).toContain('merchant_charges');
  });
});

describe('inputs and states', () => {
  it('blank and zero are different', () => {
    expect(calculate(base({ amount: parseAmount('') })).status).toBe('empty');
    const zero = calculate(base({ amount: parseAmount('0') }));
    expect(zero.total).toBe('0');
    expect(zero.effectiveRate).toBeNull();
    expect(zero.warnings).toContain('zero_amount');
  });
  it('Bangla and English digits normalize identically', () => {
    expect(parseAmount('১৫৫.৮৮')).toEqual(parseAmount('155.88'));
    expect(parseAmount('১,২৩,৪৫৬.৭৮')).toEqual({ kind: 'ok', value: '123456.78' });
    expect(parseAmount('1,234,567')).toEqual({ kind: 'ok', value: '1234567' });
  });
  it('rejects ambiguous and invalid input', () => {
    expect(parseAmount('1,23.45').kind).toBe('error');
    expect(parseAmount('-5')).toEqual({ kind: 'error', reason: 'negative' });
    expect(parseAmount('1e5').kind).toBe('error');
    expect(parseAmount('Infinity').kind).toBe('error');
    expect(parseAmount('1.234')).toEqual({ kind: 'error', reason: 'precision' });
    expect(parseAmount('99999999')).toEqual({ kind: 'error', reason: 'too_large' });
    expect(parseRate('0').kind).toBe('error');
  });
  it('rounds half-up at the boundary and groups lakh-style', () => {
    expect(formatDecimal('0.005', 'en')).toBe('0.01');
    expect(formatDecimal('0.004999', 'en')).toBe('0.00');
    expect(formatDecimal('1234567.891', 'en')).toBe('12,34,567.89');
    expect(formatDecimal('19640.88', 'bn')).toBe('১৯,৬৪০.৮৮');
  });
  it('unsupported profile without a manual rate is unsupported', () => {
    const r = calculate(base({ profile: { ...profile, support: 'unsupported' }, rate: null, rule: null }));
    expect(r.status).toBe('unsupported');
  });
  it('manual rate on an unsupported profile is a custom estimate', () => {
    const r = calculate(base({ profile: { ...profile, support: 'unsupported' }, rate: null, rule: null, overrides: { rate: '127' }, taxChoice: 'does_not_apply' }));
    expect(r.mode).toBe('custom');
    expect(r.total).toBe('12700');
    expect(r.evidence.rateId).toBeNull();
  });
  it('custom fee replaces rule components and can add VAT', () => {
    const r = calculate(base({ overrides: { fee: { fraction: '0.02', vat: 'extra' } } }));
    expect(r.mode).toBe('custom');
    expect(r.total).toBe('12889.8');
  });
  it('flags a stale rate', () => {
    expect(calculate(base({ rateIsStale: true })).warnings).toContain('stale_rate');
  });
  it('an assumed-rate profile is never verified', () => {
    const real = { isFixture: false };
    const assumed = { ...profile, ...real, support: 'assumed' as const, rateType: 'bc_sell' as const };
    const r = calculate(base({ profile: assumed, rate: { ...rate('125.93'), ...real, rateType: 'bc_sell' }, rule: { ...rule(), ...real }, taxChoice: 'does_not_apply' }));
    expect(r.mode).toBe('assumed');
    expect(r.rate?.origin).toBe('assumed');
    expect(r.status).toBe('complete');
    expect(r.total).toBe('12882.639');
    // The same card with the user's own rate is a custom estimate, not an assumed one.
    const c = calculate(base({ profile: assumed, rate: null, rule: { ...rule(), ...real }, overrides: { rate: '126' }, taxChoice: 'does_not_apply' }));
    expect(c.mode).toBe('custom');
  });
});

describe('comparison', () => {
  const row = (id: string, total: string | null, extra: object = {}) => ({
    profileId: id, stale: false,
    result: { ...calculate(base()), total, status: total ? 'complete' : 'partial', ...extra } as ReturnType<typeof calculate>,
  });
  it('needs two eligible rows for a lowest designation', () => {
    expect(rankRows([row('a', '100')])[0].isLowest).toBe(false);
    const ranked = rankRows([row('a', '120'), row('b', '100')]);
    expect(ranked[0].profileId).toBe('b');
    expect(ranked[0].isLowest).toBe(true);
    expect(ranked[1].diff).toBe('20');
  });
  it('difference matches the displayed (rounded) totals', () => {
    // 155.88 × 125.70 = 19594.116 → 19,594.12; 155.88 × 125.90 = 19625.292 → 19,625.29
    const ranked = rankRows([row('ebl', '19625.292'), row('city', '19594.116')]);
    expect(ranked[1].diff).toBe('31.17');
  });
  it('stale, custom, assumed and partial rows cannot win', () => {
    const ranked = rankRows([
      { ...row('stale', '50'), stale: true },
      row('custom', '60', { mode: 'custom' }),
      row('assumed', '70', { mode: 'assumed' }),
      row('partial', null),
      row('a', '100'),
      row('b', '110'),
    ]);
    expect(ranked.find((r) => r.isLowest)?.profileId).toBe('a');
    expect(ranked.find((r) => r.profileId === 'stale')?.eligibility).toBe('stale');
    expect(ranked.find((r) => r.profileId === 'assumed')?.eligibility).toBe('assumed');
  });
});

describe('snapshot validation', () => {
  it('accepts the demo fixture', () => {
    expect(validateSnapshot(demo as Snapshot)).toEqual([]);
  });
  it('rejects fixtures in a verified snapshot', () => {
    const errs = validateSnapshot({ ...(demo as Snapshot), mode: 'verified' });
    expect(errs.some((e) => e.includes('fixture records'))).toBe(true);
  });
  it('normalizes per-100 units (BDT 85 per 100 JPY = 0.85)', () => {
    const s = demo as Snapshot;
    const jpy: RateObservation = { ...s.rates[0], id: 'jpy', baseCurrency: 'JPY', rawValue: '85', rawBaseUnits: '100', normalizedQuotePerBaseUnit: '0.85' };
    expect(validateSnapshot({ ...s, rates: [...s.rates, jpy] })).toEqual([]);
    expect(validateSnapshot({ ...s, rates: [...s.rates, { ...jpy, normalizedQuotePerBaseUnit: '85' }] })).not.toEqual([]);
  });
  it('an assumed rate must carry a warning and cannot be the card rate', () => {
    const s = demo as Snapshot;
    const p = s.profiles.find((x) => x.rateType)!;
    const quiet = { ...p, support: 'assumed' as const, rateType: 'bc_sell' as const, conditions: [] };
    expect(validateSnapshot({ ...s, profiles: [quiet] }).some((e) => e.includes('needs a warning'))).toBe(true);
    const warned = { ...quiet, conditions: [{ tone: 'warn' as const, text: { bn: 'x', en: 'x' } }] };
    expect(validateSnapshot({ ...s, profiles: [warned] }).filter((e) => e.includes(p.id))).toEqual([]);
    expect(validateSnapshot({ ...s, profiles: [{ ...warned, rateType: 'card_payment' }] }).some((e) => e.includes('not an assumption'))).toBe(true);
  });
  it('rejects a swapped direction', () => {
    const s = demo as Snapshot;
    const bad = { ...s.rates[0], bankDirection: 'sells_foreign_currency' as const };
    expect(validateSnapshot({ ...s, rates: [bad, ...s.rates.slice(1)] }).length).toBeGreaterThan(0);
  });
});

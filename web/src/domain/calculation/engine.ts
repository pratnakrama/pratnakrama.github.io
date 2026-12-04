import Big from 'big.js';
import type {
  CardProfile,
  Decimal,
  FeeRule,
  Localized,
  RateObservation,
} from '../types';
import type { ParseResult } from '../numbers';

/**
 * Illustrative transaction-VAT fraction used only when the user asserts that
 * VAT applies on a route that has no fee rule (a manual/custom calculation).
 * Always labelled as the user's assumption, never as a verified rule.
 */
export const ASSUMED_TX_VAT = '0.15';

export type AmountKind = 'final' | 'before_tax';
export type TaxChoice = 'applies' | 'does_not_apply' | 'unknown';
export type FeeVatChoice = 'included' | 'extra' | 'none';

export interface Overrides {
  /** BDT per USD entered by the user. */
  rate?: Decimal;
  /** Percentage fee on the converted amount, as a fraction. */
  fee?: { fraction: Decimal; vat: FeeVatChoice };
}

export interface CalcInput {
  amount: ParseResult;
  profile: CardProfile | null;
  rate: RateObservation | null;
  rule: FeeRule | null;
  amountKind: AmountKind;
  taxChoice: TaxChoice;
  overrides?: Overrides;
  rateIsStale?: boolean;
}

export type LineStatus = 'added' | 'embedded' | 'unknown' | 'conditional';

export interface LineItem {
  id: string;
  kind: 'principal' | 'fee' | 'fee_vat' | 'tx_tax';
  label: Localized | null;
  /** Unrounded decimal; null when unknown. */
  amount: Decimal | null;
  status: LineStatus;
  fraction?: Decimal;
  /** Where the line's rule came from. */
  origin: 'rule' | 'custom' | 'user_assumption';
}

export type UnknownCode = 'tx_tax' | 'merchant_charges' | 'fee_vat';
export type WarningCode = 'stale_rate' | 'zero_amount';

export type CalcStatus =
  | 'empty'
  | 'invalid'
  | 'unsupported'
  | 'unavailable'
  | 'partial'
  | 'complete';

export interface CalcResult {
  status: CalcStatus;
  invalidReason?: 'format' | 'negative' | 'too_large' | 'precision';
  /** "assumed": the rate is a stand-in the bank doesn't state for cards (see ProductSupport). */
  mode: 'fixture' | 'verified' | 'assumed' | 'custom';
  amount: Decimal | null;
  rate: { value: Decimal; origin: 'published' | 'assumed' | 'custom' } | null;
  lines: LineItem[];
  /** Sum of every known, added line. */
  subtotal: Decimal | null;
  /** Only when every modelled component is resolved. */
  total: Decimal | null;
  /** Total if the unresolved transaction tax turns out to apply. */
  conditionalTotal: Decimal | null;
  /** All-in BDT per USD; null when not meaningful. */
  effectiveRate: Decimal | null;
  unknowns: UnknownCode[];
  warnings: WarningCode[];
  customized: ('rate' | 'fee')[];
  evidence: {
    rateId: string | null;
    sourceDocumentId: string | null;
    feeRuleId: string | null;
    feeRuleVersion: string | null;
  };
}

function emptyResult(status: CalcStatus, extra: Partial<CalcResult> = {}): CalcResult {
  return {
    status,
    mode: 'verified',
    amount: null,
    rate: null,
    lines: [],
    subtotal: null,
    total: null,
    conditionalTotal: null,
    effectiveRate: null,
    unknowns: [],
    warnings: [],
    customized: [],
    evidence: { rateId: null, sourceDocumentId: null, feeRuleId: null, feeRuleVersion: null },
    ...extra,
  };
}

/**
 * Pure calculation for a USD online card purchase funded in BDT.
 * The engine never turns an unknown into zero: unresolved components make the
 * result partial and withhold the all-in total.
 */
export function calculate(input: CalcInput): CalcResult {
  const { amount, profile, rate, rule, amountKind, taxChoice, overrides = {} } = input;

  if (amount.kind === 'empty') return emptyResult('empty');
  if (amount.kind === 'error') return emptyResult('invalid', { invalidReason: amount.reason });

  const A = new Big(amount.value);
  const customized: CalcResult['customized'] = [];
  if (overrides.rate) customized.push('rate');
  if (overrides.fee) customized.push('fee');

  const profileUsable = profile !== null && profile.support !== 'unsupported';
  const publishedRate = profileUsable ? rate : null;
  const rateValue = overrides.rate ?? publishedRate?.normalizedQuotePerBaseUnit ?? null;

  const evidence: CalcResult['evidence'] = {
    rateId: overrides.rate ? null : publishedRate?.id ?? null,
    sourceDocumentId: overrides.rate ? null : publishedRate?.sourceDocumentId ?? null,
    feeRuleId: profileUsable ? rule?.id ?? null : null,
    feeRuleVersion: profileUsable ? rule?.version ?? null : null,
  };

  if (rateValue === null) {
    return emptyResult(profile && !profileUsable ? 'unsupported' : 'unavailable', {
      amount: A.toString(),
    });
  }

  const usedRule = profileUsable ? rule : null;
  const isFixture = Boolean(
    (!overrides.rate && publishedRate?.isFixture) || usedRule?.isFixture || profile?.isFixture,
  );
  const rateAssumed = !overrides.rate && profile?.support === 'assumed';
  const mode: CalcResult['mode'] =
    customized.length > 0 ? 'custom' : isFixture ? 'fixture' : rateAssumed ? 'assumed' : 'verified';

  const R = new Big(rateValue);
  const principal = A.times(R);
  const lines: LineItem[] = [
    { id: 'principal', kind: 'principal', label: null, amount: principal.toString(), status: 'added', origin: overrides.rate ? 'custom' : 'rule' },
  ];
  const unknowns = new Set<UnknownCode>();

  // Issuer fee components (or a user-entered fee that replaces them).
  if (overrides.fee) {
    const f = new Big(overrides.fee.fraction);
    const fee = principal.times(f);
    lines.push({ id: 'custom-fee', kind: 'fee', label: null, amount: fee.toString(), status: 'added', fraction: f.toString(), origin: 'custom' });
    if (overrides.fee.vat === 'extra') {
      lines.push({ id: 'custom-fee-vat', kind: 'fee_vat', label: null, amount: fee.times(ASSUMED_TX_VAT).toString(), status: 'added', fraction: ASSUMED_TX_VAT, origin: 'custom' });
    }
  } else if (usedRule) {
    for (const c of usedRule.components) {
      if (c.includedInRate) {
        lines.push({ id: c.id, kind: 'fee', label: c.label, amount: null, status: 'embedded', fraction: c.fraction, origin: 'rule' });
        continue;
      }
      const fee = principal.times(c.fraction);
      lines.push({ id: c.id, kind: 'fee', label: c.label, amount: fee.toString(), status: 'added', fraction: c.fraction, origin: 'rule' });
      if (c.taxTreatment === 'exclusive' && c.vatFraction) {
        lines.push({ id: `${c.id}-vat`, kind: 'fee_vat', label: c.label, amount: fee.times(c.vatFraction).toString(), status: 'added', fraction: c.vatFraction, origin: 'rule' });
      } else if (c.taxTreatment === 'unresolved' && !fee.eq(0)) {
        lines.push({ id: `${c.id}-vat`, kind: 'fee_vat', label: c.label, amount: null, status: 'unknown', origin: 'rule' });
        unknowns.add('fee_vat');
      }
    }
  }

  // Transaction tax on the converted principal.
  const txRule = usedRule?.transactionTax ?? null;
  const verifiedTax = txRule && txRule.status !== 'unresolved' ? txRule.status : null;
  const taxApplies: boolean | null = verifiedTax
    ? verifiedTax === 'applicable'
    : taxChoice === 'unknown'
      ? null
      : taxChoice === 'applies';
  const taxFraction = txRule?.fraction ?? ASSUMED_TX_VAT;
  const taxOrigin: LineItem['origin'] = verifiedTax ? 'rule' : 'user_assumption';
  const taxAmount = principal.times(taxFraction);

  if (taxApplies === true) {
    lines.push({ id: 'tx-tax', kind: 'tx_tax', label: txRule?.label ?? null, amount: taxAmount.toString(), status: 'added', fraction: taxFraction, origin: taxOrigin });
  } else if (taxApplies === null) {
    lines.push({ id: 'tx-tax', kind: 'tx_tax', label: txRule?.label ?? null, amount: taxAmount.toString(), status: 'conditional', fraction: taxFraction, origin: taxOrigin });
    unknowns.add('tx_tax');
  }

  if (amountKind === 'before_tax') unknowns.add('merchant_charges');

  const subtotal = lines
    .filter((l) => l.status === 'added' && l.amount !== null)
    .reduce((sum, l) => sum.plus(l.amount as string), new Big(0));

  const complete = unknowns.size === 0;
  const onlyTaxUnknown = unknowns.size === 1 && unknowns.has('tx_tax');
  const total = complete ? subtotal : null;

  const warnings: WarningCode[] = [];
  if (input.rateIsStale && !overrides.rate) warnings.push('stale_rate');
  if (A.eq(0)) warnings.push('zero_amount');

  return {
    status: complete ? 'complete' : 'partial',
    mode,
    amount: A.toString(),
    rate: { value: R.toString(), origin: overrides.rate ? 'custom' : rateAssumed ? 'assumed' : 'published' },
    lines,
    subtotal: subtotal.toString(),
    total: total?.toString() ?? null,
    conditionalTotal: onlyTaxUnknown ? subtotal.plus(taxAmount).toString() : null,
    effectiveRate: total && !A.eq(0) ? total.div(A).toString() : null,
    unknowns: [...unknowns],
    warnings,
    customized,
    evidence,
  };
}

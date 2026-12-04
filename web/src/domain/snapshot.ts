import Big from 'big.js';
import type { CardProfile, FeeRule, RateObservation, Snapshot, SourceDocument } from './types';

/**
 * Structural checks for a snapshot before it is used by a build.
 * In verified mode, any fixture record fails the publication gate.
 */
export function validateSnapshot(s: Snapshot): string[] {
  const errors: string[] = [];
  const bankIds = new Set(s.banks.map((b) => b.id));
  const sourceIds = new Set(s.sources.map((d) => d.id));
  const ruleIds = new Set(s.feeRules.map((r) => r.id));
  const ids = new Set<string>();

  const unique = (id: string) => {
    if (ids.has(id)) errors.push(`duplicate id ${id}`);
    ids.add(id);
  };

  for (const d of s.sources) {
    unique(d.id);
    if (!bankIds.has(d.bankId)) errors.push(`source ${d.id}: unknown bank ${d.bankId}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d.sourceEffectiveDate)) errors.push(`source ${d.id}: bad date`);
  }
  for (const r of s.rates) {
    unique(r.id);
    if (!bankIds.has(r.bankId)) errors.push(`rate ${r.id}: unknown bank`);
    if (!sourceIds.has(r.sourceDocumentId)) errors.push(`rate ${r.id}: unknown source document`);
    try {
      const raw = new Big(r.rawValue);
      const units = new Big(r.rawBaseUnits);
      if (raw.lte(0) || units.lte(0)) errors.push(`rate ${r.id}: non-positive value`);
      else if (!raw.div(units).eq(r.normalizedQuotePerBaseUnit)) {
        errors.push(`rate ${r.id}: normalized value does not match raw/units`);
      }
    } catch {
      errors.push(`rate ${r.id}: malformed decimal`);
    }
    const expectedDir = r.rateType.endsWith('buy') ? 'buys_foreign_currency' : 'sells_foreign_currency';
    if (r.bankDirection !== expectedDir) errors.push(`rate ${r.id}: direction does not match rate type`);
  }
  for (const p of s.profiles) {
    unique(p.id);
    if (!bankIds.has(p.bankId)) errors.push(`profile ${p.id}: unknown bank`);
    if (p.support !== 'unsupported' && (!p.rateType || !p.feeRuleId)) {
      errors.push(`profile ${p.id}: supported profile needs a rate type and fee rule`);
    }
    if (p.feeRuleId && !ruleIds.has(p.feeRuleId)) errors.push(`profile ${p.id}: unknown fee rule`);
    if (p.support === 'assumed') {
      // A stand-in rate must be said out loud: a warning that isn't about the VAT question.
      if (!p.conditions.some((c) => c.tone === 'warn' && !c.topic)) errors.push(`profile ${p.id}: assumed rate needs a warning`);
      if (p.rateType === 'card_payment') errors.push(`profile ${p.id}: a published card rate is not an assumption`);
    }
  }
  for (const rule of s.feeRules) {
    unique(rule.id);
    const cids = new Set<string>();
    for (const c of rule.components) {
      if (cids.has(c.id)) errors.push(`rule ${rule.id}: duplicate component ${c.id}`);
      cids.add(c.id);
      if (c.taxTreatment === 'exclusive' && !c.vatFraction) {
        errors.push(`rule ${rule.id}: exclusive component ${c.id} needs vatFraction`);
      }
    }
  }

  if (s.mode === 'verified') {
    const fixtures = [...s.sources, ...s.rates, ...s.profiles, ...s.feeRules].filter((x) => x.isFixture);
    if (fixtures.length > 0) errors.push(`verified snapshot contains ${fixtures.length} fixture records`);
  }
  return errors;
}

export function sourceFor(s: Snapshot, rate: RateObservation | null): SourceDocument | undefined {
  return rate ? s.sources.find((d) => d.id === rate.sourceDocumentId) : undefined;
}

export function rateForProfile(s: Snapshot, p: CardProfile | null): RateObservation | null {
  if (!p?.rateType) return null;
  return (
    s.rates.find(
      (r) => r.bankId === p.bankId && r.rateType === p.rateType && r.baseCurrency === 'USD' && r.validationState === 'accepted',
    ) ?? null
  );
}

export function ruleForProfile(s: Snapshot, p: CardProfile | null): FeeRule | null {
  if (!p?.feeRuleId) return null;
  return s.feeRules.find((r) => r.id === p.feeRuleId) ?? null;
}

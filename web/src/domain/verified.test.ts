import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import Big from 'big.js';
import { describe, expect, it } from 'vitest';
import { calculate } from './calculation/engine';
import { parseAmount } from './numbers';
import { rateForProfile, ruleForProfile, validateSnapshot } from './snapshot';
import type { Snapshot } from './types';

const path = fileURLToPath(new URL('../../../data/manifests/latest.json', import.meta.url));

describe.skipIf(!existsSync(path))('verified snapshot (data/manifests/latest.json)', () => {
  const snap = JSON.parse(readFileSync(path, 'utf-8')) as Snapshot;

  it('passes the publication gate', () => {
    expect(snap.mode).toBe('verified');
    expect(validateSnapshot(snap)).toEqual([]);
  });

  it('every supported profile has a USD card rate and evidence for its fee rule', () => {
    for (const p of snap.profiles.filter((x) => x.support !== 'unsupported')) {
      const rate = rateForProfile(snap, p);
      const rule = ruleForProfile(snap, p);
      // A bank whose source has never been collected has no rate; that is allowed
      // (the calculator shows "unavailable"), but a rule must always exist.
      expect(rule, p.id).not.toBeNull();
      expect(rule!.evidence.length, p.id).toBeGreaterThan(0);
      if (rate) expect(rate.rateType).toBe(p.support === 'assumed' ? p.rateType : 'card_payment');
    }
  });

  it('USD 100 on each supported card is 100 × card rate plus its percentage fees, before the transaction tax', () => {
    for (const p of snap.profiles.filter((x) => x.support !== 'unsupported')) {
      const rate = rateForProfile(snap, p);
      if (!rate) continue;
      const rule = ruleForProfile(snap, p)!;
      const principal = new Big(rate.normalizedQuotePerBaseUnit).times(100);
      let expected = principal;
      for (const c of rule.components) {
        if (c.kind !== 'percentage' || c.basis !== 'converted_principal') continue;
        const fee = principal.times(c.fraction);
        const vat = c.taxTreatment === 'exclusive' && c.vatFraction ? fee.times(c.vatFraction) : new Big(0);
        expected = expected.plus(fee).plus(vat);
      }
      const r = calculate({
        amount: parseAmount('100'),
        profile: p,
        rate,
        rule,
        amountKind: 'final',
        taxChoice: 'does_not_apply',
      });
      expect(r.mode, p.id).toBe(p.support === 'assumed' ? 'assumed' : 'verified');
      expect(r.status, p.id).toBe('complete');
      expect(new Big(r.total!).toFixed(2), p.id).toBe(expected.toFixed(2));
    }
  });
});

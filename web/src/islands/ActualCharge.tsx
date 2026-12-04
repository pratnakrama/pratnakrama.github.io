import { useId, useState } from 'react';
import Big from 'big.js';
import type { Lang } from '../domain/types';
import { formatDecimal, parseAmount, parseRate } from '../domain/numbers';
import { translator, type MessageKey } from '../i18n';
import { Icon } from '../components/Icon';
import './calculator.css';

const CURRENCIES = ['USD', 'EUR', 'GBP', 'AUD', 'CAD', 'SGD', 'AED', 'INR'];

export default function ActualCharge({ lang }: { lang: Lang }) {
  const t = translator(lang);
  const uid = useId();
  const [currency, setCurrency] = useState('USD');
  const [foreignText, setForeignText] = useState('');
  const [bdtText, setBdtText] = useState('');
  const [posted, setPosted] = useState<'yes' | 'pending'>('yes');
  const [benchText, setBenchText] = useState('');

  const foreign = parseAmount(foreignText);
  const bdt = parseAmount(bdtText);
  const bench = parseRate(benchText);

  const fErr = foreign.kind === 'error' ? t(`err.${foreign.reason}` as MessageKey) : foreign.kind === 'ok' && new Big(foreign.value).eq(0) ? t('actual.zero') : null;
  const bErr = bdt.kind === 'error' ? t(`err.${bdt.reason}` as MessageKey) : null;

  const ready = foreign.kind === 'ok' && bdt.kind === 'ok' && !fErr;
  const effective = ready ? new Big(bdt.value).div(foreign.value) : null;
  const diff = effective && bench.kind === 'ok' ? effective.minus(bench.value).times(foreign.kind === 'ok' ? foreign.value : 0) : null;
  const pct = effective && bench.kind === 'ok' ? effective.minus(bench.value).div(bench.value).times(100) : null;

  return (
    <div className="calc">
      <form className="calc-inputs card" onSubmit={(e) => e.preventDefault()} noValidate>
        <div className="calc-field">
          <label className="calc-label" htmlFor={`${uid}-f`}>
            {t('actual.foreign')}
          </label>
          <div className={`amount-box${fErr ? ' has-error' : ''}`}>
            <input id={`${uid}-f`} className="amount-input num" inputMode="decimal" autoComplete="off" placeholder={lang === 'bn' ? '০.০০' : '0.00'} value={foreignText} onChange={(e) => setForeignText(e.target.value)} aria-invalid={fErr ? true : undefined} />
            <label className="sr-only" htmlFor={`${uid}-cur`}>
              Currency
            </label>
            <select id={`${uid}-cur`} className="amount-unit cur-select" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          {fErr && <p className="calc-error">{fErr}</p>}
        </div>

        <div className="calc-field">
          <label className="calc-label" htmlFor={`${uid}-b`}>
            {t('actual.bdt')}
          </label>
          <div className={`amount-box${bErr ? ' has-error' : ''}`}>
            <input id={`${uid}-b`} className="amount-input num" inputMode="decimal" autoComplete="off" placeholder={lang === 'bn' ? '০.০০' : '0.00'} value={bdtText} onChange={(e) => setBdtText(e.target.value)} aria-invalid={bErr ? true : undefined} />
            <span className="amount-unit">BDT</span>
          </div>
          {bErr && <p className="calc-error">{bErr}</p>}
        </div>

        <fieldset className="calc-field">
          <legend className="calc-label">{t('actual.posted')}</legend>
          <div className="chips">
            {(['yes', 'pending'] as const).map((v) => (
              <label key={v} className="chip">
                <input type="radio" name={`${uid}-posted`} checked={posted === v} onChange={() => setPosted(v)} />
                <span>{t(v === 'yes' ? 'actual.posted.yes' : 'actual.posted.pending')}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="calc-field">
          <label className="calc-label" htmlFor={`${uid}-bench`}>
            {t('actual.benchmark')}
          </label>
          <input id={`${uid}-bench`} className="text-input num" inputMode="decimal" value={benchText} onChange={(e) => setBenchText(e.target.value)} />
          <p className="calc-help">
            {t('actual.benchmarkHint')} · BDT / {currency}
          </p>
        </div>
        <p className="calc-help">
          <Icon name="infoCircle" /> {t('actual.privacy')}
        </p>
      </form>

      <section className="calc-result" aria-live="polite">
        <div className="result-card">
          {effective ? (
            <>
              <div className={`headline${posted === 'pending' ? ' is-partial' : ''}`}>
                <p className="headline-label">
                  {t('actual.result').replace('USD', currency)}
                </p>
                <p className="headline-amount num">৳ {formatDecimal(effective.toString(), lang, 4)}</p>
              </div>
              {posted === 'pending' && (
                <ul className="notes">
                  <li>
                    <Icon name="clock" />
                    <span>{t('actual.pendingNote')}</span>
                  </li>
                </ul>
              )}
              {diff && pct && (
                <ul className="lines">
                  <li className="line">
                    <span className="op" aria-hidden="true">
                      Δ
                    </span>
                    <span className="line-label">
                      {t('actual.diff')}
                      <span className="line-sub num">
                        {pct.gte(0) ? '+' : ''}
                        {formatDecimal(pct.toString(), lang, 2)}%
                      </span>
                    </span>
                    <span className="line-amount">{t(diff.gte(0) ? 'actual.diffMore' : 'actual.diffLess', { amount: formatDecimal(diff.abs().toString(), lang) })}</span>
                  </li>
                </ul>
              )}
              <p className="disclaimer small">{t('actual.caveat')}</p>
            </>
          ) : (
            <div className="slip-empty">
              <p className="slip-title">{t('result.empty.title')}</p>
              <p className="muted">{t('actual.intro')}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

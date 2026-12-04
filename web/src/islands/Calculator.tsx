import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { CardProfile, Lang, Snapshot } from '../domain/types';
import { calculate, type AmountKind, type CalcResult, type FeeVatChoice, type Overrides, type TaxChoice } from '../domain/calculation/engine';
import { rankRows } from '../domain/calculation/compare';
import { formatDecimal, formatPercent, formatRate, parseAmount, parseRate, type ParseResult } from '../domain/numbers';
import { rateForProfile, ruleForProfile, sourceFor } from '../domain/snapshot';
import { sourceAge } from '../domain/freshness';
import { translator, href, asset, formatDate, formatDateTime, type MessageKey } from '../i18n';
import { Icon } from '../components/Icon';
import { CardPicker } from './CardPicker';
import Big from 'big.js';
import './calculator.css';

interface Props {
  lang: Lang;
  snapshot: Snapshot;
}

const EXAMPLE = { amount: '155.88', profileId: 'city-mastercard-debit' };

/** "126.0000" -> "126.00", "128.8980" -> "128.898" (Latin or Bangla digits). */
function trimZeros(s: string): string {
  let out = s;
  while (/[0০]$/.test(out) && out.length - out.indexOf('.') - 1 > 2) out = out.slice(0, -1);
  return out;
}

function ChoiceGroup<T extends string>(props: {
  legend: string;
  name: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  help?: string;
}) {
  return (
    <fieldset className="calc-field calc-choices">
      <legend className="calc-label">{props.legend}</legend>
      <div className="chips">
        {props.options.map((o) => (
          <label key={o.value} className="chip">
            <input type="radio" name={props.name} value={o.value} checked={props.value === o.value} onChange={() => props.onChange(o.value)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
      {props.help && <p className="calc-help">{props.help}</p>}
    </fieldset>
  );
}

export default function Calculator({ lang, snapshot }: Props) {
  const t = translator(lang);
  const uid = useId();
  const supported = snapshot.profiles.filter((p) => p.support !== 'unsupported');

  const [amountText, setAmountText] = useState('');
  const [profileId, setProfileId] = useState(supported[0]?.id ?? snapshot.profiles[0]?.id ?? '');
  const [amountKind, setAmountKind] = useState<AmountKind>('final');
  const [taxChoice, setTaxChoice] = useState<TaxChoice>('unknown');
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [rateText, setRateText] = useState('');
  const [feeText, setFeeText] = useState('');
  const [feeVat, setFeeVat] = useState<FeeVatChoice>('included');
  const [now, setNow] = useState<Date | null>(null);
  const [copied, setCopied] = useState(false);
  const [announce, setAnnounce] = useState('');

  // Freshness is evaluated in the viewer's browser, after hydration.
  useEffect(() => setNow(new Date()), []);

  const profile = snapshot.profiles.find((p) => p.id === profileId) ?? null;
  const amount: ParseResult = parseAmount(amountText);
  const rateOverride = parseRate(rateText);
  const feeOverride = parseAmount(feeText, 4);

  const overrides: Overrides = {};
  if (rateOverride.kind === 'ok') overrides.rate = rateOverride.value;
  if (feeOverride.kind === 'ok') overrides.fee = { fraction: new Big(feeOverride.value).div(100).toString(), vat: feeVat };

  const compute = (p: CardProfile | null, withOverrides: boolean): { result: CalcResult; stale: boolean } => {
    const rate = rateForProfile(snapshot, p);
    const src = sourceFor(snapshot, rate);
    const stale = now ? sourceAge(src, now).age === 'stale' : false;
    return {
      stale,
      result: calculate({
        amount,
        profile: p,
        rate,
        rule: ruleForProfile(snapshot, p),
        amountKind,
        taxChoice,
        overrides: withOverrides ? overrides : {},
        rateIsStale: stale,
      }),
    };
  };

  const { result } = compute(profile, true);
  const rate = rateForProfile(snapshot, profile);
  const source = sourceFor(snapshot, rate);
  const age = now && source ? sourceAge(source, now) : null;
  const rule = ruleForProfile(snapshot, profile);
  const taxVerified = rule?.transactionTax && rule.transactionTax.status !== 'unresolved';

  const comparison = useMemo(() => {
    if (supported.length < 2) return null;
    return rankRows(snapshot.profiles.map((p) => ({ profileId: p.id, ...compute(p, false) })));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amountText, amountKind, taxChoice, now, snapshot]);

  // Debounced, restrained live-region announcement.
  const summary =
    result.total !== null
      ? t('result.live', { amount: formatDecimal(result.total, lang) })
      : result.subtotal !== null
        ? t('result.livePartial', { amount: formatDecimal(result.subtotal, lang) })
        : '';
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAnnounce(summary), 700);
    return () => window.clearTimeout(timer.current);
  }, [summary]);

  const bank = (id: string) => snapshot.banks.find((b) => b.id === id);
  const money = (v: string) => `৳ ${formatDecimal(v, lang)}`;
  const amountError = amount.kind === 'error' ? t(`err.${amount.reason}` as MessageKey) : null;
  const rateError = rateOverride.kind === 'error' ? t('err.rate') : null;

  function loadExample() {
    setAmountText(lang === 'bn' ? '১৫৫.৮৮' : EXAMPLE.amount);
    if (snapshot.profiles.some((p) => p.id === EXAMPLE.profileId)) setProfileId(EXAMPLE.profileId);
    setAmountKind('final');
    setTaxChoice('unknown');
  }

  function resetOverrides() {
    setRateText('');
    setFeeText('');
    setFeeVat('included');
  }

  function copyText() {
    const lines: string[] = [];
    lines.push(`${t('brand')} — ${t('result.badge.estimate')}`);
    if (result.mode === 'fixture') lines.push(`[${t('demo.stamp')}] ${t('demo.banner')}`);
    if (result.mode === 'custom') lines.push(`[${t('result.badge.custom')}]`);
    if (result.mode === 'assumed') lines.push(`[${t('result.badge.assumed')}]`);
    if (result.amount && profile) lines.push(`USD ${formatDecimal(result.amount, lang)} · ${profile.name[lang]}`);
    if (result.rate) lines.push(`${t('result.rate')}: ${formatRate(result.rate.value, lang)} ${t('common.perUsd')} (${rateOrigin(result.rate.origin)})`);
    for (const l of result.lines) {
      lines.push(`  ${lineLabel(l)}: ${l.amount === null ? lineStatusText(l.status) : money(l.amount)}${l.status === 'conditional' ? ` (${t('result.line.conditional')})` : ''}`);
    }
    if (result.total) lines.push(`${t('result.total')}: ${money(result.total)}`);
    else if (result.conditionalTotal && result.subtotal) {
      lines.push(`${t('result.ifNoTax')}: ${money(result.subtotal)}`);
      lines.push(`${t('result.ifTax')}: ${money(result.conditionalTotal)}`);
      lines.push(t('result.conditionalNote'));
    } else if (result.subtotal) lines.push(`${t('result.subtotal')}: ${money(result.subtotal)} — ${t('result.subtotalNote')}`);
    for (const u of result.unknowns) lines.push(`- ${t(`result.unknown.${u}` as MessageKey)}`);
    for (const c of profile?.conditions ?? []) if (c.tone === 'warn' && c.topic !== 'tx_tax') lines.push(`! ${c.text[lang]}`);
    if (source) lines.push(`${t('result.sourceDate')}: ${formatDate(source.sourceEffectiveDate, lang)}`);
    lines.push(t('result.disclaimer'));
    navigator.clipboard?.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  }

  function rateOrigin(origin: NonNullable<CalcResult['rate']>['origin']): string {
    if (origin === 'custom') return t('result.rate.custom');
    if (origin === 'assumed' && profile?.rateType) return t('result.rate.assumed', { type: t(`rateType.${profile.rateType}` as MessageKey) });
    return t('result.rate.published');
  }

  // "International markup" → "VAT on international markup"; acronyms such as "EBL markup" stay as they are.
  const lowerFirst = (name: string) => (lang === 'en' && /^[A-Z][a-z]/.test(name) ? name[0].toLowerCase() + name.slice(1) : name);
  function lineLabel(l: CalcResult['lines'][number]): string {
    switch (l.kind) {
      case 'principal':
        return t('result.line.principal');
      case 'fee':
        return l.label ? l.label[lang] : t('result.line.customFee');
      case 'fee_vat':
        return l.label ? t('result.line.feeVatOn', { label: lowerFirst(l.label[lang]) }) : t('result.line.feeVat');
      case 'tx_tax':
        return l.label ? l.label[lang] : t('result.line.txTax');
    }
  }
  function lineStatusText(s: CalcResult['lines'][number]['status']): string {
    return s === 'embedded' ? t('result.line.embedded') : s === 'unknown' ? t('result.line.unknown') : '';
  }

  return (
    <div className="calc">
      <form className="calc-inputs card" onSubmit={(e) => e.preventDefault()} noValidate>
        <div className="calc-field">
          <label className="calc-label" htmlFor={`${uid}-amount`}>
            {t('calc.amount')}
          </label>
          <div className={`amount-box${amountError ? ' has-error' : ''}`}>
            <input
              id={`${uid}-amount`}
              className="amount-input num"
              inputMode="decimal"
              autoComplete="off"
              spellCheck={false}
              placeholder={lang === 'bn' ? '০.০০' : '0.00'}
              value={amountText}
              onChange={(e) => setAmountText(e.target.value)}
              aria-invalid={amountError ? true : undefined}
              aria-describedby={`${uid}-amount-help`}
            />
            <span className="amount-unit num" aria-hidden="true">
              USD
            </span>
          </div>
          <p id={`${uid}-amount-help`} className={amountError ? 'calc-error' : 'calc-help'}>
            {amountError ? (
              <>
                <Icon name="alertTriangle" /> {amountError}
              </>
            ) : (
              t('calc.amountHint')
            )}
          </p>
        </div>

        <CardPicker lang={lang} snapshot={snapshot} uid={uid} profileId={profileId} onChange={setProfileId} />

        <ChoiceGroup
          legend={t('calc.amountKind')}
          name={`${uid}-kind`}
          value={amountKind}
          onChange={setAmountKind}
          options={[
            { value: 'final', label: t('calc.amountKind.final') },
            { value: 'before_tax', label: t('calc.amountKind.before_tax') },
          ]}
        />

        {taxVerified ? (
          <div className="calc-field">
            <p className="calc-label">{t('calc.tax')}</p>
            <p className="badge badge-green">
              <Icon name="circleCheck" /> {t('calc.tax.verified')}: {t(rule!.transactionTax!.status === 'applicable' ? 'calc.tax.applies' : 'calc.tax.does_not_apply')}
            </p>
          </div>
        ) : (
          <ChoiceGroup
            legend={t('calc.tax')}
            name={`${uid}-tax`}
            value={taxChoice}
            onChange={setTaxChoice}
            help={t('calc.tax.help')}
            options={[
              { value: 'applies', label: t('calc.tax.applies') },
              { value: 'does_not_apply', label: t('calc.tax.does_not_apply') },
              { value: 'unknown', label: t('calc.tax.unknown') },
            ]}
          />
        )}

        <div className="calc-advanced">
          <button type="button" className="link-btn" aria-expanded={advancedOpen} aria-controls={`${uid}-adv`} onClick={() => setAdvancedOpen((o) => !o)}>
            <Icon name="adjustments" /> {t('calc.advanced')}
          </button>
          {advancedOpen && (
            <div id={`${uid}-adv`} className="adv-panel">
              <div className="calc-field">
                <label className="calc-label" htmlFor={`${uid}-rate`}>
                  {t('calc.customRate')}
                </label>
                <input id={`${uid}-rate`} className="text-input num" inputMode="decimal" value={rateText} onChange={(e) => setRateText(e.target.value)} aria-invalid={rateError ? true : undefined} />
                {rateError && <p className="calc-error">{rateError}</p>}
              </div>
              <div className="calc-field">
                <label className="calc-label" htmlFor={`${uid}-fee`}>
                  {t('calc.customFee')}
                </label>
                <input id={`${uid}-fee`} className="text-input num" inputMode="decimal" value={feeText} onChange={(e) => setFeeText(e.target.value)} />
              </div>
              <ChoiceGroup
                legend={t('calc.customFeeVat')}
                name={`${uid}-feevat`}
                value={feeVat}
                onChange={setFeeVat}
                options={[
                  { value: 'included', label: t('calc.customFeeVat.included') },
                  { value: 'extra', label: t('calc.customFeeVat.extra') },
                  { value: 'none', label: t('calc.customFeeVat.none') },
                ]}
              />
              {result.customized.length > 0 && (
                <button type="button" className="link-btn" onClick={resetOverrides}>
                  <Icon name="refresh" /> {t('calc.reset')}
                </button>
              )}
            </div>
          )}
        </div>

        <div className="calc-actions">
          <button type="button" className="btn" onClick={loadExample}>
            {t('calc.example')}
          </button>
          {amountText && (
            <button type="button" className="link-btn" onClick={() => setAmountText('')}>
              <Icon name="x" /> {t('calc.clear')}
            </button>
          )}
        </div>
      </form>

      <section className="calc-result" aria-labelledby={`${uid}-result-h`}>
        <h2 id={`${uid}-result-h`} className="sr-only">
          {t('result.total')}
        </h2>
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announce}
        </div>
        <div className="result-card">{renderSlip()}</div>
      </section>

      {comparison && (
        <section className="calc-compare" aria-labelledby={`${uid}-cmp-h`}>
          <h2 id={`${uid}-cmp-h`}>{t('compare.title')}</h2>
          <p className="muted small">{t('compare.note')}</p>
          {amount.kind === 'ok' && (
            <div className="table-wrap">
              <table className="ledger">
                <thead>
                  <tr>
                    <th scope="col">{t('calc.card')}</th>
                    <th scope="col" className="r">
                      {t('result.total')}
                    </th>
                    <th scope="col">
                      <span className="sr-only">{t('result.badge.estimate')}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => {
                    const p = snapshot.profiles.find((x) => x.id === row.profileId)!;
                    const r = row.result;
                    return (
                      <tr key={row.profileId} className={row.profileId === profileId ? 'is-selected' : undefined}>
                        <th scope="row">
                          <span className="cmp-name">
                            {bank(p.bankId)?.logo && <img className="cmp-logo" src={asset(bank(p.bankId)!.logo!)} alt="" width={18} height={18} />}
                            {p.name[lang]}
                          </span>
                        </th>
                        <td className="r num">{r.total ? money(r.total) : r.subtotal && r.status === 'partial' ? <span className="muted">≥ {money(r.subtotal)}</span> : '—'}</td>
                        <td>
                          {row.isLowest && (
                            <span className="badge badge-green">
                              <Icon name="check" /> {t('compare.lowest')}
                            </span>
                          )}
                          {row.eligibility === 'eligible' && !row.isLowest && row.diff && new Big(row.diff).gt(0) && <span className="small muted">{t('compare.more', { amount: formatDecimal(row.diff, lang) })}</span>}
                          {row.eligibility === 'partial' && <span className="badge badge-amber">{t('compare.partial')}</span>}
                          {row.eligibility === 'stale' && <span className="badge badge-red">{t('compare.stale')}</span>}
                          {row.eligibility === 'assumed' && <span className="badge badge-amber">{t('compare.assumed')}</span>}
                          {row.eligibility === 'unsupported' && <span className="badge badge-plain">{t('compare.unsupported')}</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          {amount.kind === 'ok' && !comparison.some((r) => r.isLowest) && (
            <p className="small muted cmp-need">
              <Icon name="infoCircle" /> {t('compare.needTwo')}
            </p>
          )}
        </section>
      )}
    </div>
  );

  function renderSlip() {
    if (result.status === 'empty' || result.status === 'invalid') {
      return (
        <div className="slip-empty">
          <p className="slip-title">{t(result.status === 'empty' ? 'result.empty.title' : 'result.invalid.title')}</p>
          <p className="muted">{result.status === 'empty' ? t('result.empty.body') : amountError}</p>
        </div>
      );
    }
    if (result.status === 'unsupported' || result.status === 'unavailable') {
      const b = profile ? bank(profile.bankId) : undefined;
      return (
        <div className="slip-empty">
          <p className="slip-title">
            <Icon name="ban" /> {t(result.status === 'unsupported' ? 'result.unsupported.title' : 'result.unavailable.title')}
          </p>
          {result.status === 'unsupported' && profile && profile.conditions.some((c) => c.tone === 'warn') ? (
            profile.conditions
              .filter((c) => c.tone === 'warn')
              .map((c, i) => (
                <p key={i} className="muted">
                  {c.text[lang]}
                </p>
              ))
          ) : (
            <p className="muted">{t(result.status === 'unsupported' ? 'result.unsupported.body' : 'result.unavailable.body')}</p>
          )}
          {b && (
            <a href={href(lang, `banks/${b.slug}/`)}>
              {t('result.unsupported.link')} <Icon name="arrowRight" />
            </a>
          )}
        </div>
      );
    }

    // Bank-specific conditions that change this card's cost; VAT on the whole payment has its own question and note.
    const cardWarnings = profile ? profile.conditions.filter((c) => c.tone === 'warn' && c.topic !== 'tx_tax') : [];
    const showConditional = result.total === null && result.conditionalTotal !== null && result.subtotal !== null;
    const demoPill = result.mode === 'fixture' && <span className="stamp">{t('demo.stamp')}</span>;
    const op = (l: CalcResult['lines'][number]) =>
      l.kind === 'principal' ? '×' : l.status === 'embedded' ? '·' : l.status === 'added' ? '+' : '?';
    return (
      <>
        {result.total !== null && (
          <div className="headline">
            <div className="headline-top">
              <p className="headline-label">{t('result.total')}</p>
              {demoPill}
            </div>
            <p className="headline-amount num">{money(result.total)}</p>
            {result.effectiveRate && (
              <p className="headline-sub">
                {t('result.effective')}: <span className="num">৳ {trimZeros(formatDecimal(result.effectiveRate, lang, 4))}</span>
              </p>
            )}
          </div>
        )}
        {showConditional && (
          <div className="headline">
            <div className="headline-top">
              <p className="headline-label">{t('result.ifNoTax')}</p>
              {demoPill}
            </div>
            <p className="headline-amount num">{money(result.subtotal!)}</p>
            <div className="cond-alt">
              <p className="headline-label">{t('result.ifTax')}</p>
              <p className="cond-amount num">{money(result.conditionalTotal!)}</p>
            </div>
            <p className="headline-sub">{t('result.conditionalNote')}</p>
          </div>
        )}
        {result.total === null && !showConditional && result.subtotal !== null && (
          <div className="headline is-partial">
            <div className="headline-top">
              <p className="headline-label">{t('result.subtotal')}</p>
              {demoPill}
            </div>
            <p className="headline-amount num">{money(result.subtotal)}</p>
            <p className="headline-sub">{t('result.subtotalNote')}</p>
          </div>
        )}

        <div className="slip-badges">
          {result.mode === 'custom' && (
            <span className="badge badge-amber">
              <Icon name="pencil" /> {t('result.badge.custom')}
            </span>
          )}
          {result.mode === 'assumed' && (
            <span className="badge badge-amber">
              <Icon name="alertTriangle" /> {t('result.badge.assumed')}
            </span>
          )}
          {result.mode === 'fixture' && result.rate?.origin === 'published' && (
            <span className="badge badge-amber">
              <Icon name="alertTriangle" /> {t('result.badge.hypothetical')}
            </span>
          )}
          {result.status === 'partial' && (
            <span className="badge badge-amber">
              <Icon name="helpCircle" /> {t('result.badge.partial')}
            </span>
          )}
          {result.warnings.includes('stale_rate') && (
            <span className="badge badge-red">
              <Icon name="clock" /> {t('result.badge.stale')}
            </span>
          )}
          {result.mode === 'verified' && result.status === 'complete' && (
            <span className="badge badge-green">
              <Icon name="circleCheck" /> {t('result.badge.verified')}
            </span>
          )}
        </div>

        <ul className="lines">
          {result.lines.map((l) => (
            <li key={l.id} className={`line line-${l.status}`}>
              <span className="op" aria-hidden="true">
                {op(l)}
              </span>
              <span className="line-label">
                {lineLabel(l)}
                {l.kind === 'principal' && result.amount && result.rate && (
                  <span className="line-sub num">
                    {formatDecimal(result.amount, lang)} × {formatRate(result.rate.value, lang)}
                  </span>
                )}
                {l.kind !== 'principal' && l.fraction && <span className="line-sub num">{formatPercent(l.fraction, lang)}</span>}
                {l.origin === 'user_assumption' && l.status === 'added' && <span className="line-sub">{t('result.line.yourAssumption')}</span>}
              </span>
              <span className="line-amount num">
                {l.status === 'embedded' && <span className="muted small">{t('result.line.embedded')}</span>}
                {l.status === 'unknown' && (
                  <span className="badge badge-amber">
                    <Icon name="helpCircle" /> {t('result.line.unknown')}
                  </span>
                )}
                {l.status === 'conditional' && (
                  <>
                    <span className="badge badge-amber">{t('result.line.conditional')}</span> <span className="muted">({formatDecimal(l.amount!, lang)})</span>
                  </>
                )}
                {l.status === 'added' && formatDecimal(l.amount!, lang)}
              </span>
            </li>
          ))}
          {result.subtotal !== null && (
            <li className="line line-sum">
              <span className="op" aria-hidden="true">
                =
              </span>
              <span className="line-label">{t(result.total !== null ? 'result.total' : 'result.subtotal')}</span>
              <span className="line-amount num">{formatDecimal(result.total ?? result.subtotal, lang)}</span>
            </li>
          )}
        </ul>

        {(result.unknowns.length > 0 || result.warnings.length > 0 || cardWarnings.length > 0) && (
          <ul className="notes">
            {cardWarnings.map((c, i) => (
              <li key={`c${i}`} className="note-warn">
                <Icon name="alertTriangle" />
                <span>{c.text[lang]}</span>
              </li>
            ))}
            {result.warnings.map((w) => (
              <li key={w} className={w === 'stale_rate' ? 'note-red' : ''}>
                <Icon name={w === 'stale_rate' ? 'clock' : 'infoCircle'} />
                <span>{t(`result.warn.${w}` as MessageKey)}</span>
              </li>
            ))}
            {result.unknowns.map((u) => (
              <li key={u}>
                <Icon name="helpCircle" />
                <span>{t(`result.unknown.${u}` as MessageKey)}</span>
              </li>
            ))}
          </ul>
        )}

        <dl className="meta">
          {result.rate && (
            <div>
              <dt>{t('result.rate')}</dt>
              <dd>
                <span className="num">{formatRate(result.rate.value, lang)}</span> {t('common.perUsd')} · {rateOrigin(result.rate.origin)}
              </dd>
            </div>
          )}
          {source && result.rate?.origin === 'published' && (
            <>
              <div>
                <dt>{t('result.sourceDate')}</dt>
                <dd>
                  {formatDate(source.sourceEffectiveDate, lang)}
                  {age && age.days !== null && <span className="muted"> · {age.days === 0 ? t('age.today') : age.days === 1 ? t('age.oneDay') : t('age.daysAgo', { n: formatRate(String(age.days), lang) })}</span>}
                </dd>
              </div>
              <div>
                <dt>{t('result.lastCheck')}</dt>
                <dd>{formatDateTime(source.lastAttemptAt, lang)}</dd>
              </div>
            </>
          )}
          {result.evidence.feeRuleId && (
            <div>
              <dt>{t('result.rule')}</dt>
              <dd className="num small">
                {result.evidence.feeRuleId} · {result.evidence.feeRuleVersion}
              </dd>
            </div>
          )}
        </dl>

        <p className="disclaimer small">{t('result.disclaimer')}</p>

        <div className="slip-actions no-print">
          <a href={href(lang, profile ? `banks/${bank(profile.bankId)?.slug}/` : 'sources/')}>
            <Icon name="fileText" /> {t('result.sources')}
          </a>
          <button type="button" className="link-btn" onClick={copyText}>
            <Icon name={copied ? 'check' : 'copy'} /> {t(copied ? 'result.copied' : 'result.copy')}
          </button>
          <button type="button" className="link-btn" onClick={() => window.print()}>
            <Icon name="printer" /> {t('result.print')}
          </button>
        </div>
      </>
    );
  }
}

import type { CardProfile, Lang, Snapshot } from '../domain/types';
import { translator, asset, type MessageKey } from '../i18n';
import { Icon } from '../components/Icon';

type Network = CardProfile['network'];
type CardType = CardProfile['cardType'];

interface Props {
  lang: Lang;
  snapshot: Snapshot;
  uid: string;
  profileId: string;
  onChange: (profileId: string) => void;
}

const NETWORK_LOGO: Partial<Record<Network, string>> = {
  visa: 'logos/net-visa.svg',
  mastercard: 'logos/net-mastercard.svg',
  amex: 'logos/net-amex.svg',
};

const uniq = <T,>(xs: T[]) => [...new Set(xs)];

/**
 * Card choice in three steps: bank → network → debit/credit. Each step only
 * offers what exists for the earlier choices, and picking an earlier step keeps
 * the later choices when that card exists, otherwise falls back to the first one.
 */
export function CardPicker({ lang, snapshot, uid, profileId, onChange }: Props) {
  const t = translator(lang);
  const profiles = snapshot.profiles;
  const current = profiles.find((p) => p.id === profileId) ?? profiles[0];
  if (!current) return null;

  const banks = snapshot.banks.filter((b) => profiles.some((p) => p.bankId === b.id));
  const ofBank = profiles.filter((p) => p.bankId === current.bankId);
  const networks = uniq(ofBank.map((p) => p.network));
  const types = uniq(ofBank.filter((p) => p.network === current.network).map((p) => p.cardType));

  const pick = (candidates: CardProfile[]) => {
    const best =
      candidates.find((p) => p.network === current.network && p.cardType === current.cardType) ??
      candidates.find((p) => p.network === current.network && p.support !== 'unsupported') ??
      candidates.find((p) => p.support !== 'unsupported') ??
      candidates[0];
    if (best && best.id !== profileId) onChange(best.id);
  };
  const chooseBank = (bankId: string) => pick(profiles.filter((p) => p.bankId === bankId));
  const chooseNetwork = (n: Network) => pick(ofBank.filter((p) => p.network === n));
  const chooseType = (c: CardType) => {
    const p = ofBank.find((x) => x.network === current.network && x.cardType === c);
    if (p) onChange(p.id);
  };

  const onlyAssumed = (bankId: string) =>
    profiles.filter((p) => p.bankId === bankId && p.support !== 'unsupported').every((p) => p.support === 'assumed');
  const onlyUnsupported = (bankId: string) => !profiles.some((p) => p.bankId === bankId && p.support !== 'unsupported');
  const typeSupported = (c: CardType) => ofBank.some((p) => p.network === current.network && p.cardType === c && p.support !== 'unsupported');

  return (
    <div className="picker">
      <fieldset className="calc-field">
        <legend className="calc-label">{t('calc.bank')}</legend>
        <div className="tiles bank-tiles">
          {banks.map((b) => (
            <label key={b.id} className="tile">
              <input type="radio" name={`${uid}-bank`} value={b.id} checked={b.id === current.bankId} onChange={() => chooseBank(b.id)} />
              <span className="tile-face">
                {b.logo ? <img className="tile-logo" src={asset(b.logo)} alt="" height={34} /> : <span className="tile-logo" />}
                <span className="tile-name">{b.label[lang]}</span>
                {onlyUnsupported(b.id) ? (
                  <span className="tile-note">{t('support.unsupported')}</span>
                ) : (
                  onlyAssumed(b.id) && <span className="tile-note tile-note-warn">{t('support.assumed')}</span>
                )}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="calc-field">
        <legend className="calc-label">{t('calc.network')}</legend>
        <div className="tiles net-tiles">
          {networks.map((n) => (
            <label key={n} className="tile tile-net">
              <input type="radio" name={`${uid}-net`} value={n} checked={n === current.network} onChange={() => chooseNetwork(n)} />
              <span className="tile-face">
                {NETWORK_LOGO[n] && <img className={`net-logo net-${n}`} src={asset(NETWORK_LOGO[n]!)} alt="" />}
                <span className="tile-name tile-name-sm">{t(`card.network.${n}` as MessageKey)}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="calc-field">
        <legend className="calc-label">{t('calc.cardType')}</legend>
        <div className="chips">
          {types.map((c) => (
            <label key={c} className="chip">
              <input type="radio" name={`${uid}-type`} value={c} checked={c === current.cardType} onChange={() => chooseType(c)} />
              <span>
                {t(`card.type.${c}` as MessageKey)}
                {!typeSupported(c) && <small className="chip-note">{t('support.unsupported')}</small>}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {current.conditions.length > 0 && (
        <div className="conditions" aria-labelledby={`${uid}-cond-h`}>
          <p id={`${uid}-cond-h`} className="cond-h">
            {current.name[lang]}
          </p>
          <ul>
            {current.conditions.map((c, i) => (
              <li key={i} className={c.tone === 'warn' ? 'cond-warn' : undefined}>
                <Icon name={c.tone === 'warn' ? 'alertTriangle' : 'infoCircle'} />
                <span>{c.text[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

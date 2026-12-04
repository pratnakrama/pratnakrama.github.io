/**
 * Data contracts shared by the snapshot, the calculation engine and the UI.
 * Every monetary value and rate is a decimal string, never a JS number.
 */

export type Decimal = string;
export type Lang = 'bn' | 'en';
export type Localized = Record<Lang, string>;

export type DataMode = 'fixture' | 'verified';

export interface Bank {
  id: string;
  slug: string;
  name: Localized;
  /** Short name for tiles and buttons, e.g. "সিটি ব্যাংক" / "City Bank". */
  label: Localized;
  shortName: string;
  website: string;
  /** Official page where the bank publishes exchange rates. */
  ratesPage: string;
  /** White, symbol-only SVG logo under public/, e.g. "logos/ebl.svg". */
  logo?: string;
}

export interface SourceDocument {
  id: string;
  bankId: string;
  url: string;
  title: string;
  /** Date printed by the publisher (YYYY-MM-DD, Asia/Dhaka). */
  sourceEffectiveDate: string;
  /** ISO 8601 UTC. */
  retrievedAt: string;
  lastAttemptAt: string;
  collectionStatus: CollectionStatus;
  /** Days after the effective date when the source is shown as stale. */
  staleAfterDays: number;
  evidenceNote: string;
  isFixture: boolean;
}

export type CollectionStatus =
  | 'successful'
  | 'unchanged'
  /** Typed in by a maintainer from the bank's own document. */
  | 'manual'
  | 'fetch_failed'
  | 'parse_failed'
  | 'quarantined';

export type RateType =
  | 'tt_clean_buy'
  | 'tt_od_sell'
  | 'bc_sell'
  | 'cash_buy'
  | 'cash_sell'
  | 'card_payment';

/** Always from the bank's perspective. */
export type BankDirection = 'buys_foreign_currency' | 'sells_foreign_currency';

export interface RateObservation {
  id: string;
  bankId: string;
  sourceDocumentId: string;
  baseCurrency: string;
  quoteCurrency: 'BDT';
  rateType: RateType;
  bankDirection: BankDirection;
  /** Column label exactly as the publisher prints it. */
  originalLabel: string;
  rawValue: Decimal;
  rawBaseUnits: Decimal;
  /** BDT per one unit of base currency. */
  normalizedQuotePerBaseUnit: Decimal;
  sourceEffectiveDate: string;
  validationState: 'accepted' | 'quarantined' | 'superseded';
  isFixture: boolean;
}

/**
 * "assumed": the bank states no card rate, so another of its published rates stands in
 * (the profile's rateType). Always labelled, never "verified", never ranked.
 */
export type ProductSupport = 'supported' | 'assumed' | 'partial' | 'unsupported';

export interface CardProfile {
  id: string;
  bankId: string;
  name: Localized;
  network: 'visa' | 'mastercard' | 'amex' | 'unionpay';
  cardType: 'debit' | 'credit' | 'prepaid';
  fundingMode: 'bdt_account';
  transactionCurrencies: string[];
  support: ProductSupport;
  /** Rate category used for the USD -> BDT step, or null if unverified. */
  rateType: RateType | null;
  feeRuleId: string | null;
  /** What the bank's documents say about this card, in order; "warn" items change the cost or block the calculation. */
  conditions: ProfileCondition[];
  isFixture: boolean;
}

export interface ProfileCondition {
  tone: 'info' | 'warn';
  /** "tx_tax": about VAT on the whole payment, which the calculator already asks about. */
  topic?: 'tx_tax';
  text: Localized;
}

export type TaxTreatment = 'inclusive' | 'exclusive' | 'not_applicable' | 'unresolved';

export interface FeeComponent {
  id: string;
  label: Localized;
  kind: 'percentage';
  /** e.g. "0.01" for 1 %. */
  fraction: Decimal;
  basis: 'converted_principal';
  /** Already embedded in the published rate: shown, never added again. */
  includedInRate: boolean;
  taxTreatment: TaxTreatment;
  /** VAT fraction on this component when taxTreatment is "exclusive". */
  vatFraction: Decimal | null;
}

export interface TransactionTaxRule {
  /** Whether the rule itself establishes applicability. */
  status: 'applicable' | 'not_applicable' | 'unresolved';
  fraction: Decimal;
  basis: 'converted_principal';
  label: Localized;
}

/** A document a fee rule was read from. */
export interface EvidenceRef {
  title: string;
  url: string | null;
  /** Effective date printed on the document, if any (YYYY-MM-DD). */
  effectiveDate: string | null;
  /** What the document says that the rule relies on. */
  note: string;
}

export interface FeeRule {
  id: string;
  version: string;
  profileIds: string[];
  effectiveFrom: string;
  effectiveTo: string | null;
  reviewedAt: string;
  nextReviewDueAt: string;
  components: FeeComponent[];
  transactionTax: TransactionTaxRule | null;
  evidence: EvidenceRef[];
  isFixture: boolean;
}

export interface Snapshot {
  id: string;
  schemaVersion: 1;
  mode: DataMode;
  generatedAt: string;
  /** Date this project started tracking rates. */
  trackingSince: string;
  banks: Bank[];
  sources: SourceDocument[];
  rates: RateObservation[];
  profiles: CardProfile[];
  feeRules: FeeRule[];
}

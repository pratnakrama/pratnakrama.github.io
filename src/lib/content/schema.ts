import { z } from 'zod';
import { validateDatePoint, compareDatePoints, type Granularity } from './dates';
import { EVIDENCE_BASES } from './labels';

export { EVIDENCE_BASES, EVIDENCE_BASIS_LABELS } from './labels';
export type { EvidenceBasis } from './labels';

/**
 * Content schema for the Pratnakrama register.
 *
 * Source of truth lives in /content as YAML:
 *   content/domains.yaml        – thematic domains
 *   content/epochs.yaml         – contiguous epoch bands
 *   content/events/<id>.yaml    – one record per event
 *   content/sources/<id>.yaml   – one record per primary source / instrument
 *   content/style/banned-terms.yaml – editorial lint vocabulary
 *
 * `npm run content:build` validates everything and writes
 * src/data/generated/content.json, which the app imports.
 */

export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** A string that must exist in both English and Bengali. */
export const Bilingual = z
  .object({
    en: z.string().trim().min(1),
    bn: z.string().trim().min(1),
  })
  .strict();

export const BilingualList = z
  .object({
    en: z.array(z.string().trim().min(1)).min(1),
    bn: z.array(z.string().trim().min(1)).min(1),
  })
  .strict();

export const DatePointSchema = z
  .object({
    year: z.number().int(),
    month: z.number().int().optional(),
    day: z.number().int().optional(),
  })
  .strict()
  .superRefine((p, ctx) => {
    const err = validateDatePoint(p);
    if (err) ctx.addIssue({ code: z.ZodIssueCode.custom, message: err });
  });

export const EventDateSchema = z
  .object({
    start: DatePointSchema,
    end: DatePointSchema.optional(),
    /** True when the date is an estimate ("c.", radiocarbon range, regnal attribution). */
    approx: z.boolean().default(false),
    /** Human-readable rendering in each language, e.g. "c. 450–100 BCE". */
    display: Bilingual,
  })
  .strict()
  .superRefine((d, ctx) => {
    if (d.end && compareDatePoints(d.end, d.start) < 0) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'end is before start', path: ['end'] });
    }
  });

export const DomainSchema = z
  .object({
    id: z.string().regex(/^[a-z]+(?:_[a-z]+)*$/),
    label: Bilingual,
    /** Compact label for ledger badges. */
    short: Bilingual,
  })
  .strict();

export const EpochSchema = z
  .object({
    id: z.string().regex(SLUG),
    /** Grouping boundaries, half-open [startYear, endYear). Bands must be contiguous. */
    startYear: z.number().int(),
    endYear: z.number().int(),
    title: Bilingual,
    /** Historical span as displayed; may overlap neighbouring bands. */
    period: Bilingual,
    /** Principal evidence base for the period. */
    evidence: z
      .object({
        basis: z.enum(EVIDENCE_BASES),
        text: Bilingual,
      })
      .strict(),
  })
  .strict()
  .refine((e) => e.endYear > e.startYear, { message: 'endYear must be after startYear' });

export const SOURCE_KINDS = [
  'constitution',
  'statute',
  'gazette',
  'proceedings',
  'executive-order',
  'military-order',
  'instrument',
  'judgment',
  'report',
  'census',
  'speech',
  'broadcast',
  'press',
  'chronicle',
  'epigraph',
  'numismatic',
  'excavation',
  'archive-record',
  'other',
] as const;

export const SourceSchema = z
  .object({
    id: z.string().regex(SLUG),
    kind: z.enum(SOURCE_KINDS),
    title: Bilingual,
    /** Signatory, issuing body, or author. */
    authority: Bilingual.optional(),
    /** Holding institution / location of the original. */
    repository: Bilingual.optional(),
    catalogNumber: z.string().trim().min(1).optional(),
    /**
     * True only once an editor has checked the title, catalog number and
     * repository against the holding institution or a published edition.
     */
    verified: z.boolean().default(false),
    /** Who verified it and how (e.g. "Checked against NAB reading-room register, 2026-12"). */
    verificationNote: z.string().trim().min(1).optional(),
    url: z.string().url().optional(),
    /** Chicago-style citation. */
    citation: Bilingual.optional(),
  })
  .strict();

export const DisputedClaimSchema = z
  .object({
    source: Bilingual,
    figure: Bilingual,
  })
  .strict();

export const EventSchema = z
  .object({
    id: z.string().regex(SLUG),
    date: EventDateSchema,
    domain: z.string(),
    tags: z.array(z.string().regex(SLUG)).min(1),
    /** ≤ 8 words. Who did what. No adjectives. */
    headline: Bilingual,
    /** ≤ 3 sentences. Actors, actions, places, recorded figures, legal outcomes. */
    record: Bilingual,
    /** Ids of records in content/sources. The first is the primary source. */
    sources: z.array(z.string().regex(SLUG)).min(1),
    /** Short reference line shown in the ledger; defaults to the primary source title. */
    sourceLine: Bilingual.optional(),
    /** Verbatim operative text from the primary source (exempt from style lint). */
    excerpt: z
      .object({
        text: Bilingual,
        language: Bilingual.optional(),
      })
      .strict()
      .optional(),
    /** Direct institutional consequences, one per line. */
    outcomes: BilingualList.optional(),
    /** Contested figures, each attributed to its source. */
    disputed: z
      .object({
        metric: Bilingual,
        claims: z.array(DisputedClaimSchema).min(2),
      })
      .strict()
      .optional(),
  })
  .strict();

export const BannedTermsSchema = z
  .object({
    en: z.array(z.string().min(1)),
    bn: z.array(z.string().min(1)),
    /** Proper names that contain a banned term and are exempt as a whole phrase. */
    allow: z
      .object({
        en: z.array(z.string().min(1)).default([]),
        bn: z.array(z.string().min(1)).default([]),
      })
      .strict()
      .optional(),
  })
  .strict();

export type BilingualText = z.infer<typeof Bilingual>;
export type Domain = z.infer<typeof DomainSchema>;
export type Epoch = z.infer<typeof EpochSchema>;
export type Source = z.infer<typeof SourceSchema>;
export type EventRecord = z.infer<typeof EventSchema>;
export type BannedTerms = z.infer<typeof BannedTermsSchema>;

/** Event as emitted by the compiler, with derived fields. */
export interface CompiledEvent extends EventRecord {
  sortKey: number;
  granularity: Granularity;
  iso?: string;
  epochId: string;
}

export interface CompiledContent {
  schemaVersion: 1;
  domains: Domain[];
  epochs: Epoch[];
  sources: Source[];
  events: CompiledEvent[];
}

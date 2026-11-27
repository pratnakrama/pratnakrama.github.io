/**
 * Adapter between the compiled content (src/data/generated/content.json, built
 * from /content by `npm run content:build`) and the shapes the current UI
 * components expect. Edit records in /content, not here.
 */
import compiled from './generated/content.json';
import { EVIDENCE_BASIS_LABELS } from '@/lib/content/labels';
import type { CompiledContent, CompiledEvent, Source } from '@/lib/content/schema';
import type { ArchivalDossier, EpochBand, MacroDomain, TimelineEntry } from '@/types/timeline';

export const CONTENT = compiled as unknown as CompiledContent;

export interface MacroDomainConfig {
  id: MacroDomain | 'all';
  en: string;
  bn: string;
}

export const MACRO_DOMAINS: MacroDomainConfig[] = [
  { id: 'all', en: 'All Domains', bn: 'সকল ক্ষেত্র' },
  ...CONTENT.domains.map((d) => ({ id: d.id as MacroDomain, en: d.label.en, bn: d.label.bn })),
];

/** Compact ledger badge labels, keyed by domain id. */
export const DOMAIN_SHORT_LABELS: Record<string, { en: string; bn: string }> = Object.fromEntries(
  CONTENT.domains.map((d) => [d.id, d.short])
);

export const EPOCH_BANDS: EpochBand[] = CONTENT.epochs.map((e) => ({
  id: e.id,
  slug: e.id,
  startYear: e.startYear,
  endYear: e.endYear,
  title: e.title,
  periodDisplay: e.period,
  archaeologicalMarker: {
    en: `${EVIDENCE_BASIS_LABELS[e.evidence.basis].en}: ${e.evidence.text.en}`,
    bn: `${EVIDENCE_BASIS_LABELS[e.evidence.basis].bn}: ${e.evidence.text.bn}`,
  },
}));

export const SOURCES_BY_ID: Record<string, Source> = Object.fromEntries(
  CONTENT.sources.map((s) => [s.id, s])
);

function toDossier(ev: CompiledEvent, src: Source): ArchivalDossier | undefined {
  if (!ev.excerpt) return undefined;
  const side = (lang: 'en' | 'bn') => ({
    documentTitle: src.title[lang],
    signatoryAuthority: src.authority?.[lang],
    verbatimExcerpt: ev.excerpt!.text[lang],
    excerptLanguage: ev.excerpt!.language?.[lang],
    institutionalOutcomes: ev.outcomes?.[lang],
    repositoryProvenance: src.repository?.[lang] ?? '',
    catalogNumber: src.catalogNumber,
    archiveUrl: src.url,
    chicagoCitation: src.citation?.[lang] ?? '',
  });
  return { en: side('en'), bn: side('bn') };
}

function toTimelineEntry(ev: CompiledEvent): TimelineEntry {
  const primary = SOURCES_BY_ID[ev.sources[0]];
  const sourceLine = ev.sourceLine ?? primary.title;
  return {
    id: ev.id,
    sortKey: ev.sortKey,
    granularity: ev.granularity,
    date: { iso: ev.iso, displayEn: ev.date.display.en, displayBn: ev.date.display.bn },
    domain: ev.domain as MacroDomain,
    tags: ev.tags,
    data: {
      en: { headline: ev.headline.en, record: ev.record.en, primarySourceRef: sourceLine.en },
      bn: { headline: ev.headline.bn, record: ev.record.bn, primarySourceRef: sourceLine.bn },
    },
    dossier: toDossier(ev, primary),
    disputedStats: ev.disputed && {
      en: {
        metric: ev.disputed.metric.en,
        claims: ev.disputed.claims.map((c) => ({ source: c.source.en, figure: c.figure.en })),
      },
      bn: {
        metric: ev.disputed.metric.bn,
        claims: ev.disputed.claims.map((c) => ({ source: c.source.bn, figure: c.figure.bn })),
      },
    },
  };
}

export const TIMELINE_EVENTS: TimelineEntry[] = CONTENT.events.map(toTimelineEntry);

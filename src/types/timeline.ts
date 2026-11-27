export type { Granularity } from '@/lib/content/dates';
import type { Granularity } from '@/lib/content/dates';

export type MacroDomain =
  | 'polity_law'             // State, Law & Administration / রাষ্ট্র, আইন ও শাসন
  | 'conflict_society'       // Conflict, Rights & Movements / সংঘাত, অধিকার ও গণপরিসর
  | 'economy_infrastructure' // Production, Trade & Infrastructure / অর্থনীতি, উৎপাদন ও অবকাঠামো
  | 'ecology_health'          // Environment, River Systems & Public Health / পরিবেশ, নদী ও জনস্বাস্থ্য
  | 'culture_thought';       // Culture, Knowledge & Intellectual Formations / সংস্কৃতি, জ্ঞান ও বৌদ্ধিক রূপান্তর

export interface ArchivalDossier {
  en: {
    documentTitle: string; // Official instrument name (e.g., "Proclamation of 8 November 1975...")
    signatoryAuthority?: string; // Signatory / Authority
    verbatimExcerpt: string; // Operative legal decree, treaty clause, or epigraphic inscription
    excerptLanguage?: string; // e.g. "English", "Sanskrit (Brahmi script)", "Persian", "Bengali"
    institutionalOutcomes?: string[]; // Direct factual consequences
    repositoryProvenance: string; // Institutional repository name & registration number
    catalogNumber?: string; // e.g., "NAB-LEG/1975-NOV-08"
    archiveUrl?: string; // External digitized scan URL if available
    chicagoCitation: string; // Formatted Chicago-style citation
  };
  bn: {
    documentTitle: string;
    signatoryAuthority?: string;
    verbatimExcerpt: string;
    excerptLanguage?: string;
    institutionalOutcomes?: string[];
    repositoryProvenance: string;
    catalogNumber?: string;
    archiveUrl?: string;
    chicagoCitation: string;
  };
}

export interface TimelineEntry {
  id: string;
  // Numerical timestamp for precise chronological sorting
  // e.g. -450.0 for 450 BCE; 1952.0221 for Feb 21, 1952
  sortKey: number;
  granularity: Granularity;

  // Date rendering
  date: {
    iso?: string; // "1952-02-21"
    displayEn: string; // "21 February 1952" / "c. 450–100 BCE"
    displayBn: string; // "২১ ফেব্রুয়ারি ১৯৫২" / "আনু. খ্রিস্টপূর্ব ৪৫০–১০০"
  };

  domain: MacroDomain; // Primary single-select filter
  tags: string[]; // Flexible cross-cutting identifiers (e.g. ['epigraphy', 'cinema', 'labor'])

  // Factual payload: Dry, unembellished statements
  data: {
    en: {
      headline: string; // Max 8 words. Direct, neutral.
      record: string; // 2 to 3 sentences maximum. Factual actions only.
      primarySourceRef: string; // Specific archive catalog / gazette volume
    };
    bn: {
      headline: string; // সর্বোচ্চ ৮ শব্দ। সম্পূর্ণ নিরপেক্ষ ও তথ্যভিত্তিক।
      record: string; // সর্বোচ্চ ২-৩ বাক্য। শুধু ঘটনা ও প্রাতিষ্ঠানিক তথ্য।
      primarySourceRef: string;
    };
  };

  // Exclusive Deep-Dive Archival Dossier
  dossier?: ArchivalDossier;

  // Optional multi-perspective contested counts or disputed stats
  disputedStats?: {
    en: {
      metric: string;
      claims: { source: string; figure: string }[];
    };
    bn: {
      metric: string;
      claims: { source: string; figure: string }[];
    };
  };
}

export type Locale = 'en' | 'bn';

export interface EpochBand {
  id: string;
  slug: string;
  // Grouping boundaries: bands must be contiguous and non-overlapping,
  // half-open [startYear, endYear). See lib/epochs.ts.
  // `periodDisplay` is the historical span and may overlap neighbouring
  // bands (e.g. Pala rule continued after the Sena rise).
  startYear: number;
  endYear: number;
  title: {
    en: string;
    bn: string;
  };
  periodDisplay: {
    en: string;
    bn: string;
  };
  archaeologicalMarker: {
    en: string;
    bn: string;
  };
}

// Zod-free constants shared by the schema (build time) and the UI (browser).

export const EVIDENCE_BASES = ['archaeological', 'numismatic-epigraphic', 'archival'] as const;
export type EvidenceBasis = (typeof EVIDENCE_BASES)[number];

/** Display labels for each epoch evidence basis. */
export const EVIDENCE_BASIS_LABELS: Record<EvidenceBasis, { en: string; bn: string }> = {
  archaeological: { en: 'Archaeological evidence', bn: 'প্রত্নতাত্ত্বিক প্রমাণ' },
  'numismatic-epigraphic': {
    en: 'Numismatic and epigraphic evidence',
    bn: 'মুদ্রা ও শিলালিপিগত প্রমাণ',
  },
  archival: { en: 'Archival evidence', bn: 'মহাফেজখানা প্রমাণ' },
};

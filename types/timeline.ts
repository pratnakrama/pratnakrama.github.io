export type Granularity = 'epoch' | 'year' | 'exact_date';

export type Category =
  | 'epigraphy'
  | 'legislation'
  | 'conflict'
  | 'demography_disaster'
  | 'treaty_border';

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

  category: Category;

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

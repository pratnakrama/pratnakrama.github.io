# Kalrekha (কালরেখা) — Factual Chronicling & Calendar-Date Engine

> **"কালরেখা" (Kalrekha)** is a bespoke, bilingual (English/Bengali) gazette-style chronological register of Bengal and Bangladesh from prehistoric archaeological horizons to contemporary history.

---

## Architectural Directive: The "Gazette-Style" Historiographical Engine

### 1. Strict Anti-Editorial Policy (Zero Adjectives, No Value Judgments)
- **Zero Rhetorical / Nationalist Spin:** Eliminates decorative, hyperbolic, and emotionally steering adjectives (e.g., *ঐতিহাসিক, রক্তাক্ত, চরম ঔদাসীন্য, প্রলয়ঙ্করী, ম্যাগনা কার্টা, বর্বর, ষড়যন্ত্র*).
- **Dry Telegraphic Register:** States solely *who, what, where, numbers cited in official records, and legal/statutory outcomes*.
- **Neutral Primary Evidence Only:** Grounded strictly in:
  - Official Gazettes & Government Orders (GOs)
  - Parliamentary & Legislative Assembly Hansards and Bills
  - Epigraphic copper-plates, coin inscriptions, and radiocarbon strata dates
  - Ceasefires, treaties, and verified judicial rulings
- **Multi-Perspective Contested Facts:** When body counts, turnout, or casualties are disputed between entities, the raw figures and their contesting sources are cited side-by-side: e.g., `Official estimate: X (Source A); Independent UN estimate: Y (Source B)`.

---

## Data Schema (`types/timeline.ts`)

```typescript
export type Granularity = 'epoch' | 'year' | 'exact_date';

export type Category =
  | 'epigraphy'
  | 'legislation'
  | 'conflict'
  | 'demography_disaster'
  | 'treaty_border';

export interface TimelineEntry {
  id: string;
  sortKey: number; 
  granularity: Granularity;
  
  date: {
    iso?: string; // "1952-02-21"
    displayEn: string; // "21 February 1952" / "c. 450–100 BCE"
    displayBn: string; // "২১ ফেব্রুয়ারি ১৯৫২" / "আনু. খ্রিস্টপূর্ব ৪৫০–১০০"
  };

  category: Category;

  data: {
    en: {
      headline: string; // Max 8 words. Direct, neutral.
      record: string;   // 2 to 3 sentences maximum. Factual actions only.
      primarySourceRef: string; // Specific archive catalog / gazette volume
    };
    bn: {
      headline: string; // সর্বোচ্চ ৮ শব্দ। সম্পূর্ণ নিরপেক্ষ ও তথ্যভিত্তিক।
      record: string;   // সর্বোচ্চ ২-৩ বাক্য। শুধু ঘটনা ও প্রাতিষ্ঠানিক তথ্য।
      primarySourceRef: string;
    };
  };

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
```

---

## Dynamic Collapsible Navigation

- **Collapsed on Scroll:** When scrolling through the timeline, the top masthead automatically collapses into a compact 48px archival toolbar, maximizing screen real estate for date-by-date reading.
- **Instant Expansion / Scroll-to-Top:** Clicking the brand title or the expand control smoothly brings the user back to the top and opens the full editorial masthead.

---

## Typography Matrix

- **Latin Headline:** *Instrument Serif*
- **Academic Latin Text:** *EB Garamond* (Regular, Italic, Semi-Bold, Bold)
- **Bengali Headline:** *Shokuntola* (`font-weight: 400 !important;` without faux bold)
- **Bengali Text:** *Purno* (Regular, Bold, Italic)

---

## Running Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

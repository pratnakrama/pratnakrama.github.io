export const LOCALES = ['en', 'bn'] as const;
export type Locale = (typeof LOCALES)[number];

export const SITE_NAME = { en: 'Pratnakrama', bn: 'প্রত্নক্রম' } as const;
export const SITE_TAGLINE = {
  en: 'A bilingual register of Bengal and Bangladesh, from archaeological strata to the present, drawn from gazettes, statutes, inscriptions and excavation records.',
  bn: 'প্রত্নতাত্ত্বিক স্তর থেকে বর্তমান পর্যন্ত বাংলা ও বাংলাদেশের দ্বিভাষিক কালপঞ্জি, গেজেট, আইন, শিলালিপি ও খনন প্রতিবেদনের ভিত্তিতে সংকলিত।',
} as const;

export function isLocale(x: string | undefined): x is Locale {
  return x === 'en' || x === 'bn';
}

export function otherLocale(l: Locale): Locale {
  return l === 'en' ? 'bn' : 'en';
}

/** Builds a site path for a locale. `path` is relative to the locale root, e.g. "event/plassey-battle". */
export function localePath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}

export const paths = {
  home: '',
  records: 'records', // redirects to the home page (simple view)
  ledger: 'ledger',
  search: 'search',
  timeline: 'timeline',
  event: (id: string) => `event/${id}`,
  epoch: (id: string) => `epoch/${id}`,
  domain: (id: string) => `domain/${id}`,
  tag: (tag: string) => `tag/${tag}`,
  source: (id: string) => `source/${id}`,
};

export const UI = {
  allRecords: { en: 'All records', bn: 'সকল নথি' },
  simpleView: { en: 'Simple view', bn: 'সহজ পাঠ' },
  detailedLedger: { en: 'Detailed ledger', bn: 'বিস্তারিত খতিয়ান' },
  viewMode: { en: 'Choose how to read', bn: 'পাঠের ধরন বেছে নিন' },
  simpleIntro: {
    en: 'Every record in date order. Tap a headline to read the short record.',
    bn: 'তারিখ অনুযায়ী সব নথি। সংক্ষিপ্ত বিবরণ পড়তে শিরোনামে চাপুন।',
  },
  jumpToEpoch: { en: 'Jump to an epoch', bn: 'যুগে যান' },
  expandAll: { en: 'Show all details', bn: 'সব বিবরণ দেখুন' },
  collapseAll: { en: 'Hide all details', bn: 'সব বিবরণ লুকান' },
  readFullRecord: { en: 'Full record', bn: 'পূর্ণ নথি' },
  search: { en: 'Search', bn: 'অনুসন্ধান' },
  timeline: { en: 'Chart', bn: 'সময়চিত্র' },
  ledger: { en: 'Ledger', bn: 'খতিয়ান' },
  openPalette: { en: 'Jump to… (Ctrl K)', bn: 'দ্রুত যান… (Ctrl K)' },
  searchPlaceholder: { en: 'Search records, places, sources…', bn: 'নথি, স্থান বা উৎস খুঁজুন…' },
  searchIntro: {
    en: 'Full-text search across every record, its verbatim excerpt and its sources.',
    bn: 'প্রতিটি নথি, মূলপাঠ ও উৎসের পূর্ণ পাঠ্য অনুসন্ধান।',
  },
  searchNoJs: {
    en: 'Search needs JavaScript. Browse the full list of records instead.',
    bn: 'অনুসন্ধানের জন্য জাভাস্ক্রিপ্ট প্রয়োজন। পরিবর্তে সকল নথির তালিকা দেখুন।',
  },
  switchLanguage: { en: 'বাংলা', bn: 'English' },
  switchLanguageLabel: { en: 'Read in Bengali', bn: 'ইংরেজিতে পড়ুন' },
  toggleTheme: { en: 'Toggle light/dark theme', bn: 'আলো/অন্ধকার থিম পরিবর্তন' },
  skipToContent: { en: 'Skip to content', bn: 'মূল অংশে যান' },
  record: { en: 'Record', bn: 'বিবরণ' },
  date: { en: 'Date', bn: 'তারিখ' },
  epoch: { en: 'Epoch', bn: 'যুগ' },
  domain: { en: 'Domain', bn: 'ক্ষেত্র' },
  tags: { en: 'Tags', bn: 'ট্যাগ' },
  tag: { en: 'Tag', bn: 'ট্যাগ' },
  primarySource: { en: 'Primary source', bn: 'প্রাথমিক উৎস' },
  sources: { en: 'Sources', bn: 'উৎস' },
  source: { en: 'Source', bn: 'উৎস' },
  excerpt: { en: 'Verbatim excerpt', bn: 'মূলপাঠের উদ্ধৃতি' },
  outcomes: { en: 'Institutional outcomes', bn: 'প্রাতিষ্ঠানিক ফলাফল' },
  disputed: { en: 'Contested figures', bn: 'বিতর্কিত পরিসংখ্যান' },
  disputedNote: {
    en: 'Figures differ between sources. Each is shown with its source; none is endorsed.',
    bn: 'উৎসভেদে পরিসংখ্যান ভিন্ন। প্রতিটি তার উৎসসহ দেখানো হয়েছে; কোনোটিকে সমর্থন করা হয়নি।',
  },
  claimSource: { en: 'Source', bn: 'উৎস' },
  claimFigure: { en: 'Figure', bn: 'পরিসংখ্যান' },
  authority: { en: 'Authority', bn: 'কর্তৃপক্ষ' },
  repository: { en: 'Repository', bn: 'সংরক্ষণস্থল' },
  catalogNumber: { en: 'Catalog no.', bn: 'ক্যাটালগ নং' },
  kind: { en: 'Type', bn: 'ধরন' },
  digitisedCopy: { en: 'Digitised copy', bn: 'ডিজিটাল অনুলিপি' },
  citation: { en: 'Citation', bn: 'উদ্ধৃতি' },
  citeThisRecord: { en: 'Cite this record', bn: 'এই নথি উদ্ধৃত করুন' },
  correctionPrompt: {
    en: 'Found an error, a mismatch between languages, or a better source?',
    bn: 'কোনো ভুল, দুই ভাষার মধ্যে অমিল, বা আরও ভালো উৎস পেয়েছেন?',
  },
  reportCorrection: { en: 'Report a correction', bn: 'সংশোধন জানান' },
  verifyPrompt: {
    en: 'Have you checked this source at the archive or in a published edition?',
    bn: 'আপনি কি সংরক্ষণস্থলে বা প্রকাশিত সংস্করণে এই উৎস মিলিয়ে দেখেছেন?',
  },
  reportVerification: { en: 'Report what you found', bn: 'ফলাফল জানান' },
  copy: { en: 'Copy', bn: 'কপি' },
  copied: { en: 'Copied', bn: 'কপি হয়েছে' },
  verified: { en: 'Verified against holding repository', bn: 'সংরক্ষণস্থলের সাথে যাচাইকৃত' },
  unverified: {
    en: 'Not yet verified against the holding repository',
    bn: 'সংরক্ষণস্থলের সাথে এখনো যাচাই করা হয়নি',
  },
  previous: { en: 'Previous record', bn: 'পূর্ববর্তী নথি' },
  next: { en: 'Next record', bn: 'পরবর্তী নথি' },
  viewInLedger: { en: 'View in ledger', bn: 'খতিয়ানে দেখুন' },
  recordsInEpoch: { en: 'Records in this epoch', bn: 'এই যুগের নথি' },
  recordsInDomain: { en: 'Records in this domain', bn: 'এই ক্ষেত্রের নথি' },
  recordsWithTag: { en: 'Records with this tag', bn: 'এই ট্যাগযুক্ত নথি' },
  citedBy: { en: 'Records citing this source', bn: 'যে নথিগুলো এই উৎস উদ্ধৃত করে' },
  evidence: { en: 'Evidence base', bn: 'প্রমাণভিত্তি' },
  period: { en: 'Period', bn: 'সময়কাল' },
  count: { en: (n: number) => `${n} record${n === 1 ? '' : 's'}`, bn: (n: number) => `${n}টি নথি` },
  openData: { en: 'Open data (JSON, CSV)', bn: 'উন্মুক্ত উপাত্ত (JSON, CSV)' },
  notFoundTitle: { en: 'Record not found', bn: 'নথি পাওয়া যায়নি' },
  notFoundBody: {
    en: 'No page exists at this address. The register may have moved it, or the link may be mistyped.',
    bn: 'এই ঠিকানায় কোনো পাতা নেই। নথিটি স্থানান্তরিত হতে পারে, অথবা লিংকটি ভুল হতে পারে।',
  },
  footerPolicy: {
    en: 'Official gazettes, legislative proceedings, epigraphs and excavation records. No evaluative language.',
    bn: 'সরকারি গেজেট, আইনসভা কার্যবিবরণী, শিলালিপি ও খনন প্রতিবেদন। কোনো মূল্যায়নমূলক ভাষা নয়।',
  },
} as const;

export const SOURCE_KIND_LABELS: Record<string, { en: string; bn: string }> = {
  constitution: { en: 'Constitution', bn: 'সংবিধান' },
  statute: { en: 'Statute', bn: 'আইন' },
  gazette: { en: 'Gazette', bn: 'গেজেট' },
  proceedings: { en: 'Proceedings', bn: 'কার্যবিবরণী' },
  'executive-order': { en: 'Executive order', bn: 'নির্বাহী আদেশ' },
  'military-order': { en: 'Military order', bn: 'সামরিক আদেশ' },
  instrument: { en: 'Instrument', bn: 'দলিল' },
  judgment: { en: 'Judgment', bn: 'রায়' },
  report: { en: 'Report', bn: 'প্রতিবেদন' },
  census: { en: 'Census', bn: 'আদমশুমারি' },
  speech: { en: 'Speech', bn: 'ভাষণ' },
  broadcast: { en: 'Broadcast', bn: 'সম্প্রচার' },
  press: { en: 'Press', bn: 'সংবাদ ও প্রেস বিজ্ঞপ্তি' },
  chronicle: { en: 'Chronicle', bn: 'ইতিবৃত্ত' },
  epigraph: { en: 'Epigraph', bn: 'শিলালিপি' },
  numismatic: { en: 'Numismatic', bn: 'মুদ্রাতাত্ত্বিক' },
  excavation: { en: 'Excavation', bn: 'খনন প্রতিবেদন' },
  'archive-record': { en: 'Archive record', bn: 'মহাফেজখানা নথি' },
  other: { en: 'Other', bn: 'অন্যান্য' },
};

/** Renders Arabic numerals as Bengali digits when the locale is Bengali. */
export function num(locale: Locale, n: number | string): string {
  const s = String(n);
  return locale === 'bn' ? s.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]) : s;
}

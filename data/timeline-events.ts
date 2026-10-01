import { TimelineEntry, EpochBand, MacroDomain } from '@/types/timeline';

export interface MacroDomainConfig {
  id: MacroDomain | 'all';
  en: string;
  bn: string;
}

export const MACRO_DOMAINS: MacroDomainConfig[] = [
  { id: 'all', en: 'All Domains', bn: 'সকল ক্ষেত্র' },
  { id: 'polity_law', en: 'Polity & Law', bn: 'রাষ্ট্র ও আইন' },
  { id: 'conflict_society', en: 'Conflict & Society', bn: 'সংঘাত ও সমাজ' },
  { id: 'economy_infrastructure', en: 'Economy & Infrastructure', bn: 'অর্থনীতি ও অবকাঠামো' },
  { id: 'ecology_health', en: 'Ecology & Public Health', bn: 'পরিবেশ ও জনস্বাস্থ্য' },
  { id: 'culture_thought', en: 'Culture & Knowledge', bn: 'সংস্কৃতি ও জ্ঞান' },
];

export const EPOCH_BANDS: EpochBand[] = [
  {
    id: 'epoch-prehistoric',
    slug: 'prehistoric-bengal',
    startYear: -20000,
    endYear: -1000,
    title: {
      en: 'Prehistoric Bengal',
      bn: 'প্রাগৈতিহাসিক বাংলা',
    },
    periodDisplay: {
      en: 'to 1000 BCE',
      bn: '১০০০ খ্রিস্টপূর্বাব্দ পর্যন্ত',
    },
    archaeologicalMarker: {
      en: 'Primary Archaeological Evidence: Fossil-wood lithics, Upper Pleistocene tool strata (Madhupur / Barind)',
      bn: 'প্রত্নতাত্ত্বিক প্রমাণ: জীবাশ্ম-কাষ্ঠের প্রত্নপ্রস্তর ও প্লাইস্টোসিন কর্দম স্তর (মধুপুর-বরেন্দ্র)',
    },
  },
  {
    id: 'epoch-early-antiquity',
    slug: 'early-historic-antiquity',
    startYear: -600,
    endYear: 300,
    title: {
      en: 'Early Historic Antiquity',
      bn: 'আদি ঐতিহাসিক পর্ব',
    },
    periodDisplay: {
      en: 'c. 600 BCE – 300 CE',
      bn: 'আনু. খ্রিস্টপূর্ব ৬০০ – ৩০০ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Primary Archaeological Evidence: Northern Black Polished Ware (NBPW), punch-marked silver coins & Mahasthan Brahmi epigraphy',
      bn: 'প্রত্নতাত্ত্বিক প্রমাণ: উত্তর ভারতীয় কৃষ্ণ মসৃণ মৃৎপাত্র (NBPW), ছাপাঙ্কিত রৌপ্যমুদ্রা ও মহাস্থান ব্রাহ্মী লিপি',
    },
  },
  {
    id: 'epoch-gupta-polities',
    slug: 'gupta-regional-polities',
    startYear: 300,
    endYear: 750,
    title: {
      en: 'Gupta & Regional Polities',
      bn: 'গুপ্ত ও সমসাময়িক রাজ্যসমূহ',
    },
    periodDisplay: {
      en: 'c. 300 – 750 CE',
      bn: 'আনু. ৩০০ – ৭৫০ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Primary Archaeological Evidence: Copperplate land-sale charters (Pundravardhana), Sasanka gold dinars & Karnasuvarna seals',
      bn: 'প্রত্নতাত্ত্বিক প্রমাণ: পুণ্ড্রবর্ধন তাম্রশাসন, শশাঙ্কের স্বর্ণ দিনার ও কর্ণসুবর্ণ সিলমোহর',
    },
  },
  {
    id: 'epoch-pala-empire',
    slug: 'pala-empire',
    startYear: 750,
    endYear: 1095,
    title: {
      en: 'Pala Empire',
      bn: 'পাল যুগ',
    },
    periodDisplay: {
      en: 'c. 750 – 1161 CE',
      bn: 'আনু. ৭৫০ – ১১৬১ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Primary Archaeological Evidence: Imperial copperplate charters (Khalimpur, Badal), terracotta relief plaques & monastic seals (Paharpur)',
      bn: 'প্রত্নতাত্ত্বিক প্রমাণ: রাজকীয় তাম্রশাসন (খালিমপুর, বাদাল), পোড়ামাটির ফলকচিত্র ও পাহাড়পুর মহাবিহার সিলমোহর',
    },
  },
  {
    id: 'epoch-sena-dynasties',
    slug: 'sena-eastern-dynasties',
    startYear: 1095,
    endYear: 1204,
    title: {
      en: 'Sena & Eastern Dynasties',
      bn: 'সেন ও পূর্ববঙ্গীয় রাজ্যসমূহ',
    },
    periodDisplay: {
      en: 'c. 1095 – 1205 CE',
      bn: 'আনু. ১০৯৫ – ১২০৫ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Primary Archaeological Evidence: Deopara basalt prashasti, royal copperplate land grants & Chandra-Varman copper charters',
      bn: 'প্রত্নতাত্ত্বিক প্রমাণ: দেওপাড়া প্রস্তর প্রশস্তি, সেন তাম্রশাসন ও চন্দ্র-বর্মণ রাজকীয় সনদ',
    },
  },
  {
    id: 'epoch-sultanate',
    slug: 'bengal-sultanate',
    startYear: 1204,
    endYear: 1576,
    title: {
      en: 'Bengal Sultanate',
      bn: 'বাংলার সালতানাত',
    },
    periodDisplay: {
      en: '1204 – 1576 CE',
      bn: '১২০৪ – ১৫৭৬ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Primary Numismatic & Epigraphic Evidence: Standardized silver tanka coin hoards, mint town inscriptions & Gaur brick architecture',
      bn: 'মুদ্রা ও শিলালিপিগত প্রমাণ: মানসম্মত রৌপ্য তনকা ভাণ্ডার, টাঁকশাল শিলালিপি ও গৌড়ের স্থাপত্য',
    },
  },
  {
    id: 'epoch-mughal',
    slug: 'mughal-nizamat',
    startYear: 1576,
    endYear: 1757,
    title: {
      en: 'Mughal Rule & Nizamat',
      bn: 'মুঘল সুবাহ ও নিজামত',
    },
    periodDisplay: {
      en: '1576 – 1757 CE',
      bn: '১৫৭৬ – ১৭৫৭ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Primary Archival Evidence: Imperial farmans, Subah revenue dastur registers & Dhaka river fortress installations',
      bn: 'মহাফেজখানা প্রমাণ: রাজকীয় ফরমান, সুবাহ রাজস্ব দস্তুর খতিয়ান ও নদী দুর্গ',
    },
  },
  {
    id: 'epoch-colonial',
    slug: 'colonial-bengal',
    startYear: 1757,
    endYear: 1947,
    title: {
      en: 'Colonial Bengal',
      bn: 'ঔপনিবেশিক যুগ',
    },
    periodDisplay: {
      en: '1757 – 1947 CE',
      bn: '১৭৫৭ – ১৯৪৭ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Primary Archival Evidence: East India Company revenue consultations, parliamentary statutes, famine commission reports & boundary gazettes',
      bn: 'মহাফেজখানা প্রমাণ: বোর্ড অব রেভিনিউ কার্যবিবরণী, সংসদীয় আইন, দুর্ভিক্ষ তদন্ত কমিশন নথি ও গেজেট',
    },
  },
  {
    id: 'epoch-east-pakistan',
    slug: 'east-pakistan',
    startYear: 1947,
    endYear: 1971,
    title: {
      en: 'East Pakistan',
      bn: 'পূর্ব পাকিস্তান পর্ব',
    },
    periodDisplay: {
      en: '1947 – 1971 CE',
      bn: '১৯৪৭ – ১৯৭১ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Primary Archival Evidence: East Bengal Legislative Assembly Hansards, Radcliffe Boundary Award, official gazetted acts & inquiry findings',
      bn: 'মহাফেজখানা প্রমাণ: পূর্ববঙ্গ আইনসভা কার্যবিবরণী, র‍্যাডক্লিফ রোয়েদাদ, সরকারি গেজেট ও তদন্ত প্রতিবেদন',
    },
  },
  {
    id: 'epoch-republic',
    slug: 'republic-bangladesh',
    startYear: 1971,
    endYear: 2030,
    title: {
      en: 'Republic of Bangladesh',
      bn: 'গণপ্রজাতন্ত্রী বাংলাদেশ',
    },
    periodDisplay: {
      en: '1971 – Present',
      bn: '১৯৭১ – বর্তমান',
    },
    archaeologicalMarker: {
      en: 'Primary Archival Evidence: Bangladesh Extraordinary Gazettes, Parliamentary Acts, Proclamations of Independence & Supreme Court Law Reports',
      bn: 'মহাফেজখানা প্রমাণ: বাংলাদেশ গেজেট অতিরিক্ত সংখ্যা, জাতীয় সংসদ আইন, স্বাধীনতার ঘোষণাপত্র ও সুপ্রিম কোর্ট রিপোর্ট',
    },
  },
];

export const TIMELINE_EVENTS: TimelineEntry[] = [
  // 1. Lithic & Prehistoric
  {
    id: 'ev-lalmai-strata',
    sortKey: -10000,
    granularity: 'epoch',
    date: {
      displayEn: 'c. 10,000–6,000 BCE',
      displayBn: 'আনু. খ্রিস্টপূর্ব ১০,০০০–৬,০০০',
    },
    domain: 'culture_thought',
    tags: ["archaeology","fossil-wood","lithics","pleistocene","prehistory"],
    category: 'culture_thought',
    data: {
      en: {
        headline: 'Lalmai fossil-wood lithic assemblage identified',
        record: 'Archaeological survey along the Lalmai ridge recovered fossil-wood cleavers and scrapers within upper Pleistocene clay strata. Typological analysis assigns the industry to Late Pleistocene and Early Holocene deltaic hunter-forager horizons.',
        primarySourceRef: 'Department of Archaeology Survey Report, Mainamati Stratigraphic Index No. 4',
      },
      bn: {
        headline: 'লালমাই চত্বরে জীবাশ্ম কাষ্ঠের অস্ত্র শনাক্ত',
        record: 'কুমিল্লার লালমাই চত্বরের প্লাইস্টোসিন লাল মাটির স্তরে জীবাশ্মীভূত কাষ্ঠ নির্মিত বাটালি ও কুঠার শনাক্ত হয়। এটি গাঙ্গেয় বদ্বীপ অঞ্চলের প্লাইস্টোসিন ও প্রারম্ভিক হলোসিন পর্যায়ের প্রাচীনতম মানববসতির প্রত্নতাত্ত্বিক প্রমাণ।',
        primarySourceRef: 'প্রত্নতত্ত্ব অধিদপ্তর জরিপ প্রতিবেদন, ময়নামতি স্তর খতিয়ান ৪',
      },
    },
  },

  // 2. Second Urbanization
  {
    id: 'ev-wari-bateshwar',
    sortKey: -450,
    granularity: 'epoch',
    date: {
      displayEn: 'c. 450–100 BCE',
      displayBn: 'আনু. খ্রিস্টপূর্ব ৪৫০–১০০',
    },
    domain: 'economy_infrastructure',
    tags: ["archaeology","trade","punch-marked-coins","silver","urbanism","nbpw"],
    category: 'economy_infrastructure',
    data: {
      en: {
        headline: 'Wari-Bateshwar punch-marked coin hoards excavated',
        record: 'Controlled excavation at Belabo uncovered over 4,000 silver punch-marked coins (Series II/III) alongside rouletted ceramics and iron slag pits. Radiocarbon assays (AMS 14C) date the fortified settlement and port infrastructure to between the 5th and 2nd centuries BCE.',
        primarySourceRef: 'Wari-Bateshwar Excavation Field Log; Dhaka University Archaeology Archive No. WB-04',
      },
      bn: {
        headline: 'উয়ারী-বটেশ্বরে ছাপাঙ্কিত রৌপ্যমুদ্রা ও পরিখা আবিষ্কার',
        record: 'বেলাবোতে প্রত্নতাত্ত্বিক খননে দুর্গ-পরিখা, চার সহস্রাধিক ছাপাঙ্কিত রূপার মুদ্রা (সিরিজ ২ ও ৩) এবং খাঁজকাটা মৃৎপাত্র উদ্ধার হয়। কার্বন-১৪ (AMS 14C) পরীক্ষায় বসতিটির সময়কাল খ্রিস্টপূর্ব পঞ্চম থেকে দ্বিতীয় শতক নির্ধারণ করা হয়।',
        primarySourceRef: 'উয়ারী-বটেশ্বর খনন লগবুক; ঢাকা বিশ্ববিদ্যালয় প্রত্নতত্ত্ব মহাফেজখানা WB-০৪',
      },
    },
  },

  {
    id: 'ev-mahasthan-brahmi',
    sortKey: -250,
    granularity: 'epoch',
    date: {
      displayEn: 'c. 3rd Century BCE',
      displayBn: 'আনু. খ্রিস্টপূর্ব ৩য় শতক',
    },
    domain: 'culture_thought',
    tags: ["epigraphy","brahmi","pundranagara","mauryan","famine-relief","charter"],
    category: 'culture_thought',
    data: {
      en: {
        headline: 'Mahasthan limestone administrative inscription incised',
        record: 'A six-line Prakrit inscription in Mauryan Brahmi characters on limestone was discovered at the Pundranagara ramparts. It records an official decree of the Mahamatra ordering the loan of food grains and gandaka currency to distress-affected subjects, with mandatory repayment upon subsequent harvests.',
        primarySourceRef: 'Epigraphia Indica, Vol. XXI, pp. 83-91; Indian Museum Inscription Plaque No. 17748',
      },
      bn: {
        headline: 'মহাস্থানে শস্য ও মুদ্রা বণ্টনের ব্রাহ্মীলেখ খোদাই',
        record: 'পুণ্ড্রনগর দুর্গের ধ্বংসাবশেষে মৌর্য ব্রাহ্মী লিপিতে খোদাইকৃত ছয় লাইনের প্রাকৃত শিলালিপি আবিষ্কৃত হয়। এতে মহামাত্র কর্তৃক প্রজাদের শস্য ও গণ্ডক মুদ্রা ঋণ প্রদান এবং পরবর্তী ফলনে তা পরিশোধের প্রশাসনিক আদেশ নথিভুক্ত রয়েছে।',
        primarySourceRef: 'এপিগ্রাফিয়া ইন্ডিকা, খণ্ড ২১, পৃষ্ঠা ৮৩-৯১; ইন্ডিয়ান মিউজিয়াম ফলক ১৭৭৪৮',
      },
    },
    dossier: {
      en: {
        documentTitle: 'Mahasthan Limestone Fragment Inscription (Pundranagara Famine Relief Charter)',
        signatoryAuthority: 'Issued by the Imperial Mahamatra stationed at Pundranagara',
        verbatimExcerpt: 'To the Samvangiyas... this order is given: paddy and oil-seeds shall be disbursed from the state granary at Pundranagara, and gandaka currency provided to alleviate water and pestilence shortages, to be repaid into the treasury upon the harvest of prosperous seasons.',
        excerptLanguage: 'Early Prakrit in Mauryan Brahmi script',
        institutionalOutcomes: [
          'Establishes the earliest confirmed epigraphic and bureaucratic evidence of Mauryan administrative oversight in the Bengal delta.',
          'Instituted an official state granary reserve system (koshthagara) designed for emergency famine relief and credit replenishment.',
          'Documents the circulation of standard monetary units (gandaka and kakaniyaka) alongside emergency grain loans.'
        ],
        repositoryProvenance: 'Indian Museum, Kolkata; Archaeological Section, Inscription Gallery, Accession No. 17748',
        catalogNumber: 'IM-EP-17748',
        chicagoCitation: 'Bhandarkar, D. R. "Mauryan Brahmi Inscription of Mahasthan." Epigraphia Indica XXI (1931–32): 83–91.'
      },
      bn: {
        documentTitle: 'মহাস্থান চুনাপাথর খণ্ডলেখ (পুণ্ড্রনগর দুর্ভিক্ষ সহায়তা সনদ)',
        signatoryAuthority: 'পুণ্ড্রনগরের রাজকীয় মহামাত্র কর্তৃক ঘোষিত প্রশাসনিক অনুশাসন',
        verbatimExcerpt: 'সংবঙ্গীয়গণের জন্য... এই আদেশ প্রদত্ত হইল: পুণ্ড্রনগরের শস্যভাণ্ডার হইতে তেল ও ধান্য বিতরণ করা হইবে এবং দৈবদুর্বিপাকে পতিত প্রজাদের গণ্ডক মুদ্রা ধার দেওয়া হইবে, যাহা সুদিনের ফসল প্রাপ্তিতে রাজকোষে পরিশোধযোগ্য।',
        excerptLanguage: 'মৌর্য ব্রাহ্মী লিপিতে খোদাইকৃত প্রাচীন প্রাকৃত ভাষা',
        institutionalOutcomes: [
          'গাঙ্গেয় বদ্বীপে মৌর্য সাম্রাজ্যের প্রশাসনিক কর্তৃত্ব ও লিখিত আইন প্রয়োগের প্রাচীনতম প্রত্নতাত্ত্বিক প্রমাণ।',
          'দুর্ভিক্ষ ও বন্যা মোকাবেলায় প্রাতিষ্ঠানিক রাষ্ট্রীয় শস্যাগার (কোষ্ঠাগার) ও ঋণদান ব্যবস্থার প্রবর্তন।',
          'শস্য ঋণের সমান্তরালে গণ্ডক ও কাকণিক মুদ্রার মানসম্মত লেনদেনের প্রাচীনতম দাপ্তরিক রেকর্ড।'
        ],
        repositoryProvenance: 'ইন্ডিয়ান মিউজিয়াম, কলকাতা; প্রত্নতাত্ত্বিক শিলালিপি সংগ্রহশালা, নথি নং ১৭৭৪৮',
        catalogNumber: 'IM-EP-১৭৭৪৮',
        chicagoCitation: 'ভাণ্ডারকর, ডি. আর. "মহাস্থানের মৌর্য ব্রাহ্মী শিলালিপি।" এপিগ্রাফিয়া ইন্ডিকা ২১ (১৯৩১–৩২): ৮৩–৯১।'
      }
    }
  },

  // 3. Classical & Sovereign Gauda
  {
    id: 'ev-sasanka-gold',
    sortKey: 606,
    granularity: 'year',
    date: {
      iso: '0606',
      displayEn: '606 CE',
      displayBn: '৬০৬ খ্রিস্টাব্দ',
    },
    domain: 'economy_infrastructure',
    tags: ["coinage","numismatics","gold-dinar","sasanka","gauda","sovereignty"],
    category: 'economy_infrastructure',
    data: {
      en: {
        headline: 'Sasanka issues autonomous Gauda gold dinars',
        record: 'Following the decline of the Later Guptas, King Sasanka established administrative headquarters at Karnasuvarna and issued debased gold dinars bearing Shiva and Gajalaksmi devices. The Rohtasgadh seal-matrix and contemporary copperplates record sovereign territorial control over Gauda, Varendra, and northern Odra.',
        primarySourceRef: 'Corpus Inscriptionum Indicarum; Karnasuvarna Site Register KS-12',
      },
      bn: {
        headline: 'রাজা শশাঙ্ক কর্তৃক স্বাধীন গৌড় স্বর্ণমুদ্রা প্রচলন',
        record: 'পরবর্তী গুপ্ত শাসনের অবসানে রাজা শশাঙ্ক কর্ণসুবর্ণে রাজধানী স্থাপন করেন এবং শিব ও গজলক্ষ্মী অঙ্কিত স্বর্ণ দিনার জারি করেন। রোহতাসগড় সিলমোহর ও সমকালীন তাম্রশাসনে গৌড়, বরেন্দ্র ও উত্তর ওড়িশায় তাঁর সার্বভৌম কর্তৃত্বের প্রমাণ রয়েছে।',
        primarySourceRef: 'কর্পাস ইনস্ক্রিপশনা ইন্ডিকেয়ারাম; কর্ণসুবর্ণ প্রত্নক্ষেত্র রেজিস্টার KS-১২',
      },
    },
  },

  {
    id: 'ev-khalimpur-gopala',
    sortKey: 750,
    granularity: 'epoch',
    date: {
      displayEn: 'c. 750 CE',
      displayBn: 'আনু. ৭৫০ খ্রিস্টাব্দ',
    },
    domain: 'polity_law',
    tags: ["copperplate","epigraphy","pala","matsyanyaya","gopala","charter","dharmapala"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Gopala accession recorded in Khalimpur copperplate',
        record: 'Verse 4 of the Khalimpur copperplate inscription records the collective elevation of Gopala to the throne by the regional Prakritayah to end administrative dissolution termed "matsyanyayam". This charter establishes the accession of the Pala dynastic line over northern and western Bengal.',
        primarySourceRef: 'Khalimpur Copperplate Inscription of Dharmapala, Epigraphia Indica Vol. IV',
      },
      bn: {
        headline: 'খালিমপুর তাম্রশাসনে গোপালের সিংহাসন প্রাপ্তি নথিভুক্ত',
        record: 'ধর্মপালের খালিমপুর তাম্রশাসনের ৪ নম্বর শ্লোকে অরাজকতা বা ‘মাৎস্যন্যায়’ নিরসনে প্রকৃতিপুঞ্জ কর্তৃক গোপালকে রাজা নির্বাচনের বিবরণ লিপিবদ্ধ রয়েছে। এর মাধ্যমে উত্তর ও পশ্চিম বাংলায় পাল রাজবংশের শাসন সূচনা হয়।',
        primarySourceRef: 'খালিমপুর তাম্রশাসন, এপিগ্রাফিয়া ইন্ডিকা খণ্ড ৪',
      },
    },
    dossier: {
      en: {
        documentTitle: 'Khalimpur Copperplate Inscription of Dharmapaladeva (Regnal Year 32)',
        signatoryAuthority: 'Issued from the Royal Camp of Victory at Pataliputra by Paramesvara Paramabhattaraka Maharajadhiraja Dharmapala',
        verbatimExcerpt: 'Matsyanyayam apohitum prakritibhir lakshmya karam grahitah sri-Gopala iti kshitisha-shirasaam chudamanis tat-sutah... (To terminate the law of the fishes [matsyanyayam] where the strong devour the weak, the assembled people [prakritayah] made the glorious Gopala accept the hand of royal fortune).',
        excerptLanguage: 'Classical Sanskrit in North Indian Siddhamatrika epigraphic script',
        institutionalOutcomes: [
          'Formally liquidated the protracted period of stateless anarchy (matsyanyayam) following the collapse of the Gauda kingdom.',
          'Consolidated royal sovereignty across Varendra, Gauda, and Magadha under the hereditary Pala dynasty.',
          'Granted four villages to the Buddhist shrine of Nunna Narayana within the Vyaghratati Mandala of Pundravardhana Bhukti.'
        ],
        repositoryProvenance: 'The Asiatic Society of Bengal, Kolkata; Epigraphia Indica Vol. IV, pp. 243-254; Accession No. ASB-CP-04',
        catalogNumber: 'ASB-CP-04',
        chicagoCitation: 'Kielhorn, Franz. "Khalimpur Plate of Dharmapaladeva." Epigraphia Indica IV (1896–97): 243–254.'
      },
      bn: {
        documentTitle: 'পরমেশ্বর পরমভট্টারক মহারাজাধিরাজ ধর্মপালের খালিমপুর তাম্রশাসন (৩২তম রাজ্যাঙ্ক)',
        signatoryAuthority: 'পাটলিপুত্রের জয়স্কন্ধাবার হইতে সম্রাট ধর্মপাল কর্তৃক জারি এবং মহামুদ্রাধিকৃত কর্তৃক মোহরাঙ্কিত',
        verbatimExcerpt: 'মাৎস্যন্যায়মপোহিতুং প্রকৃতিভির্লক্ষ্ম্যাঃ করং গ্রাহিতঃ শ্রীগোপাল ইতি ক্ষিতীশশিরসাং চূড়ামণিত্তৎসুতো... (দুর্বলকে সবলের গ্রাস করিবার অরাজক মাৎস্যন্যায় দূর করিবার নিমিত্ত প্রকৃতিপুঞ্জ পরম পরাক্রমশালী শ্রীগোপালকে রাজলক্ষ্মীর কর গ্রহণ করাইয়াছিলেন)।',
        excerptLanguage: 'সিদ্ধমাতৃকা লিপিতে উৎকীর্ণ ধ্রুপদী সংস্কৃত অনুশাসন',
        institutionalOutcomes: [
          'গৌড় রাষ্ট্রের পতনের পর দীর্ঘ অরাজক ‘মাৎস্যন্যায়’ অবস্থার অবসান ঘটিয়ে প্রথম সংগঠিত সার্বভৌম কেন্দ্রীয় কর্তৃত্ব প্রতিষ্ঠা।',
          'চার শতবর্ষব্যাপী স্থায়ী পাল সাম্রাজ্যের রাজনৈতিক ও ভূখণ্ডীয় ভিত্তির প্রাতিষ্ঠানিক সূত্রপাত।',
          'পুণ্ড্রবর্ধন ভুক্তির ব্যাঘ্রতটী মণ্ডলে নূন্ন নারায়ণের মন্দিরের ব্যয় নির্বাহে চারটি গ্রামের করমুক্ত ভূমিদান।'
        ],
        repositoryProvenance: 'এশিয়াটিক সোসাইটি অব বেঙ্গল, কলকাতা; এপিগ্রাফিয়া ইন্ডিকা খণ্ড ৪, পৃষ্ঠা ২৪৩-২৫৪; নথি ASB-CP-০৪',
        catalogNumber: 'ASB-CP-০৪',
        chicagoCitation: 'কিলহর্ন, ফ্রাঞ্জ। "ধর্মপালদেবের খালিমপুর তাম্রশাসন।" এপিগ্রাফিয়া ইন্ডিকা ৪ (১৮৯৬–৯৭): ২৪৩–২৫৪।'
      }
    }
  },

  // 4. Pala Empire
  {
    id: 'ev-somapura-mahavihara',
    sortKey: 781,
    granularity: 'year',
    date: {
      iso: '0781',
      displayEn: '781 CE',
      displayBn: '৭৮১ খ্রিস্টাব্দ',
    },
    domain: 'culture_thought',
    tags: ["architecture","buddhism","somapura","pala","monastery","terracotta-plaques"],
    category: 'culture_thought',
    data: {
      en: {
        headline: 'Somapura Mahavihara foundation inscribed at Paharpur',
        record: 'Excavation at Paharpur uncovered clay sealings naming the monastic corporation under Emperor Dharmapala ("Sri-Dharmapaladeva-Mahavihariy-arya-bhikshu-sanghasya"). The 27-acre quadrangle constitutes a central terraced brick shrine encased in 2,000 in situ terracotta narrative relief plaques.',
        primarySourceRef: 'Archaeological Survey of India Memoir No. 55; Paharpur Seal Archive P-09',
      },
      bn: {
        headline: 'পাহাড়পুরে সোমপুর মহাবিহারের ভিত্তি সিলমোহর আবিষ্কৃত',
        record: 'পাহাড়পুর খননে সম্রাট ধর্মপালের নামাঙ্কিত আর্য ভিক্ষুসংঘের মৃৎ-সিলমোহর আবিষ্কৃত হয়। ২৭ একর জমিতে বিস্তৃত এই স্থাপত্যে একটি কেন্দ্রীয় সোপানযুক্ত ইটের মন্দির এবং ভিত্তিপ্রাচীরে দুই সহস্রাধিক পোড়ামাটির ফলকচিত্র রয়েছে।',
        primarySourceRef: 'আর্কিওলজিক্যাল সার্ভে অব ইন্ডিয়া মেমোয়ার ৫৫; পাহাড়পুর সিলমোহর নথি P-০৯',
      },
    },
  },

  // 5. Sena & Eastern Dynasties
  {
    id: 'ev-deopara-prashasti',
    sortKey: 1095,
    granularity: 'epoch',
    date: {
      displayEn: 'c. 1095–1150 CE',
      displayBn: 'আনু. ১০৯৫–১১৫০ খ্রিস্টাব্দ',
    },
    domain: 'culture_thought',
    tags: ["epigraphy","sena","sanskrit","vijayasena","prashasti","inscriptions"],
    category: 'culture_thought',
    data: {
      en: {
        headline: 'Vijayasena incises the Deopara stone prashasti',
        record: 'King Vijayasena commissioned royal poet Umapatidhara to compose the Deopara basalt stone inscription at Godagari, Rajshahi. The eulogy records his military subjugation of the Gauda and Kamarupa rulers, establishing sovereign Sena authority and commemorating the foundation of the Pradyumneshvara temple.',
        primarySourceRef: 'Epigraphia Indica, Vol. I; Inscriptions of Bengal, Vol. III; Varendra Research Museum Accession No. 1',
      },
      bn: {
        headline: 'বিজয়সেন কর্তৃক দেওপাড়া প্রস্তর প্রশস্তি উৎকীর্ণ',
        record: 'রাজশাহীর গোদাগাড়ীর দেওপাড়ায় কবি উমাপতিধর রচিত ব্যাসাল্ট শিলালিপি উৎকীর্ণ করেন রাজা বিজয়সেন। এতে গৌড় ও কামরূপ রাজাদের পরাভূত করে বাংলায় সেন রাজবংশের সার্বভৌম শাসন প্রতিষ্ঠা এবং প্রদ্যুম্নেশ্বর শিবমন্দির নির্মাণের বিবরণ রয়েছে।',
        primarySourceRef: 'এপিগ্রাফিয়া ইন্ডিকা, খণ্ড ১; ইনস্ক্রিপশনস অব বেঙ্গল, খণ্ড ৩; বরেন্দ্র গবেষণা জাদুঘর নিদর্শন ১',
      },
    },
    dossier: {
      en: {
        documentTitle: 'Deopara Inscription of King Vijayasena',
        signatoryAuthority: 'Composed by Royal Poet Umapatidhara, incised under royal warrant of King Vijayasena',
        verbatimExcerpt: 'He who by his prowess subdued the king of Gauda, impounded the lord of Kamarupa, and routed the sovereign of Kalinga... erected this cloud-touching stone temple of Pradyumneshvara, mirroring the heights of the Meru mountain.',
        excerptLanguage: 'Classical Sanskrit in Proto-Bengali / Gaudiya epigraphic script',
        institutionalOutcomes: [
          'Established Sena imperial hegemony across Varendra and western Bengal, superseding late Pala administrative control.',
          'Consolidated regional land grants under orthodox Brahmanical administrative tenets and recorded official royal genealogy.',
          'Documented the earliest named artist-engraver (Ranaka Shulapani) in deltaic epigraphic history.'
        ],
        repositoryProvenance: 'Varendra Research Museum, University of Rajshahi; Inscription Gallery, Catalog No. VRM-EP-001',
        catalogNumber: 'VRM-EP-001',
        chicagoCitation: 'Majumdar, Nani Gopal. Inscriptions of Bengal: Containing Inscriptions of the Chandras, the Varmans, the Senas, and the Rulers of Pithi. Vol. III. Rajshahi: The Varendra Research Society, 1929.'
      },
      bn: {
        documentTitle: 'মহারাজ বিজয়সেনের দেওপাড়া প্রস্তর প্রশস্তি',
        signatoryAuthority: 'রাজকবি উমাপতিধর কর্তৃক বিরচিত এবং মহারাজ বিজয়সেনের রাজকীয় সীলমোহরে উৎকীর্ণ',
        verbatimExcerpt: 'যিনি নিজ বিক্রমে গৌড়েশ্বরকে পদানত করিলেন, কামরূপের রাজাকে নিবৃত্ত করিলেন এবং কলিঙ্গপতিকে বিতাড়িত করিলেন... তিনি মেরু পর্বতের ন্যায় সমুন্নত এই প্রদ্যুম্নেশ্বর মন্দির প্রতিষ্ঠা করিলেন।',
        excerptLanguage: 'আদি-বাংলা / গৌড়ীয় লিপিতে সংস্কৃত বয়ান',
        institutionalOutcomes: [
          'পাল সাম্রাজ্যের পতনের পর বরেন্দ্র ও পশ্চিম বাংলায় সেন রাজবংশের নিরঙ্কুশ সার্বভৌম কর্তৃত্ব প্রতিষ্ঠা।',
          'গোঁড়া বৈদিক ও পৌরাণিক প্রশাসনিক নীতিমালার ভিত্তিতে শাসন কাঠামো ও রাজকীয় বংশলতিকা নথিবদ্ধকরণ।',
          'বাংলার শিলালিপির ইতিহাসে ভাস্কর শিল্পী রনক শূলপাণির নাম সর্বপ্রথম প্রাতিষ্ঠানিকভাবে উৎকীর্ণকরণ।'
        ],
        repositoryProvenance: 'বরেন্দ্র গবেষণা জাদুঘর, রাজশাহী বিশ্ববিদ্যালয়; শিলালিপি সংগ্রহশালা, ক্যাটালগ নং VRM-EP-০০১',
        catalogNumber: 'VRM-EP-০০১',
        chicagoCitation: 'মজুমদার, ননী গোপাল। ইনস্ক্রিপশনস অব বেঙ্গল: সেন ও সমসাময়িক বংশীয় শিলালিপি, খণ্ড ৩। রাজশাহী: বরেন্দ্র রিসার্চ সোসাইটি, ১৯২৯।'
      }
    }
  },
  {
    id: 'ev-bakhtiyar-lakhnauti',
    sortKey: 1204,
    granularity: 'year',
    date: {
      iso: '1204',
      displayEn: '1204 CE',
      displayBn: '১২০৪ খ্রিস্টাব্দ',
    },
    domain: 'conflict_society',
    tags: ["conquest","delhi-sultanate","lakhnauti","military","nadiya"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'Bakhtiyar Khalji occupies Nadia and Lakhnauti',
        record: 'Ikhtiyar al-Din Muhammad Bakhtiyar Khalji conducted an advance cavalry strike against Lakshmanasena\'s administrative court at Nadia, prompting royal relocation to Vikramapura. Khalji subsequently established a permanent garrison and administrative mint headquarters at Lakhnauti.',
        primarySourceRef: 'Minhaj-i Siraj Juzjani, Tabaqat-i Nasiri, Section 21',
      },
      bn: {
        headline: 'বখতিয়ার খলজি কর্তৃক নদীয়া ও লখনৌতি দখল',
        record: 'ইখতিয়ার উদ্দীন মুহম্মদ বখতিয়ার খলজি নদীয়ায় সেন রাজার প্রশাসনিক কেন্দ্র দখল করেন এবং লক্ষ্মণসেন বিক্রমপুরে সরে যান। এরপর খলজি লখনৌতিতে স্থায়ী সামরিক ছাউনি ও মুদ্রা প্রস্তুতকারী সদর দপ্তর প্রতিষ্ঠা করেন।',
        primarySourceRef: 'মিনহাজ-ই সিরাজ জুযজানী, তবকাত-ই নাসিরী, অধ্যায় ২১',
      },
    },
  },

  {
    id: 'ev-ilyas-shah-tanka',
    sortKey: 1352,
    granularity: 'year',
    date: {
      iso: '1352',
      displayEn: '1352 CE',
      displayBn: '১৩৫২ খ্রিস্টাব্দ',
    },
    domain: 'economy_infrastructure',
    tags: ["coinage","numismatics","silver-tanka","sultanate","currency","sovereignty"],
    category: 'economy_infrastructure',
    data: {
      en: {
        headline: 'Ilyas Shah mints Sultan-i-Bangalah currency',
        record: 'Shamsuddin Ilyas Shah consolidated the administrative divisions of Lakhnauti, Satgaon, and Sonargaon into a single fiscal jurisdiction. He struck silver tankas bearing the mint inscription "Sultan-i-Bangalah" (Sultan of Bengal), standardizing the regional monetary weight at 10.8 grams.',
        primarySourceRef: 'Catalog of Coins in the Indian Museum, Calcutta, Vol. II (Bengal Sultanate Series)',
      },
      bn: {
        headline: 'ইলিয়াস শাহ কর্তৃক সুলতান-ই-বাঙ্গালাহ মুদ্রা জারি',
        record: 'শামসুদ্দিন ইলিয়াস শাহ লখনৌতি, সাতগাঁও ও সোনারগাঁওকে একক প্রশাসনিক অঞ্চলে একীভূত করেন। তিনি ‘সুলতান-ই-বাঙ্গালাহ’ খেতাবে ১০.৮ গ্রাম ওজনের রৌপ্য তনকা মুদ্রা জারি করেন।',
        primarySourceRef: 'ইন্ডিয়ান মিউজিয়াম মুদ্রা ক্যাটালগ, খণ্ড ২ (বাংলা সালতানাত সিরিজ)',
      },
    },
  },

  {
    id: 'ev-adina-mosque',
    sortKey: 1374,
    granularity: 'year',
    date: {
      iso: '1374',
      displayEn: '1374 CE',
      displayBn: '১৩৭৪ খ্রিস্টাব্দ',
    },
    domain: 'culture_thought',
    tags: ["architecture","epigraphy","sultanate","pandua","monument","inscriptions"],
    category: 'culture_thought',
    data: {
      en: {
        headline: 'Sikandar Shah foundation inscription at Pandua',
        record: 'A monumental Arabic inscription dated 776 AH (1374 CE) was installed on the central mihrab of Adina Mosque in Hazrat Pandua. The epigraph records the building\'s commissioning by Sultan Sikandar Shah and attributes to him royal administrative titles including "al-Sultan al-Azam".',
        primarySourceRef: 'Adina Mosque Inscription Plaque, Cunningham Survey Reports Vol. XV',
      },
      bn: {
        headline: 'পাণ্ডুয়ায় সুলতান সিকান্দার শাহের শিলালিপি স্থাপন',
        record: 'হযরত পাণ্ডুয়ার আদিনা মসজিদের কেন্দ্রীয় মিহরাবে ৭৭৬ হিজরি (১৩৭৪ খ্রিস্টাব্দ) তারিখের একটি আরবি শিলালিপি স্থাপিত হয়। এতে সুলতান সিকান্দার শাহ কর্তৃক মসজিদ নির্মাণের বিবরণ ও তাঁর রাষ্ট্রীয় পদবি ‘আল-সুলতান আল-আজম’ লিপিবদ্ধ রয়েছে।',
        primarySourceRef: 'আদিনা মসজিদ শিলালিপি ফলক, কানিংহাম জরিপ প্রতিবেদন খণ্ড ১৫',
      },
    },
  },

  // 6. Mughal Subah
  {
    id: 'ev-islam-khan-dhaka',
    sortKey: 1610,
    granularity: 'year',
    date: {
      iso: '1610',
      displayEn: '1610 CE',
      displayBn: '১৬১০ খ্রিস্টাব্দ',
    },
    domain: 'polity_law',
    tags: ["capital","mughal","dhaka","jahangirnagar","subah-bangalah","administration"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Subahdar Islam Khan establishes Dhaka headquarters',
        record: 'Mughal Subahdar Islam Khan Chisti relocated the provincial administrative capital of Subah Bangalah from Rajmahal to Dhaka to counter eastern riverine resistance and Magh naval raids. The settlement was officially designated Jahangirnagar under imperial decree.',
        primarySourceRef: 'Mirza Nathan, Baharistan-i-Ghaibi, Persian MS Supplément 252',
      },
      bn: {
        headline: 'সুবাহদার ইসলাম খান কর্তৃক ঢাকায় রাজধানী স্থানান্তর',
        record: 'পূর্বাঞ্চলীয় নদীপথ নিয়ন্ত্রণ এবং আরাকানি জলদস্যুদের প্রতিহত করতে সুবাহদার ইসলাম খান রাজমহল থেকে ঢাকায় রাজধানী সরিয়ে নেন। রাজকীয় ফরমান অনুযায়ী শহরটির নাম রাখা হয় জাহাঙ্গীরনগর।',
        primarySourceRef: 'মির্জা নাথান, বাহারিস্তান-ই-গায়বী, পার্সিয়ান পাণ্ডুলিপি ২৫২',
      },
    },
  },

  // 7. Colonial Annexation & Famines
  {
    id: 'ev-plassey-battle',
    sortKey: 1757.0623,
    granularity: 'exact_date',
    date: {
      iso: '1757-06-23',
      displayEn: '23 June 1757',
      displayBn: '২৩ জুন ১৭৫৭',
    },
    domain: 'conflict_society',
    tags: ["battle","plassey","east-india-company","colonial","mir-jafar","siraj-ud-daulah"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'British East India Company defeats Siraj-ud-Daulah',
        record: 'Forces under Robert Clive engaged Nawab Siraj-ud-Daulah\'s army at Plassey following a pre-arranged secret pact with commander Mir Jafar. The Nawab was captured and executed, and the Company extracted 22 million rupees from the Murshidabad treasury as indemnities.',
        primarySourceRef: 'Bengal Secret and Military Consultations, British Library IOR/H/193',
      },
      bn: {
        headline: 'পলাশীর যুদ্ধে সিরাজউদ্দৌলাকে ব্রিটিশ বাহিনীর পরাস্তকরণ',
        record: 'মীর জাফরের সাথে গোপন চুক্তির ভিত্তিতে রবার্ট ক্লাইভের নেতৃত্বাধীন বাহিনী পলাশীতে নবাব সিরাজউদ্দৌলার সেনাবাহিনীকে পরাস্ত করে। নবাবকে আটক ও হত্যা করা হয় এবং কোম্পানি মুর্শিদাবাদ কোষাগার থেকে ২ কোটি ২০ লক্ষ টাকা আদায় করে।',
        primarySourceRef: 'বেঙ্গল সিক্রেট অ্যান্ড মিলিটারি কনসাল্টেশনস, ব্রিটিশ লাইব্রেরি IOR/H/১৯৩',
      },
    },
    dossier: {
      en: {
        documentTitle: 'Treaty of Alliance and Indemnity between the East India Company and Nawab Mir Jafar',
        signatoryAuthority: 'Signed by Colonel Robert Clive on behalf of the Council of Fort William and Nawab Mir Muhammad Jafar Ali Khan',
        verbatimExcerpt: 'The enemies of the English are my enemies, whether they be Indians or Europeans. The English factories and effects shall be restored in full... The Company shall possess the sole right to purchase saltpetre and silk in all Bengal, and the Zemindary of the lands to the south of Calcutta, known as the Twenty-Four Parganas, shall be granted to the Company forever.',
        excerptLanguage: 'Bilingual Persian and English manuscript treaty',
        institutionalOutcomes: [
          'Transferred proprietary revenue jurisdiction (zamindari) of the Twenty-Four Parganas directly to the East India Company.',
          'Extracted 22 million silver sicca rupees (approx. £2.75 million) in private restitution, exhausting the Murshidabad state treasury.',
          'Instituted an official British Resident at the Murshidabad court, reducing the Nawab of Bengal to a tributary subordinate.'
        ],
        repositoryProvenance: 'The British Library, London; India Office Records, European Manuscripts, Treaties & Engagements Series IOR/A/1/7',
        catalogNumber: 'IOR/A/1/7-PLASSEY',
        chicagoCitation: 'East India Company. Articles of Agreement with Meer Jaffier Ali Khan, Bahadar, 4 June 1757. British Library, India Office Records, IOR/A/1/7, fols. 12–19.'
      },
      bn: {
        documentTitle: 'ইস্ট ইন্ডিয়া কোম্পানি ও নবাব মীর জাফরের গোপন মৈত্রী ও ক্ষতিপূরণ চুক্তিপত্র',
        signatoryAuthority: 'ফোর্ট উইলিয়াম কাউন্সিলের পক্ষে কর্নেল রবার্ট ক্লাইভ এবং নবনিযুক্ত নবাব মীর মুহম্মদ জাফর আলী খান',
        verbatimExcerpt: 'ইংরেজদের শত্রু—সে দেশীয় হউক বা ইউরোপীয় হউক—আমারও শত্রু বলিয়া গণ্য হইবে। কোম্পানির যাবতীয় কুঠি ও সম্পত্তি সম্পূর্ণরূপে ফেরত দেওয়া হইবে... সমগ্র বাংলায় শোরা ও রেশম ক্রয়ের একচেটিয়া অধিকার কোম্পানি লাভ করিবে এবং কলকাতার দক্ষিণের ২৪ পরগনার জমিদারি চিরস্থায়ীভাবে কোম্পানিকে সমর্পণ করা হইল।',
        excerptLanguage: 'ফারসি ও ইংরেজি দ্বিভাষিক সন্ধিপত্র',
        institutionalOutcomes: [
          '২৪ পরগনার প্রত্যক্ষ জমিদারি ও রাজস্ব আদায়ের পূর্ণ প্রাতিষ্ঠানিক অধিকার ইস্ট ইন্ডিয়া কোম্পানির অনুকূলে সমর্পণ।',
          'মুর্শিদাবাদ কোষাগার হইতে ২ কোটি ২০ লক্ষ সিক্কা রুপি ক্ষতিপূরণ ও ব্যক্তিগত উপঢৌকন আদায়, যাহা বাংলার অর্থনীতিকে পঙ্গু করে।',
          'মুর্শিদাবাদ দরবারে স্থায়ী ব্রিটিশ রেসিডেন্ট নিয়োগের মাধ্যমে নবাবকে ইস্ট ইন্ডিয়া কোম্পানির নিয়ন্ত্রণাধীন করদ শাসকে রূপান্তর।'
        ],
        repositoryProvenance: 'ব্রিটিশ লাইব্রেরি, লন্ডন; ইন্ডিয়া অফিস রেকর্ডস, ইউরোপীয় পাণ্ডুলিপি, ট্রিটিস সিরিজ IOR/A/১/৭',
        catalogNumber: 'IOR/A/১/৭-পলাশী',
        chicagoCitation: 'ইস্ট ইন্ডিয়া কোম্পানি। মীর জাফর আলী খানের সহিত সম্পাদিত চুক্তিপত্র, ৪ জুন ১৭৫৭। ব্রিটিশ লাইব্রেরি, ইন্ডিয়া অফিস রেকর্ডস, IOR/A/১/৭।'
      }
    }
  },

  {
    id: 'ev-famine-1770',
    sortKey: 1770,
    granularity: 'year',
    date: {
      iso: '1770',
      displayEn: '1770 CE',
      displayBn: '১৭৭০ খ্রিস্টাব্দ',
    },
    domain: 'ecology_health',
    tags: ["famine","chiattorer-monnontor","drought","mortality","revenue-extraction","colonial"],
    category: 'ecology_health',
    data: {
      en: {
        headline: 'Board of Revenue records 1770 famine mortalities',
        record: 'Following monsoon crop failure in 1769, grain prices inflated sharply while Company land tax assessments were maintained. The Board of Revenue at Fort William recorded widespread mortality; contemporary administrative estimates reported up to one-third of the agrarian population deceased.',
        primarySourceRef: 'Proceedings of the Board of Revenue at Fort William, 1770-1772; W.W. Hunter, Annals of Rural Bengal',
      },
      bn: {
        headline: 'রাজস্ব পর্ষদ কর্তৃক ১৭৭০ সালের দুর্ভিক্ষ নথিভুক্তকরণ',
        record: '১৭৬৯ সালের অনাবৃষ্টির পর খাদ্যশস্যের মূল্য বৃদ্ধি পায় এবং একই সাথে কোম্পানি কর আদায় অব্যাহত রাখে। ফোর্ট উইলিয়ামের রাজস্ব পর্ষদের নথিপত্রে জনসংখ্যার প্রায় এক-তৃতীয়াংশের মৃত্যুর বিবরণ লিপিবদ্ধ হয়।',
        primarySourceRef: 'ফোর্ট উইলিয়াম রাজস্ব পর্ষদ কার্যবিবরণী, ১৭৭০-১৭৭২; ডাব্লিউ. ডাব্লিউ. হান্টার, অ্যানালস অব রুরাল বেঙ্গল',
      },
    },
  },

  {
    id: 'ev-permanent-settlement',
    sortKey: 1793.0501,
    granularity: 'exact_date',
    date: {
      iso: '1793-05-01',
      displayEn: '1 May 1793',
      displayBn: '১ মে ১৭৯৩',
    },
    domain: 'economy_infrastructure',
    tags: ["permanent-settlement","zamindari","land-revenue","cornwallis","regulation"],
    category: 'economy_infrastructure',
    data: {
      en: {
        headline: 'Bengal Permanent Settlement Regulation I enacted',
        record: 'Governor-General Lord Cornwallis promulgated Regulation I of 1793, fixing agrarian revenue demand perpetually with zamindars as proprietary landholders. Default in quarterly revenue obligations subjected estates to mandatory public auction under the Sunset Law.',
        primarySourceRef: 'Bengal Regulations 1793, Regulation I; Imperial Record Department',
      },
      bn: {
        headline: 'চিরস্থায়ী বন্দোবস্ত সংক্রান্ত রেগুলেশন ১ জারি',
        record: 'গভর্নর জেনারেল লর্ড কর্নওয়ালিস ১৭৯৩ সালের ১ নম্বর রেগুলেশন জারি করে জমিদারি রাজস্ব চিরস্থায়ীভাবে নির্ধারণ করেন। সূর্যাস্ত আইনের আওতায় নির্দিষ্ট দিনে খাজনা পরিশোধে ব্যর্থ হলে জমিদারি প্রকাশ্যে নিলামের বিধান করা হয়।',
        primarySourceRef: 'বেঙ্গল রেগুলেশনস ১৭৯৩, রেগুলেশন ১; ভারত সরকারি রেকর্ড দপ্তর',
      },
    },
  },

  {
    id: 'ev-partition-bengal-1905',
    sortKey: 1905.1016,
    granularity: 'exact_date',
    date: {
      iso: '1905-10-16',
      displayEn: '16 October 1905',
      displayBn: '১৬ অক্টোবর ১৯০৫',
    },
    domain: 'polity_law',
    tags: ["partition-of-bengal","curzon","swadeshi","provincial-administration"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Administrative partition creates Eastern Bengal province',
        record: 'The British Government of India gazetted the partition of the Bengal Presidency into Bengal and the newly formed province of Eastern Bengal and Assam with its capital at Dacca. The reorganization separated 15 eastern districts under Lieutenant-Governor Bampfylde Fuller.',
        primarySourceRef: 'Gazette of India, Extraordinary, Home Department Notification No. 2828',
      },
      bn: {
        headline: 'প্রশাসনিক বিভাজনে পূর্ববঙ্গ ও আসাম প্রদেশ গঠন',
        record: 'ভারত সরকার সরকারি গেজেটে বাংলা প্রেসিডেন্সি বিভক্ত করে ঢাকাকে রাজধানী হিসেবে ‘পূর্ববঙ্গ ও আসাম’ নামে নতুন প্রদেশ গঠনের ঘোষণা দেয়। লেফটেন্যান্ট গভর্নর ব্যাম্পফিল্ড ফুলারের অধীনে ১৫টি পূর্বাঞ্চলীয় জেলা এতে অন্তর্ভুক্ত হয়।',
        primarySourceRef: 'গেজেট অব ইন্ডিয়া, হোম ডিপার্টমেন্ট প্রজ্ঞাপন ২৮২৮',
      },
    },
  },

  {
    id: 'ev-partition-annulment-1911',
    sortKey: 1911.1212,
    granularity: 'exact_date',
    date: {
      iso: '1911-12-12',
      displayEn: '12 December 1911',
      displayBn: '১২ ডিসেম্বর ১৯১১',
    },
    domain: 'polity_law',
    tags: ["annulment","reunification","delhi-durbar","imperial-decree"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Imperial Durbar annuls 1905 Bengal partition',
        record: 'King George V announced at the Delhi Durbar the revocation of the 1905 partition of Bengal. Bengali-speaking divisions were reunited under a governor, while the imperial capital of India was simultaneously transferred from Calcutta to Delhi.',
        primarySourceRef: 'Imperial Durbar Proclamation, Gazette of India Extraordinary, 12 Dec 1911',
      },
      bn: {
        headline: 'দিল্লি দরবারে বঙ্গভঙ্গ রদের ঘোষণা জারি',
        record: 'দিল্লি দরবারে রাজা পঞ্চম জর্জ ১৯০৫ সালের বঙ্গভঙ্গ বাতিলের ঘোষণা দেন। বাংলাভাষী বিভাগগুলোকে পুনরায় একীভূত করে গভর্নরের অধীনে আনা হয় এবং ভারতের রাজধানী কলকাতা থেকে দিল্লিতে স্থানান্তর করা হয়।',
        primarySourceRef: 'ইম্পেরিয়াল দরবার ঘোষণা, গেজেট অব ইন্ডিয়া, ১২ ডিসেম্বর ১৯১১',
      },
    },
  },

  {
    id: 'ev-famine-1943',
    sortKey: 1943.0401,
    granularity: 'exact_date',
    date: {
      iso: '1943-04-01',
      displayEn: '1 April 1943',
      displayBn: '১ এপ্রিল ১৯৪৩',
    },
    domain: 'ecology_health',
    tags: ["famine","panchasher-monnontor","wartime-denial","food-crisis","mortality","colonial"],
    category: 'ecology_health',
    data: {
      en: {
        headline: 'Wartime denial scheme precedes 1943 famine',
        record: 'The Government of Bengal executed military Boat Denial and Rice Denial policies in coastal districts, impounding over 66,000 river craft to deny transport to imperial Japanese forces. Subsequent regional food supply collapse caused widespread starvation.',
        primarySourceRef: 'Report of the Famine Inquiry Commission (Woodhead Commission), New Delhi, 1945',
      },
      bn: {
        headline: 'যুদ্ধকালীন খাদ্য ও নৌকা অপসারণ নীতি বাস্তবায়ন',
        record: 'জাপানি অগ্রযাত্রা ঠেকাতে উপকূলীয় অঞ্চলে ৬৬ সহস্রাধিক দেশীয় নৌকা এবং খাদ্যশস্য বাজেয়াপ্ত করার নীতি কার্যকর করা হয়। সরবরাহ ব্যবস্থা ভেঙে পড়ায় ব্যাপক অনাহার ও মৃত্যুর সৃষ্টি হয়।',
        primarySourceRef: 'দুর্ভিক্ষ তদন্ত কমিশন প্রতিবেদন (উডহেড কমিশন), নয়াদিল্লি, ১৯৪৫',
      },
    },
    disputedStats: {
      en: {
        metric: 'Estimated Mortality Figures',
        claims: [
          { source: 'Woodhead Famine Inquiry Commission (1945)', figure: '1.5 million dead' },
          { source: 'Prof. Amartya Sen / Academic Demographic Model', figure: '3.0 million dead' },
        ],
      },
      bn: {
        metric: 'আনুমানিক প্রাণহানি পরিসংখ্যান',
        claims: [
          { source: 'উডহেড দুর্ভিক্ষ তদন্ত কমিশন (১৯৪৫)', figure: '১৫ লক্ষ মৃত' },
          { source: 'অধ্যাপক অমর্ত্য সেন / জনমিতিক গবেষণা মডেল', figure: '৩০ লক্ষ মৃত' },
        ],
      },
    },
  },

  // 8. Pakistan Era Calendar Milestones
  {
    id: 'ev-partition-vote-1947',
    sortKey: 1947.0620,
    granularity: 'exact_date',
    date: {
      iso: '1947-06-20',
      displayEn: '20 June 1947',
      displayBn: '২০ জুন ১৯৪৭',
    },
    domain: 'polity_law',
    tags: ["partition","bengal-legislative-assembly","independence","vote"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Bengal Assembly votes to partition province',
        record: 'Members of the Bengal Legislative Assembly convened in separate sessions. West Bengal representatives voted 58 to 21 for partition; East Bengal members voted 106 to 35 against partition, and subsequently voted 107 to 34 to affiliate East Bengal with the Constituent Assembly of Pakistan.',
        primarySourceRef: 'Bengal Legislative Assembly Proceedings, Vol. LXXII, No. 3, 20 June 1947',
      },
      bn: {
        headline: 'বঙ্গীয় আইনসভায় প্রদেশ বিভাজনের পক্ষে ভোটাভুটি',
        record: 'বঙ্গীয় আইনসভার পৃথক অধিবেশনে পশ্চিম বাংলার প্রতিনিধিরা ৫৮-২১ ভোটে বিভাজনের পক্ষে রায় দেন। পূর্ব বাংলার প্রতিনিধিরা ১০৬-৩৫ ভোটে বিভাজনের বিপক্ষে এবং ১০৭-৩৪ ভোটে পাকিস্তানের গণপরিষদে যোগদানের পক্ষে ভোট দেন।',
        primarySourceRef: 'বঙ্গীয় আইনসভা কার্যবিবরণী, খণ্ড ৭২, সংখ্যা ৩, ২০ জুন ১৯৪৭',
      },
    },
  },

  {
    id: 'ev-radcliffe-award-1947',
    sortKey: 1947.0817,
    granularity: 'exact_date',
    date: {
      iso: '1947-08-17',
      displayEn: '17 August 1947',
      displayBn: '১৭ আগস্ট ১৯৪৭',
    },
    domain: 'polity_law',
    tags: ["border","boundary-commission","radcliffe-award","partition","sylhet-referendum"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Radcliffe boundary award gazetted for Bengal',
        record: 'Sir Cyril Radcliffe\'s Bengal Boundary Commission Report was published, demarcating the international boundary between West Bengal (Dominion of India) and East Bengal (Dominion of Pakistan). The award allocated the Chittagong Hill Tracts to Pakistan and Murshidabad and Malda districts to India.',
        primarySourceRef: 'Gazette of India, Extraordinary, Notification No. F. 68/47-R, 17 August 1947',
      },
      bn: {
        headline: 'র‍্যাডক্লিফ সীমানা নির্ধারণী রায় গেজেট প্রকাশ',
        record: 'স্যার সিরিল র‍্যাডক্লিফের সীমানা কমিশন প্রতিবেদন প্রকাশিত হয় এবং ভারত ও পাকিস্তানের মধ্যকার আন্তর্জাতিক সীমারেখা নির্ধারিত হয়। রায়ে পার্বত্য চট্টগ্রামকে পাকিস্তানে এবং মুর্শিদাবাদ ও মালদহ জেলাকে ভারতে অন্তর্ভুক্ত করা হয়।',
        primarySourceRef: 'গেজেট অব ইন্ডিয়া, প্রজ্ঞাপন এফ. ৬৮/৪৭-আর, ১৭ আগস্ট ১৯৪৭',
      },
    },
    dossier: {
      en: {
        documentTitle: 'Report of the Bengal Boundary Commission (Radcliffe Award)',
        signatoryAuthority: 'Sir Cyril Radcliffe, Chairman of the Boundary Commissions; Promulgated by the Governor-General of India',
        verbatimExcerpt: 'The demarcated boundary shall run from the mouth of the Hariabhanga river... proceeding northwards bisecting the districts of Nadia, Jessore, Malda, and Dinajpur. The railway communication between Dacca and the northern districts shall remain subject to the territorial sovereignty of East Bengal... The district of Sylhet, under the Referendum results, is assigned to East Bengal with the exception of the thanas of Badarpur, Karimganj, Patharkandi, and Ratabari.',
        excerptLanguage: 'Official statutory English boundary report',
        institutionalOutcomes: [
          'Partitioned Bengal into West Bengal (Province of India) and East Bengal (Province of Pakistan) across 2,500 miles of international boundary.',
          'Awarded the non-Muslim majority Chittagong Hill Tracts to Pakistan for port hinterland stability; allocated Murshidabad and Malda to India.',
          'Severed the Bengal and Assam Railway network, necessitating the urgent construction of independent national transport trunk lines.'
        ],
        repositoryProvenance: 'The National Archives, Kew (UK): Records of the Dominions Office, DO 133/68; National Documentation Centre, Islamabad',
        catalogNumber: 'UK-TNA/DO-133/68',
        chicagoCitation: 'Bengal Boundary Commission. Report of the Bengal Boundary Commission, 12 August 1947. London: His Majesty\'s Stationery Office, Cmd. 7224, 1947.'
      },
      bn: {
        documentTitle: 'বেঙ্গল বাউন্ডারি কমিশন রিপোর্ট (র‍্যাডক্লিফ রোয়েদাদ)',
        signatoryAuthority: 'স্যার সিরিল র‍্যাডক্লিফ, সভাপতি, বাংলা সীমানা কমিশন; ভারতের গভর্নর-জেনারেল কর্তৃক জারিকৃত',
        verbatimExcerpt: 'নির্ধারিত সীমানা হাড়িয়াভাঙ্গা নদীর মোহনা হইতে শুরু হইয়া... নদীয়া, যশোর, মালদহ এবং দিনাজপুর জেলাকে বিভক্ত করিয়া উত্তর দিকে অগ্রসর হইবে। ঢাকা ও উত্তরাঞ্চলের অভ্যন্তরীণ রেল যোগাযোগ পূর্ববঙ্গের ভৌগোলিক সীমানার অধীনে থাকিবে... গণভোটের ফলাফলের ভিত্তিতে বদরপুর, করিমগঞ্জ, পাথরকান্দি ও রাতাবাড়ী থানা ব্যতীত সিলেট জেলা পূর্ববঙ্গের অন্তর্ভুক্ত হইবে।',
        excerptLanguage: 'সরকারি সংবিধিবদ্ধ ইংরেজি সীমানা প্রতিবেদন',
        institutionalOutcomes: [
          'বাংলাকে বিভক্ত করিয়া আড়াই হাজার মাইল আন্তর্জাতিক সীমানা দ্বারা পশ্চিমবঙ্গ (ভারত) ও পূর্ববঙ্গ (পাকিস্তান) গঠন।',
          'চট্টগ্রাম বন্দরের পশ্চাৎভূমি সুরক্ষায় অমুসলিম প্রধান পার্বত্য চট্টগ্রামকে পাকিস্তানে এবং নদীয়ার একাংশ ও মুর্শিদাবাদ ভারতে অর্পণ।',
          'অবিভক্ত বাংলা ও আসাম রেলওয়ে নেটওয়ার্ক স্থায়ীভাবে দ্বিখণ্ডিতকরণ, যাহার ফলে পৃথক জাতীয় ট্রাঙ্ক লাইন স্থাপন আবশ্যক হয়।'
        ],
        repositoryProvenance: 'দ্য ন্যাশনাল আর্কাইভস, কিউ (যুক্তরাজ্য): ডোমিনিয়নস অফিস রেকর্ডস, DO ১৩৩/৬৮; ন্যাশনাল ডকুমেন্টেশন সেন্টার, ইসলামাবাদ',
        catalogNumber: 'UK-TNA/DO-১৩৩/৬৮',
        chicagoCitation: 'বেঙ্গল বাউন্ডারি কমিশন। রিপোর্ট অব দ্য বেঙ্গল বাউন্ডারি কমিশন, ১২ আগস্ট ১৯৪৭। লন্ডন: হিজ ম্যাজেস্টিস স্টেশনারি অফিস, ১৯৪৭।'
      }
    }
  },

  {
    id: 'ev-jinnah-dhaka-1948',
    sortKey: 1948.0321,
    granularity: 'exact_date',
    date: {
      iso: '1948-03-21',
      displayEn: '21 March 1948',
      displayBn: '২১ মার্চ ১৯৪৮',
    },
    domain: 'conflict_society',
    tags: ["language-movement","curzon-hall","jinnah","urdu","bengali","student-protest"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'Jinnah proclaims Urdu state language policy',
        record: 'Governor-General Muhammad Ali Jinnah stated in a public address at Dhaka Racecourse and reiterated on March 24 at Curzon Hall that Urdu alone would serve as the state language of Pakistan. Student groups in attendance registered public dissents during the address.',
        primarySourceRef: 'Speeches of Quaid-i-Azam Mohammad Ali Jinnah as Governor General of Pakistan, DFP',
      },
      bn: {
        headline: 'ঢাকায় জিন্নাহ কর্তৃক উর্দু রাষ্ট্রভাষা ঘোষণা',
        record: 'রেসকোর্স ময়দানে ও ২৪ মার্চ কার্জন হলে গভর্নর জেনারেল মুহম্মদ আলী জিন্নাহ উর্দুকে পাকিস্তানের একমাত্র রাষ্ট্রভাষা হিসেবে ঘোষণা করেন। বক্তৃতাকালে উপস্থিত ছাত্ররা তাৎক্ষণিক প্রতিবাদ জানায়।',
        primarySourceRef: 'গভর্নর জেনারেল হিসেবে কায়েদে আযম মুহম্মদ আলী জিন্নাহর ভাষণ সংকলন',
      },
    },
  },

  {
    id: 'ev-february-21-1952',
    sortKey: 1952.0221,
    granularity: 'exact_date',
    date: {
      iso: '1952-02-21',
      displayEn: '21 February 1952',
      displayBn: '২১ ফেব্রুয়ারি ১৯৫২',
    },
    domain: 'conflict_society',
    tags: ["language-movement","ekushey","police-firing","assembly","martyrs","section-144"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'Police fire on Dhaka student demonstration',
        record: 'Police forces discharged firearms against students marching along the East Bengal Legislative Assembly compound in violation of Section 144. The official Judicial Inquiry Commission headed by Justice Ellis recorded 4 verified fatalities on the date, while public hospital lists recorded 8 fatalities over two days.',
        primarySourceRef: 'Report of the Inquiry into the Firing by the Police at Dacca on the 21st February 1952 (Ellis Commission)',
      },
      bn: {
        headline: 'ঢাকায় ১৪৪ ধারা ভঙ্গকারী মিছিলে গুলিবর্ষণ',
        record: 'পূর্ববঙ্গ আইন পরিষদ ভবনের দিকে অগ্রসরমান ছাত্রমিছিলের ওপর পুলিশ গুলিবর্ষণ করে। বিচারপতি এলিসের নেতৃত্বাধীন তদন্ত কমিশন চারজন নিহত হওয়ার তথ্য নিশ্চিত করে, অপরদিকে ছাত্র সংগ্রাম পরিষদ ৮ জন নিহতের তালিকা প্রকাশ করে।',
        primarySourceRef: '২১ ফেব্রুয়ারি ১৯৫২ ঢাকায় গুলিবর্ষণ সংক্রান্ত তদন্ত প্রতিবেদন (এলিস কমিশন)',
      },
    },
    disputedStats: {
      en: {
        metric: 'Fatalities on 21–22 Feb 1952',
        claims: [
          { source: 'Ellis Judicial Inquiry Commission Report', figure: '4 verified deaths' },
          { source: 'All-Party State Language Action Committee Records', figure: '8 verified deaths, 40+ wounded' },
        ],
      },
      bn: {
        metric: '২১-২২ ফেব্রুয়ারি ১৯৫২-এ নিহতের সংখ্যা',
        claims: [
          { source: 'এলিস বিচার বিভাগীয় তদন্ত কমিশন প্রতিবেদন', figure: '৪ জন নিশ্চিত নিহত' },
          { source: 'সর্বদলীয় রাষ্ট্রভাষা সংগ্রাম পরিষদ খতিয়ান', figure: '৮ জন নিহত, ৪০+ আহত' },
        ],
      },
    },
    dossier: {
      en: {
        documentTitle: 'East Bengal Legislative Assembly Resolution & Ellis Judicial Inquiry Report',
        signatoryAuthority: 'Official Resolution moved by Chief Minister Nurul Amin; Judicial Report by Justice Thomas Hobart Ellis',
        verbatimExcerpt: 'This Assembly recommends to the Constituent Assembly of Pakistan that Bengali be adopted as one of the state languages of Pakistan... Resolved further, that this House conveys its heartfelt sympathy to the families of those who died or sustained injuries during the police action on 21 February 1952 near the Assembly premises.',
        excerptLanguage: 'Official Legislative Hansard and Judicial Commission English record',
        institutionalOutcomes: [
          'Compelled the East Bengal Legislative Assembly to officially adopt the resolution recommending Bengali as a state language of Pakistan.',
          'Constituted the Ellis Judicial Commission to investigate police weapon discharges and civil-administrative responsibility.',
          'Established the legal-political imperative leading directly to the constitutional recognition of Bengali under Article 214 of the 1956 Constitution.'
        ],
        repositoryProvenance: 'Bangladesh National Archives, Dhaka; East Bengal Legislative Assembly Proceedings, Vol. VII, No. 2; Ellis Report (1952)',
        catalogNumber: 'BNA/EBLA-PROC-1952-V7',
        chicagoCitation: 'East Bengal Legislative Assembly. Official Report: Assembly Proceedings, First Session, 1952. Dacca: East Bengal Government Press, 1952.'
      },
      bn: {
        documentTitle: 'পূর্ববঙ্গ আইনসভা রাষ্ট্রভাষা প্রস্তাব ও বিচারপতি এলিস তদন্ত কমিশন নথি',
        signatoryAuthority: 'চিফ মিনিস্টার নুরুল আমিন কর্তৃক আনীত সরকারি প্রস্তাব; বিচারপতি টমাস হোবার্ট এলিস কর্তৃক স্বাক্ষরিত তদন্ত প্রতিবেদন',
        verbatimExcerpt: 'এই পরিষদ পাকিস্তানের গণপরিষদের নিকট সুপারিশ করিতেছে যে বাংলাকে পাকিস্তানের অন্যতম রাষ্ট্রভাষা হিসেবে গ্রহণ করা হউক... এই পরিষদ আরও শোক প্রকাশ করিতেছে যে ২১ ফেব্রুয়ারি ১৯৫২ তারিখে পরিষদ ভবন প্রাঙ্গণে পুলিশের গুলিবর্ষণে যাঁহারা প্রাণ হারাইয়াছেন বা আহত হইয়াছেন তাঁহাদের শোকসন্তপ্ত পরিবারের প্রতি আন্তরিক সমবেদনা জ্ঞাপন করা হউক।',
        excerptLanguage: 'আইনসভা কার্যবিবরণী ও বিচার বিভাগীয় কমিশন ইংরেজি বয়ান',
        institutionalOutcomes: [
          'পূর্ববঙ্গ আইনসভায় বাংলাকে পাকিস্তানের অন্যতম রাষ্ট্রভাষা করার সরকারি প্রস্তাব সর্বসম্মতভাবে গৃহীত হয়।',
          'ঢাকা মেডিকেল কলেজ প্রাঙ্গণে পুলিশের গুলিবর্ষণের ঘটনায় দাপ্তরিক দায়িত্ব নিরূপণে বিচারপতি এলিসের নেতৃত্বে তদন্ত কমিশন গঠন।',
          'আইনি ও রাজনৈতিক আন্দোলনের ফলশ্রুতিতে ১৯৫৬ সালের পাকিস্তানের প্রথম সংবিধানের ২১৪ অনুচ্ছেদে বাংলাকে সাংবিধানিক রাষ্ট্রভাষার মর্যাদা প্রদান।'
        ],
        repositoryProvenance: 'বাংলাদেশ জাতীয় মহাফেজখানা, ঢাকা; পূর্ববঙ্গ আইনসভা কার্যবিবরণী, খণ্ড ৭, সংখ্যা ২; এলিস তদন্ত প্রতিবেদন (১৯৫২)',
        catalogNumber: 'BNA/EBLA-PROC-১৯৫২-V৭',
        chicagoCitation: 'পূর্ববঙ্গ আইনসভা। অফিশিয়াল রিপোর্ট: এসেম্বলি প্রসিডিংস, ১ম অধিবেশন, ১৯৫২। ঢাকা: গভর্নমেন্ট প্রেস, ১৯৫২।'
      }
    }
  },

  {
    id: 'ev-first-shaheed-minar-1952',
    sortKey: 1952.0223,
    granularity: 'exact_date',
    date: {
      iso: '1952-02-23',
      displayEn: '23 February 1952',
      displayBn: '২৩ ফেব্রুয়ারি ১৯৫২',
    },
    domain: 'culture_thought',
    tags: ["shaheed-minar","monument","memorial","medical-college","commemoration"],
    category: 'culture_thought',
    data: {
      en: {
        headline: 'First Shaheed Minar memorial constructed',
        record: 'Medical college students completed an unpermitted brick memorial structure inside the Dhaka Medical College hostel grounds. District police demolished the installation on February 26 citing contravention of public order regulations.',
        primarySourceRef: 'Daily Azad Newspaper Archive, 24 February 1952; Dhaka District Police Incident Log',
      },
      bn: {
        headline: 'মেডিক্যাল কলেজ প্রাঙ্গণে প্রথম শহীদ মিনার নির্মাণ',
        record: 'ঢাকা মেডিক্যাল কলেজের ছাত্ররা হোস্টেল প্রাঙ্গণে একটি অস্থায়ী স্মৃতিস্তম্ভ নির্মাণ করে। শান্তি-শৃঙ্খলা ভঙ্গের অভিযোগে ২৬ ফেব্রুয়ারি পুলিশ সেটি ভেঙে ফেলে।',
        primarySourceRef: 'দৈনিক আজাদ মহাফেজখানা, ২৪ ফেব্রুয়ারি ১৯৫২; ঢাকা জেলা পুলিশ রেকর্ড',
      },
    },
  },

  {
    id: 'ev-section-92a-1954',
    sortKey: 1954.0530,
    granularity: 'exact_date',
    date: {
      iso: '1954-05-30',
      displayEn: '30 May 1954',
      displayBn: '৩০ মে ১৯৫৪',
    },
    domain: 'polity_law',
    tags: ["united-front","governors-rule","section-92a","provincial-autonomy","dismissal"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Governor\'s rule imposed on East Bengal',
        record: 'Following the United Front\'s electoral victory in the March provincial elections, Governor-General Ghulam Muhammad dismissed Chief Minister A.K. Fazlul Huq under Section 92A of the Government of India Act 1935. Defence Secretary Iskander Mirza was appointed Governor.',
        primarySourceRef: 'Gazette of Pakistan, Extraordinary, 30 May 1954',
      },
      bn: {
        headline: 'পূর্ববঙ্গে ৯২-ক ধারা জারি ও মন্ত্রিসভা বাতিল',
        record: 'মার্চের প্রাদেশিক নির্বাচনে যুক্তফ্রন্টের বিজয়ের পর গভর্নর জেনারেল গোলাম মুহম্মদ ৯২-ক ধারা প্রয়োগ করে ফজলুল হক মন্ত্রিসভা বাতিল করেন। প্রতিরক্ষা সচিব ইস্কান্দার মির্জাকে প্রদেশের গভর্নর নিয়োগ দেওয়া হয়।',
        primarySourceRef: 'গেজেট অব পাকিস্তান, ৩০ মে ১৯৫৪',
      },
    },
  },

  {
    id: 'ev-constitution-1956',
    sortKey: 1956.0229,
    granularity: 'exact_date',
    date: {
      iso: '1956-02-29',
      displayEn: '29 February 1956',
      displayBn: '২৯ ফেব্রুয়ারি ১৯৫৬',
    },
    domain: 'polity_law',
    tags: ["constitution","state-language","pakistan","republic","bengali"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Bengali recognized as official state language',
        record: 'The Constituent Assembly of Pakistan enacted the 1956 Constitution. Article 214(1) designated both Urdu and Bengali as the official state languages of the Islamic Republic of Pakistan.',
        primarySourceRef: 'The Constitution of the Islamic Republic of Pakistan (1956), Article 214',
      },
      bn: {
        headline: 'সংবিধানে বাংলাকে রাষ্ট্রভাষা হিসেবে প্রাতিষ্ঠানিক স্বীকৃতি',
        record: 'পাকিস্তানের গণপরিষদ ১৯৫৬ সালের সংবিধান গ্রহণ করে। এর ২১৪(১) অনুচ্ছেদ অনুযায়ী উর্দু ও বাংলাকে পাকিস্তানের রাষ্ট্রভাষা হিসেবে স্বীকৃতি দেওয়া হয়।',
        primarySourceRef: 'পাকিস্তানের সংবিধান (১৯৫৬), অনুচ্ছেদ ২১৪',
      },
    },
  },

  {
    id: 'ev-martial-law-1958',
    sortKey: 1958.1007,
    granularity: 'exact_date',
    date: {
      iso: '1958-10-07',
      displayEn: '7 October 1958',
      displayBn: '৭ অক্টোবর ১৯৫৮',
    },
    domain: 'polity_law',
    tags: ["martial-law","ayub-khan","military-coup","constitution-abrogation"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'President Mirza abrogates 1956 constitution',
        record: 'President Iskander Mirza proclaimed nationwide martial law, revoked the 1956 Constitution, dissolved the National and Provincial Assemblies, and banned political parties. General Ayub Khan was gazetted as Chief Martial Law Administrator.',
        primarySourceRef: 'Presidential Proclamation, Gazette of Pakistan Extraordinary, 7 October 1958',
      },
      bn: {
        headline: 'পাকিস্তানে সামরিক শাসন জারি ও সংবিধান বাতিল',
        record: 'প্রেসিডেন্ট ইস্কান্দার মির্জা সংবিধান বাতিল করে দেশব্যাপী সামরিক আইন জারি করেন এবং কেন্দ্রীয় ও প্রাদেশিক পরিষদ ভেঙে দেন। জেনারেল আইয়ুব খানকে প্রধান সামরিক আইন প্রশাসক নিয়োগ করা হয়।',
        primarySourceRef: 'প্রেসিডেন্টের ঘোষণা, গেজেট অব পাকিস্তান, ৭ অক্টোবর ১৯৫৮',
      },
    },
  },

  {
    id: 'ev-six-points-1966',
    sortKey: 1966.0205,
    granularity: 'exact_date',
    date: {
      iso: '1966-02-05',
      displayEn: '5 February 1966',
      displayBn: '৫ ফেব্রুয়ারি ১৯৬৬',
    },
    domain: 'polity_law',
    tags: ["six-point","autonomy","charter","mujibur-rahman","federalism","economic-disparity"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Six-Point constitutional formula tabled at Lahore',
        record: 'Sheikh Mujibur Rahman presented a six-point draft charter at the National Conference of Opposition Parties in Lahore. The document proposed a federal parliamentary structure, separate currencies or fiscal books for East and West Pakistan, and provincial taxation and militia powers.',
        primarySourceRef: 'Our Charter for Survival: Six-Point Programme; Awami League Publications 1966',
      },
      bn: {
        headline: 'লাহোরে ছয় দফা স্বায়ত্তশাসন প্রস্তাব উত্থাপন',
        record: 'লাহোরে অনুষ্ঠিত বিরোধী দলের সম্মেলনে শেখ মুজিবুর রহমান ছয় দফা দাবি সংবলিত প্রস্তাবপত্র পেশ করেন। এতে ফেডারেল সংসদীয় শাসন, দুই অঞ্চলের জন্য পৃথক মুদ্রা বা হিসাব এবং কর আদায় ও আধা-সামরিক বাহিনী গঠনের প্রাদেশিক ক্ষমতার দাবি করা হয়।',
        primarySourceRef: 'আমাদের বাঁচার দাবি: ৬-দফা কর্মসূচি পুস্তিকা, আওয়ামী লীগ প্রকাশনা ১৯৬৬',
      },
    },
  },

  {
    id: 'ev-agartala-case-1968',
    sortKey: 1968.0103,
    granularity: 'exact_date',
    date: {
      iso: '1968-01-03',
      displayEn: '3 January 1968',
      displayBn: '৩ জানুয়ারি ১৯৬৮',
    },
    domain: 'conflict_society',
    tags: ["sedition","special-tribunal","agartala-conspiracy-case","trial","cantonment"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'Home Ministry files Agartala Conspiracy Case',
        record: 'The Ministry of Home Affairs announced charges against 35 military personnel and civil officers under Section 121A of the Pakistan Penal Code. Sheikh Mujibur Rahman, then already incarcerated under the Defence of Pakistan Rules, was designated Accused Number One.',
        primarySourceRef: 'Press Communiqué, Ministry of Home Affairs, Government of Pakistan; Special Tribunal Trial Records',
      },
      bn: {
        headline: 'আগরতলা ষড়যন্ত্র মামলা দায়ের ঘোষণা',
        record: 'পাকিস্তানের স্বরাষ্ট্র মন্ত্রণালয় ৩৫ জন সেনা কর্মকর্তা ও সরকারি কর্মচারীর বিরুদ্ধে দণ্ডবিধির ১২১-এ ধারায় রাষ্ট্রদ্রোহের মামলা ঘোষণা করে। কারাগারে আটক শেখ মুজিবুর রহমানকে এ মামলায় এক নম্বর আসামি করা হয়।',
        primarySourceRef: 'প্রেস বিজ্ঞপ্তি, স্বরাষ্ট্র মন্ত্রণালয়, পাকিস্তান সরকার; বিশেষ ট্রাইব্যুনাল নথি',
      },
    },
  },

  {
    id: 'ev-case-withdrawal-1969',
    sortKey: 1969.0222,
    granularity: 'exact_date',
    date: {
      iso: '1969-02-22',
      displayEn: '22 February 1969',
      displayBn: '২২ ফেব্রুয়ারি ১৯৬৯',
    },
    domain: 'conflict_society',
    tags: ["mass-uprising","case-withdrawal","curfew","release","students-movement"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'Central Government withdraws Agartala case charges',
        record: 'Following sustained urban strikes in East Pakistan, President Ayub Khan repealed the Criminal Law Amendment (Special Tribunal) Ordinance. The prosecution against all 34 surviving defendants was withdrawn and Sheikh Mujibur Rahman was released unconditionally.',
        primarySourceRef: 'Gazette of Pakistan Extraordinary, Notification No. 12/69-Law, 22 February 1969',
      },
      bn: {
        headline: 'আগরতলা মামলা প্রত্যাহার ও বন্দীদের মুক্তি',
        record: 'দেশব্যাপী গণআন্দোলনের মুখে প্রেসিডেন্ট আইয়ুব খান বিশেষ ট্রাইব্যুনাল অধ্যাদেশ বাতিল করেন। মামলার সকল আসামিকে নিঃশর্ত মুক্তি দেওয়া হয়।',
        primarySourceRef: 'গেজেট অব পাকিস্তান, প্রজ্ঞাপন ১২/৬৯-ল, ২২ ফেব্রুয়ারি ১৯৬৯',
      },
    },
  },

  {
    id: 'ev-yahya-takeover-1969',
    sortKey: 1969.0325,
    granularity: 'exact_date',
    date: {
      iso: '1969-03-25',
      displayEn: '25 March 1969',
      displayBn: '২৫ মার্চ ১৯৬৯',
    },
    domain: 'polity_law',
    tags: ["martial-law","yahya-khan","abrogation","military-takeover","resignation"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Ayub Khan resigns; Yahya imposes martial law',
        record: 'Field Marshal Ayub Khan tendered his resignation and transferred constitutional authority to Army Commander-in-Chief General A.M. Yahya Khan. Yahya Khan promulgated Martial Law Regulation No. 1, dissolved the assemblies, and suspended the 1962 Constitution.',
        primarySourceRef: 'Proclamation of Martial Law, Gazette of Pakistan Extraordinary, 25 March 1969',
      },
      bn: {
        headline: 'আইয়ুব খানের পদত্যাগ ও ইয়াহিয়া খানের ক্ষমতা গ্রহণ',
        record: 'ফিল্ড মার্শাল আইয়ুব খান পদত্যাগ করে সেনাপ্রধান জেনারেল এ. এম. ইয়াহিয়া খানের নিকট ক্ষমতা হস্তান্তর করেন। ইয়াহিয়া খান সামরিক আইন জারি করে ১৯৬২ সালের সংবিধান স্থগিত করেন।',
        primarySourceRef: 'সামরিক আইন প্রজ্ঞাপন, গেজেট অব পাকিস্তান, ২৫ মার্চ ১৯৬৯',
      },
    },
  },

  {
    id: 'ev-bhola-cyclone-1970',
    sortKey: 1970.1112,
    granularity: 'exact_date',
    date: {
      iso: '1970-11-12',
      displayEn: '12 November 1970',
      displayBn: '১২ নভেম্বর ১৯৭০',
    },
    domain: 'ecology_health',
    tags: ["cyclone","bhola-cyclone","disaster","storm-surge","casualties","meteorology"],
    category: 'ecology_health',
    data: {
      en: {
        headline: 'Tropical cyclone makes landfall across coastal delta',
        record: 'A Category 4 storm surge of 15 to 20 feet flooded Bhola, Hatia, and southern delta districts. Public relief logistics drew severe political criticism regarding delayed deployment of central military helicopters and provisions.',
        primarySourceRef: 'Pakistan Meteorological Department Technical Report; US Task Force Dispatches',
      },
      bn: {
        headline: 'উপকূলীয় অঞ্চলে প্রলয়ঙ্করী ঘূর্ণিঝড় ও জলোচ্ছ্বাস আঘাত',
        record: '১৫ থেকে ২০ ফুট উঁচু জলোচ্ছ্বাসে ভোলা, হাতিয়া ও পটুয়াখালীর বিস্তীর্ণ অঞ্চল প্লাবিত হয়। কেন্দ্র থেকে সামরিক হেলিকপ্টার ও ত্রাণ সরবরাহে বিলম্বের বিষয়ে তীব্র সমালোচনা সৃষ্টি হয়।',
        primarySourceRef: 'পাকিস্তান আবহাওয়া অধিদপ্তর প্রযুক্তিগত প্রতিবেদন; জাতিসংঘ মাঠ জরিপ',
      },
    },
    disputedStats: {
      en: {
        metric: 'Casualty Estimates',
        claims: [
          { source: 'Government of Pakistan Official Release', figure: '191,908 confirmed bodies recovered' },
          { source: 'United States AID / UN Field Survey', figure: '300,000 to 500,000 fatalities' },
        ],
      },
      bn: {
        metric: 'প্রাণহানির পরিসংখ্যান',
        claims: [
          { source: 'পাকিস্তান সরকারের আনুষ্ঠানিক তালিকা', figure: '১,৯১,৯০৮টি মরদেহ উদ্ধার' },
          { source: 'ইউএস এইড ও জাতিসংঘ মাঠ জরিপ', figure: '৩ লক্ষ থেকে ৫ লক্ষ মৃত' },
        ],
      },
    },
  },

  {
    id: 'ev-election-1970',
    sortKey: 1970.1207,
    granularity: 'exact_date',
    date: {
      iso: '1970-12-07',
      displayEn: '7 December 1970',
      displayBn: '৭ ডিসেম্বর ১৯৭০',
    },
    domain: 'polity_law',
    tags: ["general-election","awami-league","national-assembly","absolute-majority","suffrage"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Awami League secures absolute National Assembly majority',
        record: 'General elections held under the Legal Framework Order returned the Awami League with 160 of the 162 general seats allocated to East Pakistan, conferring an absolute majority in the 300-seat National Assembly. The Pakistan Peoples Party won 81 of the 138 West Pakistan seats.',
        primarySourceRef: 'Report on the General Elections Pakistan 1970-71, Election Commission of Pakistan',
      },
      bn: {
        headline: 'সাধারণ নির্বাচনে আওয়ামী লীগের নিরঙ্কুশ সংখ্যাগরিষ্ঠতা লাভ',
        record: 'লিগ্যাল ফ্রেমওয়ার্ক অর্ডারের অধীনে অনুষ্ঠিত সাধারণ নির্বাচনে পূর্ব পাকিস্তানের ১৬২টি আসনের মধ্যে ১৬০টিতে আওয়ামী লীগ জয়লাভ করে। পশ্চিম পাকিস্তানের ১৩৮টি আসনের মধ্যে পাকিস্তান পিপলস পার্টি ৮১টি আসন পায়।',
        primarySourceRef: 'পাকিস্তান সাধারণ নির্বাচন ১৯৭০-৭১ প্রতিবেদন, নির্বাচন কমিশন',
      },
    },
  },

  // 9. Liberation War & Republic Birth Calendar Days
  {
    id: 'ev-assembly-postponement-1971',
    sortKey: 1971.0301,
    granularity: 'exact_date',
    date: {
      iso: '1971-03-01',
      displayEn: '1 March 1971',
      displayBn: '১ মার্চ ১৯৭১',
    },
    domain: 'polity_law',
    tags: ["national-assembly","postponement","crisis","non-cooperation"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'National Assembly inaugural session postponed indefinitely',
        record: 'President Yahya Khan issued a radio announcement deferring the National Assembly session scheduled for March 3 in Dhaka sine die. Protests and general strikes immediately paralyzed commercial and administrative operations across East Pakistan.',
        primarySourceRef: 'Radio Pakistan Broadcast Transcript; Official Press Communiqué, 1 March 1971',
      },
      bn: {
        headline: 'জাতীয় পরিষদ অধিবেশন অনির্দিষ্টকালের জন্য স্থগিত ঘোষণা',
        record: '৩ মার্চ ঢাকায় অনুষ্ঠেয় জাতীয় পরিষদ অধিবেশন প্রেসিডেন্ট ইয়াহিয়া খান অনির্দিষ্টকালের জন্য স্থগিত ঘোষণা করেন। প্রতিবাদে পূর্ব পাকিস্তানে সর্বাত্মক হরতাল ও অসহযোগ শুরু হয়।',
        primarySourceRef: 'রেডিও পাকিস্তান সম্প্রচার প্রতিলিপি; ১ মার্চ ১৯৭১ সরকারি প্রেস বিজ্ঞপ্তি',
      },
    },
  },

  {
    id: 'ev-speech-march-7-1971',
    sortKey: 1971.0307,
    granularity: 'exact_date',
    date: {
      iso: '1971-03-07',
      displayEn: '7 March 1971',
      displayBn: '৭ মার্চ ১৯৭১',
    },
    domain: 'conflict_society',
    tags: ["march-7","historic-speech","racecourse","non-cooperation","civil-disobedience","resistance"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'Sheikh Mujib announces non-cooperation preconditions',
        record: 'Addressing a public gathering at the Dhaka Racecourse, Sheikh Mujibur Rahman laid down four preconditions for attending the rescheduled National Assembly: immediate martial law withdrawal, military return to barracks, inquiry into firing casualties, and transfer of power to elected representatives.',
        primarySourceRef: 'Department of Films and Publications Audio-Visual Archive Register No. DFP-71',
      },
      bn: {
        headline: 'রেসকোর্সে ৪ দফা পূর্বশর্ত ও অসহযোগ ঘোষণা',
        record: 'রেসকোর্স ময়দানে শেখ মুজিবুর রহমান অধিবেশনে যোগদানের পূর্বে চার দফা পূর্বশর্ত দেন: সামরিক আইন প্রত্যাহার, সৈন্যদের ব্যারাকে প্রত্যাবর্তন, গুলিবর্ষণের তদন্ত এবং নির্বাচিত প্রতিনিধিদের হাতে ক্ষমতা হস্তান্তর।',
        primarySourceRef: 'চলচ্চিত্র ও প্রকাশনা অধিদপ্তর অডিও-ভিজ্যুয়াল রেকর্ড DFP-৭১',
      },
    },
  },

  {
    id: 'ev-operation-searchlight-1971',
    sortKey: 1971.0325,
    granularity: 'exact_date',
    date: {
      iso: '1971-03-25',
      displayEn: '25 March 1971',
      displayBn: '২৫ মার্চ ১৯৭১',
    },
    domain: 'conflict_society',
    tags: ["operation-searchlight","genocide","military-crackdown","curfew","conflict"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'Pakistan Army executes Operation Searchlight',
        record: 'At 23:30, Eastern Command troops launched coordinated military actions in Dhaka, attacking Jagannath Hall, Iqbal Hall, Rajarbagh Police Lines, and East Pakistan Rifles headquarters. Foreign journalists detained at the InterContinental Hotel were subsequently expelled from East Pakistan.',
        primarySourceRef: 'Operational Order: Operation Searchlight signed by Maj. Gen. K.H. Raja and Maj. Gen. Rao Farman Ali',
      },
      bn: {
        headline: 'ঢাকায় সামরিক অভিযান অপারেশন সার্চলাইট পরিচালনা',
        record: 'রাত ১১টা ৩০ মিনিটে পাকিস্তানি সেনাবাহিনী ঢাকা বিশ্ববিদ্যালয়, রাজারবাগ পুলিশ লাইন এবং পিলখানায় একযোগে সামরিক অভিযান পরিচালনা করে। হোটেল ইন্টারকন্টিনেন্টালে অবস্থানরত সকল বিদেশি সাংবাদিকদের দেশত্যাগে বাধ্য করা হয়।',
        primarySourceRef: 'সামরিক কার্য-আদেশ: অপারেশন সার্চলাইট, সাক্ষরিত মেজর জেনারেল কে. এইচ. রাজা ও রাও ফরমান আলী',
      },
    },
  },

  {
    id: 'ev-declaration-independence-1971',
    sortKey: 1971.0326,
    granularity: 'exact_date',
    date: {
      iso: '1971-03-26',
      displayEn: '26 March 1971',
      displayBn: '২৬ মার্চ ১৯৭১',
    },
    domain: 'polity_law',
    tags: ["declaration-of-independence","wireless","sovereignty","resistance"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Declaration of Independence transmitted from Dhaka',
        record: 'At approximately 00:20, a wireless transmission declared the independence of Bangladesh prior to Sheikh Mujibur Rahman\'s arrest by commandos at Dhanmondi. The text instructed continuous armed resistance against occupying forces.',
        primarySourceRef: 'EPR Wireless Signal Log; Schedule 6 of the Constitution of the People\'s Republic of Bangladesh',
      },
      bn: {
        headline: 'ওয়্যারলেসে বাংলাদেশের স্বাধীনতার ঘোষণা প্রেরণ',
        record: 'রাত ১২টা ২০ মিনিটে ইপিআর ওয়্যারলেসে বাংলাদেশের স্বাধীনতা ঘোষণার বার্তা প্রেরণ করা হয়। এর কিছুক্ষণ পরেই ধানমন্ডির বাসভবন থেকে শেখ মুজিবুর রহমানকে গ্রেফতার করা হয়।',
        primarySourceRef: 'ইপিআর ওয়্যারলেস সিগন্যাল লগ; বাংলাদেশ সংবিধানের ষষ্ঠ তফসিল',
      },
    },
  },

  {
    id: 'ev-proclamation-independence-1971',
    sortKey: 1971.0410,
    granularity: 'exact_date',
    date: {
      iso: '1971-04-10',
      displayEn: '10 April 1971',
      displayBn: '১০ এপ্রিল ১৯৭১',
    },
    domain: 'polity_law',
    tags: ["proclamation-of-independence","mujibnagar","constituent-assembly","constitution","sovereignty"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Proclamation of Independence adopted at Mujibnagar',
        record: 'Elected members of the Pakistan National Assembly and East Bengal Provincial Assembly formally constituted the Constituent Assembly of Bangladesh. The Proclamation declared Bangladesh a sovereign People\'s Republic with retroactive legal effect from 26 March 1971.',
        primarySourceRef: 'Proclamation of Independence, Mujibnagar, Schedule 7 of the Constitution of Bangladesh',
      },
      bn: {
        headline: 'মুজিবনগরে স্বাধীনতার ঘোষণাপত্র আনুষ্ঠানিকভাবে গ্রহণ',
        record: 'নির্বাচিত সংসদ সদস্যরা গণপরিষদ গঠন করে ১৯৭১ সালের ২৬শে মার্চ থেকে কার্যকর হিসেবে স্বাধীনতার ঘোষণাপত্র গ্রহণ করেন। এই দলিলের মাধ্যমে প্রজাতন্ত্রের সরকার গঠন করা হয়।',
        primarySourceRef: 'স্বাধীনতার ঘোষণাপত্র, মুজিবনগর; বাংলাদেশ সংবিধানের সপ্তম তফসিল',
      },
    },
    dossier: {
      en: {
        documentTitle: 'The Proclamation of Independence (Mujibnagar)',
        signatoryAuthority: 'Adopted by the Constituent Assembly of Bangladesh; Promulgated by Prof. M. Yusuf Ali',
        verbatimExcerpt: 'We the elected representatives of the people of Bangladesh... in order to ensure for the people of Bangladesh equality, human dignity and social justice, declare and constitute Bangladesh to be a sovereign Peoples\' Republic and thereby confirm the declaration of independence already made by Bangabandhu Sheikh Mujibur Rahman...',
        excerptLanguage: 'Official constitutional declaration in English',
        institutionalOutcomes: [
          'Formally instituted the provisional Government of Bangladesh with Bangabandhu Sheikh Mujibur Rahman as President and Syed Nazrul Islam as Acting President.',
          'Conferred full executive, legislative, and treaty-making powers upon the provisional cabinet.',
          'Established retroactive legal sovereignty backdated to 26 March 1971, affirming international legitimacy for the Liberation War.',
        ],
        repositoryProvenance: 'National Archives of Bangladesh, Dhaka; Schedule 7, Constitution of Bangladesh',
        catalogNumber: 'NAB-CONST/1971-APR-10',
        archiveUrl: 'http://bdlaws.minlaw.gov.bd/act-367/section-42861.html',
        chicagoCitation: 'Constituent Assembly of Bangladesh. The Proclamation of Independence. Mujibnagar, April 10, 1971. In Constitution of the People\'s Republic of Bangladesh, Seventh Schedule.',
      },
      bn: {
        documentTitle: 'স্বাধীনতার ঘোষণাপত্র (মুজিবনগর)',
        signatoryAuthority: 'বাংলাদেশের গণপরিষদ কর্তৃক গৃহীত; পাঠ ও জারি করেন অধ্যাপক এম ইউসুফ আলী',
        verbatimExcerpt: 'আমরা, বাংলাদেশের নির্বাচিত প্রতিনিধিরা... বাংলাদেশের জনগণের জন্য সাম্য, মানবিক মর্যাদা ও সামাজিক সুবিচার নিশ্চিত করিবার উদ্দেশ্যে বাংলাদেশকে একটি সার্বভৌম গণপ্রজাতন্ত্র ঘোষণা করিতেছি এবং তদ্বারা বঙ্গবন্ধু শেখ মুজিবুর রহমানের স্বাধীনতা ঘোষণাকে অনুমোদন করিতেছি...',
        excerptLanguage: 'প্রাতিষ্ঠানিক সাংবিধানিক ঘোষণাপত্র',
        institutionalOutcomes: [
          'বঙ্গবন্ধু শেখ মুজিবুর রহমানকে রাষ্ট্রপতি ও সৈয়দ নজরুল ইসলামকে উপ-রাষ্ট্রপতি (ভারপ্রাপ্ত রাষ্ট্রপতি) করে গণপ্রজাতন্ত্রী বাংলাদেশের প্রথম অস্থায়ী সরকার গঠন।',
          'অস্থায়ী মন্ত্রিসভাকে নির্বাহী, আইন প্রণয়ন ও আন্তর্জাতিক চুক্তি সম্পাদনের পূর্ণ সাংবিধানিক কর্তৃত্ব প্রদান।',
          '১৯৭১ সালের ২৬শে মার্চ থেকে কার্যকারিতাসহ সার্বভৌমত্ব প্রতিষ্ঠা করে মুক্তিযুদ্ধকে আন্তর্জাতিক ও সাংবিধানিক বৈধতা দান।',
        ],
        repositoryProvenance: 'বাংলাদেশ জাতীয় আরকাইভস, ঢাকা; গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধানের সপ্তম তফসিল',
        catalogNumber: 'NAB-CONST/1971-APR-10',
        archiveUrl: 'http://bdlaws.minlaw.gov.bd/act-367/section-42861.html',
        chicagoCitation: 'গণপরিষদ। স্বাধীনতার ঘোষণাপত্র। মুজিবনগর, ১০ এপ্রিল ১৯৭১। বাংলাদেশ সংবিধান, সপ্তম তফসিল।',
      },
    },
  },

  {
    id: 'ev-surrender-dec-16-1971',
    sortKey: 1971.1216,
    granularity: 'exact_date',
    date: {
      iso: '1971-12-16',
      displayEn: '16 December 1971',
      displayBn: '১৬ ডিসেম্বর ১৯৭১',
    },
    domain: 'conflict_society',
    tags: ["instrument-of-surrender","liberation-war","victory","racecourse","surrender"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'Pakistan Eastern Command signs Instrument of Surrender',
        record: 'Lieutenant-General A.A.K. Niazi executed the surrender instrument before Lieutenant-General Jagjit Singh Aurora at Dhaka Racecourse at 16:31. Approximately 93,000 personnel of the Pakistan Armed Forces and affiliated paramilitary units laid down arms as prisoners of war.',
        primarySourceRef: 'Instrument of Surrender, Dacca, 16 December 1971; National Museum of Bangladesh',
      },
      bn: {
        headline: 'ঢাকায় পাকিস্তান ইস্টার্ন কমান্ডের আনুষ্ঠানিক আত্মসমর্পণ',
        record: 'বিকেল ৪টা ৩১ মিনিটে রেসকোর্স ময়দানে লে. জেনারেল নিয়াজী ভারতীয় ও বাংলাদেশ যৌথ বাহিনীর কমান্ডার লে. জেনারেল অরোরার নিকট আত্মসমর্পণের দলিলে স্বাক্ষর করেন। প্রায় ৯৩,০০০ পাকিস্তানি সেনা ও পুলিশ সদস্য যুদ্ধবন্দী হয়।',
        primarySourceRef: 'আত্মসমর্পণ দলিল, ঢাকা, ১৬ ডিসেম্বর ১৯৭১; বাংলাদেশ জাতীয় জাদুঘর',
      },
    },
    dossier: {
      en: {
        documentTitle: 'Instrument of Surrender of the Pakistan Eastern Command',
        signatoryAuthority: 'Signed by Lieutenant-General A.A.K. Niazi (Commander, Pakistan Eastern Command) and accepted by Lieutenant-General Jagjit Singh Aurora (General Officer Commanding-in-Chief, India and Bangladesh Forces in the Eastern Theatre)',
        verbatimExcerpt: 'The PAKISTAN Eastern Command agree to surrender all PAKISTAN Armed Forces in BANGLA DESH to Lieutenant-General JAGJIT SINGH AURORA... The surrender includes all PAKISTAN land, air and naval forces as also all para-military forces and civil armed forces... Lieutenant-General JAGJIT SINGH AURORA gives his solemn assurance that personnel who surrender shall be treated with dignity and respect that soldiers are entitled to in accordance with the provisions of the GENEVA CONVENTION...',
        excerptLanguage: 'Official military bilateral instrument in English',
        institutionalOutcomes: [
          'Immediate cessation of hostilities across all sectors of the Bangladesh theatre and unconditional surrender of ~93,000 personnel.',
          'Complete liberation and sovereign de facto military control of the entirety of Bangladesh territory.',
          'Placement of surrendering forces under joint allied command custody under Geneva Convention status.',
        ],
        repositoryProvenance: 'Bangladesh National Museum, Dhaka / National Archives of India, New Delhi',
        catalogNumber: 'BNM-MIL/1971-DEC-16',
        archiveUrl: undefined,
        chicagoCitation: 'Aurora, Jagjit Singh, and Amir Abdullah Khan Niazi. Instrument of Surrender. Dacca: Allied Forces Headquarters, December 16, 1971. Preserved in Bangladesh National Museum.',
      },
      bn: {
        documentTitle: 'পাকিস্তান ইস্টার্ন কমান্ডের আনুষ্ঠানিক আত্মসমর্পণ দলিল',
        signatoryAuthority: 'লেফটেন্যান্ট জেনারেল এ. এ. কে. নিয়াজী (কমান্ডার, পাকিস্তান ইস্টার্ন কমান্ড) কর্তৃক স্বাক্ষরিত এবং লেফটেন্যান্ট জেনারেল জগজিৎ সিং অরোরা (ভারত ও বাংলাদেশ যৌথ কমান্ড) কর্তৃক গৃহীত',
        verbatimExcerpt: 'পাকিস্তান ইস্টার্ন কমান্ড বাংলাদেশে অবস্থিত পাকিস্তানের সকল সশস্ত্র বাহিনীকে ভারতীয় ও বাংলাদেশ যৌথ কমান্ডের কমান্ডার লেফটেন্যান্ট-জেনারেল জগজিৎ সিং অরোরার নিকট আত্মসমর্পণে সম্মত হইল... এই আত্মসমর্পণের আওতায় পাকিস্তানি স্থল, নৌ ও বিমান বাহিনী এবং সকল আধা-সামরিক বাহিনী অন্তর্ভুক্ত থাকিবে...',
        excerptLanguage: 'দ্বিপাক্ষিক প্রাতিষ্ঠানিক ইংরেজি সামরিক দলিল',
        institutionalOutcomes: [
          'বাংলাদেশ ভূখণ্ডে অবিলম্বে সকল যুদ্ধ তৎপরতার অবসান এবং প্রায় ৯৩,০০০ পাকিস্তানি সৈন্য ও আধাসামরিক বাহিনীর নিঃশর্ত আত্মসমর্পণ।',
          'গণপ্রজাতন্ত্রী বাংলাদেশের সমগ্র ভূখণ্ডের সার্বভৌম ভূরাজনৈতিক ও সামরিক নিয়ন্ত্রণ প্রতিষ্ঠা।',
          'জেনেভা কনভেনশনের বিধান অনুযায়ী আত্মসমর্পণকারী সেনাদের যৌথ কমান্ডের যুদ্ধবন্দী মর্যাদা লাভ।',
        ],
        repositoryProvenance: 'বাংলাদেশ জাতীয় জাদুঘর, ঢাকা / ভারতের জাতীয় আরকাইভস, নতুন দিল্লি',
        catalogNumber: 'BNM-MIL/1971-DEC-16',
        archiveUrl: undefined,
        chicagoCitation: 'অরোরা, জগজিৎ সিং এবং আমির আবদুল্লাহ খান নিয়াজী। আত্মসমর্পণ দলিল। ঢাকা: যৌথ বাহিনী সদর দফতর, ১৬ ডিসেম্বর ১৯৭১। বাংলাদেশ জাতীয় জাদুঘরে সংরক্ষিত।',
      },
    },
  },

  // 10. Post-1971 Republic Milestones
  {
    id: 'ev-constitution-1972',
    sortKey: 1972.1104,
    granularity: 'exact_date',
    date: {
      iso: '1972-11-04',
      displayEn: '4 November 1972',
      displayBn: '৪ নভেম্বর ১৯৭২',
    },
    domain: 'polity_law',
    tags: ["constitution","constituent-assembly","fundamental-rights","parliamentary-democracy"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Constituent Assembly enacts Constitution of Bangladesh',
        record: 'The Constituent Assembly of Bangladesh adopted the 153-article Constitution of the People\'s Republic of Bangladesh. The enactment established a parliamentary republic effective from 16 December 1972 based on nationalism, socialism, democracy, and secularism.',
        primarySourceRef: 'Bangladesh Gazette Extraordinary, Act No. 104-L/72, 4 November 1972',
      },
      bn: {
        headline: 'গণপরিষদে বাংলাদেশ সংবিধান গ্রহণ ও পাস',
        record: 'গণপরিষদে ১৫৩টি অনুচ্ছেদ সংবলিত গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান গৃহীত হয়। ১৬ ডিসেম্বর ১৯৭২ থেকে কার্যকর হওয়া এই সংবিধানে সংসদীয় সরকার ব্যবস্থা প্রবর্তন করা হয়।',
        primarySourceRef: 'বাংলাদেশ গেজেট অতিরিক্ত, আইন নং ১০৪-এল/৭২, ৪ নভেম্বর ১৯৭২',
      },
    },
  },

  {
    id: 'ev-un-membership-1974',
    sortKey: 1974.0917,
    granularity: 'exact_date',
    date: {
      iso: '1974-09-17',
      displayEn: '17 September 1974',
      displayBn: '১৭ সেপ্টেম্বর ১৯৭৪',
    },
    domain: 'polity_law',
    tags: ["united-nations","diplomacy","international-recognition","resolution-3203"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'United Nations admits Bangladesh as member',
        record: 'The UN General Assembly adopted Resolution 3203 (XXIX) upon recommendation of Security Council Resolution 351, admitting Bangladesh as the 138th member state of the United Nations.',
        primarySourceRef: 'UN General Assembly Official Records, 29th Session, Resolution 3203 (XXIX)',
      },
      bn: {
        headline: 'জাতিসংঘের ১৩৮তম সদস্য হিসেবে বাংলাদেশের অন্তর্ভুক্তি',
        record: 'জাতিসংঘ সাধারণ পরিষদ রেজোলিউশন ৩২০৩ (XXIX) গ্রহণের মাধ্যমে বাংলাদেশকে ১৩৮তম সদস্য রাষ্ট্র হিসেবে অন্তর্ভুক্তি অনুমোদন করে।',
        primarySourceRef: 'জাতিসংঘ সাধারণ পরিষদ অফিশিয়াল রেকর্ডস, ২৯তম অধিবেশন, রেজোলিউশন ৩২০৩',
      },
    },
  },

  {
    id: 'ev-fourth-amendment-1975',
    sortKey: 1975.0125,
    granularity: 'exact_date',
    date: {
      iso: '1975-01-25',
      displayEn: '25 January 1975',
      displayBn: '২৫ জানুয়ারি ১৯৭৫',
    },
    domain: 'polity_law',
    tags: ["fourth-amendment","baksal","presidential-rule","constitution","amendment"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Parliament enacts Fourth Constitutional Amendment Act',
        record: 'Parliament passed the Constitution (Fourth Amendment) Act 1975, altering the system of government from parliamentary to presidential. The statute authorized the executive to decree a single national political party (BAKSAL) and placed all newspapers under government direction.',
        primarySourceRef: 'Act No. II of 1975, Bangladesh Gazette Extraordinary, 25 January 1975',
      },
      bn: {
        headline: 'চতুর্থ সংশোধনী পাসে বাকশাল ও রাষ্ট্রপতি শাসন',
        record: 'সংসদ সংবিধানের চতুর্থ সংশোধনী বিল পাস করে সংসদীয় পদ্ধতির বদলে একদলীয় রাষ্ট্রপতি শাসন ব্যবস্থা প্রবর্তন করে। নির্বাহী ক্ষমতা অনুযায়ী বাকশাল গঠন এবং সংবাদপত্র সরকারি নিয়ন্ত্রণে নেওয়া হয়।',
        primarySourceRef: 'আইন নং ২/১৯৭৫, বাংলাদেশ গেজেট, ২৫ জানুয়ারি ১৯৭৫',
      },
    },
  },

  {
    id: 'ev-coup-august-1975',
    sortKey: 1975.0815,
    granularity: 'exact_date',
    date: {
      iso: '1975-08-15',
      displayEn: '15 August 1975',
      displayBn: '১৫ আগস্ট ১৯৭৫',
    },
    domain: 'conflict_society',
    tags: ["coup","assassination","martial-law","military","indemnity"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'Military officers assassinate Sheikh Mujib in coup',
        record: 'A faction of mid-ranking army officers attacked President Sheikh Mujibur Rahman\'s Dhanmondi residence, killing him along with family members and aides. Commerce Minister Khondaker Mostaq Ahmad assumed the presidency and proclaimed martial law.',
        primarySourceRef: 'Proclamation of Martial Law, Bangladesh Gazette Extraordinary, 20 August 1975',
      },
      bn: {
        headline: ' সামরিক অভ্যুত্থানে শেখ মুজিবুর রহমান নিহত',
        record: 'সেনাবাহিনীর একটি দল ধানমন্ডির ৩২ নম্বরের বাসভবনে আক্রমণ করে রাষ্ট্রপতি শেখ মুজিবুর রহমান ও তাঁর পরিবারের সদস্যদের হত্যা করে। বাণিজ্যমন্ত্রী খন্দকার মোশতাক আহমেদ রাষ্ট্রপতির দায়িত্ব গ্রহণ করেন।',
        primarySourceRef: 'সামরিক আইন প্রজ্ঞাপন, বাংলাদেশ গেজেট, ২০ আগস্ট ১৯৭৫',
      },
    },
    dossier: {
      en: {
        documentTitle: 'Proclamation of Martial Law, 20 August 1975',
        signatoryAuthority: 'Promulgated by Khondaker Mostaq Ahmad, President of Bangladesh',
        verbatimExcerpt: 'Whereas I, Khondaker Mostaq Ahmad, have assumed the office of President of Bangladesh... I do hereby place the whole of Bangladesh under Martial Law with effect from the morning of the 15th day of August, 1975... The Constitution of the People\'s Republic of Bangladesh shall continue in force, subject to this Proclamation and Martial Law Regulations and Orders.',
        excerptLanguage: 'Official Martial Law Statutory Proclamation',
        institutionalOutcomes: [
          'Imposed nationwide Martial Law with retroactive force from the morning of 15 August 1975, suspending constitutional supremacy.',
          'Concentrated executive and legislative decree authority within the office of the President and Chief Martial Law Administrator.',
          'Enabled promulgation of the Indemnity Ordinance 1975 (Ordinance No. 50 of 1975) shielding coup participants from legal prosecution.',
        ],
        repositoryProvenance: 'Bangladesh Gazette Extraordinary, Part I; National Archives of Bangladesh',
        catalogNumber: 'BG-EXT/1975-AUG-20',
        archiveUrl: undefined,
        chicagoCitation: 'Government of Bangladesh. Proclamation of Martial Law. Dhaka: Bangladesh Gazette Extraordinary, August 20, 1975.',
      },
      bn: {
        documentTitle: 'সামরিক আইন প্রজ্ঞাপন, ২০ আগস্ট ১৯৭৫',
        signatoryAuthority: 'খন্দকার মোশতাক আহমেদ, রাষ্ট্রপতি, গণপ্রজাতন্ত্রী বাংলাদেশ কর্তৃক জারিকৃত',
        verbatimExcerpt: 'যেহেতু আমি, খন্দকার মোশতাক আহমদ, বাংলাদেশের রাষ্ট্রপতির দায়িত্ব গ্রহণ করিয়াছি... সেহেতু আমি এতদ্বারা সমগ্র বাংলাদেশে ১৯৭৫ সালের ১৫ই আগস্ট সকাল হইতে কার্যকর সামরিক আইন জারি করিলাম... এই ঘোষণাপত্র এবং সামরিক আইন প্রবিধানের অধীন সাপেক্ষে বাংলাদেশের সংবিধান কার্যকর থাকিবে।',
        excerptLanguage: 'প্রাতিষ্ঠানিক সামরিক আইন ঘোষণাপত্র',
        institutionalOutcomes: [
          '১৫ আগস্ট ১৯৭৫ সকাল থেকে কার্যকর দেখিয়ে দেশব্যাপী সামরিক আইন জারি ও সংবিধানের একক প্রাধান্য স্থগিতকরণ।',
          'রাষ্ট্রপতির কার্যালয়ে অধ্যাদেশ ও সামরিক আইন প্রবিধান জারির একচ্ছত্র নির্বাহী ক্ষমতা কেন্দ্রীভূতকরণ।',
          'পরবর্তীতে ইনডেমনিটি অধ্যাদেশ (অধ্যাদেশ নং ৫০/১৯৭৫) জারির মাধ্যমে অভ্যুত্থানে জড়িত ব্যক্তিদের বিরুদ্ধে আইনি ব্যবস্থা রহিতকরণ।',
        ],
        repositoryProvenance: 'বাংলাদেশ গেজেট অতিরিক্ত, ১ম খণ্ড; বাংলাদেশ জাতীয় আরকাইভস',
        catalogNumber: 'BG-EXT/1975-AUG-20',
        archiveUrl: undefined,
        chicagoCitation: 'বাংলাদেশ সরকার। সামরিক আইন প্রজ্ঞাপন। ঢাকা: বাংলাদেশ গেজেট অতিরিক্ত, ২০ আগস্ট ১৯৭৫।',
      },
    },
  },

  {
    id: 'ev-november-7-1975',
    sortKey: 1975.1107,
    granularity: 'exact_date',
    date: {
      iso: '1975-11-07',
      displayEn: '7 November 1975',
      displayBn: '৭ নভেম্বর ১৯৭৫',
    },
    domain: 'conflict_society',
    tags: ["counter-coup","revolutionary-soldiers","ziaur-rahman","martial-law","parliament-dissolution"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'Counter-coup reinstates General Ziaur Rahman',
        record: 'Soldiers mobilized under the clandestine Revolutionary Soldiers Organisation (Biplobi Shainik Sangstha) alongside retired Colonel Abu Taher countered the November 3 Khaled Mosharraf coup. Major General Ziaur Rahman was freed from house arrest and restored as Chief of Army Staff and Deputy CMLA.',
        primarySourceRef: 'Bangladesh Gazette Extraordinary, Proclamation of 8 November 1975',
      },
      bn: {
        headline: 'সিপাহী-জনতার পাল্টা অভ্যুত্থানে জিয়াউর রহমান পুনর্বহাল',
        record: 'কর্নেল আবু তাহেরের বিপ্লবী সৈনিক সংস্থার সমর্থনে সিপাহিরা ৩ নভেম্বরের খালেদ মোশাররফের অভ্যুত্থানের বিরুদ্ধে পাল্টা অভ্যুত্থান ঘটায়। গৃহবন্দী অবস্থা থেকে মেজর জেনারেল জিয়াউর রহমান সেনাপ্রধান হিসেবে পুনর্বহাল হন।',
        primarySourceRef: 'বাংলাদেশ গেজেট অতিরিক্ত, প্রজ্ঞাপন ৮ নভেম্বর ১৯৭৫',
      },
    },
    dossier: {
      en: {
        documentTitle: 'Proclamation of 8 November 1975 (Amending Martial Law Proclamation)',
        signatoryAuthority: 'Promulgated by Abu Sadat Mohammad Sayem, President and Chief Martial Law Administrator (CMLA)',
        verbatimExcerpt: 'I, Abu Sadat Mohammad Sayem, have assumed the office of President... and the office of Chief Martial Law Administrator, with Major-General Ziaur Rahman, Air Vice-Marshal M.G. Tawab, and Rear-Admiral M.H. Khan as Deputy Chief Martial Law Administrators... Parliament stands dissolved and general elections shall be held prior to the end of February 1977.',
        excerptLanguage: 'Official Martial Law Statutory Proclamation',
        institutionalOutcomes: [
          'Dissolved the First Parliament and vested full executive and legislative authority in the Chief Martial Law Administrator and his deputies.',
          'Established tri-service military command over administrative zones, appointing Major-General Ziaur Rahman as principal army administrator.',
          'Laid the institutional and legal groundwork for the eventual transfer of total CMLA powers and presidency to Ziaur Rahman in 1976–1977.',
        ],
        repositoryProvenance: 'Bangladesh Gazette Extraordinary, Cabinet Division Archives',
        catalogNumber: 'BG-EXT/1975-NOV-08',
        archiveUrl: undefined,
        chicagoCitation: 'Sayem, Abu Sadat Mohammad. Proclamation of 8 November 1975. Dhaka: Bangladesh Gazette Extraordinary, November 8, 1975.',
      },
      bn: {
        documentTitle: '৮ নভেম্বর ১৯৭৫-এর সামরিক আইন ঘোষণাপত্র',
        signatoryAuthority: 'আবু সাদাত মোহাম্মদ সায়েম, রাষ্ট্রপতি ও প্রধান সামরিক আইন প্রশাসক (সিএমএলএ) কর্তৃক জারিকৃত',
        verbatimExcerpt: 'আমি, আবু সাদাত মোহাম্মদ সায়েম, রাষ্ট্রপতির দায়িত্ব গ্রহণ করিয়াছি... এবং প্রধান সামরিক আইন প্রশাসকের দায়িত্ব গ্রহণ করিলাম, সাথে ডেপুটি চিফ মার্শাল ল অ্যাডমিনিস্ট্রেটর হিসেবে মেজর জেনারেল জিয়াউর রহমান, এয়ার ভাইস মার্শাল এম. জি. তাওয়াব এবং রিয়ার অ্যাডমিরাল এম. এইচ. খান নিযুক্ত হইলেন... জাতীয় সংসদ ভেঙে দেওয়া হইল।',
        excerptLanguage: 'প্রাতিষ্ঠানিক সামরিক আইন অধ্যাদেশ',
        institutionalOutcomes: [
          'প্রথম জাতীয় সংসদ বিলুপ্ত ঘোষণা এবং প্রধান সামরিক আইন প্রশাসক ও ডেপুটি প্রশাসকদের ওপর সামগ্রিক আইন ও নির্বাহী কর্তৃত্ব অর্পণ।',
          'তিন বাহিনীর প্রধানদের অধীনে সামরিক প্রশাসনিক অঞ্চল পুনর্গঠন এবং সেনাপ্রধান হিসেবে মেজর জেনারেল জিয়াউর রহমানের পুনরুত্থান।',
          'পরবর্তীতে ১৯৭৬–১৯৭৭ সালে জিয়াউর রহমানের হাতে প্রধান সামরিক আইন প্রশাসক ও রাষ্ট্রপতির পূর্ণ ক্ষমতা হস্তান্তরের প্রাতিষ্ঠানিক ভিত্তি স্থাপন।',
        ],
        repositoryProvenance: 'বাংলাদেশ গেজেট অতিরিক্ত; মন্ত্রিপরিষদ বিভাগ আরকাইভস',
        catalogNumber: 'BG-EXT/1975-NOV-08',
        archiveUrl: undefined,
        chicagoCitation: 'সায়েম, আবু সাদাত মোহাম্মদ। প্রজ্ঞাপন ৮ নভেম্বর ১৯৭৫। ঢাকা: বাংলাদেশ গেজেট অতিরিক্ত, ৮ নভেম্বর ১৯৭৫।',
      },
    },
  },

  {
    id: 'ev-ershad-resignation-1990',
    sortKey: 1990.1206,
    granularity: 'exact_date',
    date: {
      iso: '1990-12-06',
      displayEn: '6 December 1990',
      displayBn: '৬ ডিসেম্বর ১৯৯০',
    },
    domain: 'conflict_society',
    tags: ["mass-uprising","resignation","democracy-restoration","caretaker-administration"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'President Ershad resigns amid mass demonstrations',
        record: 'Following a month-long unified campaign by three major political alliances, President Hussain Muhammad Ershad resigned from office. Chief Justice Shahabuddin Ahmed was sworn in as Acting President to head an interim neutral administration ahead of parliamentary elections.',
        primarySourceRef: 'Cabinet Division Notification No. 1(1)/90-Cabinet, Bangladesh Gazette 6 Dec 1990',
      },
      bn: {
        headline: 'গণআন্দোলনের মুখে রাষ্ট্রপতি এরশাদের পদত্যাগ',
        record: 'তিন রাজনৈতিক জোটের ঐক্যবদ্ধ আন্দোলনের মুখে রাষ্ট্রপতি হুসেইন মুহম্মদ এরশাদ পদত্যাগ করেন। প্রধান বিচারপতি সাহাবুদ্দীন আহমদ অস্থায়ী রাষ্ট্রপতি হিসেবে দায়িত্ব গ্রহণ করেন।',
        primarySourceRef: 'মন্ত্রিপরিষদ বিভাগ প্রজ্ঞাপন ১(১)/৯০-ক্যাবিনেট, বাংলাদেশ গেজেট ৬ ডিসেম্বর ১৯৯০',
      },
    },
  },

  {
    id: 'ev-caretaker-amendment-1996',
    sortKey: 1996.0326,
    granularity: 'exact_date',
    date: {
      iso: '1996-03-26',
      displayEn: '26 March 1996',
      displayBn: '২৬ মার্চ ১৯৯৬',
    },
    domain: 'polity_law',
    tags: ["thirteenth-amendment","caretaker-government","non-party-interim","constitution"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Thirteenth Amendment institutes Caretaker Government system',
        record: 'Parliament passed the Constitution (Thirteenth Amendment) Act 1996, creating a non-party Caretaker Government led by a Chief Adviser to supervise parliamentary elections within 90 days of dissolution.',
        primarySourceRef: 'Act No. I of 1996, Bangladesh Gazette Extraordinary, 28 March 1996',
      },
      bn: {
        headline: 'ত্রয়োদশ সংশোধনে নির্দলীয় তত্ত্বাবধায়ক সরকার প্রতিষ্ঠা',
        record: 'সংসদে সংবিধানের ত্রয়োদশ সংশোধনী বিল পাস হয়, যার মাধ্যমে জাতীয় সংসদ নির্বাচনের জন্য প্রধান উপদেষ্টার অধীনে নির্দলীয় তত্ত্বাবধায়ক সরকার ব্যবস্থা সংবিধানে অন্তর্ভুক্ত হয়।',
        primarySourceRef: 'আইন নং ১/১৯৯৬, বাংলাদেশ গেজেট, ২৮ মার্চ ১৯৯৬',
      },
    },
  },

  {
    id: 'ev-fifteenth-amendment-2011',
    sortKey: 2011.0630,
    granularity: 'exact_date',
    date: {
      iso: '2011-06-30',
      displayEn: '30 June 2011',
      displayBn: '৩০ জুন ২০১১',
    },
    domain: 'polity_law',
    tags: ["fifteenth-amendment","caretaker-repeal","constitution","supreme-court-verdict"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Fifteenth Amendment repeals Caretaker Government provision',
        record: 'Following a Supreme Court majority decision finding the Thirteenth Amendment unconstitutional, Parliament enacted the Constitution (Fifteenth Amendment) Act 2011. The statute repealed the Caretaker Government system, returning poll oversight to incumbent administrations.',
        primarySourceRef: 'Act No. XIV of 2011, Bangladesh Gazette Extraordinary, 3 July 2011',
      },
      bn: {
        headline: 'পঞ্চদশ সংশোধনীতে তত্ত্বাবধায়ক সরকার ব্যবস্থা বিলোপ',
        record: 'সুপ্রিম কোর্টের সংখ্যাগরিষ্ঠ রায়ের প্রেক্ষিতে জাতীয় সংসদে পঞ্চদশ সংশোধনী আইন পাস হয়। এতে তত্ত্বাবধায়ক সরকার ব্যবস্থা বাতিল করে দলীয় সরকারের অধীনে নির্বাচনের বিধান পুনর্বহাল করা হয়।',
        primarySourceRef: 'আইন নং ১৪/২০১১, বাংলাদেশ গেজেট অতিরিক্ত, ৩ জুলাই ২০১১',
      },
    },
  },

  {
    id: 'ev-hasina-resignation-2024',
    sortKey: 2024.0805,
    granularity: 'exact_date',
    date: {
      iso: '2024-08-05',
      displayEn: '5 August 2024',
      displayBn: '৫ আগস্ট ২০২৪',
    },
    domain: 'conflict_society',
    tags: ["student-movement","july-revolution","mass-uprising","prime-minister-resignation"],
    category: 'conflict_society',
    data: {
      en: {
        headline: 'Prime Minister Hasina resigns and departs',
        record: 'Following weeks of demonstrations organized by the Anti-Discrimination Student Movement that resulted in high casualties during clashes with security forces, Prime Minister Sheikh Hasina submitted her resignation and fled to India. Army Chief General Waker-uz-Zaman announced an interim transfer of authority.',
        primarySourceRef: 'Inter-Services Public Relations (ISPR) Press Briefing; President\'s Secretariat Communiqué',
      },
      bn: {
        headline: 'প্রধানমন্ত্রী শেখ হাসিনার পদত্যাগ ও দেশত্যাগ',
        record: 'বৈষম্যবিরোধী ছাত্র আন্দোলনের টানা বিক্ষোভের মুখে প্রধানমন্ত্রী শেখ হাসিনা পদত্যাগ করে ভারতে চলে যান। সেনাপ্রধান জেনারেল ওয়াকার-উজ-জামান জাতির উদ্দেশ্যে দেওয়া ভাষণে অন্তর্বর্তীকালীন সরকার গঠনের প্রক্রিয়া ঘোষণা করেন।',
        primarySourceRef: 'আইএসপিআর প্রেস বিজ্ঞপ্তি; বঙ্গভবন রাষ্ট্রপতির কার্যালয় বিবৃতি',
      },
    },
    disputedStats: {
      en: {
        metric: 'Casualties during July–August Protests',
        claims: [
          { source: 'Ministry of Health Provisional Inquiry (Aug 2024)', figure: '631 verified deaths, 19,000+ treated' },
          { source: 'UN High Commissioner for Human Rights (OHCHR)', figure: 'Estimated 650+ fatalities' },
        ],
      },
      bn: {
        metric: 'জুলাই-আগস্ট আন্দোলনে নিহতের সংখ্যা',
        claims: [
          { source: 'স্বাস্থ্য মন্ত্রণালয় প্রাথমিক প্রতিবেদন (আগস্ট ২০২৪)', figure: '৬৩১ জন নিহত, ১৯ সহস্রাধিক চিকিৎসাপ্রাপ্ত' },
          { source: 'জাতিসংঘ মানবাধিকার বিষয়ক হাইকমিশনারের দপ্তর (OHCHR)', figure: 'আনুমানিক ৬৫০+ নিহত' },
        ],
      },
    },
  },

  {
    id: 'ev-interim-government-2024',
    sortKey: 2024.0808,
    granularity: 'exact_date',
    date: {
      iso: '2024-08-08',
      displayEn: '8 August 2024',
      displayBn: '৮ আগস্ট ২০২৪',
    },
    domain: 'polity_law',
    tags: ["interim-government","muhammad-yunus","advisory-council","dissolution-of-parliament"],
    category: 'polity_law',
    data: {
      en: {
        headline: 'Interim administration sworn under Muhammad Yunus',
        record: 'President Mohammed Shahabuddin administered the oath of office to Nobel laureate Muhammad Yunus as Chief Adviser alongside 16 advisory council members. The administration was constituted following Supreme Court Appellate Division reference approval.',
        primarySourceRef: 'Cabinet Division Notification No. 04.00.0000.111.01.002.24, Bangladesh Gazette 8 Aug 2024',
      },
      bn: {
        headline: 'ড. মুহাম্মদ ইউনূসের নেতৃত্বে অন্তর্বর্তী সরকার গঠন',
        record: 'রাষ্ট্রপতি মোহাম্মদ সাহাবুদ্দিন নোবেল বিজয়ী ড. মুহাম্মদ ইউনূসকে প্রধান উপদেষ্টা ও ১৬ জন উপদেষ্টাকে শপথ পাঠ করান। সুপ্রিম কোর্টের আপিল বিভাগের রেফারেন্স অনুমোদনের পর এই প্রশাসন গঠিত হয়।',
        primarySourceRef: 'মন্ত্রিপরিষদ বিভাগ প্রজ্ঞাপন ০৪.০০.০০০০.১১১.০১.০০২.২৪, বাংলাদেশ গেজেট ৮ আগস্ট ২০২৪',
      },
    },
    dossier: {
      en: {
        documentTitle: 'Cabinet Division Notification No. 04.00.0000.111.01.002.24',
        signatoryAuthority: 'Issued by Md. Mahbub Hossain, Cabinet Secretary; Administered by President Mohammed Shahabuddin',
        verbatimExcerpt: 'Under the powers vested in the President following the vacancy in the office of Prime Minister and the dissolution of the 12th Parliament... the President has appointed Dr. Muhammad Yunus as Chief Adviser and 16 other persons as Advisers to the Interim Administration with immediate effect.',
        excerptLanguage: 'Official statutory notification in Bengali and English',
        institutionalOutcomes: [
          'Transferred national executive governance to an unelected interim advisory council following prime ministerial resignation.',
          'Dissolved the 12th Jatiya Sangsad, formalizing the collapse of the previous constitutional ruling order.',
          'Formed national commissions tasked with comprehensive institutional reforms spanning the judiciary, constitution, and civil administration.',
        ],
        repositoryProvenance: 'Cabinet Division Historical Gazette File, Dhaka; Bangladesh Gazette Extraordinary',
        catalogNumber: 'BG-EXT/2024-AUG-08-CAB',
        archiveUrl: undefined,
        chicagoCitation: 'Cabinet Division. Notification No. 04.00.0000.111.01.002.24. Dhaka: Bangladesh Gazette Extraordinary, August 8, 2024.',
      },
      bn: {
        documentTitle: 'মন্ত্রিপরিষদ বিভাগ প্রজ্ঞাপন নং ০৪.০০.০০০০.১১১.০১.০০২.২৪',
        signatoryAuthority: 'মো. মাহবুব হোসেন, মন্ত্রিপরিষদ সচিব কর্তৃক জারিকৃত; শপথ পাঠ করান রাষ্ট্রপতি মোহাম্মদ সাহাবুদ্দিন',
        verbatimExcerpt: 'প্রধানমন্ত্রীর পদ শূন্য হওয়ায় এবং দ্বাদশ জাতীয় সংসদ ভেঙে দেওয়ার প্রেক্ষিতে... মহামান্য রাষ্ট্রপতি ড. মুহাম্মদ ইউনূসকে প্রধান উপদেষ্টা এবং অপর ১৬ জনকে উপদেষ্টা হিসেবে নিয়োগ প্রদান করিয়াছেন।',
        excerptLanguage: 'সরকারি গেজেট বিজ্ঞপ্তি',
        institutionalOutcomes: [
          'গণঅভ্যুত্থান ও প্রধানমন্ত্রীর পদত্যাগের পর বেসামরিক অন্তর্বর্তী পরিষদের হাতে নির্বাহী রাষ্ট্রীয় কর্তৃত্ব অর্পণ।',
          'দ্বাদশ জাতীয় সংসদ বিলুপ্তি ও পূর্ববর্তী সাংবিধানিক নির্দেশনার অবসান।',
          'সংবিধান, বিচার বিভাগ, নির্বাচন ব্যবস্থা ও জনপ্রশাসন সংস্কারের লক্ষ্যে বিভিন্ন জাতীয় কমিশন গঠনের প্রক্রিয়া গ্রহণ।',
        ],
        repositoryProvenance: 'মন্ত্রিপরিষদ বিভাগ ঐতিহাসিক গেজেট নথি; বাংলাদেশ গেজেট অতিরিক্ত',
        catalogNumber: 'BG-EXT/2024-AUG-08-CAB',
        archiveUrl: undefined,
        chicagoCitation: 'মন্ত্রিপরিষদ বিভাগ। প্রজ্ঞাপন নং ০৪.০০.০০০০.১১১.০১.০০২.২৪। ঢাকা: বাংলাদেশ গেজেট অতিরিক্ত, ৮ আগস্ট ২০২৪।',
      },
    },
  },
];

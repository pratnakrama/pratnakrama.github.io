import { TimelineEntry, EpochBand } from '@/types/timeline';

export const EPOCH_BANDS: EpochBand[] = [
  {
    id: 'epoch-lithic',
    slug: 'lithic-prehistory',
    startYear: -20000,
    endYear: -1000,
    title: {
      en: 'Lithic Horizons & Stratigraphy',
      bn: 'প্রাগৈতিহাসিক প্রস্তরস্তর ও প্রত্নতত্ত্ব',
    },
    periodDisplay: {
      en: 'c. 20,000–1,000 BCE',
      bn: 'আনু. খ্রিস্টপূর্ব ২০,০০০–১,০০০',
    },
    archaeologicalMarker: {
      en: 'Stratum: Upper Pleistocene Clay Formation (Madhupur / Barind)',
      bn: 'মৃত্তিকাস্তর: উত্তর প্লাইস্টোসিন কর্দম স্তর (মধুপুর-বরেন্দ্র)',
    },
  },
  {
    id: 'epoch-second-urbanization',
    slug: 'second-urbanization',
    startYear: -600,
    endYear: 300,
    title: {
      en: 'Second Urbanization & Early Epigraphy',
      bn: 'দ্বিতীয় নগরায়ন ও আদি শিলালিপি',
    },
    periodDisplay: {
      en: 'c. 600 BCE – 300 CE',
      bn: 'আনু. খ্রিস্টপূর্ব ৬০০ – ৩০০ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Stratum: Northern Black Polished Ware (NBPW) & Rouletted Ceramics',
      bn: 'মৃত্তিকাস্তর: উত্তর ভারতীয় কৃষ্ণ মসৃণ মৃৎপাত্র ও খাঁজকাটা পাত্র',
    },
  },
  {
    id: 'epoch-classical-gauda',
    slug: 'classical-gauda',
    startYear: 300,
    endYear: 750,
    title: {
      en: 'Imperial Hegemony & The Gauda Polity',
      bn: 'গৌড় রাষ্ট্রব্যবস্থা ও মাৎস্যন্যায় কালপর্ব',
    },
    periodDisplay: {
      en: 'c. 300 – 750 CE',
      bn: 'আনু. ৩০০ – ৭৫০ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Stratum: Burnt-brick foundations and gold dinar deposits',
      bn: 'মৃত্তিকাস্তর: পোড়ামাটির স্থাপত্য ভিত্তি ও স্বর্ণ দিনার ভাণ্ডার',
    },
  },
  {
    id: 'epoch-pala-sena',
    slug: 'pala-sena',
    startYear: 750,
    endYear: 1204,
    title: {
      en: 'Pala & Sena Dynastic Administration',
      bn: 'পাল ও সেন রাজকীয় শাসনব্যবস্থা',
    },
    periodDisplay: {
      en: '750 – 1204 CE',
      bn: '৭৫০ – ১২০৪ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Stratum: Copperplate charters, Buddhist seals, and basalt inscriptions',
      bn: 'মৃত্তিকাস্তর: তাম্রশাসন, বৌদ্ধ বিহার সিলমোহর ও ব্যাসাল্ট ফলক',
    },
  },
  {
    id: 'epoch-sultanate',
    slug: 'bengal-sultanate',
    startYear: 1204,
    endYear: 1576,
    title: {
      en: 'Bengal Sultanate Mint Administrations',
      bn: 'বাংলা সালতানাত ও টাঁকশাল শাসন',
    },
    periodDisplay: {
      en: '1204 – 1576 CE',
      bn: '১২০৪ – ১৫৭৬ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Stratum: Standardized silver tanka hoards and basalt epigraphy',
      bn: 'মৃত্তিকাস্তর: আদর্শ রৌপ্য তনকা ভাণ্ডার ও আরবি-ফারসি শিলালিপি',
    },
  },
  {
    id: 'epoch-mughal',
    slug: 'mughal-subah',
    startYear: 1576,
    endYear: 1757,
    title: {
      en: 'Mughal Subah Bangalah Revenue System',
      bn: 'মুঘল সুবাহ বাংলা ও দেওয়ানি রাজস্ব ব্যবস্থা',
    },
    periodDisplay: {
      en: '1576 – 1757 CE',
      bn: '১৫৭৬ – ১৭৫৭ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Stratum: River fortresses, factory records, and royal farman registers',
      bn: 'মৃত্তিকাস্তর: নদী দুর্গ, বাণিজ্য কুঠির খতিয়ান ও রাজকীয় ফরমান',
    },
  },
  {
    id: 'epoch-colonial',
    slug: 'colonial-annexation',
    startYear: 1757,
    endYear: 1947,
    title: {
      en: 'Company Rule & British Imperial Administration',
      bn: 'ইস্ট ইন্ডিয়া কোম্পানি ও ব্রিটিশ ঔপনিবেশিক শাসন',
    },
    periodDisplay: {
      en: '1757 – 1947 CE',
      bn: '১৭৫৭ – ১৯৪৭ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Stratum: Board of Revenue registers, famine inquiry records, boundary acts',
      bn: 'মৃত্তিকাস্তর: বোর্ড অব রেভিনিউ খতিয়ান, দুর্ভিক্ষ তদন্ত কমিশন নথি',
    },
  },
  {
    id: 'epoch-pakistan-period',
    slug: 'pakistan-era',
    startYear: 1947,
    endYear: 1971,
    title: {
      en: 'East Bengal / East Pakistan Constitutional Strata',
      bn: 'পূর্ব বাংলা ও পূর্ব পাকিস্তান সাংবিধানিক কালপর্ব',
    },
    periodDisplay: {
      en: '1947 – 1971 CE',
      bn: '১৯৪৭ – ১৯৭১ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Stratum: Parliamentary Hansards, judicial inquiry reports, gazetted ordinances',
      bn: 'মৃত্তিকাস্তর: আইনসভা কার্যবিবরণী, বিচার বিভাগীয় তদন্ত নথি ও গেজেট',
    },
  },
  {
    id: 'epoch-republic',
    slug: 'republic-bangladesh',
    startYear: 1971,
    endYear: 2026,
    title: {
      en: 'People\'s Republic of Bangladesh Gazette Register',
      bn: 'গণপ্রজাতন্ত্রী বাংলাদেশ মহাফেজখানা ও গেজেট খতিয়ান',
    },
    periodDisplay: {
      en: '1971 – 2026 CE',
      bn: '১৯৭১ – ২০২৬ খ্রিস্টাব্দ',
    },
    archaeologicalMarker: {
      en: 'Stratum: Parliamentary Acts, official Gazettes, and Supreme Court rulings',
      bn: 'মৃত্তিকাস্তর: সংসদীয় আইন, সরকারি গেজেট ও সুপ্রিম কোর্টের রায়',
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
    category: 'epigraphy',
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
    category: 'epigraphy',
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
    category: 'legislation',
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
    category: 'epigraphy',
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
    category: 'treaty_border',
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
  },

  // 4. Pala Imperial
  {
    id: 'ev-somapura-mahavihara',
    sortKey: 781,
    granularity: 'year',
    date: {
      iso: '0781',
      displayEn: '781 CE',
      displayBn: '৭৮১ খ্রিস্টাব্দ',
    },
    category: 'epigraphy',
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

  // 5. Sena & Early Sultanate
  {
    id: 'ev-bakhtiyar-lakhnauti',
    sortKey: 1204,
    granularity: 'year',
    date: {
      iso: '1204',
      displayEn: '1204 CE',
      displayBn: '১২০৪ খ্রিস্টাব্দ',
    },
    category: 'conflict',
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
    category: 'epigraphy',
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
    category: 'epigraphy',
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
    category: 'treaty_border',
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
    category: 'conflict',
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
    category: 'demography_disaster',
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
    category: 'legislation',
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
    category: 'treaty_border',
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
    category: 'legislation',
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
    category: 'demography_disaster',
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
    category: 'legislation',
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
    category: 'treaty_border',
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
    category: 'legislation',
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
    category: 'conflict',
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
    category: 'epigraphy',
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
    category: 'legislation',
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
    category: 'legislation',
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
    category: 'legislation',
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
    category: 'legislation',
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
    category: 'conflict',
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
    category: 'legislation',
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
    category: 'legislation',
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
    category: 'demography_disaster',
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
    category: 'legislation',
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
    category: 'legislation',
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
    category: 'legislation',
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
    category: 'conflict',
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
    category: 'legislation',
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
    category: 'legislation',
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
    category: 'conflict',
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
    category: 'legislation',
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
    category: 'treaty_border',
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
    category: 'legislation',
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
    category: 'conflict',
    data: {
      en: {
        headline: 'Military officers assassinate Sheikh Mujib in coup',
        record: 'A faction of mid-ranking army officers attacked President Sheikh Mujibur Rahman\'s Dhanmondi residence, killing him along with family members and aides. Commerce Minister Khondaker Mostaq Ahmad assumed the presidency and proclaimed martial law.',
        primarySourceRef: 'Proclamation of Martial Law, Bangladesh Gazette Extraordinary, 20 August 1975',
      },
      bn: {
        headline: 'সামরিক অভ্যুত্থানে শেখ মুজিবুর রহমান নিহত',
        record: 'সেনাবাহিনীর একটি দল ধানমন্ডির ৩২ নম্বরের বাসভবনে আক্রমণ করে রাষ্ট্রপতি শেখ মুজিবুর রহমান ও তাঁর পরিবারের সদস্যদের হত্যা করে। বাণিজ্যমন্ত্রী খন্দকার মোশতাক আহমেদ রাষ্ট্রপতির দায়িত্ব গ্রহণ করেন।',
        primarySourceRef: 'সামরিক আইন প্রজ্ঞাপন, বাংলাদেশ গেজেট, ২০ আগস্ট ১৯৭৫',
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
    category: 'conflict',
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
    category: 'legislation',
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
    category: 'legislation',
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
    category: 'legislation',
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
    category: 'conflict',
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
    category: 'legislation',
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
  },
];

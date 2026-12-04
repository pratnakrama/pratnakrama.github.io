import type { Localized } from '../domain/types';

/**
 * The "অ্যাঁ?" page: every banking word that appears on this site or on the
 * banks' rate sheets, explained in plain language.
 */
export interface Word {
  id: string;
  term: Localized;
  /** Other names people or banks use for the same thing. */
  aka?: Localized;
  body: { bn: string[]; en: string[] };
  example?: Localized;
}

export interface WordGroup {
  id: string;
  title: Localized;
  words: Word[];
}

export const wordGroups: WordGroup[] = [
  {
    id: 'rates',
    title: { bn: 'রেটের নাম', en: 'Names of rates' },
    words: [
      {
        id: 'rate',
        term: { bn: 'রেট', en: 'Rate' },
        aka: { bn: 'বিনিময় হার, এক্সচেঞ্জ রেট', en: 'exchange rate' },
        body: {
          bn: ['১ ডলারের বদলে কত টাকা — এটাই রেট। ব্যাংক একই দিনে কয়েক রকম রেট দেয়: কেউ ডলার বেচলে এক রেট, কিনলে আরেক রেট, নগদ ডলারে আরেক রেট।'],
          en: ['How many taka one dollar is worth. A bank quotes several rates on the same day: one for buying dollars, one for selling, another for cash, and so on.'],
        },
        example: { bn: 'রেট ১২৫.৭০ মানে ১ ডলার = ১২৫ টাকা ৭০ পয়সা।', en: 'A rate of 125.70 means 1 dollar = 125 taka 70 poisha.' },
      },
      {
        id: 'buy-sell',
        term: { bn: 'ব্যাংক কেনে / ব্যাংক বেচে', en: 'Bank buys / bank sells' },
        aka: { bn: 'বায়িং, সেলিং', en: 'buying, selling' },
        body: {
          bn: [
            'রেট শিটে "কেনা" আর "বেচা" সবসময় ব্যাংকের দিক থেকে লেখা।',
            '"ব্যাংক কেনে" (বায়িং) মানে আপনি ব্যাংককে ডলার দিচ্ছেন, বদলে টাকা পাচ্ছেন — যেমন বিদেশ থেকে টাকা এলে। "ব্যাংক বেচে" (সেলিং) মানে আপনি টাকা দিয়ে ডলার নিচ্ছেন — কার্ডে বিদেশি পেমেন্ট এর মধ্যেই পড়ে। বেচার রেট সবসময় কেনার রেটের চেয়ে বেশি।',
          ],
          en: [
            "On a rate sheet, buying and selling are always from the bank's side.",
            '"Bank buys" means you hand the bank dollars and get taka — for example when money arrives from abroad. "Bank sells" means you pay taka to get dollars — paying abroad with a card is one of these. The selling rate is always higher than the buying rate.',
          ],
        },
      },
      {
        id: 'tt',
        term: { bn: 'TT রেট', en: 'TT rate' },
        aka: { bn: 'টিটি, টিটি ক্লিন', en: 'telegraphic transfer, TT clean' },
        body: {
          bn: [
            'TT মানে টেলিগ্রাফিক ট্রান্সফার — এক ব্যাংক থেকে আরেক ব্যাংকে ইলেকট্রনিকভাবে টাকা পাঠানো। নামটা পুরনো, কিন্তু রেট শিটে এখনো এই নামেই লেখা।',
            '"TT ক্লিন বায়িং" হলো ব্যাংক যে রেটে আপনার পাঠানো বা আসা ডলার কিনে নেয়। বিদেশ থেকে টাকা এলে সাধারণত এই রেট লাগে।',
          ],
          en: [
            'TT stands for telegraphic transfer — sending money electronically between banks. The name is old, but rate sheets still use it.',
            '"TT clean buying" is the rate at which the bank buys dollars that arrive by transfer. Money sent to you from abroad usually gets this rate.',
          ],
        },
      },
      {
        id: 'tt-od',
        term: { bn: 'TT & OD সেলিং', en: 'TT & OD selling' },
        body: {
          bn: ['ব্যাংক যে রেটে ট্রান্সফারের জন্য ডলার বেচে — যেমন বিদেশে টিউশন ফি বা আমদানির দাম পাঠাতে। OD মানে "অন ডিমান্ড", চাহিবামাত্র পরিশোধ।'],
          en: ['The rate at which the bank sells dollars for a transfer — for example to pay tuition or an import bill abroad. OD means "on demand".'],
        },
      },
      {
        id: 'bc',
        term: { bn: 'BC সেলিং', en: 'BC selling' },
        aka: { bn: 'বিসি রেট', en: 'bills for collection' },
        body: {
          bn: [
            'BC মানে "বিলস ফর কালেকশন"। আমদানির কাগজপত্রের বিল মেটাতে ব্যাংক যে রেটে ডলার বেচে। সাধারণত এটাই ব্যাংকের সবচেয়ে বেশি বেচার রেট।',
            'অনেকে ভাবেন কার্ডের পেমেন্টও BC রেটে হয়। কোনো কোনো ব্যাংকে হয়, কোনোটায় হয় না। তাই ব্যাংক নিজে না বললে আমরা BC রেটকে কার্ডের রেট ধরি না।',
          ],
          en: [
            "BC stands for bills for collection: the rate at which a bank sells dollars to settle import bills. It's usually the bank's highest selling rate.",
            "Many people assume card payments use the BC rate. At some banks they do, at others they don't. So we never treat the BC rate as a card rate unless the bank says so.",
          ],
        },
      },
      {
        id: 'cash',
        term: { bn: 'নগদ রেট', en: 'Cash rate' },
        aka: { bn: 'ক্যাশ রেট, ক্যাশ নোট', en: 'cash notes' },
        body: {
          bn: ['হাতে হাতে ডলারের নোট কেনা-বেচার রেট। বিদেশ যাওয়ার আগে নগদ ডলার কিনলে এই রেট লাগে। কার্ডের পেমেন্টে এটা লাগে না।'],
          en: ["The rate for buying or selling physical dollar notes, for example before travelling. It doesn't apply to card payments."],
        },
      },
      {
        id: 'card-rate',
        term: { bn: 'কার্ড রেট', en: 'Card rate' },
        aka: { bn: 'কার্ড সেটেলমেন্ট রেট, কার্ড পেমেন্ট রেট', en: 'card settlement rate, card payment rate' },
        body: {
          bn: [
            'কার্ডে বিদেশি পেমেন্টের সময় ব্যাংক ১ ডলারকে কত টাকা ধরবে, সেই রেট। অনেক ব্যাংক রেট শিটে এটা আলাদা করে লেখে — যেমন "Card Settlement Rate" বা "All Card Related Payment"।',
            'মনে রাখবেন, পেমেন্টের দিনের রেট না-ও লাগতে পারে। অনেক সময় ব্যাংক সেই দিনের রেট ধরে, যেদিন লেনদেনটা পুরোপুরি কাটে (সেটেল হয়) — সেটা এক-দুই দিন পরে হতে পারে।',
          ],
          en: [
            'The rate a bank uses to turn a card payment in dollars into taka. Many banks print it separately on their rate sheet — as "Card Settlement Rate" or "All Card Related Payment", for example.',
            "Note that it may not be the rate on the day you paid. Banks often use the rate on the day the transaction settles, which can be a day or two later.",
          ],
        },
      },
      {
        id: 'refund-rate',
        term: { bn: 'রিফান্ড রেট', en: 'Refund rate' },
        body: {
          bn: ['টাকা ফেরত এলে (রিফান্ড) ব্যাংক যে রেটে ডলারকে টাকায় বদলায়। এটা পেমেন্টের রেটের চেয়ে কম হতে পারে। তাই পুরো টাকা ফেরত পেলেও হাতে কিছু কম আসতে পারে।'],
          en: ["The rate a bank uses to convert a refund back into taka. It can be lower than the payment rate, so even a full refund may return slightly less than you paid."],
        },
      },
    ],
  },
  {
    id: 'costs',
    title: { bn: 'খরচের হিসাব', en: 'Costs' },
    words: [
      {
        id: 'markup',
        term: { bn: 'মার্কআপ', en: 'Markup' },
        aka: { bn: 'মুদ্রা বদলের চার্জ, কারেন্সি কনভার্শন ফি, ফরেন কারেন্সি ফ্যাক্টর', en: 'currency conversion fee, foreign currency factor' },
        body: {
          bn: [
            'রেটের ওপর ব্যাংকের বাড়তি চার্জ, সাধারণত শতাংশে। আমাদের দেখা ব্যাংকগুলোর বেশিরভাগ ৩% নেয় শুধু ডলার ছাড়া অন্য মুদ্রায় (যেমন ইউরো বা পাউন্ডে) কিনলে। কোনো কোনো ব্যাংক ডলারেও নেয়।',
          ],
          en: [
            "An extra charge on top of the rate, usually a percentage. Most banks we've checked charge 3% only when you pay in a currency other than USD (euro, pound and so on). Some charge it on USD too.",
          ],
        },
        example: { bn: '১০,০০০ টাকার পেমেন্টে ৩% মার্কআপ = ৩০০ টাকা।', en: 'A 3% markup on a 10,000 taka payment = 300 taka.' },
      },
      {
        id: 'vat',
        term: { bn: 'ভ্যাট', en: 'VAT' },
        aka: { bn: 'মূল্য সংযোজন কর', en: 'value added tax' },
        body: {
          bn: [
            'সরকারের কর। কার্ডের বিদেশি পেমেন্টে দুই জায়গায় ভ্যাট আসতে পারে:',
            '১. ফির ওপর ভ্যাট — ব্যাংক কোনো ফি বা মার্কআপ নিলে তার ওপর ১৫%। ২. পুরো পেমেন্টের ওপর ভ্যাট — বিজ্ঞাপন, স্ট্রিমিং, সাবস্ক্রিপশনের মতো কিছু বিদেশি সেবায় পুরো টাকার ওপর ১৫%। দ্বিতীয়টা অনেক বড় অঙ্ক, তাই আমরা আলাদা করে জিজ্ঞেস করি।',
          ],
          en: [
            'A government tax. On foreign card payments it can show up in two places:',
            '1. VAT on a fee — 15% on any fee or markup the bank charges. 2. VAT on the whole payment — 15% on the full amount for some foreign services such as ads, streaming and subscriptions. The second is much bigger, so we ask about it separately.',
          ],
        },
        example: { bn: '১০ ডলারের Netflix-এ পুরো পেমেন্টের ওপর ভ্যাট লাগলে কাটবে ১১.৫০ ডলারের সমান টাকা।', en: 'With VAT on the whole payment, a 10 dollar Netflix bill costs the taka equivalent of 11.50 dollars.' },
      },
      {
        id: 'mcc',
        term: { bn: 'MCC', en: 'MCC' },
        aka: { bn: 'মার্চেন্ট ক্যাটাগরি কোড', en: 'merchant category code' },
        body: {
          bn: ['প্রতিটা দোকানের একটা চার অঙ্কের কোড থাকে, যেটা বলে দোকানটা কী ধরনের — যেমন 7311 বিজ্ঞাপন, 4899 কেবল বা স্ট্রিমিং। ব্যাংক এই কোড দেখে ঠিক করে পুরো পেমেন্টের ওপর ভ্যাট কাটবে কি না। কোডটা দোকান ঠিক করে, আপনি দেখতে পান না। তাই দোকানের নাম দেখে নিশ্চিত হওয়া যায় না।'],
          en: ["Every merchant has a four-digit code saying what kind of business it is — 7311 for advertising, 4899 for cable or streaming, and so on. Banks use it to decide whether to add VAT on the whole payment. The merchant sets the code and you can't see it, so a shop's name doesn't settle it."],
        },
      },
      {
        id: 'effective-rate',
        term: { bn: 'সব মিলিয়ে ১ ডলার', en: 'All-in rate' },
        aka: { bn: 'আসল রেট', en: 'effective rate' },
        body: {
          bn: ['রেট, মার্কআপ, ভ্যাট সব যোগ করে শেষ পর্যন্ত ১ ডলারে কত টাকা পড়ল। মোট কাটা টাকাকে ডলারের অঙ্ক দিয়ে ভাগ করলেই পাওয়া যায়। বিভিন্ন কার্ড তুলনা করার সবচেয়ে সোজা উপায়।'],
          en: ['What one dollar really cost once the rate, markup and VAT are added up: the total taka debited divided by the dollar amount. The simplest way to compare cards.'],
        },
        example: { bn: '১০০ ডলারে ১২,৯৮৯ টাকা কাটলে সব মিলিয়ে ১ ডলার = ১২৯.৮৯ টাকা।', en: '12,989 taka for 100 dollars is an all-in rate of 129.89.' },
      },
      {
        id: 'final-price',
        term: { bn: 'চেকআউটের শেষ দাম', en: 'Final checkout price' },
        body: {
          bn: ['অনলাইনে কেনার সময় একদম শেষ ধাপে যে দাম দেখায় — দোকানের ট্যাক্স আর ফি সহ। অনেক সাইট প্রথমে ট্যাক্স ছাড়া দাম দেখায়, শেষে যোগ করে। হিসাব ঠিক রাখতে শেষ দামটা দিন।'],
          en: ["The price on the very last step of an online checkout, with the shop's own taxes and fees. Many sites show a lower price first and add tax at the end. Use the final one for an accurate estimate."],
        },
      },
    ],
  },
  {
    id: 'cards',
    title: { bn: 'কার্ড আর পেমেন্ট', en: 'Cards and payments' },
    words: [
      {
        id: 'debit-credit',
        term: { bn: 'ডেবিট কার্ড / ক্রেডিট কার্ড', en: 'Debit card / credit card' },
        body: {
          bn: [
            'ডেবিট কার্ডে টাকা সঙ্গে সঙ্গে আপনার অ্যাকাউন্ট থেকে কাটে। ক্রেডিট কার্ডে ব্যাংক আগে টাকা দেয়, আপনি পরে মাস শেষে বিল শোধ করেন।',
            'বিদেশি পেমেন্টে ক্রেডিট কার্ডের হিসাব আলাদা — বিল ডলারে আসে, পরে কোন রেটে টাকায় শোধ করবেন, সুদ, ফি — এসব মিলিয়ে। তাই এখন শুধু ডেবিট কার্ডের হিসাব দেখাই।',
          ],
          en: [
            'A debit card takes money straight from your account. With a credit card the bank pays first and you settle the bill later.',
            "Foreign payments on credit cards work differently — the bill may be in dollars, then repaid in taka at some rate, with interest and fees. So for now we only calculate debit cards.",
          ],
        },
      },
      {
        id: 'network',
        term: { bn: 'ভিসা / মাস্টারকার্ড', en: 'Visa / Mastercard' },
        aka: { bn: 'কার্ড নেটওয়ার্ক', en: 'card network' },
        body: {
          bn: ['কার্ডটা কোন নেটওয়ার্কে চলে। নেটওয়ার্ক দোকান আর আপনার ব্যাংকের মধ্যে টাকা আদান-প্রদান করে। ডলারে পেমেন্টে রেট আর ফি সাধারণত আপনার ব্যাংকই ঠিক করে, নেটওয়ার্ক নয়।'],
          en: ['The network the card runs on. It moves the money between the shop and your bank. For a USD payment, the rate and fees are usually set by your bank, not the network.'],
        },
      },
      {
        id: 'pending',
        term: { bn: 'পেন্ডিং / হোল্ড', en: 'Pending / hold' },
        body: {
          bn: ['পেমেন্ট করার পর ব্যাংক টাকাটা আপাতত আটকে রাখে, কিন্তু এখনো পুরোপুরি কাটেনি। এই অঙ্ক শেষ অঙ্ক নয় — পরে কম-বেশি হতে পারে।'],
          en: ["Right after you pay, the bank sets the money aside but hasn't taken it yet. This amount isn't final and can change."],
        },
      },
      {
        id: 'posted',
        term: { bn: 'পোস্ট হওয়া', en: 'Posted' },
        aka: { bn: 'সেটেল হওয়া', en: 'settled' },
        body: {
          bn: ['লেনদেনটা পুরোপুরি শেষ, স্টেটমেন্টে উঠে গেছে। এটাই আসল কাটা টাকা। "আসলে কত কাটল" পাতায় এই অঙ্কটা দিন।'],
          en: ['The transaction is complete and shows on your statement. This is the real amount taken. Use it on the "actual charge" page.'],
        },
      },
      {
        id: 'preauth',
        term: { bn: 'প্রি-অথরাইজেশন', en: 'Pre-authorisation' },
        body: {
          bn: ['হোটেল, গাড়ি ভাড়া বা কিছু সাবস্ক্রিপশনে দোকান আগে থেকে কিছু টাকা আটকে রাখে। কোনো কোনো ব্যাংক এ সময় আসল অঙ্কের চেয়ে বেশি (যেমন ২০% বেশি) আটকায়। পরে আসল অঙ্ক কেটে বাকিটা ছেড়ে দেয়।'],
          en: ['Hotels, car rentals and some subscriptions hold an amount in advance. Some banks hold more than the real amount (20% more, for example) and release the rest once the actual charge comes through.'],
        },
      },
    ],
  },
  {
    id: 'paperwork',
    title: { bn: 'ব্যাংকের কাগজপত্র', en: 'Bank paperwork' },
    words: [
      {
        id: 'rate-sheet',
        term: { bn: 'রেট শিট', en: 'Rate sheet' },
        aka: { bn: 'এক্সচেঞ্জ রেট সার্কুলার', en: 'exchange rate circular' },
        body: {
          bn: ['ব্যাংক প্রতি কর্মদিবসে (রবি থেকে বৃহস্পতি) যে তালিকায় সেদিনের সব রেট দেয়, সাধারণত PDF হিসেবে। আমরা রেট এখান থেকেই নিই। শুক্র-শনিবার নতুন শিট আসে না, তাই বৃহস্পতিবারের রেটই চলতে থাকে।'],
          en: ['The list of the day\'s rates a bank publishes each banking day (Sunday to Thursday), usually as a PDF. This is where we take rates from. No new sheet comes out on Friday or Saturday, so Thursday\'s rates carry on.'],
        },
      },
      {
        id: 'soc',
        term: { bn: 'শিডিউল অব চার্জেস', en: 'Schedule of charges' },
        aka: { bn: 'চার্জের তালিকা, SoC', en: 'SoC' },
        body: {
          bn: ['ব্যাংকের সব ফি আর চার্জের সরকারি তালিকা — কার্ডের বার্ষিক ফি, মার্কআপ, ATM ফি ইত্যাদি। কয়েক মাস পরপর বদলায়। আমরা এগুলো নিজে পড়ে কার্ডের নিয়ম বসাই।'],
          en: ["A bank's official list of fees and charges — card annual fees, markups, ATM fees and so on. It changes every few months. We read these ourselves to set each card's rules."],
        },
      },
      {
        id: 'stale',
        term: { bn: 'পুরনো রেট', en: 'Old rate' },
        body: {
          bn: ['রেট শিটের তারিখ কয়েক দিনের বেশি পুরনো হলে আমরা "পুরনো" লিখে দিই। হয়তো ব্যাংক নতুন রেট দিয়েছে, আমরা এখনো পাইনি। পুরনো রেটের হিসাব তুলনায় "সবচেয়ে কম" হতে পারে না।'],
          en: ['If a rate sheet is more than a few days old we mark it "old". The bank may have published a new one we haven\'t picked up yet. An estimate with an old rate can\'t be the "lowest" in a comparison.'],
        },
      },
      {
        id: 'unsupported',
        term: { bn: 'হিসাব নেই', en: 'Not calculated' },
        body: {
          bn: ['কোনো কার্ডে কোন রেট বা ফি লাগে, তার পাকা তথ্য না পেলে আমরা অঙ্ক দেখাই না। আন্দাজে ভুল অঙ্ক দেখানোর চেয়ে "জানি না" বলা ভালো। নিজের জানা রেট দিয়ে অবশ্য হিসাব করতে পারেন।'],
          en: ["When we can't find firm information on which rate or fees a card uses, we don't show a figure. Saying \"we don't know\" beats a wrong guess. You can still calculate with a rate you know."],
        },
      },
    ],
  },
];

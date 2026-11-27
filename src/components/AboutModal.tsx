'use client';

import React from 'react';
import { useTimelineStore } from '@/store/useTimelineStore';
import { useLocale } from '@/lib/locale-context';
import { X, BookOpen, Scale, FileText, CheckCircle2 } from 'lucide-react';

export const AboutModal: React.FC = () => {
  const { isAboutOpen, setIsAboutOpen } = useTimelineStore();
  const locale = useLocale();
  const isBn = locale === 'bn';

  if (!isAboutOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 dark:bg-black/70 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={() => setIsAboutOpen(false)}
    >
      <div
        className="w-full max-w-xl bg-paper dark:bg-archival-surface border-2 border-archival-strong dark:border-archival-border shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150 select-text"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-archival dark:border-archival-border pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-terracotta" />
            <h3
              className={`text-lg text-ink dark:text-archival-bone font-semibold ${
                isBn ? 'font-bn-head font-normal' : 'font-mono uppercase tracking-wider text-sm'
              }`}
            >
              {isBn ? 'প্রত্নক্রম পরিচিতি ও নীতি' : 'About the Register'}
            </h3>
          </div>
          <button
            onClick={() => setIsAboutOpen(false)}
            className="p-1 border border-archival dark:border-archival-border hover:bg-ink hover:text-paper dark:hover:bg-archival-surfaceHover dark:hover:text-archival-bone text-ink/70 dark:text-archival-pencil transition-colors"
            title={isBn ? 'বন্ধ করুন' : 'Close'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Core Subtitle Statement (Migrated from Masthead) */}
        <div className="mt-5 p-4 border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-base">
          <p
            className={`text-base leading-relaxed text-ink/90 dark:text-archival-bone ${
              isBn ? 'font-bn-text' : 'font-academic italic'
            }`}
          >
            {isBn ? (
              <span>
                &ldquo;সরকারি গেজেট, আইনসভা কার্যবিবরণী, শিলালিপি, মুদ্রা ও প্রত্নতাত্ত্বিক
                মৃত্তিকাস্তরের তথ্যের ভিত্তিতে সংকলিত নিরপেক্ষ ঐতিহাসিক কালপঞ্জি।&rdquo;
              </span>
            ) : (
              <span>
                &ldquo;An unembellished chronological register drawn strictly from official
                gazettes, parliamentary Hansards, epigraphic inscriptions, and verified
                strata.&rdquo;
              </span>
            )}
          </p>
        </div>

        {/* Editorial Standards */}
        <div className="mt-6 space-y-4">
          <h4
            className={`text-xs uppercase tracking-wider text-terracotta font-semibold ${
              isBn ? 'font-bn-text' : 'font-mono'
            }`}
          >
            {isBn ? 'ঐতিহাসিক ও প্রাতিষ্ঠানিক মানদণ্ড' : 'Historiographical Standards'}
          </h4>

          <div className="space-y-3 text-xs text-ink/80 dark:text-archival-bone/80">
            <div className="flex items-start gap-2.5">
              <Scale className="w-4 h-4 text-ink/50 dark:text-archival-pencil shrink-0 mt-0.5" />
              <div>
                <strong className="text-ink dark:text-archival-bone font-semibold">
                  {isBn ? 'নিরপেক্ষ প্রাতিষ্ঠানিক ভাষা:' : 'Anti-Editorial Stance:'}
                </strong>{' '}
                <span className={isBn ? 'font-bn-text' : 'font-academic'}>
                  {isBn
                    ? 'কোনো রাজনৈতিক বা জাতীয়তাবাদী বিশেষণ ব্যতীত কেবল প্রাতিষ্ঠানিক কার্যবিবরণী, আইন ও তারিখ নথিভুক্ত।'
                    : 'Free of emotional or partisan rhetoric. Records document administrative decisions, statutory outcomes, dates, and names.'}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-ink/50 dark:text-archival-pencil shrink-0 mt-0.5" />
              <div>
                <strong className="text-ink dark:text-archival-bone font-semibold">
                  {isBn ? 'দিনের সূক্ষ্মতায় ক্যালেন্ডার তারিখ:' : 'Granular Calendar Precision:'}
                </strong>{' '}
                <span className={isBn ? 'font-bn-text' : 'font-academic'}>
                  {isBn
                    ? 'আধুনিক যুগের প্রতিটি ঐতিহাসিক ঘটনা নির্দিষ্ট দিন-মাস-সাল (YYYY-MM-DD) সহ গেজেট অনুসারে লিপিবদ্ধ।'
                    : 'Modern milestones resolve to exact calendar dates rather than generic epochal summaries.'}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <FileText className="w-4 h-4 text-ink/50 dark:text-archival-pencil shrink-0 mt-0.5" />
              <div>
                <strong className="text-ink dark:text-archival-bone font-semibold">
                  {isBn ? 'বিতর্কিত পরিসংখ্যানে বহু-উৎস নীতি:' : 'Multi-Perspective Disputed Data:'}
                </strong>{' '}
                <span className={isBn ? 'font-bn-text' : 'font-academic'}>
                  {isBn
                    ? 'যেসব তথ্যে বিতর্ক রয়েছে, সেখানে সরকারি খতিয়ান, স্বাধীন কমিশন ও ঐতিহাসিক অনুমানের তুলনামূলক ছক প্রদর্শিত।'
                    : 'Contentious metrics (e.g. 1971 casualties, partition demographics) present competing estimates side by side.'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer / Dismiss */}
        <div className="mt-7 pt-4 border-t border-archival dark:border-archival-border flex items-center justify-between text-xs">
          <span className="font-mono text-ink/50 dark:text-archival-pencil text-[11px]">
            {isBn ? 'মোট ৪৬টি প্রাতিষ্ঠানিক রেকর্ড' : '46 Cataloged Records'}
          </span>
          <button
            onClick={() => setIsAboutOpen(false)}
            className="px-4 py-1.5 bg-ink dark:bg-archival-bone text-paper dark:text-archival-base text-xs hover:bg-terracotta dark:hover:bg-terracotta transition-colors font-mono"
          >
            {isBn ? 'বন্ধ করুন' : 'Dismiss'}
          </button>
        </div>
      </div>
    </div>
  );
};

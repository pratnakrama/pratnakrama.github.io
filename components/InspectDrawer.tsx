'use client';

import React from 'react';
import { useTimelineStore } from '@/store/useTimelineStore';
import { TIMELINE_EVENTS } from '@/data/timeline-events';
import { CATEGORY_CONFIG } from './Masthead';
import {
  X,
  FileBadge,
  Share2,
  Check,
  Scale,
  Compass,
  ShieldAlert,
  Users,
  FileText,
  HelpCircle,
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  epigraphy: <Compass className="w-3.5 h-3.5 text-terracotta" />,
  legislation: <Scale className="w-3.5 h-3.5 text-terracotta" />,
  conflict: <ShieldAlert className="w-3.5 h-3.5 text-terracotta" />,
  demography_disaster: <Users className="w-3.5 h-3.5 text-terracotta" />,
  treaty_border: <FileText className="w-3.5 h-3.5 text-terracotta" />,
};

export const InspectDrawer: React.FC = () => {
  const { inspectItemId, setInspectItemId, locale } = useTimelineStore();
  const [copied, setCopied] = React.useState(false);

  if (!inspectItemId) return null;

  const item = TIMELINE_EVENTS.find((e) => e.id === inspectItemId);
  if (!item) return null;

  const isBn = locale === 'bn';
  const headline = isBn ? item.data.bn.headline : item.data.en.headline;
  const record = isBn ? item.data.bn.record : item.data.en.record;
  const primarySourceRef = isBn
    ? item.data.bn.primarySourceRef
    : item.data.en.primarySourceRef;
  const dateDisplay = isBn ? item.date.displayBn : item.date.displayEn;

  const categoryObj = CATEGORY_CONFIG.find((c) => c.id === item.category);
  const categoryLabel = isBn ? categoryObj?.bn : categoryObj?.en;
  const disputed = isBn ? item.disputedStats?.bn : item.disputedStats?.en;

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/#event-${item.id}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-stretch justify-center sm:justify-end bg-ink/60 dark:bg-black/75 animate-in fade-in duration-200"
      onClick={() => setInspectItemId(null)}
    >
      {/* Off-Canvas Drawer (Desktop) & Full-width Bottom Sheet (Mobile) */}
      <div
        className="w-full sm:w-[480px] max-h-[85vh] sm:max-h-full h-auto sm:h-full rounded-t-xl sm:rounded-none border-t-2 sm:border-t-0 sm:border-l-2 border-archival-strong dark:border-archival-border bg-paper dark:bg-archival-surface overflow-y-auto p-4 sm:p-7 shadow-2xl flex flex-col justify-between animate-in slide-in-from-bottom sm:slide-in-from-right duration-250 select-text"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Mobile Bottom Sheet Handle */}
          <div className="sm:hidden w-10 h-1 bg-ink/20 dark:bg-archival-borderLight rounded-full mx-auto mb-3 shrink-0 pointer-events-none" />

          {/* Drawer Header Stamp */}
          <div className="flex items-center justify-between border-b border-archival dark:border-archival-border pb-3">
            <div className="text-xs text-ink/60 dark:text-archival-pencil flex items-center gap-2">
              <FileBadge className="w-4 h-4 text-terracotta" />
              <span
                className={
                  isBn
                    ? 'font-bn-text text-sm'
                    : 'font-mono uppercase tracking-widest text-[11px]'
                }
              >
                {isBn
                  ? 'মহাফেজখানা খতিয়ান রেকর্ড'
                  : 'ARCHIVAL DOSSIER & RECORD'}
              </span>
            </div>
            <button
              onClick={() => setInspectItemId(null)}
              className="p-1 border border-archival dark:border-archival-border hover:bg-ink hover:text-paper dark:hover:bg-archival-surfaceHover dark:hover:text-archival-bone text-ink/70 dark:text-archival-pencil transition-colors"
              title={isBn ? 'বন্ধ করুন' : 'Close'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Accession ID & Date */}
          <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink/70 dark:text-archival-pencil">
            <div className="font-mono">
              <span className="text-ink/40 dark:text-archival-pencil/60 uppercase text-[10px]">
                INDEX:
              </span>{' '}
              <span className="font-bold text-ink dark:text-archival-bone">
                {item.id}
              </span>
            </div>
            <div
              className={`bg-paper-tint dark:bg-archival-base border border-archival dark:border-archival-border px-2 py-0.5 text-ink dark:text-archival-bone font-bold ${
                isBn ? 'font-bn-text' : 'font-mono'
              }`}
            >
              {dateDisplay}
            </div>
          </div>

          {/* Category Pill */}
          <div className="mt-2.5 flex items-center gap-1.5 text-xs text-terracotta font-medium">
            {CATEGORY_ICONS[item.category]}
            <span
              className={
                isBn
                  ? 'font-bn-text'
                  : 'font-mono uppercase tracking-wider text-[11px]'
              }
            >
              {categoryLabel}
            </span>
          </div>

          {/* Headline */}
          <h2
            className={`mt-3 text-xl sm:text-2xl text-ink dark:text-archival-bone font-normal leading-snug break-words ${
              isBn ? 'font-bn-head' : 'font-headline'
            }`}
          >
            {headline}
          </h2>

          {/* Factual Record */}
          <div className="mt-4 sm:mt-5 border-t border-archival dark:border-archival-border pt-3 sm:pt-4">
            <h4
              className={`text-xs text-terracotta font-medium mb-1.5 ${
                isBn ? 'font-bn-text' : 'font-mono uppercase tracking-widest text-[10px]'
              }`}
            >
              {isBn
                ? 'প্রাতিষ্ঠানিক রেকর্ড বিবরণ'
                : 'Official Administrative Record'}
            </h4>
            <p
              className={`text-xs sm:text-sm text-ink/90 dark:text-archival-bone leading-relaxed break-words ${
                isBn ? 'font-bn-text' : 'font-academic'
              }`}
            >
              {record}
            </p>
          </div>

          {/* Multi-Perspective Disputed Statistics (if applicable) */}
          {disputed && (
            <div className="mt-4 sm:mt-5 p-3 bg-paper-tint dark:bg-archival-base border-l-2 border-terracotta">
              <div className="flex items-center gap-1 text-terracotta font-medium text-xs mb-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                <span
                  className={
                    isBn ? 'font-bn-text' : 'font-mono uppercase text-[10px]'
                  }
                >
                  {disputed.metric}
                </span>
              </div>
              <div className="space-y-1.5 mt-1.5">
                {disputed.claims.map((claim, idx) => (
                  <div
                    key={idx}
                    className="p-1.5 border border-archival dark:border-archival-border bg-paper dark:bg-archival-surfaceHover text-xs"
                  >
                    <span
                      className={`text-[10px] text-ink/60 dark:text-archival-pencil font-medium ${
                        isBn ? 'font-bn-text' : 'font-mono'
                      }`}
                    >
                      {claim.source}:
                    </span>{' '}
                    <span
                      className={`text-xs font-bold text-ink dark:text-archival-bone ${
                        isBn ? 'font-bn-text' : 'font-academic'
                      }`}
                    >
                      {claim.figure}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Primary Source Reference */}
          <div className="mt-4 sm:mt-5 border border-archival dark:border-archival-border p-3 bg-paper-tint/50 dark:bg-archival-base">
            <div
              className={`text-xs text-ink/60 dark:text-archival-pencil mb-1 font-medium ${
                isBn ? 'font-bn-text' : 'font-mono uppercase tracking-widest text-[10px]'
              }`}
            >
              {isBn
                ? 'আইনগত ও প্রাতিষ্ঠানিক তথ্যসূত্র'
                : 'Official Citation & Gazette Source'}
            </div>
            <div
              className={`text-xs text-ink dark:text-archival-bone font-medium break-words ${
                isBn ? 'font-bn-text' : 'font-academic italic'
              }`}
            >
              {primarySourceRef}
            </div>
          </div>
        </div>

        {/* Drawer Footer Actions */}
        <div className="mt-5 sm:mt-6 pt-3 border-t border-archival dark:border-archival-border flex items-center justify-between text-xs gap-2">
          <button
            onClick={handleCopyLink}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 border border-archival dark:border-archival-border hover:bg-paper-tint dark:hover:bg-archival-surfaceHover transition-colors text-ink dark:text-archival-bone ${
              isBn ? 'font-bn-text' : 'font-academic'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-700 dark:text-green-500" />
                <span>{isBn ? 'কপি হয়েছে!' : 'Link Copied!'}</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-ink/60 dark:text-archival-pencil" />
                <span>{isBn ? 'রেকর্ড লিংক কপি' : 'Copy Permastring'}</span>
              </>
            )}
          </button>

          <button
            onClick={() => setInspectItemId(null)}
            className={`px-4 py-1.5 bg-ink dark:bg-archival-bone text-paper dark:text-archival-base hover:bg-terracotta dark:hover:bg-terracotta transition-colors font-semibold ${
              isBn ? 'font-bn-text' : 'font-academic'
            }`}
          >
            {isBn ? 'বন্ধ করুন' : 'Dismiss'}
          </button>
        </div>
      </div>
    </div>
  );
};

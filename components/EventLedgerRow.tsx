'use client';

import React from 'react';
import { TimelineEntry } from '@/types/timeline';
import { useTimelineStore } from '@/store/useTimelineStore';
import { ArrowUpRight, HelpCircle } from 'lucide-react';

interface EventLedgerRowProps {
  item: TimelineEntry;
  isExpanded: boolean;
  onToggle: () => void;
}

const CATEGORY_COMPACT_LABELS: Record<TimelineEntry['category'], { en: string; bn: string }> = {
  epigraphy: { en: 'EPIGRAPHY', bn: 'লিপি ও মুদ্রা' },
  legislation: { en: 'LEGISLATION', bn: 'আইন ও প্রজ্ঞাপন' },
  conflict: { en: 'CONFLICT', bn: 'সামরিক পদক্ষেপ' },
  demography_disaster: { en: 'DISASTER', bn: 'জনমিতি/দুর্যোগ' },
  treaty_border: { en: 'BOUNDARY', bn: 'চুক্তি ও সীমানা' },
};

export const EventLedgerRow: React.FC<EventLedgerRowProps> = ({
  item,
  isExpanded,
  onToggle,
}) => {
  const { locale, setInspectItemId } = useTimelineStore();
  const isBn = locale === 'bn';

  const headline = isBn ? item.data.bn.headline : item.data.en.headline;
  const record = isBn ? item.data.bn.record : item.data.en.record;
  const primarySourceRef = isBn
    ? item.data.bn.primarySourceRef
    : item.data.en.primarySourceRef;
  const dateDisplay = isBn ? item.date.displayBn : item.date.displayEn;

  const categoryLabel = isBn
    ? CATEGORY_COMPACT_LABELS[item.category]?.bn
    : CATEGORY_COMPACT_LABELS[item.category]?.en;

  const disputed = isBn ? item.disputedStats?.bn : item.disputedStats?.en;

  // Row click handler: allow text copying without unintended toggling
  const handleRowClick = (e: React.MouseEvent) => {
    // If user is selecting text, do NOT toggle
    const selection = window.getSelection();
    if (selection && selection.toString().trim().length > 0) {
      return;
    }
    // If clicking an interactive control (button, link, input), do NOT toggle
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, select')) {
      return;
    }
    onToggle();
  };

  return (
    <div
      onClick={handleRowClick}
      className={`border-b border-archival dark:border-archival-border transition-colors cursor-default select-text group ${
        isExpanded
          ? 'bg-paper-tint/60 dark:bg-archival-surface'
          : 'bg-paper dark:bg-archival-base hover:bg-paper-tint/40 dark:hover:bg-archival-surfaceHover'
      }`}
    >
      {/* ================= TIER 1: COMPACT SINGLE-LINE ROW ================= */}
      <div className="flex items-center px-3 sm:px-4 py-2 min-h-[40px] text-xs gap-2 sm:gap-3">
        {/* Column 1 (Fixed ~120px): Formatted Date (Strictly Purno Serif in Bengali, Monospace in English) */}
        <div
          className={`w-[105px] sm:w-[125px] shrink-0 text-[11px] sm:text-xs text-ink/80 dark:text-archival-pencil tracking-tight select-text cursor-text ${
            isBn ? 'font-bn-text font-medium text-ink/90 dark:text-archival-bone' : 'font-mono'
          }`}
        >
          {dateDisplay}
        </div>

        {/* Column 2 (Fixed ~130px): Small Muted Category Pill */}
        <div className="w-[100px] sm:w-[130px] shrink-0 hidden xs:block select-none">
          <span
            className={`inline-block px-1.5 py-0.5 text-[9px] sm:text-[10px] tracking-wider uppercase border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface text-ink/70 dark:text-archival-pencil truncate max-w-full ${
              isBn ? 'font-bn-text' : 'font-mono'
            }`}
          >
            {categoryLabel}
          </span>
        </div>

        {/* Column 3 (Flexible): Factual Headline (Typewriter DirtY in English, Purno Bold in Bengali timeline view) */}
        <div className="flex-1 min-w-0 pr-2">
          <span
            className={`text-xs sm:text-[13px] text-ink dark:text-archival-bone block select-text cursor-text ${
              isExpanded ? '' : 'truncate'
            } ${
              isBn
                ? isExpanded
                  ? 'font-bn-head font-normal'
                  : 'font-bn-text font-bold'
                : 'font-typewriter font-normal tracking-wide'
            }`}
          >
            {headline}
          </span>
        </div>

        {/* Column 4 (Fixed ~40px): Dedicated Subtle + / − Toggle Button */}
        <div className="w-8 sm:w-10 shrink-0 flex justify-center items-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className="w-7 h-7 flex items-center justify-center font-mono text-sm text-ink/40 dark:text-archival-pencil hover:text-ink dark:hover:text-archival-bone font-bold cursor-pointer select-none transition-colors"
            title={
              isExpanded
                ? isBn
                  ? 'সংক্ষেপ করুন'
                  : 'Collapse'
                : isBn
                ? 'বিস্তার করুন'
                : 'Expand'
            }
            aria-expanded={isExpanded}
          >
            {isExpanded ? '−' : '+'}
          </button>
        </div>
      </div>

      {/* ================= TIER 2: INLINE ACCORDION EXPANSION ================= */}
      {isExpanded && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="px-3 sm:px-4 pb-4 pt-1 border-t border-archival/40 dark:border-archival-border bg-paper-tint/80 dark:bg-archival-surface text-xs sm:text-[13px] animate-in fade-in duration-150 select-text"
        >
          {/* Factual Record */}
          <div className="pl-0 sm:pl-[125px] pr-2">
            <p
              className={`text-ink/90 dark:text-archival-bone leading-relaxed select-text cursor-text ${
                isBn ? 'font-bn-text' : 'font-academic'
              }`}
            >
              {record}
            </p>

            {/* Disputed Stats Table (if applicable) */}
            {disputed && (
              <div className="mt-2.5 p-2 border border-archival dark:border-archival-border bg-paper dark:bg-archival-surfaceHover text-xs select-text">
                <div className="flex items-center gap-1 text-terracotta font-medium mb-1 select-none">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span
                    className={
                      isBn ? 'font-bn-text' : 'font-mono uppercase text-[10px]'
                    }
                  >
                    {disputed.metric}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-1">
                  {disputed.claims.map((claim, idx) => (
                    <div
                      key={idx}
                      className="text-[11px] text-ink/75 dark:text-archival-bone select-text cursor-text"
                    >
                      <span className="font-mono text-ink/50 dark:text-archival-pencil">
                        {claim.source}:
                      </span>{' '}
                      <span className="font-semibold text-ink dark:text-archival-bone">
                        {claim.figure}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Primary Source Ref & Tier 3 Off-Canvas Drawer Trigger */}
            <div className="mt-3 pt-2 border-t border-archival/60 dark:border-archival-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1.5 overflow-hidden text-ink/65 dark:text-archival-pencil select-text cursor-text">
                <span
                  className={`text-[10px] uppercase font-mono text-ink/40 dark:text-archival-pencil/70 shrink-0 select-none ${
                    isBn ? 'font-bn-text' : ''
                  }`}
                >
                  {isBn ? 'প্রাতিষ্ঠানিক খতিয়ান:' : 'PRIMARY REF:'}
                </span>
                <span
                  className={`truncate select-text cursor-text ${
                    isBn ? 'font-bn-text' : 'font-academic italic'
                  }`}
                >
                  {primarySourceRef}
                </span>
              </div>

              {/* TIER 3 TRIGGER BUTTON */}
              <button
                type="button"
                onClick={() => setInspectItemId(item.id)}
                className={`inline-flex items-center gap-1 text-terracotta hover:underline font-semibold shrink-0 self-start sm:self-auto cursor-pointer select-none ${
                  isBn ? 'font-bn-text' : 'font-academic'
                }`}
              >
                <span>{isBn ? 'নথি বিবরণ ↗' : 'Examine Full Record ↗'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

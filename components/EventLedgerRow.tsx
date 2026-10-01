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

const DOMAIN_COMPACT_LABELS: Record<string, { en: string; bn: string }> = {
  polity_law: { en: 'POLITY & LAW', bn: 'রাষ্ট্র ও আইন' },
  conflict_society: { en: 'CONFLICT', bn: 'সংঘাত ও সমাজ' },
  economy_infrastructure: { en: 'ECONOMY', bn: 'অর্থনীতি' },
  ecology_health: { en: 'ECOLOGY', bn: 'পরিবেশ' },
  culture_thought: { en: 'CULTURE', bn: 'সংস্কৃতি' },
  // Compatibility fallback
  epigraphy: { en: 'CULTURE', bn: 'সংস্কৃতি' },
  legislation: { en: 'POLITY & LAW', bn: 'রাষ্ট্র ও আইন' },
  conflict: { en: 'CONFLICT', bn: 'সংঘাত ও সমাজ' },
  demography_disaster: { en: 'ECOLOGY', bn: 'পরিবেশ' },
  treaty_border: { en: 'POLITY & LAW', bn: 'রাষ্ট্র ও আইন' },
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

  const domainKey = item.domain || item.category || 'polity_law';
  const domainLabel = isBn
    ? DOMAIN_COMPACT_LABELS[domainKey]?.bn || domainKey
    : DOMAIN_COMPACT_LABELS[domainKey]?.en || domainKey;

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
      className={`h-auto min-h-fit w-full border-b border-archival dark:border-archival-border transition-colors cursor-default select-text group ${
        isExpanded
          ? 'bg-paper-tint/60 dark:bg-archival-surface'
          : 'bg-paper dark:bg-archival-base hover:bg-paper-tint/40 dark:hover:bg-archival-surfaceHover'
      }`}
    >
      {/* ================= 1. DESKTOP ROW (md:flex, tabular layout) ================= */}
      <div className="hidden md:flex items-center px-4 py-2.5 h-auto min-h-fit text-xs gap-3 w-full">
        {/* Col 1 (Fixed ~140-160px): Formatted Date */}
        <div
          className={`w-[130px] lg:w-[150px] shrink-0 text-xs text-ink/80 dark:text-archival-pencil tracking-tight select-text cursor-text ${
            isBn ? 'font-bn-text font-medium text-ink/90 dark:text-archival-bone' : 'font-mono'
          }`}
        >
          {dateDisplay}
        </div>

        {/* Col 2 (Fixed ~120px): Category Tag */}
        <div className="w-[110px] lg:w-[130px] shrink-0 select-none">
          <span
            className={`inline-block px-1.5 py-0.5 text-[9px] lg:text-[10px] tracking-wider uppercase border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface text-ink/70 dark:text-archival-pencil truncate max-w-full ${
              isBn ? 'font-bn-text' : 'font-mono'
            }`}
          >
            {domainLabel}
          </span>
        </div>

        {/* Col 3 (Flexible): Headline */}
        <div className="flex-1 min-w-0 pr-2">
          <span
            className={`text-[13px] text-ink dark:text-archival-bone block select-text cursor-text ${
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

        {/* Col 4 (Fixed 40px): Dedicated Expand Toggle */}
        <div className="w-10 shrink-0 flex justify-center items-center">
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

      {/* ================= 2. MOBILE STACKED BLOCK (md:hidden, touch-optimized) ================= */}
      <div className="md:hidden relative p-3 h-auto min-h-fit text-xs w-full">
        {/* Pinned Top-Right Accessible 44x44px Tap Target */}
        <div className="absolute top-1 right-1 z-10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className="w-11 h-11 flex items-center justify-center font-mono text-base font-bold text-ink/40 dark:text-archival-pencil hover:text-ink dark:hover:text-archival-bone active:scale-95 transition-all select-none"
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

        {/* Top Mini-Line: Date Stamp + Inline Category Tag */}
        <div className="flex items-center gap-2 pr-11 mb-1.5 flex-wrap">
          <span
            className={`text-xs text-ink/75 dark:text-archival-pencil select-text cursor-text shrink-0 ${
              isBn ? 'font-bn-text font-medium' : 'font-mono'
            }`}
          >
            {dateDisplay}
          </span>
          <span
            className={`inline-block px-1.5 py-0.5 text-[9px] uppercase tracking-wider border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface text-ink/65 dark:text-archival-pencil select-none shrink-0 ${
              isBn ? 'font-bn-text' : 'font-mono'
            }`}
          >
            {domainLabel}
          </span>
        </div>

        {/* Headline: Full text wrap without clipping (breathes across 1-2 lines) */}
        <div className="pr-11">
          <span
            className={`text-[13px] leading-snug text-ink dark:text-archival-bone block select-text cursor-text break-words ${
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
      </div>

      {/* ================= TIER 2: INLINE ACCORDION EXPANSION ================= */}
      {isExpanded && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="h-auto min-h-fit p-3 sm:px-4 sm:pb-4 sm:pt-2.5 border-t border-archival/40 dark:border-archival-border bg-paper-tint/80 dark:bg-archival-surface/50 text-xs sm:text-[13px] animate-in fade-in duration-150 select-text w-full"
        >
          {/* Factual Record */}
          <div className="pl-0 md:pl-[130px] lg:pl-[150px] pr-1">
            <p
              className={`text-ink/90 dark:text-archival-bone leading-relaxed select-text cursor-text break-words ${
                isBn ? 'font-bn-text' : 'font-academic'
              }`}
            >
              {record}
            </p>

            {/* Disputed Stats Table (if applicable) */}
            {disputed && (
              <div className="mt-2.5 p-2.5 border border-archival dark:border-archival-border bg-paper dark:bg-archival-surfaceHover text-xs select-text">
                <div className="flex items-center gap-1 text-terracotta font-medium mb-1.5 select-none">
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
                      className="text-[11px] text-ink/75 dark:text-archival-bone select-text cursor-text break-words"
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

            {/* Primary Source Ref & Tier 3 Off-Canvas/Bottom Sheet Trigger */}
            <div className="mt-3 pt-2.5 border-t border-archival/60 dark:border-archival-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-1.5 text-ink/65 dark:text-archival-pencil select-text cursor-text break-words">
                <span
                  className={`text-[10px] uppercase font-mono text-ink/40 dark:text-archival-pencil/70 shrink-0 select-none ${
                    isBn ? 'font-bn-text' : ''
                  }`}
                >
                  {isBn ? 'প্রাতিষ্ঠানিক খতিয়ান:' : 'PRIMARY REF:'}
                </span>
                <span
                  className={`select-text cursor-text break-words text-[11px] ${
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
                className={`inline-flex items-center gap-1 text-terracotta hover:underline font-semibold shrink-0 self-start sm:self-auto cursor-pointer select-none py-1 sm:py-0 ${
                  isBn ? 'font-bn-text' : 'font-academic'
                }`}
              >
                <span>{isBn ? 'নথি বিবরণ' : 'Examine Full Record'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

'use client';

import React from 'react';
import { TimelineEntry } from '@/types/timeline';
import { useTimelineStore } from '@/store/useTimelineStore';
import { CATEGORY_CONFIG } from './Masthead';
import {
  FileText,
  Scale,
  ShieldAlert,
  Users,
  Compass,
  ArrowUpRight,
  HelpCircle,
} from 'lucide-react';

interface EventNodeProps {
  item: TimelineEntry;
  index: number;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  polity_law: <Scale className="w-3.5 h-3.5" />,
  conflict_society: <ShieldAlert className="w-3.5 h-3.5" />,
  economy_infrastructure: <Compass className="w-3.5 h-3.5" />,
  ecology_health: <Users className="w-3.5 h-3.5" />,
  culture_thought: <FileText className="w-3.5 h-3.5" />,
  // Legacy aliases
  epigraphy: <Compass className="w-3.5 h-3.5" />,
  legislation: <Scale className="w-3.5 h-3.5" />,
  conflict: <ShieldAlert className="w-3.5 h-3.5" />,
  demography_disaster: <Users className="w-3.5 h-3.5" />,
  treaty_border: <FileText className="w-3.5 h-3.5" />,
};

export const EventNode: React.FC<EventNodeProps> = ({ item }) => {
  const { locale, setInspectItemId } = useTimelineStore();
  const isBn = locale === 'bn';

  const headline = isBn ? item.data.bn.headline : item.data.en.headline;
  const record = isBn ? item.data.bn.record : item.data.en.record;
  const primarySourceRef = isBn
    ? item.data.bn.primarySourceRef
    : item.data.en.primarySourceRef;
  const dateDisplay = isBn ? item.date.displayBn : item.date.displayEn;

  const domainKey = item.domain || item.category;
  const categoryObj = CATEGORY_CONFIG.find((c) => c.id === domainKey);
  const categoryLabel = isBn ? categoryObj?.bn : categoryObj?.en;

  const disputed = isBn ? item.disputedStats?.bn : item.disputedStats?.en;

  return (
    <article
      id={`event-${item.id}`}
      className="relative mb-8 sm:mb-10 group transition-all"
    >
      {/* Visual Spine Marker */}
      <div className="absolute -left-3 sm:-left-6 top-5 w-3 h-3 rounded-full border-2 border-paper bg-terracotta group-hover:scale-125 transition-transform z-10" />

      {/* Archival Gazette Entry Card */}
      <div className="bg-paper border border-archival p-4 sm:p-6 shadow-xs hover:border-ink/60 transition-colors">
        {/* Top Header: Date, ISO Stamp, Category Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-archival pb-2.5 text-xs text-ink/70">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 border border-archival bg-paper-tint font-bold text-ink ${
              isBn ? 'font-bn-text' : 'font-mono'
            }`}>
              {dateDisplay}
            </span>
            {item.date.iso && (
              <span className="font-mono text-[11px] text-ink/40 hidden sm:inline">
                [{item.date.iso}]
              </span>
            )}
          </div>

          {/* Category Classification */}
          <div className="flex items-center gap-1.5 text-terracotta text-[11px] font-medium">
            {CATEGORY_ICONS[domainKey]}
            <span className={isBn ? 'font-bn-text' : 'font-mono uppercase tracking-wider'}>
              {categoryLabel}
            </span>
          </div>
        </div>

        {/* Headline: Dry, neutral, max 8 words */}
        <div className="mt-3">
          <h3
            className={`text-xl sm:text-2xl text-ink font-normal leading-snug ${
              isBn ? 'font-bn-head' : 'font-headline'
            }`}
          >
            {headline}
          </h3>

          {/* Record: 2-3 sentences. Factual actions only */}
          <p
            className={`mt-2 text-sm sm:text-[15px] text-ink/90 leading-relaxed ${
              isBn ? 'font-bn-text' : 'font-academic'
            }`}
          >
            {record}
          </p>

          {/* Multi-Perspective Contested Facts / Figures (if any) */}
          {disputed && (
            <div className="mt-3 p-3 bg-paper-tint border-l-2 border-terracotta text-xs">
              <div className="flex items-center gap-1 text-terracotta font-medium mb-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                <span className={isBn ? 'font-bn-text' : 'font-mono uppercase tracking-wider'}>
                  {disputed.metric}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                {disputed.claims.map((claim, idx) => (
                  <div
                    key={idx}
                    className="p-1.5 border border-archival bg-paper"
                  >
                    <div className={`text-[10px] text-ink/50 ${isBn ? 'font-bn-text' : 'font-mono'}`}>
                      {claim.source}:
                    </div>
                    <div className={`text-xs font-semibold text-ink mt-0.5 ${isBn ? 'font-bn-text' : 'font-academic'}`}>
                      {claim.figure}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Primary Source Reference Bar */}
          <div className="mt-3.5 pt-2.5 border-t border-archival/70 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-ink/70 gap-2">
            <div className="flex items-center gap-1.5 overflow-hidden">
              <span className={`text-[10px] uppercase text-ink/40 shrink-0 ${isBn ? 'font-bn-text' : 'font-mono'}`}>
                {isBn ? 'প্রাতিষ্ঠানিক উৎস:' : 'Primary Ref:'}
              </span>
              <span className={`truncate text-ink/80 text-[11px] ${isBn ? 'font-bn-text' : 'font-academic italic'}`}>
                {primarySourceRef}
              </span>
            </div>

            <button
              onClick={() => setInspectItemId(item.id)}
              className={`inline-flex items-center gap-1 text-terracotta hover:underline font-semibold shrink-0 self-start sm:self-auto ${
                isBn ? 'font-bn-text' : 'font-academic'
              }`}
            >
              <span>{isBn ? 'নথি বিবরণ' : 'Examine Record'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

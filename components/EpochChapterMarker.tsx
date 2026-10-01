'use client';

import React from 'react';
import { EpochBand } from '@/types/timeline';
import { useTimelineStore } from '@/store/useTimelineStore';
import { toBengaliNumerals } from '@/lib/date-format';

interface EpochChapterMarkerProps {
  epoch: EpochBand;
  chapterNumber: number;
}

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

export const EpochChapterMarker: React.FC<EpochChapterMarkerProps> = ({
  epoch,
  chapterNumber,
}) => {
  const { locale } = useTimelineStore();
  const isBn = locale === 'bn';

  const title = isBn ? epoch.title.bn : epoch.title.en;
  const period = isBn ? epoch.periodDisplay.bn : epoch.periodDisplay.en;
  const strataMarker = isBn
    ? epoch.archaeologicalMarker.bn
    : epoch.archaeologicalMarker.en;

  const roman = ROMAN_NUMERALS[chapterNumber - 1] || String(chapterNumber);

  return (
    <div
      id={`epoch-${epoch.slug}`}
      className="h-auto min-h-fit w-full bg-paper-aged dark:bg-archival-surface border-y border-archival dark:border-archival-border px-3 sm:px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 text-ink dark:text-archival-bone select-text cursor-default transition-colors duration-200"
    >
      {/* Epoch Title & Number */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <span className="w-1.5 h-4 bg-terracotta shrink-0" />
        <span
          className={`text-[10px] sm:text-xs uppercase tracking-wider text-ink/60 dark:text-archival-pencil shrink-0 ${
            isBn ? 'font-bn-text font-bold' : 'font-mono'
          }`}
        >
          {isBn ? `পর্ব ${toBengaliNumerals(chapterNumber)}` : `EPOCH ${roman}`}
        </span>
        <span className="text-ink/30 dark:text-archival-borderLight shrink-0">•</span>
        <h2
          className={`break-words leading-relaxed ${
            isBn
              ? 'font-bn-head italic font-normal text-xs sm:text-sm'
              : 'font-academic italic font-normal text-sm sm:text-base'
          }`}
        >
          {title}
        </h2>
      </div>

      {/* Epoch Strata Marker & Period Date Range - Full wrapping allowed, no truncate or overflow-hidden */}
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 text-xs text-ink/75 dark:text-archival-pencil break-words leading-relaxed pl-3.5 sm:pl-0">
        <span
          className={`text-[10px] sm:text-xs text-terracotta font-medium break-words leading-relaxed ${
            isBn ? 'font-bn-text' : 'font-mono'
          }`}
        >
          {strataMarker}
        </span>
        <span
          className={`px-1.5 py-0.5 border border-archival dark:border-archival-border bg-paper dark:bg-archival-base text-[10px] sm:text-[11px] text-ink/75 dark:text-archival-pencil shrink-0 ${
            isBn ? 'font-bn-text' : 'font-mono'
          }`}
        >
          {period}
        </span>
      </div>
    </div>
  );
};

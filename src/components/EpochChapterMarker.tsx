import React from 'react';
import { type EpochBand } from '@/types/timeline';
import { useLocale } from '@/lib/locale-context';
import { toBengaliNumerals } from '@/lib/date-format';

interface EpochChapterMarkerProps {
  epoch: EpochBand;
  chapterNumber: number;
}

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

/** Epoch heading in the ledger: numeral, title, period, and the evidence base as a quiet note. */
export const EpochChapterMarker: React.FC<EpochChapterMarkerProps> = ({ epoch, chapterNumber }) => {
  const locale = useLocale();
  const isBn = locale === 'bn';
  const title = isBn ? epoch.title.bn : epoch.title.en;
  const period = isBn ? epoch.periodDisplay.bn : epoch.periodDisplay.en;
  const evidence = isBn ? epoch.archaeologicalMarker.bn : epoch.archaeologicalMarker.en;
  const numeral = isBn ? toBengaliNumerals(chapterNumber) : ROMAN_NUMERALS[chapterNumber - 1] || String(chapterNumber);

  return (
    <div
      id={`epoch-${epoch.slug}`}
      className="w-full px-4 sm:px-6 pt-6 pb-3 border-b border-archival dark:border-archival-border bg-paper-tint/60 dark:bg-archival-surface/60"
    >
      <div className="flex items-baseline gap-3 flex-wrap">
        <span className="font-mono text-xs text-terracotta" aria-hidden="true">
          {numeral}
        </span>
        <h2
          className={`text-[22px] leading-tight text-ink dark:text-archival-bone ${
            isBn ? 'font-bn-head' : 'font-headline'
          }`}
        >
          {title}
        </h2>
        <span className={`text-sm text-ink/65 dark:text-archival-pencil ${isBn ? 'font-bn-text' : 'font-mono'}`}>
          {period}
        </span>
      </div>
      <p
        className={`mt-1 text-[13px] leading-snug text-ink/65 dark:text-archival-pencil ${
          isBn ? 'font-bn-text' : 'font-academic italic'
        }`}
      >
        {evidence}
      </p>
    </div>
  );
};

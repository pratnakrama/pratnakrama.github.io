import React from 'react';
import { type TimelineEntry } from '@/types/timeline';
import { DOMAIN_SHORT_LABELS, MACRO_DOMAINS } from '@/data/timeline-events';
import { useTimelineStore } from '@/store/useTimelineStore';
import { useLocale } from '@/lib/locale-context';
import { ArrowUpRight } from 'lucide-react';

interface EventLedgerRowProps {
  item: TimelineEntry;
  isExpanded: boolean;
  onToggle: () => void;
}

/** One ledger row: date, domain and headline; expands in place to the record. */
export const EventLedgerRow: React.FC<EventLedgerRowProps> = ({ item, isExpanded, onToggle }) => {
  const { setInspectItemId } = useTimelineStore();
  const locale = useLocale();
  const isBn = locale === 'bn';
  const lang = isBn ? 'bn' : 'en';

  const headline = item.data[lang].headline;
  const record = item.data[lang].record;
  const sourceLine = item.data[lang].primarySourceRef;
  const dateDisplay = isBn ? item.date.displayBn : item.date.displayEn;
  // Full domain name in sentence case; the short all-caps labels read as shouting.
  const domainFull = MACRO_DOMAINS.find((d) => d.id === item.domain);
  const domainLabel = domainFull ? domainFull[lang] : DOMAIN_SHORT_LABELS[item.domain]?.[lang] ?? item.domain;
  const disputed = item.disputedStats?.[lang];

  const text = isBn ? 'font-bn-text' : 'font-academic';
  const meta = isBn ? 'font-bn-text' : 'font-mono';
  const headlineClass = isBn ? 'font-bn-text font-bold' : 'font-record font-semibold';

  // Click anywhere on the row to toggle, unless the reader is selecting text or using a control.
  const handleRowClick = (e: React.MouseEvent) => {
    if (window.getSelection()?.toString().trim()) return;
    if ((e.target as HTMLElement).closest('button, a, input, select')) return;
    onToggle();
  };

  const toggleButton = (extra: string) => (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`w-10 h-10 shrink-0 inline-flex items-center justify-center text-lg leading-none text-ink/65 dark:text-archival-pencil hover:text-terracotta transition-colors ${extra}`}
      aria-expanded={isExpanded}
      aria-label={isExpanded ? (isBn ? 'সংক্ষেপ করুন' : 'Collapse') : isBn ? 'বিস্তার করুন' : 'Expand'}
    >
      <span className={`transition-transform ${isExpanded ? 'rotate-45' : ''}`} aria-hidden="true">
        +
      </span>
    </button>
  );

  return (
    <div
      onClick={handleRowClick}
      className={`w-full border-b border-archival dark:border-archival-border transition-colors cursor-pointer ${
        isExpanded ? 'bg-paper-tint dark:bg-archival-surface' : 'hover:bg-paper-tint/60 dark:hover:bg-archival-surfaceHover'
      }`}
    >
      {/* Desktop: three columns */}
      <div className="hidden md:flex items-center px-6 py-2 gap-4">
        <div className={`w-[150px] lg:w-[170px] shrink-0 text-[13px] text-ink/70 dark:text-archival-pencil ${meta}`}>{dateDisplay}</div>
        <div className={`w-[150px] lg:w-[180px] shrink-0 text-[13px] text-ink/65 dark:text-archival-pencil ${isBn ? 'font-bn-text' : 'font-academic italic'}`}>
          {domainLabel}
        </div>
        <div className={`flex-1 min-w-0 text-[16px] leading-snug text-ink dark:text-archival-bone ${headlineClass} ${isExpanded ? '' : 'truncate'}`}>
          {headline}
        </div>
        {toggleButton('')}
      </div>

      {/* Phone: stacked */}
      <div className="md:hidden flex items-start gap-2 pl-4 pr-1 py-3">
        <div className="flex-1 min-w-0">
          <div className={`text-[13px] text-ink/70 dark:text-archival-pencil ${meta}`}>
            {dateDisplay}
            <span className={`ml-2 ${isBn ? 'font-bn-text' : 'font-academic italic'}`}>· {domainLabel}</span>
          </div>
          <div className={`mt-0.5 text-[17px] leading-snug text-ink dark:text-archival-bone break-words ${headlineClass}`}>{headline}</div>
        </div>
        {toggleButton('-mt-1')}
      </div>

      {isExpanded && (
        <div onClick={(e) => e.stopPropagation()} className="px-4 md:px-6 pb-4 cursor-auto animate-in fade-in duration-150">
          <div className="md:pl-[calc(150px+150px+2rem)] lg:pl-[calc(170px+180px+2rem)] max-w-[60rem]">
            <p className={`text-[16px] leading-relaxed text-ink/90 dark:text-archival-bone ${text}`}>{record}</p>

            {disputed && (
              <div className="mt-3 border-l-2 border-terracotta pl-3">
                <p className={`text-[13px] text-ink/70 dark:text-archival-pencil ${isBn ? 'font-bn-text' : 'font-academic italic'}`}>
                  {disputed.metric}
                </p>
                <ul className="mt-1 space-y-1">
                  {disputed.claims.map((claim, idx) => (
                    <li key={idx} className={`text-[14px] text-ink/85 dark:text-archival-bone ${text}`}>
                      <span className="font-semibold">{claim.figure}</span>
                      <span className="text-ink/65 dark:text-archival-pencil"> · {claim.source}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className={`mt-3 text-[13px] text-ink/65 dark:text-archival-pencil ${isBn ? 'font-bn-text' : 'font-academic italic'}`}>{sourceLine}</p>

            <div className={`mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[14px] ${text}`}>
              <button
                type="button"
                onClick={() => setInspectItemId(item.id)}
                className="inline-flex items-center gap-1 text-terracotta hover:underline font-semibold"
              >
                {isBn ? 'বিস্তারিত দেখুন' : 'Details'}
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <a href={`/${locale}/event/${item.id}/`} className="text-ink/75 dark:text-archival-bone hover:text-terracotta hover:underline">
                {isBn ? 'নথির পাতা' : 'Record page'}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

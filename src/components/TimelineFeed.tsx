import React, { useRef, useEffect, useMemo, useCallback } from 'react';
import { type TimelineEntry, type EpochBand } from '@/types/timeline';
import { useTimelineStore } from '@/store/useTimelineStore';
import { useLocale } from '@/lib/locale-context';
import { EPOCH_BANDS, TIMELINE_EVENTS } from '@/data/timeline-events';
import { EventLedgerRow } from './EventLedgerRow';
import { EpochChapterMarker } from './EpochChapterMarker';
import { SearchX } from 'lucide-react';
import { getEpochForSortKey } from '@/lib/epochs';

export type FeedEntry =
  | { type: 'epoch'; epoch: EpochBand; id: string; sortKey: number; chapterNumber: number }
  | { type: 'event'; event: TimelineEntry; id: string; sortKey: number };

interface TimelineFeedProps {
  onFilteredCountChange?: (count: number) => void;
  scrollTargetEpochId?: string | null;
  onClearScrollTarget?: () => void;
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
}

export const TimelineFeed: React.FC<TimelineFeedProps> = ({
  onFilteredCountChange,
  scrollTargetEpochId,
  onClearScrollTarget,
  scrollContainerRef,
}) => {
  const {
    setActiveEpochId,
    selectedDomain,
    searchQuery,
    expandedRowIds,
    toggleRowExpanded,
    expandAllRows,
    collapseAllRows,
  } = useTimelineStore();
  const locale = useLocale();

  const internalParentRef = useRef<HTMLDivElement>(null);
  const parentRef = scrollContainerRef || internalParentRef;
  const isBn = locale === 'bn';

  const currentDomainFilter = selectedDomain;

  // Filter events based on active domain and search query (indexing headlines AND tags)
  const filteredEvents = useMemo(() => {
    return TIMELINE_EVENTS.filter((item) => {
      if (currentDomainFilter && item.domain !== currentDomainFilter) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const enMatch =
          item.data.en.headline.toLowerCase().includes(q) ||
          item.data.en.record.toLowerCase().includes(q) ||
          item.data.en.primarySourceRef.toLowerCase().includes(q) ||
          item.date.displayEn.toLowerCase().includes(q) ||
          (item.date.iso && item.date.iso.toLowerCase().includes(q));

        const bnMatch =
          item.data.bn.headline.toLowerCase().includes(q) ||
          item.data.bn.record.toLowerCase().includes(q) ||
          item.data.bn.primarySourceRef.toLowerCase().includes(q) ||
          item.date.displayBn.toLowerCase().includes(q) ||
          (item.date.iso && item.date.iso.toLowerCase().includes(q));

        const domainMatch = item.domain.toLowerCase().includes(q);

        const tagMatch =
          Boolean(item.tags && item.tags.some((tag) => tag.toLowerCase().includes(q)));

        if (!enMatch && !bnMatch && !domainMatch && !tagMatch) {
          return false;
        }
      }

      return true;
    });
  }, [currentDomainFilter, searchQuery]);

  useEffect(() => {
    if (onFilteredCountChange) {
      onFilteredCountChange(filteredEvents.length);
    }
  }, [filteredEvents.length, onFilteredCountChange]);

  // Construct combined feed entries: Epoch Chapter Markers + Event Nodes
  const feedEntries = useMemo<FeedEntry[]>(() => {
    const entries: FeedEntry[] = [];

    const eventsByEpoch = new Map<string, TimelineEntry[]>();
    filteredEvents.forEach((ev) => {
      const band = getEpochForSortKey(ev.sortKey);
      if (!band) return;
      const bucket = eventsByEpoch.get(band.id) ?? [];
      bucket.push(ev);
      eventsByEpoch.set(band.id, bucket);
    });

    EPOCH_BANDS.forEach((epoch, epochIndex) => {
      const epochEvents = eventsByEpoch.get(epoch.id) ?? [];

      if (epochEvents.length > 0 || (!currentDomainFilter && !searchQuery.trim())) {
        entries.push({
          type: 'epoch',
          epoch,
          id: `marker-${epoch.id}`,
          sortKey: epoch.startYear,
          chapterNumber: epochIndex + 1,
        });

        epochEvents.forEach((ev) => {
          entries.push({
            type: 'event',
            event: ev,
            id: ev.id,
            sortKey: ev.sortKey,
          });
        });
      }
    });

    return entries;
  }, [filteredEvents, currentDomainFilter, searchQuery]);

  // Height of whichever sticky column header is visible (desktop or mobile).
  const stickyHeaderHeight = (container: HTMLElement) =>
    Array.from(container.querySelectorAll<HTMLElement>('[data-ledger-header]')).reduce(
      (h, el) => Math.max(h, el.offsetHeight),
      0
    );

  // Scroll to an epoch chosen in the rail.
  useEffect(() => {
    if (!scrollTargetEpochId) return;
    const container = parentRef.current;
    const marker = container?.querySelector<HTMLElement>(
      `[data-entry-id="marker-${scrollTargetEpochId}"]`
    );
    if (container && marker) {
      const top =
        container.scrollTop +
        marker.getBoundingClientRect().top -
        container.getBoundingClientRect().top -
        stickyHeaderHeight(container);
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      container.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    onClearScrollTarget?.();
  }, [scrollTargetEpochId, parentRef, onClearScrollTarget]);

  // Highlight the epoch of the first row below the sticky header. Rows are
  // real DOM elements, so their positions are exact.
  const scrollFrame = useRef(0);
  const handleScroll = useCallback(() => {
    cancelAnimationFrame(scrollFrame.current);
    scrollFrame.current = requestAnimationFrame(() => {
      const container = parentRef.current;
      if (!container) return;
      const probe = container.getBoundingClientRect().top + stickyHeaderHeight(container) + 1;
      const rows = container.querySelectorAll<HTMLElement>('[data-epoch-id]');
      for (const row of Array.from(rows)) {
        if (row.getBoundingClientRect().bottom > probe) {
          const id = row.dataset.epochId!;
          if (id !== useTimelineStore.getState().activeEpochId) setActiveEpochId(id);
          break;
        }
      }
    });
  }, [parentRef, setActiveEpochId]);

  // Empty state when search finds no entries
  if (feedEntries.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-24 px-6 text-center">
        <div className="border border-archival dark:border-archival-border p-8 sm:p-10 bg-paper-tint dark:bg-archival-surface inline-block shadow-sm">
          <SearchX className="w-10 h-10 text-terracotta mx-auto mb-3 stroke-1" />
          <h3
            className={`text-xl sm:text-2xl text-ink dark:text-archival-bone font-normal ${
              isBn ? 'font-bn-head' : 'font-headline'
            }`}
          >
            {isBn ? 'কোনো প্রাতিষ্ঠানিক নথি পাওয়া যায়নি' : 'No Official Records Found'}
          </h3>
          <p
            className={`mt-2 text-xs sm:text-sm text-ink/70 dark:text-archival-pencil max-w-md ${
              isBn ? 'font-bn-text' : 'font-academic italic'
            }`}
          >
            {isBn
              ? `"${searchQuery}" অনুসন্ধানের বিপরীতে কোনো গেজেট, আইন বা শিলালিপি নথিভুক্ত নেই।`
              : `No gazette, statute, or epigraphic records match the query "${searchQuery}".`}
          </p>
        </div>
      </div>
    );
  }

  const hasExpandedRows = Object.keys(expandedRowIds).length > 0;

  return (
    <div
      ref={parentRef}
      onScroll={handleScroll}
      className="h-full flex-1 overflow-y-auto relative outline-none flex flex-col bg-paper dark:bg-archival-base w-full max-w-full overflow-x-hidden transition-colors duration-200"
      tabIndex={0}
      role="feed"
      aria-label="Chronological Tabular Archival Ledger"
    >
      {/* Sticky column header: sentence case, quiet. Widths match EventLedgerRow. */}
      <div
        data-ledger-header
        className={`sticky top-0 z-20 flex items-center gap-4 pl-4 pr-1 md:px-6 py-1 border-b border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface text-[13px] text-ink/70 dark:text-archival-pencil select-none shrink-0 ${
          isBn ? 'font-bn-text' : 'font-academic italic'
        }`}
      >
        <span className="md:hidden flex-1">{isBn ? 'কালানুক্রমিক খতিয়ান' : 'Chronological ledger'}</span>
        <span className="hidden md:block w-[150px] lg:w-[170px] shrink-0">{isBn ? 'তারিখ' : 'Date'}</span>
        <span className="hidden md:block w-[150px] lg:w-[180px] shrink-0">{isBn ? 'বিষয়' : 'Domain'}</span>
        <span className="hidden md:block flex-1 min-w-0">{isBn ? 'নথি' : 'Record'}</span>
        <button
          type="button"
          onClick={() => {
            if (hasExpandedRows) {
              collapseAllRows();
            } else {
              expandAllRows(feedEntries.filter((e) => e.type === 'event').map((e) => e.id));
            }
          }}
          className="min-h-10 px-2 not-italic text-terracotta hover:underline"
        >
          {hasExpandedRows ? (isBn ? 'সব সংক্ষেপ' : 'Collapse all') : isBn ? 'সব বিস্তার' : 'Expand all'}
        </button>
      </div>

      {/* Every row is real DOM (rendered on the server too). Off-screen rows
          skip layout and paint via content-visibility (see global.css). */}
      <ol className="w-full shrink-0" aria-label={isBn ? 'কালানুক্রমিক খতিয়ান' : 'Chronological ledger'}>
        {feedEntries.map((entry) => (
          <li
            key={entry.id}
            data-entry-id={entry.id}
            data-epoch-id={
              entry.type === 'epoch' ? entry.epoch.id : getEpochForSortKey(entry.event.sortKey)?.id
            }
            className={entry.type === 'epoch' ? 'ledger-row ledger-row--epoch' : 'ledger-row'}
          >
            {entry.type === 'epoch' ? (
              <EpochChapterMarker epoch={entry.epoch} chapterNumber={entry.chapterNumber} />
            ) : (
              <EventLedgerRow
                item={entry.event}
                isExpanded={!!expandedRowIds[entry.event.id]}
                onToggle={() => toggleRowExpanded(entry.event.id)}
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

'use client';

import React, { useRef, useEffect, useMemo, useState } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { TimelineEntry, EpochBand } from '@/types/timeline';
import { useTimelineStore } from '@/store/useTimelineStore';
import { EPOCH_BANDS, TIMELINE_EVENTS } from '@/data/timeline-events';
import { EventLedgerRow } from './EventLedgerRow';
import { EpochChapterMarker } from './EpochChapterMarker';
import { SearchX } from 'lucide-react';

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
    locale,
    activeEpochId,
    setActiveEpochId,
    selectedDomain,
    selectedCategory,
    searchQuery,
    expandedRowIds,
    toggleRowExpanded,
    expandAllRows,
    collapseAllRows,
  } = useTimelineStore();

  const internalParentRef = useRef<HTMLDivElement>(null);
  const parentRef = scrollContainerRef || internalParentRef;
  const [mounted, setMounted] = useState(false);
  const isBn = locale === 'bn';

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentDomainFilter = selectedDomain || selectedCategory;

  // Filter events based on active domain and search query (indexing headlines AND tags)
  const filteredEvents = useMemo(() => {
    return TIMELINE_EVENTS.filter((item) => {
      if (
        currentDomainFilter &&
        item.domain !== currentDomainFilter &&
        item.category !== currentDomainFilter
      ) {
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

        const domainMatch =
          item.domain.toLowerCase().includes(q) ||
          (item.category && item.category.toLowerCase().includes(q));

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

    EPOCH_BANDS.forEach((epoch, epochIndex) => {
      const epochEvents = filteredEvents.filter((ev) => {
        if (epoch.id === 'epoch-prehistoric' || (epoch.startYear < 0 && epoch.endYear <= -1000)) {
          return ev.sortKey <= -1000;
        }
        return ev.sortKey >= epoch.startYear && ev.sortKey < epoch.endYear;
      });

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

  // TanStack Virtualizer configuration for dynamic archival ledger rows
  const virtualizer = useVirtualizer({
    count: feedEntries.length,
    getScrollElement: () => parentRef.current,
    estimateSize: (index) => {
      const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
      const entry = feedEntries[index];
      if (!entry) return isMobile ? 80 : 48;
      if (entry.type === 'epoch') return isMobile ? 70 : 48;
      const isExpanded = expandedRowIds[entry.event.id];
      if (isExpanded) return isMobile ? 240 : 180;
      return isMobile ? 80 : 48;
    },
    getItemKey: (index) => {
      const entry = feedEntries[index];
      if (!entry) return index;
      const isExpanded = entry.type === 'event' && expandedRowIds[entry.event.id];
      return `${entry.id}-${locale}-${isExpanded ? 'exp' : 'col'}`;
    },
    overscan: 10,
  });

  // Force virtualizer to discard cached heights and recalculate all active elements
  useEffect(() => {
    if (mounted) {
      virtualizer.measure();
      const rafId = requestAnimationFrame(() => {
        virtualizer.measure();
      });
      return () => cancelAnimationFrame(rafId);
    }
  }, [locale, expandedRowIds, feedEntries.length, mounted, virtualizer]);

  // Recalculate measurements on window resize (e.g. orientation changes, viewport adjustments)
  useEffect(() => {
    const handleResize = () => {
      virtualizer.measure();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [virtualizer]);

  // Scroll to epoch when requested
  useEffect(() => {
    if (!scrollTargetEpochId) return;

    const targetIndex = feedEntries.findIndex(
      (e) => e.type === 'epoch' && e.epoch.id === scrollTargetEpochId
    );

    if (targetIndex !== -1) {
      virtualizer.scrollToIndex(targetIndex, { align: 'start', behavior: 'smooth' });
    }

    if (onClearScrollTarget) {
      onClearScrollTarget();
    }
  }, [scrollTargetEpochId, feedEntries, virtualizer, onClearScrollTarget]);

  // Handle scroll event to update active epoch in strata rail
  const handleScroll = () => {
    const virtualRows = virtualizer.getVirtualItems();
    if (virtualRows.length > 0) {
      for (const row of virtualRows) {
        const entry = feedEntries[row.index];
        if (entry) {
          let detectedEpochId: string | null = null;
          if (entry.type === 'epoch') {
            detectedEpochId = entry.epoch.id;
          } else {
            const matchedBand = EPOCH_BANDS.find(
              (b) => entry.event.sortKey >= b.startYear && entry.event.sortKey < b.endYear
            );
            if (matchedBand) detectedEpochId = matchedBand.id;
          }
          if (detectedEpochId && detectedEpochId !== activeEpochId) {
            setActiveEpochId(detectedEpochId);
            break;
          }
        }
      }
    }
  };

  // Empty state when search finds no entries
  if (feedEntries.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-24 px-6 text-center">
        <div className="border border-archival dark:border-archival-border p-8 sm:p-10 bg-paper-tint dark:bg-archival-surface inline-block shadow-xs">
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

  const virtualItems = virtualizer.getVirtualItems();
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
      {/* ================= 1. DESKTOP STICKY HEADER (hidden md:flex) ================= */}
      <div className="sticky top-0 z-20 hidden md:flex items-center px-4 py-2 border-b border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface text-[11px] text-ink/65 dark:text-archival-pencil uppercase tracking-wider select-none shrink-0 shadow-2xs gap-3">
        <div
          className={`w-[130px] lg:w-[150px] shrink-0 font-bold ${
            isBn ? 'font-bn-text' : 'font-mono'
          }`}
        >
          {isBn ? 'তারিখ' : 'DATE'}
        </div>
        <div
          className={`w-[110px] lg:w-[130px] shrink-0 font-bold ${
            isBn ? 'font-bn-text' : 'font-mono'
          }`}
        >
          {isBn ? 'শ্রেণিবিভাগ' : 'CATEGORY'}
        </div>
        <div
          className={`flex-1 min-w-0 font-bold truncate pr-2 ${
            isBn ? 'font-bn-text' : 'font-mono'
          }`}
        >
          {isBn ? 'প্রাতিষ্ঠানিক রেকর্ড বিবরণ' : 'OFFICIAL HISTORICAL RECORD'}
        </div>
        <div className="w-10 shrink-0 text-center">
          <button
            onClick={() => {
              if (hasExpandedRows) {
                collapseAllRows();
              } else {
                expandAllRows(feedEntries.filter((e) => e.type === 'event').map((e) => e.id));
              }
            }}
            className="hover:text-ink dark:hover:text-archival-bone hover:underline text-[10px] font-bold text-ink/70 dark:text-archival-pencil px-1"
            title={
              hasExpandedRows
                ? isBn
                  ? 'সব সংক্ষেপ করুন'
                  : 'Collapse All'
                : isBn
                ? 'সব বিস্তার করুন'
                : 'Expand All'
            }
          >
            {hasExpandedRows ? '−' : '+'}
          </button>
        </div>
      </div>

      {/* ================= 2. MOBILE STICKY HEADER (md:hidden flex) ================= */}
      <div className="sticky top-0 z-20 md:hidden flex items-center justify-between px-3 py-1.5 border-b border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface text-[10px] text-ink/65 dark:text-archival-pencil uppercase tracking-wider select-none shrink-0 shadow-2xs">
        <span className={`font-bold ${isBn ? 'font-bn-text' : 'font-mono'}`}>
          {isBn ? 'ঐতিহাসিক খতিয়ান (কালানুক্রমিক)' : 'ARCHIVAL LEDGER (CHRONOLOGICAL)'}
        </span>
        <button
          onClick={() => {
            if (hasExpandedRows) {
              collapseAllRows();
            } else {
              expandAllRows(feedEntries.filter((e) => e.type === 'event').map((e) => e.id));
            }
          }}
          className="hover:text-ink dark:hover:text-archival-bone text-xs font-bold text-terracotta px-2 py-0.5 border border-archival dark:border-archival-border bg-paper dark:bg-archival-base"
          title={
            hasExpandedRows
              ? isBn
                ? 'সব সংক্ষেপ করুন'
                : 'Collapse All'
              : isBn
              ? 'সব বিস্তার করুন'
              : 'Expand All'
          }
        >
          {hasExpandedRows ? (isBn ? 'সব সংক্ষেপ' : 'Collapse') : (isBn ? 'সব বিস্তার' : 'Expand')}
        </button>
      </div>

      {/* High-density Continuous Tabular Ledger Rows */}
      <div
        className="w-full relative"
        style={{
          height: `${virtualizer.getTotalSize()}px`,
        }}
      >
        {virtualItems.map((virtualRow) => {
          const entry = feedEntries[virtualRow.index];
          if (!entry) return null;

          return (
            <div
              key={virtualRow.key}
              ref={virtualizer.measureElement}
              data-index={virtualRow.index}
              className="w-full h-auto min-h-fit"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              {entry.type === 'epoch' ? (
                <EpochChapterMarker
                  epoch={entry.epoch}
                  chapterNumber={entry.chapterNumber}
                />
              ) : (
                <EventLedgerRow
                  item={entry.event}
                  isExpanded={!!expandedRowIds[entry.event.id]}
                  onToggle={() => toggleRowExpanded(entry.event.id)}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

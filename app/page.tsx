'use client';

import React, { useState, useEffect, useRef } from 'react';
import { TIMELINE_EVENTS } from '@/data/timeline-events';
import { useTimelineStore } from '@/store/useTimelineStore';
import { Masthead } from '@/components/Masthead';
import { TimelineFeed } from '@/components/TimelineFeed';
import { InspectDrawer } from '@/components/InspectDrawer';
import { AboutModal } from '@/components/AboutModal';
import { ScrollText } from 'lucide-react';

export default function KalrekhaHomePage() {
  const {
    locale,
    toggleLocale,
    theme,
    toggleTheme,
    setActiveEpochId,
    setInspectItemId,
    setIsAboutOpen,
  } = useTimelineStore();
  const [filteredCount, setFilteredCount] = useState<number>(TIMELINE_EVENTS.length);
  const [scrollTargetEpochId, setScrollTargetEpochId] = useState<string | null>(null);
  const scrollFeedRef = useRef<HTMLDivElement>(null);

  const isBn = locale === 'bn';

  // Synchronize dark theme class with html/document root
  useEffect(() => {
    if (typeof document !== 'undefined') {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.setAttribute('data-theme', 'light');
      }
    }
  }, [theme]);

  // Global tactile keyboard shortcuts for historians & researchers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        if (e.key === 'Escape') {
          (e.target as HTMLElement).blur();
        }
        return;
      }

      if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        toggleLocale();
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        toggleTheme();
      } else if (e.key === '/') {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('input[type="text"]')?.focus();
      } else if (e.key === 'Escape') {
        setInspectItemId(null);
        setIsAboutOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleLocale, toggleTheme, setInspectItemId, setIsAboutOpen]);

  const handleSelectEpoch = (epochId: string) => {
    setActiveEpochId(epochId);
    setScrollTargetEpochId(epochId);
  };

  const handleScrollToTop = () => {
    if (scrollFeedRef.current) {
      scrollFeedRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      data-theme={theme}
      data-locale={locale}
      className={`h-screen max-h-screen overflow-hidden bg-paper text-ink dark:bg-archival-base dark:text-archival-bone flex flex-col selection:bg-terracotta selection:text-paper ${
        theme === 'dark' ? 'dark' : ''
      } ${isBn ? 'font-bn-text' : 'font-academic'} transition-colors duration-200`}
    >
      {/* ================= UNIFIED HEADER: TOOLBAR (52px) + EPOCH STRATA RAIL (34px) = 86px ================= */}
      <Masthead
        onScrollToTop={handleScrollToTop}
        onSelectEpoch={handleSelectEpoch}
      />

      {/* ================= HIGH-DENSITY HISTORICAL LEDGER (> 80% VIEWPORT) ================= */}
      <main className="flex-1 min-h-0 relative flex flex-col bg-paper dark:bg-archival-base overflow-hidden">
        <TimelineFeed
          onFilteredCountChange={setFilteredCount}
          scrollTargetEpochId={scrollTargetEpochId}
          onClearScrollTarget={() => setScrollTargetEpochId(null)}
          scrollContainerRef={scrollFeedRef}
        />
      </main>

      {/* About the Register Slide-Out / Modal */}
      <AboutModal />

      {/* Slide-out Archival Dossier Inspector (Tier 3) */}
      <InspectDrawer />

      {/* Neutral Archival Colophon / Compact Status Bar */}
      <footer className="border-t border-archival dark:border-archival-border bg-paper-aged dark:bg-archival-surface py-1.5 sm:py-2 px-3 sm:px-8 text-xs text-ink/70 dark:text-archival-pencil shrink-0 transition-colors duration-200 w-full max-w-full overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-2">
          <div className="flex items-center gap-2">
            <ScrollText className="w-3.5 h-3.5 text-terracotta shrink-0" />
            <span
              className={`tracking-wider ${
                isBn
                  ? 'font-bn-text text-[11px] sm:text-xs font-semibold'
                  : 'font-mono uppercase font-bold text-[10px] sm:text-[11px] text-ink dark:text-archival-bone'
              }`}
            >
              {isBn
                ? 'কালরেখা // প্রাতিষ্ঠানিক ও ঐতিহাসিক গেজেট ক্রোনোলজি'
                : 'KALREKHA // OFFICIAL HISTORIOGRAPHICAL & GAZETTE REGISTER'}
            </span>
          </div>

          {/* Quick keyboard hint */}
          <div className="hidden lg:flex items-center gap-3 text-[11px] text-ink/50 dark:text-archival-pencil">
            <span className={isBn ? 'font-bn-text' : 'font-mono'}>
              <kbd className="px-1.5 py-0.5 border border-archival dark:border-archival-border bg-paper dark:bg-archival-base text-ink dark:text-archival-bone font-mono text-[10px]">
                L
              </kbd>{' '}
              {isBn ? 'ভাষা পরিবর্তন' : 'Toggle Language'}
            </span>
            <span>•</span>
            <span className={isBn ? 'font-bn-text' : 'font-mono'}>
              <kbd className="px-1.5 py-0.5 border border-archival dark:border-archival-border bg-paper dark:bg-archival-base text-ink dark:text-archival-bone font-mono text-[10px]">
                T
              </kbd>{' '}
              {isBn ? 'থিম পরিবর্তন' : 'Toggle Theme'}
            </span>
            <span>•</span>
            <span className={isBn ? 'font-bn-text' : 'font-mono'}>
              <kbd className="px-1.5 py-0.5 border border-archival dark:border-archival-border bg-paper dark:bg-archival-base text-ink dark:text-archival-bone font-mono text-[10px]">
                /
              </kbd>{' '}
              {isBn ? 'অনুসন্ধান' : 'Search'}
            </span>
            <span>•</span>
            <span className={isBn ? 'font-bn-text' : 'font-mono'}>
              <kbd className="px-1.5 py-0.5 border border-archival dark:border-archival-border bg-paper dark:bg-archival-base text-ink dark:text-archival-bone font-mono text-[10px]">
                Esc
              </kbd>{' '}
              {isBn ? 'বন্ধ করুন' : 'Dismiss'}
            </span>
          </div>

          <div className="text-center sm:text-right text-[10px] sm:text-[11px] text-ink/60 dark:text-archival-pencil hidden sm:block">
            {isBn ? (
              <span className="font-bn-text">
                সরকারি গেজেট, আইনসভা কার্যবিবরণী, শিলালিপি ও প্রত্নতাত্ত্বিক তথ্যের নিরপেক্ষ রেজিস্টার।
              </span>
            ) : (
              <span className="font-academic italic">
                Official gazettes, parliamentary Hansards, epigraphs, and verified strata.
              </span>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

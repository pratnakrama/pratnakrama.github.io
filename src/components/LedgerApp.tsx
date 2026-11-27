import React, { useState, useEffect, useRef } from 'react';
import type { Locale } from '@/types/timeline';
import { useTimelineStore } from '@/store/useTimelineStore';
import { LocaleContext } from '@/lib/locale-context';
import { Masthead } from '@/components/Masthead';
import { TimelineFeed } from '@/components/TimelineFeed';
import { InspectDrawer } from '@/components/InspectDrawer';
import { AboutModal } from '@/components/AboutModal';
import { ScrollText } from 'lucide-react';

interface LedgerAppProps {
  /** Language of the page this island is rendered on (/en/ or /bn/). */
  locale: Locale;
}

export default function LedgerApp({ locale: pageLocale }: LedgerAppProps) {
  const {
    toggleLocale,
    theme,
    toggleTheme,
    setActiveEpochId,
    setInspectItemId,
    setIsAboutOpen,
  } = useTimelineStore();
  const locale = pageLocale;
  const [scrollTargetEpochId, setScrollTargetEpochId] = useState<string | null>(null);
  const scrollFeedRef = useRef<HTMLDivElement>(null);

  const [prefsHydrated, setPrefsHydrated] = useState(false);

  const isBn = locale === 'bn';

  // Restore the saved theme after mount (the store uses skipHydration), then
  // re-assert the page's language over any saved one. Persisting it lets the
  // root page send returning readers to the language they last used.
  useEffect(() => {
    void Promise.resolve(useTimelineStore.persist.rehydrate()).finally(() => {
      // Saves the restored theme together with this page's language.
      useTimelineStore.setState({ locale: pageLocale });
      setPrefsHydrated(true);
    });
  }, [pageLocale]);

  // Mirror the theme onto <html>. Skipped until preferences are restored so
  // the pre-paint script in Base.astro is not overridden by store defaults.
  useEffect(() => {
    if (!prefsHydrated) return;
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-theme', theme);
  }, [theme, prefsHydrated]);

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
      } else if (e.key === 'Escape') {
        // '/' (focus search) is handled in Masthead, which knows about the mobile search sheet.
        setInspectItemId(null);
        setIsAboutOpen(false);
      }
    };

    // The command palette asks the ledger to toggle the theme (so the store and the saved preference stay in sync).
    const handlePaletteTheme = () => toggleTheme();
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pratnakrama:toggle-theme', handlePaletteTheme);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pratnakrama:toggle-theme', handlePaletteTheme);
    };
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
    <LocaleContext.Provider value={locale}>
      <div
        data-locale={locale}
        className={`h-screen max-h-screen overflow-hidden bg-paper text-ink dark:bg-archival-base dark:text-archival-bone flex flex-col selection:bg-terracotta selection:text-paper ${
          isBn ? 'font-bn-text' : 'font-academic'
        } transition-colors duration-200`}
      >
        {/* ================= UNIFIED HEADER: TOOLBAR (52px) + EPOCH STRATA RAIL (34px) = 86px ================= */}
        <Masthead
          onScrollToTop={handleScrollToTop}
          onSelectEpoch={handleSelectEpoch}
        />

        {/* ================= HIGH-DENSITY HISTORICAL LEDGER (> 80% VIEWPORT) ================= */}
        <main className="flex-1 min-h-0 relative flex flex-col bg-paper dark:bg-archival-base overflow-hidden">
          <TimelineFeed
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
                  ? 'প্রত্নক্রম // প্রাতিষ্ঠানিক ও ঐতিহাসিক গেজেট ক্রোনোলজি'
                  : 'PRATNAKRAMA // OFFICIAL HISTORIOGRAPHICAL & GAZETTE REGISTER'}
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
              <button type="button" data-open-palette className={`hover:text-ink dark:hover:text-archival-bone ${isBn ? 'font-bn-text' : 'font-mono'}`}>
                <kbd className="px-1.5 py-0.5 border border-archival dark:border-archival-border bg-paper dark:bg-archival-base text-ink dark:text-archival-bone font-mono text-[10px]">
                  Ctrl K
                </kbd>{' '}
                {isBn ? 'দ্রুত যান' : 'Jump to'}
              </button>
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
    </LocaleContext.Provider>
  );
}

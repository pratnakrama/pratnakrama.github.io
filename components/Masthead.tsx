'use client';

import React, { useRef, useEffect } from 'react';
import { useTimelineStore } from '@/store/useTimelineStore';
import { EPOCH_BANDS } from '@/data/timeline-events';
import { Category } from '@/types/timeline';
import { Search, X, ChevronDown, Info, Sun, Moon } from 'lucide-react';

interface MastheadProps {
  onScrollToTop?: () => void;
  onSelectEpoch?: (epochId: string) => void;
}

export const CATEGORY_CONFIG: { id: Category; en: string; bn: string }[] = [
  { id: 'epigraphy', en: 'Epigraphy & Numismatics', bn: 'লিপি ও মুদ্রা' },
  { id: 'legislation', en: 'Legislation & Decrees', bn: 'আইন ও প্রজ্ঞাপন' },
  { id: 'conflict', en: 'Conflict & Operations', bn: 'সংঘাত ও পদক্ষেপ' },
  { id: 'demography_disaster', en: 'Demography & Disasters', bn: 'জনমিতি ও দুর্যোগ' },
  { id: 'treaty_border', en: 'Treaties & Boundaries', bn: 'চুক্তি ও সীমানা' },
];

export const Masthead: React.FC<MastheadProps> = ({
  onScrollToTop,
  onSelectEpoch,
}) => {
  const {
    locale,
    setLocale,
    theme,
    toggleTheme,
    activeEpochId,
    setActiveEpochId,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    setIsAboutOpen,
  } = useTimelineStore();

  const searchInputRef = useRef<HTMLInputElement>(null);
  const epochRailRef = useRef<HTMLDivElement>(null);
  const isBn = locale === 'bn';

  // Keyboard shortcut '/' to focus search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleEpochClick = (epochId: string) => {
    setActiveEpochId(epochId);
    if (onSelectEpoch) {
      onSelectEpoch(epochId);
    }
  };

  // Horizontal wheel scroll handler for epoch rail
  const handleEpochRailWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY !== 0) {
      e.currentTarget.scrollLeft += e.deltaY;
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-paper dark:bg-archival-base border-b border-archival dark:border-archival-border select-none shrink-0 transition-colors duration-200">
      {/* ================= 1. UNIFIED TOOLBAR (Height: max 52px) ================= */}
      <div className="h-[52px] px-3 sm:px-6 flex items-center justify-between gap-3 border-b border-archival dark:border-archival-border">
        {/* Left: Brand mark with language-dependent position swapping & exact fonts */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onScrollToTop}
            className="flex items-center gap-2 group text-left focus:outline-none"
            title={isBn ? 'শুরুতে ফিরে যান' : 'Scroll to top'}
          >
            <span className="w-2 h-2 bg-terracotta inline-block shrink-0" />
            {isBn ? (
              /* Bengali Primary: কালরেখা / KALREKHA */
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-bn-head font-normal text-base sm:text-[18px] text-ink dark:text-archival-bone leading-none tracking-normal">
                  কালরেখা
                </span>
                <span className="text-ink/30 dark:text-archival-borderLight text-xs leading-none select-none">
                  /
                </span>
                <span className="font-typewriter font-normal text-base sm:text-[18px] tracking-wider text-ink/50 dark:text-archival-pencil group-hover:text-ink/75 dark:group-hover:text-archival-bone transition-colors leading-none uppercase">
                  KALREKHA
                </span>
              </div>
            ) : (
              /* English Primary: KALREKHA / কালরেখা */
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-typewriter font-normal text-base sm:text-[18px] tracking-wider text-ink dark:text-archival-bone transition-colors leading-none uppercase">
                  KALREKHA
                </span>
                <span className="text-ink/30 dark:text-archival-borderLight text-xs leading-none select-none">
                  /
                </span>
                <span className="font-bn-head font-normal text-base sm:text-[18px] text-ink/50 dark:text-archival-pencil group-hover:text-ink/75 dark:group-hover:text-archival-bone transition-colors leading-none tracking-normal">
                  কালরেখা
                </span>
              </div>
            )}
          </button>
        </div>

        {/* Center: Compact search input (width: ~320px) with inline shortcut badge ('/') */}
        <div className="flex-1 flex justify-center max-w-[320px] mx-1 sm:mx-3">
          <div className="relative w-full">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink/40 dark:text-archival-pencil pointer-events-none" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isBn ? 'খতিয়ান অনুসন্ধান...' : 'Search records...'}
              className={`w-full h-8 pl-8 pr-10 text-xs bg-paper-tint dark:bg-archival-surface border border-archival dark:border-archival-border text-ink dark:text-archival-bone placeholder:text-ink/40 dark:placeholder:text-archival-pencil/60 focus:outline-none focus:border-ink/80 dark:focus:border-archival-bone focus:bg-paper dark:focus:bg-archival-surfaceHover transition-colors ${
                isBn ? 'font-bn-text' : 'font-mono'
              }`}
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-ink/40 dark:text-archival-pencil hover:text-ink dark:hover:text-archival-bone p-0.5"
                  title={isBn ? 'মুছে ফেলুন' : 'Clear search'}
                >
                  <X className="w-3 h-3" />
                </button>
              ) : (
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 border border-archival dark:border-archival-border bg-paper dark:bg-archival-base text-[10px] font-mono text-ink/40 dark:text-archival-pencil select-none">
                  /
                </kbd>
              )}
            </div>
          </div>
        </div>

        {/* Right Controls: Category Dropdown, Language Switch [ EN | বাং ], Theme Switch, About Button */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Minimal Category Filter Dropdown */}
          <div className="relative">
            <select
              value={selectedCategory || 'all'}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedCategory(val === 'all' ? null : (val as Category));
              }}
              className={`h-8 pl-2.5 pr-6 text-[11px] sm:text-xs bg-paper-tint dark:bg-archival-surface border border-archival dark:border-archival-border text-ink dark:text-archival-bone cursor-pointer focus:outline-none focus:border-ink/80 dark:focus:border-archival-bone appearance-none hover:bg-paper dark:hover:bg-archival-surfaceHover transition-colors ${
                isBn ? 'font-bn-text' : 'font-mono'
              }`}
              aria-label="Filter by category"
            >
              <option value="all">
                {isBn ? 'শ্রেণি: সকল' : 'Category: All'}
              </option>
              {CATEGORY_CONFIG.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {isBn ? cat.bn : cat.en}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3 h-3 text-ink/50 dark:text-archival-pencil absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Language Toggle: Compact text switch [ EN | বাং ] */}
          <div className="inline-flex items-center border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface text-xs font-mono h-8">
            <button
              onClick={() => setLocale('en')}
              className={`px-2 h-full flex items-center transition-colors ${
                locale === 'en'
                  ? 'bg-ink dark:bg-archival-bone text-paper dark:text-archival-base font-bold'
                  : 'text-ink/60 dark:text-archival-pencil hover:text-ink dark:hover:text-archival-bone'
              }`}
              title="Switch to English"
            >
              EN
            </button>
            <span className="text-ink/20 dark:text-archival-borderLight select-none">|</span>
            <button
              onClick={() => setLocale('bn')}
              className={`px-2 h-full flex items-center transition-colors font-bn-text ${
                locale === 'bn'
                  ? 'bg-ink dark:bg-archival-bone text-paper dark:text-archival-base font-bold'
                  : 'text-ink/60 dark:text-archival-pencil hover:text-ink dark:hover:text-archival-bone'
              }`}
              title="বাংলায় দেখুন"
            >
              বাং
            </button>
          </div>

          {/* Archival Theme Switch (Dark / Light) */}
          <button
            onClick={toggleTheme}
            className="w-8 h-8 flex items-center justify-center border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface hover:bg-paper dark:hover:bg-archival-surfaceHover text-ink/70 dark:text-archival-bone transition-colors"
            title={
              theme === 'dark'
                ? isBn
                  ? 'আলোকিত দৃশ্যপট'
                  : 'Switch to Light Theme'
                : isBn
                ? 'অন্ধকার দৃশ্যপট'
                : 'Switch to Archival Matte Dark Theme'
            }
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-terracotta" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-ink/70" />
            )}
          </button>

          {/* "About" Trigger Button */}
          <button
            onClick={() => setIsAboutOpen(true)}
            className="w-8 h-8 flex items-center justify-center border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface hover:bg-paper dark:hover:bg-archival-surfaceHover text-ink/70 dark:text-archival-bone transition-colors"
            title={isBn ? 'কালরেখা পরিচিতি' : 'About the Register'}
            aria-label="About the Register"
          >
            <Info className="w-3.5 h-3.5 text-terracotta" />
          </button>
        </div>
      </div>

      {/* ================= 2. STREAMLINED EPOCH STRATA BAR (Height: max 34px) ================= */}
      <div
        ref={epochRailRef}
        onWheel={handleEpochRailWheel}
        className="h-[34px] px-3 sm:px-6 flex items-center overflow-x-auto no-scrollbar whitespace-nowrap bg-paper dark:bg-archival-base text-xs transition-colors duration-200"
        role="navigation"
        aria-label="Epoch Strata Bar"
      >
        {EPOCH_BANDS.map((epoch, idx) => {
          const isActive = activeEpochId === epoch.id;
          const title = isBn ? epoch.title.bn : epoch.title.en;
          const period = isBn ? epoch.periodDisplay.bn : epoch.periodDisplay.en;
          const label = `${title} (${period})`;

          return (
            <React.Fragment key={epoch.id}>
              {idx > 0 && (
                <span className="text-ink/25 dark:text-archival-borderLight px-2 sm:px-3 text-[11px] select-none pointer-events-none">
                  /
                </span>
              )}
              <button
                onClick={() => handleEpochClick(epoch.id)}
                className={`h-full inline-flex items-center text-[11px] sm:text-xs transition-colors shrink-0 border-b-2 ${
                  isActive
                    ? 'text-terracotta border-terracotta font-semibold'
                    : 'text-ink/65 dark:text-archival-pencil hover:text-ink dark:hover:text-archival-bone border-transparent font-normal'
                } ${isBn ? 'font-bn-text' : 'font-academic'}`}
              >
                {label}
              </button>
            </React.Fragment>
          );
        })}
      </div>
    </header>
  );
};

'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useTimelineStore } from '@/store/useTimelineStore';
import { useLocale } from '@/lib/locale-context';
import { EPOCH_BANDS, MACRO_DOMAINS } from '@/data/timeline-events';
import { type MacroDomain } from '@/types/timeline';
import { Search, X, ChevronDown, Info, Sun, Moon, SlidersHorizontal } from 'lucide-react';

interface MastheadProps {
  onScrollToTop?: () => void;
  onSelectEpoch?: (epochId: string) => void;
}

export const Masthead: React.FC<MastheadProps> = ({
  onScrollToTop,
  onSelectEpoch,
}) => {
  const {
    setLocale,
    theme,
    toggleTheme,
    activeEpochId,
    setActiveEpochId,
    selectedDomain,
    setSelectedDomain,
    searchQuery,
    setSearchQuery,
    setIsAboutOpen,
  } = useTimelineStore();
  const locale = useLocale();

  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);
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
        if (window.innerWidth < 640) {
          setIsMobileSearchOpen(true);
          setTimeout(() => mobileSearchInputRef.current?.focus(), 100);
        } else {
          searchInputRef.current?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auto-focus mobile search input when modal opens
  useEffect(() => {
    if (isMobileSearchOpen) {
      setTimeout(() => mobileSearchInputRef.current?.focus(), 150);
    }
  }, [isMobileSearchOpen]);

  // Keep the active epoch visible in the horizontally scrolling rail.
  useEffect(() => {
    const rail = epochRailRef.current;
    if (!rail || !activeEpochId) return;
    const btn = rail.querySelector<HTMLElement>(`[data-epoch-id="${activeEpochId}"]`);
    if (!btn) return;
    const left = btn.offsetLeft - rail.offsetLeft;
    const right = left + btn.offsetWidth;
    if (left < rail.scrollLeft || right > rail.scrollLeft + rail.clientWidth) {
      rail.scrollTo({ left: Math.max(0, left - 24), behavior: 'smooth' });
    }
  }, [activeEpochId]);

  const handleEpochClick = (epochId: string) => {
    setActiveEpochId(epochId);
    if (onSelectEpoch) {
      onSelectEpoch(epochId);
    }
  };

  // Horizontal wheel scroll handler for epoch rail on desktop
  const handleEpochRailWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY !== 0) {
      e.currentTarget.scrollLeft += e.deltaY;
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full max-w-full overflow-x-hidden bg-paper dark:bg-archival-base border-b border-archival dark:border-archival-border select-none shrink-0 transition-colors duration-200">
      {/* ================= 1A. MOBILE TOOLBAR (Height: 48px, sm:hidden) ================= */}
      <div className="h-[48px] px-3 flex sm:hidden items-center justify-between gap-1.5 border-b border-archival dark:border-archival-border w-full max-w-full">
        {/* Mobile Left: Brand mark (compact, drop subtitle) */}
        <button
          onClick={onScrollToTop}
          className="flex items-center gap-1.5 group text-left focus:outline-none shrink-0"
          title={isBn ? 'শুরুতে ফিরে যান' : 'Scroll to top'}
        >
          <span className="w-2 h-2 bg-terracotta inline-block shrink-0" />
          {isBn ? (
            <span className="font-bn-head font-normal text-base text-ink dark:text-archival-bone leading-none">
              প্রত্নক্রম
            </span>
          ) : (
            <span className="font-instrument-sans font-bold text-[15px] tracking-wide text-ink dark:text-archival-bone leading-none uppercase">
              PRATNAKRAMA
            </span>
          )}
        </button>

        {/* Mobile Right: Compact utility cluster with zero overflow */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Mobile Search Button */}
          <button
            onClick={() => setIsMobileSearchOpen(true)}
            className="w-8 h-8 flex items-center justify-center border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface hover:bg-paper dark:hover:bg-archival-surfaceHover text-ink/75 dark:text-archival-pencil hover:text-ink dark:hover:text-archival-bone transition-colors relative"
            title={isBn ? 'অনুসন্ধান করুন' : 'Search records'}
            aria-label="Search records"
          >
            <Search className="w-3.5 h-3.5" />
            {searchQuery && (
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-terracotta rounded-full" />
            )}
          </button>

          {/* Domain Filter: icon button with a transparent native <select> on top,
              so the OS picker opens on tap while the toolbar stays compact */}
          <div
            className="relative w-8 h-8 flex items-center justify-center border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface text-ink/75 dark:text-archival-pencil focus-within:border-ink/80 dark:focus-within:border-archival-bone"
            title={isBn ? 'ক্ষেত্র অনুযায়ী ফিল্টার' : 'Filter by domain'}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 pointer-events-none" />
            {selectedDomain && (
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-terracotta rounded-full pointer-events-none" />
            )}
            <select
              value={selectedDomain || 'all'}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedDomain(val === 'all' ? null : (val as MacroDomain));
              }}
              className={`absolute inset-0 w-full h-full opacity-0 cursor-pointer appearance-none text-base ${
                isBn ? 'font-bn-text' : 'font-mono'
              }`}
              aria-label={isBn ? 'ক্ষেত্র অনুযায়ী ফিল্টার' : 'Filter by domain'}
            >
              {MACRO_DOMAINS.map((domain) => (
                <option key={domain.id} value={domain.id}>
                  {isBn ? domain.bn : domain.en}
                </option>
              ))}
            </select>
          </div>

          {/* Language Toggle: Compact text switch [ EN | বাং ] */}
          <div className="inline-flex items-center border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface text-[11px] font-mono h-8">
            <button
              onClick={() => setLocale('en')}
              className={`px-1.5 h-full flex items-center transition-colors ${
                locale === 'en'
                  ? 'bg-ink dark:bg-archival-bone text-paper dark:text-archival-base font-bold'
                  : 'text-ink/60 dark:text-archival-pencil'
              }`}
              title="Switch to English"
            >
              EN
            </button>
            <span className="text-ink/20 dark:text-archival-borderLight select-none">|</span>
            <button
              onClick={() => setLocale('bn')}
              className={`px-1.5 h-full flex items-center transition-colors font-bn-text ${
                locale === 'bn'
                  ? 'bg-ink dark:bg-archival-bone text-paper dark:text-archival-base font-bold'
                  : 'text-ink/60 dark:text-archival-pencil'
              }`}
              title="বাংলায় দেখুন"
            >
              বাং
            </button>
          </div>

          {/* Archival Theme Switch */}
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
                : 'Switch to Archival Dark Theme'
            }
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-terracotta" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-ink/70" />
            )}
          </button>

          {/* Info Button */}
          <button
            onClick={() => setIsAboutOpen(true)}
            className="w-8 h-8 flex items-center justify-center border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface hover:bg-paper dark:hover:bg-archival-surfaceHover text-ink/70 dark:text-archival-bone transition-colors"
            title={isBn ? 'প্রত্নক্রম পরিচিতি' : 'About the Register'}
            aria-label="About the Register"
          >
            <Info className="w-3.5 h-3.5 text-terracotta" />
          </button>
        </div>
      </div>

      {/* ================= 1B. DESKTOP TOOLBAR (Height: max 52px, hidden sm:flex) ================= */}
      <div className="hidden sm:flex h-[52px] px-4 sm:px-6 items-center justify-between gap-3 border-b border-archival dark:border-archival-border w-full max-w-full">
        {/* Left: Brand mark with language-dependent position swapping */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onScrollToTop}
            className="flex items-center gap-2 group text-left focus:outline-none"
            title={isBn ? 'শুরুতে ফিরে যান' : 'Scroll to top'}
          >
            <span className="w-2 h-2 bg-terracotta inline-block shrink-0" />
            {isBn ? (
              /* Bengali Primary: প্রত্নক্রম / PRATNAKRAMA */
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-bn-head font-normal text-base sm:text-[18px] text-ink dark:text-archival-bone leading-none tracking-normal">
                  প্রত্নক্রম
                </span>
                <span className="text-ink/30 dark:text-archival-borderLight text-xs leading-none select-none">
                  /
                </span>
                <span className="font-instrument-sans font-bold text-base sm:text-[18px] tracking-wider text-ink/50 dark:text-archival-pencil group-hover:text-ink/75 dark:group-hover:text-archival-bone transition-colors leading-none uppercase">
                  PRATNAKRAMA
                </span>
              </div>
            ) : (
              /* English Primary: PRATNAKRAMA / প্রত্নক্রম */
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-instrument-sans font-bold text-base sm:text-[18px] tracking-wider text-ink dark:text-archival-bone transition-colors leading-none uppercase">
                  PRATNAKRAMA
                </span>
                <span className="text-ink/30 dark:text-archival-borderLight text-xs leading-none select-none">
                  /
                </span>
                <span className="font-bn-head font-normal text-base sm:text-[18px] text-ink/50 dark:text-archival-pencil group-hover:text-ink/75 dark:group-hover:text-archival-bone transition-colors leading-none tracking-normal">
                  প্রত্নক্রম
                </span>
              </div>
            )}
          </button>
        </div>

        {/* Center: Compact search input (width: ~320px) with inline shortcut badge ('/') */}
        <div className="flex-1 flex justify-center max-w-[320px] mx-3">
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

        {/* Right Controls: Domain Dropdown, Language Switch [ EN | বাং ], Theme Switch, About Button */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Minimal Domain Filter Dropdown */}
          <div className="relative">
            <select
              value={selectedDomain || 'all'}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedDomain(val === 'all' ? null : (val as MacroDomain));
              }}
              className={`h-8 pl-2.5 pr-6 text-xs bg-paper-tint dark:bg-archival-surface border border-archival dark:border-archival-border text-ink dark:text-archival-bone cursor-pointer focus:outline-none focus:border-ink/80 dark:focus:border-archival-bone appearance-none hover:bg-paper dark:hover:bg-archival-surfaceHover transition-colors ${
                isBn ? 'font-bn-text' : 'font-mono'
              }`}
              aria-label="Filter by domain"
            >
              {MACRO_DOMAINS.map((domain) => (
                <option key={domain.id} value={domain.id}>
                  {isBn ? domain.bn : domain.en}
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
            title={isBn ? 'প্রত্নক্রম পরিচিতি' : 'About the Register'}
            aria-label="About the Register"
          >
            <Info className="w-3.5 h-3.5 text-terracotta" />
          </button>
        </div>
      </div>

      {/* ================= 2. STREAMLINED EPOCH STRATA BAR ================= */}
      {/* Scroll-snap & Momentum Scrolling under toolbar */}
      <div
        ref={epochRailRef}
        onWheel={handleEpochRailWheel}
        className="h-[34px] px-3 sm:px-6 flex items-center overflow-x-auto whitespace-nowrap scrollbar-none snap-x snap-mandatory gap-4 text-xs bg-paper dark:bg-archival-base border-t border-archival/30 dark:border-archival-border/40 w-full max-w-full transition-colors duration-200"
        style={{ WebkitOverflowScrolling: 'touch' }}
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
                <span className="text-ink/25 dark:text-archival-borderLight text-[11px] select-none pointer-events-none shrink-0">
                  /
                </span>
              )}
              <button
                data-epoch-id={epoch.id}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => handleEpochClick(epoch.id)}
                className={`snap-start shrink-0 h-full inline-flex items-center whitespace-nowrap text-[11px] sm:text-xs transition-colors border-b-2 ${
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

      {/* ================= 3. MOBILE SEARCH MODAL / FULL-SCREEN OVERLAY ================= */}
      {isMobileSearchOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/70 dark:bg-black/80 flex flex-col p-4 animate-in fade-in duration-150"
          onClick={() => setIsMobileSearchOpen(false)}
        >
          <div
            className="w-full bg-paper dark:bg-archival-surface border-2 border-archival-strong dark:border-archival-border p-4 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-archival dark:border-archival-border">
              <span className={`text-xs font-bold text-terracotta ${isBn ? 'font-bn-text' : 'font-mono uppercase'}`}>
                {isBn ? 'খতিয়ান অনুসন্ধান' : 'SEARCH ARCHIVE'}
              </span>
              <button
                onClick={() => setIsMobileSearchOpen(false)}
                className="p-1 border border-archival dark:border-archival-border text-ink/70 dark:text-archival-pencil"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40 dark:text-archival-pencil pointer-events-none" />
              <input
                ref={mobileSearchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isBn ? 'খতিয়ান, ব্যক্তি বা তারিখ খুঁজুন...' : 'Search dates, events, refs...'}
                className={`w-full h-10 pl-9 pr-10 text-sm bg-paper-tint dark:bg-archival-base border border-archival dark:border-archival-border text-ink dark:text-archival-bone placeholder:text-ink/40 dark:placeholder:text-archival-pencil/60 focus:outline-none focus:border-terracotta ${
                  isBn ? 'font-bn-text' : 'font-mono'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink/50 dark:text-archival-pencil"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <span className={`text-ink/60 dark:text-archival-pencil ${isBn ? 'font-bn-text' : 'font-mono'}`}>
                {searchQuery
                  ? isBn
                    ? `ফিল্টার প্রয়োগ করা হয়েছে`
                    : `Filter active`
                  : isBn
                  ? `সকল রেকর্ড প্রদর্শিত`
                  : `All records shown`}
              </span>
              <button
                onClick={() => setIsMobileSearchOpen(false)}
                className={`px-3 py-1 bg-ink dark:bg-archival-bone text-paper dark:text-archival-base font-semibold ${
                  isBn ? 'font-bn-text' : 'font-mono'
                }`}
              >
                {isBn ? 'সম্পন্ন' : 'Done'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

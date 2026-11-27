import React, { useEffect, useRef } from 'react';
import { Search, X, Info } from 'lucide-react';
import { useTimelineStore } from '@/store/useTimelineStore';
import { useLocale } from '@/lib/locale-context';
import { EPOCH_BANDS, MACRO_DOMAINS } from '@/data/timeline-events';
import type { MacroDomain } from '@/types/timeline';

interface LedgerToolbarProps {
  onSelectEpoch: (epochId: string) => void;
}

/**
 * Ledger controls under the site header: search, domain filter, a link to
 * the simple view, and the epoch rail. Brand, language and theme live in the
 * shared site header.
 */
export function LedgerToolbar({ onSelectEpoch }: LedgerToolbarProps) {
  const { activeEpochId, setActiveEpochId, selectedDomain, setSelectedDomain, searchQuery, setSearchQuery, setIsAboutOpen } =
    useTimelineStore();
  const locale = useLocale();
  const isBn = locale === 'bn';
  const searchRef = useRef<HTMLInputElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const text = isBn ? 'font-bn-text' : 'font-academic';

  // '/' focuses the ledger filter.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t.isContentEditable) return;
      if (e.key === '/') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Keep the active epoch visible in the horizontally scrolling rail.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !activeEpochId) return;
    const btn = rail.querySelector<HTMLElement>(`[data-epoch-id="${activeEpochId}"]`);
    if (!btn) return;
    const left = btn.offsetLeft - rail.offsetLeft;
    if (left < rail.scrollLeft || left + btn.offsetWidth > rail.scrollLeft + rail.clientWidth) {
      rail.scrollTo({ left: Math.max(0, left - 24), behavior: 'smooth' });
    }
  }, [activeEpochId]);

  const control =
    'h-10 border border-archival dark:border-archival-border bg-paper dark:bg-archival-surface text-ink dark:text-archival-bone focus:outline-none focus-visible:border-terracotta';

  return (
    <div className="shrink-0 border-b border-archival dark:border-archival-border bg-paper dark:bg-archival-base">
      <div className="px-3 sm:px-6 py-2.5 flex flex-wrap items-center gap-2">
        <label className="relative flex-1 min-w-[12rem]">
          <span className="sr-only">{isBn ? 'খতিয়ানে খুঁজুন' : 'Filter the ledger'}</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/65 dark:text-archival-pencil pointer-events-none" aria-hidden="true" />
          <input
            ref={searchRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isBn ? 'খতিয়ানে খুঁজুন (/)' : 'Filter the ledger (/)'}
            className={`${control} w-full pl-9 pr-9 text-[15px] placeholder:text-ink/65 dark:placeholder:text-archival-pencil ${text}`}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-ink/60 dark:text-archival-pencil hover:text-terracotta"
              aria-label={isBn ? 'অনুসন্ধান মুছুন' : 'Clear filter'}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </label>

        <label className="shrink-0">
          <span className="sr-only">{isBn ? 'ক্ষেত্র অনুযায়ী ফিল্টার' : 'Filter by domain'}</span>
          <select
            value={selectedDomain || 'all'}
            onChange={(e) => setSelectedDomain(e.target.value === 'all' ? null : (e.target.value as MacroDomain))}
            className={`${control} px-2.5 pr-8 text-[15px] cursor-pointer max-w-[13rem] ${text}`}
          >
            {MACRO_DOMAINS.map((d) => (
              <option key={d.id} value={d.id}>
                {isBn ? d.bn : d.en}
              </option>
            ))}
          </select>
        </label>


        <button
          type="button"
          onClick={() => setIsAboutOpen(true)}
          className="h-10 w-10 inline-flex items-center justify-center border border-archival dark:border-archival-border text-ink/70 dark:text-archival-bone hover:text-terracotta hover:border-terracotta transition-colors"
          aria-label={isBn ? 'এই খতিয়ান সম্পর্কে' : 'About this register'}
          title={isBn ? 'এই খতিয়ান সম্পর্কে' : 'About this register'}
        >
          <Info className="w-4 h-4" />
        </button>
      </div>

      <nav
        ref={railRef}
        onWheel={(e) => {
          if (e.deltaY) e.currentTarget.scrollLeft += e.deltaY;
        }}
        aria-label={isBn ? 'যুগ' : 'Epochs'}
        className="px-3 sm:px-6 flex items-stretch gap-5 overflow-x-auto scrollbar-none whitespace-nowrap border-t border-archival/60 dark:border-archival-border/60"
      >
        {EPOCH_BANDS.map((epoch) => {
          const active = activeEpochId === epoch.id;
          return (
            <button
              key={epoch.id}
              type="button"
              data-epoch-id={epoch.id}
              aria-current={active ? 'true' : undefined}
              onClick={() => {
                setActiveEpochId(epoch.id);
                onSelectEpoch(epoch.id);
              }}
              className={`shrink-0 py-2.5 text-[14px] border-b-2 transition-colors ${text} ${
                active
                  ? 'border-terracotta text-ink dark:text-archival-bone'
                  : 'border-transparent text-ink/65 dark:text-archival-pencil hover:text-ink dark:hover:text-archival-bone'
              }`}
            >
              {isBn ? epoch.title.bn : epoch.title.en}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

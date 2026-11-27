import React, { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/types/timeline';
import { useTimelineStore } from '@/store/useTimelineStore';
import { LocaleContext } from '@/lib/locale-context';
import { LedgerToolbar } from '@/components/LedgerToolbar';
import { TimelineFeed } from '@/components/TimelineFeed';
import { InspectDrawer } from '@/components/InspectDrawer';
import { AboutModal } from '@/components/AboutModal';

interface LedgerAppProps {
  /** Language of the page this island is rendered on (/en/ledger/ or /bn/ledger/). */
  locale: Locale;
}

/**
 * The detailed ledger. Rendered inside the shared site layout (header above),
 * so brand, language and theme controls are not duplicated here.
 */
export default function LedgerApp({ locale }: LedgerAppProps) {
  const { setActiveEpochId, setInspectItemId, setIsAboutOpen } = useTimelineStore();
  const [scrollTargetEpochId, setScrollTargetEpochId] = useState<string | null>(null);
  const scrollFeedRef = useRef<HTMLDivElement>(null);
  const isBn = locale === 'bn';

  // Shortcuts: L switches language and T the theme, through the site
  // header's own controls so their saved preferences stay in one place.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement) {
        if (e.key === 'Escape') t.blur();
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        document.querySelector<HTMLAnchorElement>('[data-switch-locale]')?.click();
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        document.querySelector<HTMLButtonElement>('[data-theme-toggle]')?.click();
      } else if (e.key === 'Escape') {
        setInspectItemId(null);
        setIsAboutOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setInspectItemId, setIsAboutOpen]);

  const handleSelectEpoch = (epochId: string) => {
    setActiveEpochId(epochId);
    setScrollTargetEpochId(epochId);
  };

  return (
    <LocaleContext.Provider value={locale}>
      <div
        data-locale={locale}
        className={`h-full flex flex-col bg-paper text-ink dark:bg-archival-base dark:text-archival-bone ${
          isBn ? 'font-bn-text' : 'font-academic'
        }`}
      >
        <LedgerToolbar onSelectEpoch={handleSelectEpoch} />
        <main className="flex-1 min-h-0 relative flex flex-col overflow-hidden">
          <TimelineFeed
            scrollTargetEpochId={scrollTargetEpochId}
            onClearScrollTarget={() => setScrollTargetEpochId(null)}
            scrollContainerRef={scrollFeedRef}
          />
        </main>
        <AboutModal />
        <InspectDrawer />
      </div>
    </LocaleContext.Provider>
  );
}

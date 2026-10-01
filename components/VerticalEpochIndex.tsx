'use client';

import React from 'react';
import { useTimelineStore } from '@/store/useTimelineStore';
import { EPOCH_BANDS } from '@/data/timeline-events';
import { Landmark } from 'lucide-react';

interface VerticalEpochIndexProps {
  onSelectEpoch: (epochId: string) => void;
}

export const VerticalEpochIndex: React.FC<VerticalEpochIndexProps> = ({
  onSelectEpoch,
}) => {
  const { locale, activeEpochId } = useTimelineStore();
  const isBn = locale === 'bn';

  return (
    <aside
      aria-label="Chronological Epoch Index"
      className="hidden md:flex flex-col w-48 lg:w-56 shrink-0 border-r border-archival dark:border-archival-border bg-paper-tint/30 dark:bg-archival-surface h-full overflow-y-auto py-3 px-2.5 select-none transition-colors duration-200"
    >
      <div className="pb-2 mb-2 border-b border-archival dark:border-archival-border px-2 flex items-center justify-between text-[11px] text-ink/60 dark:text-archival-pencil">
        <div
          className={`flex items-center gap-1.5 uppercase tracking-widest text-[10px] ${
            isBn ? 'font-bn-text font-bold' : 'font-mono'
          }`}
        >
          <Landmark className="w-3 h-3 text-terracotta" />
          <span>{isBn ? 'কালপর্ব সূচি' : 'EPOCH INDEX'}</span>
        </div>
      </div>

      <nav className="space-y-1 relative pr-1">
        {/* Subtle vertical rule line */}
        <div className="absolute left-2.5 top-2 bottom-2 w-px bg-archival dark:bg-archival-border pointer-events-none" />

        {EPOCH_BANDS.map((epoch) => {
          const isActive = activeEpochId === epoch.id;
          const periodLabel = isBn ? epoch.periodDisplay.bn : epoch.periodDisplay.en;
          const title = isBn ? epoch.title.bn : epoch.title.en;

          return (
            <button
              key={epoch.id}
              onClick={() => onSelectEpoch(epoch.id)}
              className={`w-full text-left py-1.5 pl-6 pr-2 rounded-xs transition-all relative flex flex-col group ${
                isActive
                  ? 'bg-paper dark:bg-archival-base text-ink dark:text-archival-bone shadow-2xs font-semibold'
                  : 'text-ink/70 dark:text-archival-pencil hover:text-ink dark:hover:text-archival-bone hover:bg-paper/60 dark:hover:bg-archival-surfaceHover'
              }`}
            >
              {/* Dot on the vertical line */}
              <span
                className={`absolute left-2 top-2.5 w-1.5 h-1.5 rounded-full transition-all ${
                  isActive
                    ? 'bg-terracotta scale-125'
                    : 'bg-ink/30 dark:bg-archival-borderLight group-hover:bg-terracotta/70'
                }`}
              />

              <span
                className={`text-xs leading-snug truncate ${
                  isBn ? 'font-bn-text italic' : 'font-academic italic'
                } ${
                  isActive
                    ? 'text-ink dark:text-archival-bone font-semibold'
                    : 'text-ink/80 dark:text-archival-pencil'
                }`}
              >
                {title}
              </span>

              <span
                className={`text-[10px] mt-0.5 truncate ${
                  isBn ? 'font-bn-text font-medium' : 'font-mono'
                } ${
                  isActive
                    ? 'text-terracotta font-medium'
                    : 'text-ink/50 dark:text-archival-pencil/70'
                }`}
              >
                {periodLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

'use client';

import React from 'react';
import { useTimelineStore } from '@/store/useTimelineStore';
import { EPOCH_BANDS } from '@/data/timeline-events';
import { Landmark } from 'lucide-react';

interface EpochJumpNavProps {
  onSelectEpoch: (epochId: string) => void;
}

export const EpochJumpNav: React.FC<EpochJumpNavProps> = ({ onSelectEpoch }) => {
  const { locale, activeEpochId } = useTimelineStore();
  const isBn = locale === 'bn';

  return (
    <nav
      aria-label="Timeline Epochs Navigation"
      className="bg-paper-aged border-b border-archival py-2 px-4 sm:px-8 overflow-x-auto"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-2 min-w-max">
        <div className="flex items-center gap-1.5 text-xs text-ink/60 mr-2 border-r border-archival pr-3">
          <Landmark className="w-3.5 h-3.5 text-terracotta" />
          <span className={isBn ? 'font-bn-text' : 'font-mono uppercase tracking-widest'}>
            {isBn ? 'কালপর্বসমূহ:' : 'Epoch Strata:'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {EPOCH_BANDS.map((epoch) => {
            const isActive = activeEpochId === epoch.id;
            const periodLabel = isBn ? epoch.periodDisplay.bn : epoch.periodDisplay.en;

            return (
              <button
                key={epoch.id}
                onClick={() => onSelectEpoch(epoch.id)}
                className={`group px-2.5 py-1 text-left border transition-all ${
                  isActive
                    ? 'bg-ink text-paper border-ink shadow-xs'
                    : 'bg-paper text-ink/80 border-archival hover:border-ink/50 hover:bg-paper-tint'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? 'bg-terracotta' : 'bg-ink/30 group-hover:bg-terracotta'
                    }`}
                  />
                  <span
                    className={`text-xs ${
                      isBn ? 'font-bn-text italic' : 'font-academic italic font-medium'
                    }`}
                  >
                    {isBn ? epoch.title.bn : epoch.title.en}
                  </span>
                </div>
                <div
                  className={`text-[10px] mt-0.5 ${
                    isActive ? 'text-paper/70' : 'text-ink/50'
                  } ${isBn ? 'font-bn-text' : 'font-mono'}`}
                >
                  {periodLabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

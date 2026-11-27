'use client';

import React from 'react';
import { useTimelineStore } from '@/store/useTimelineStore';
import { useLocale } from '@/lib/locale-context';
import { TIMELINE_EVENTS, MACRO_DOMAINS } from '@/data/timeline-events';
import { X, Check, Copy, ExternalLink, HelpCircle } from 'lucide-react';

export const InspectDrawer: React.FC = () => {
  const { inspectItemId, setInspectItemId } = useTimelineStore();
  const locale = useLocale();
  const [copiedCitation, setCopiedCitation] = React.useState(false);

  if (!inspectItemId) return null;

  const item = TIMELINE_EVENTS.find((e) => e.id === inspectItemId);
  if (!item) return null;

  const isBn = locale === 'bn';
  const headline = isBn ? item.data.bn.headline : item.data.en.headline;
  const dateDisplay = isBn ? item.date.displayBn : item.date.displayEn;

  // Domain configuration & label
  const domainKey = item.domain;
  const domainConfig = MACRO_DOMAINS.find((d) => d.id === domainKey);
  const domainLabel = isBn
    ? domainConfig?.bn || 'রাষ্ট্র ও আইন'
    : domainConfig?.en || 'Polity & Law';

  // Primary Archival Excerpt (The Core Meat) - without theatrical decoration or artificial speculation
  const dossier = item.dossier ? (isBn ? item.dossier.bn : item.dossier.en) : null;
  const primaryExcerpt = dossier?.verbatimExcerpt || (isBn ? item.data.bn.record : item.data.en.record);
  const excerptLanguage = dossier?.excerptLanguage;

  // Archival Provenance (printed ONCE cleanly at the bottom)
  const provenanceValue = dossier?.repositoryProvenance
    ? `${dossier.repositoryProvenance}${dossier.catalogNumber ? ` [${dossier.catalogNumber}]` : ''}`
    : isBn
    ? item.data.bn.primarySourceRef
    : item.data.en.primarySourceRef;

  const archiveUrl = dossier?.archiveUrl;

  const chicagoCitation =
    dossier?.chicagoCitation ||
    (isBn
      ? `${item.data.bn.primarySourceRef}। "${headline}।" প্রত্নক্রম খতিয়ান।`
      : `${item.data.en.primarySourceRef}. "${headline}." Pratnakrama Historical Register.`);

  const disputed = isBn ? item.disputedStats?.bn : item.disputedStats?.en;

  const handleCopyCitation = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(chicagoCitation);
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-stretch justify-center sm:justify-end bg-ink/60 dark:bg-black/75 animate-in fade-in duration-200"
      onClick={() => setInspectItemId(null)}
    >
      {/* Off-Canvas Minimalist Reading Sheet (Desktop) & Full-width Bottom Sheet (Mobile) */}
      <div
        className="w-full sm:w-[500px] max-h-[88vh] sm:max-h-full h-auto sm:h-full rounded-t-xl sm:rounded-none border-t-2 sm:border-t-0 sm:border-l-2 border-archival-strong dark:border-archival-border bg-paper dark:bg-archival-surface overflow-y-auto p-5 sm:p-7 shadow-2xl flex flex-col justify-between animate-in slide-in-from-bottom-full sm:slide-in-from-right-full duration-300 select-text"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Mobile Bottom Sheet Handle */}
          <div className="sm:hidden w-10 h-1 bg-ink/20 dark:bg-archival-borderLight rounded-full mx-auto mb-3 shrink-0 pointer-events-none" />

          {/* 1. Masthead: Category pill, exact date, simple close button (X) */}
          <div className="flex items-center justify-between border-b border-archival dark:border-archival-border pb-3.5">
            <div className="flex items-center gap-2">
              <span
                className={`inline-block px-2 py-0.5 text-[11px] sm:text-xs tracking-wider uppercase border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-base text-ink/70 dark:text-archival-pencil ${
                  isBn ? 'font-bn-text' : 'font-mono'
                }`}
              >
                {domainLabel}
              </span>
              <span
                className={`text-xs text-ink/80 dark:text-archival-bone font-bold ${
                  isBn ? 'font-bn-text' : 'font-mono'
                }`}
              >
                {dateDisplay}
              </span>
            </div>

            <button
              onClick={() => setInspectItemId(null)}
              className="p-1 border border-archival dark:border-archival-border hover:bg-ink hover:text-paper dark:hover:bg-archival-surfaceHover dark:hover:text-archival-bone text-ink/70 dark:text-archival-pencil transition-colors"
              title={isBn ? 'বন্ধ করুন' : 'Close'}
              aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* 2. Title: Primary headline in clean, legible serif */}
          <div className="mt-5">
            <h2
              className={`text-xl sm:text-2xl text-ink dark:text-archival-bone font-normal leading-snug break-words ${
                isBn ? 'font-bn-head' : 'font-serif'
              }`}
            >
              {headline}
            </h2>
          </div>

          {/* 3. The Primary Archival Excerpt (The Core Meat): Unembellished, dignified paragraph */}
          <div className="mt-5">
            {excerptLanguage && (
              <div className="mb-2">
                <span
                  className={`text-[11px] text-terracotta tracking-wider font-medium ${
                    isBn ? 'font-bn-text' : 'font-mono uppercase'
                  }`}
                >
                  [{excerptLanguage}]
                </span>
              </div>
            )}
            <p
              className={`text-sm sm:text-base text-ink/90 dark:text-archival-bone/90 leading-relaxed break-words ${
                isBn ? 'font-bn-text' : 'font-serif'
              }`}
            >
              {primaryExcerpt}
            </p>
          </div>

          {/* Optional Multi-Perspective Disputed Statistics */}
          {disputed && (
            <div className="mt-5 p-3 bg-paper-tint dark:bg-archival-base border-l-2 border-terracotta">
              <div className="flex items-center gap-1.5 text-terracotta font-medium text-xs mb-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                <span className={isBn ? 'font-bn-text' : 'font-mono uppercase text-[11px]'}>
                  {disputed.metric}
                </span>
              </div>
              <div className="space-y-1.5 mt-1.5">
                {disputed.claims.map((claim, idx) => (
                  <div
                    key={idx}
                    className="p-1.5 border border-archival dark:border-archival-border bg-paper dark:bg-archival-surfaceHover text-xs"
                  >
                    <span
                      className={`text-[11px] text-ink/60 dark:text-archival-pencil font-medium ${
                        isBn ? 'font-bn-text' : 'font-mono'
                      }`}
                    >
                      {claim.source}:
                    </span>{' '}
                    <span
                      className={`text-xs font-bold text-ink dark:text-archival-bone ${
                        isBn ? 'font-bn-text' : 'font-serif'
                      }`}
                    >
                      {claim.figure}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Archival Provenance (Single Footer Line): Quiet border, holding reference printed ONCE */}
          <div className="mt-7 pt-3.5 border-t border-archival dark:border-archival-border">
            <span
              className={`block text-[11px] font-mono uppercase tracking-wider text-ink/65 dark:text-archival-pencil mb-1 ${
                isBn ? 'font-bn-text' : ''
              }`}
            >
              {isBn
                ? 'সূত্র ও মহাফেজখানা খতিয়ান / PRIMARY SOURCE & PROVENANCE'
                : 'PRIMARY SOURCE & PROVENANCE'}
            </span>
            <div
              className={`text-xs text-ink/85 dark:text-archival-bone/90 break-words leading-relaxed ${
                isBn ? 'font-bn-text' : 'font-serif italic'
              }`}
            >
              {provenanceValue}
            </div>

            {/* Plain digitized scan link (SVG icon replaces unicode arrow) */}
            {archiveUrl && (
              <div className="mt-2.5">
                <a
                  href={archiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs text-terracotta hover:underline font-medium ${
                    isBn ? 'font-bn-text' : 'font-mono'
                  }`}
                >
                  <span>{isBn ? 'মূল নথি পরিদর্শন' : 'Inspect Microfilm / Archive Record'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* 5. Actions: Clean, quiet buttons at the base */}
        <div className="mt-7 pt-3.5 border-t border-archival dark:border-archival-border flex items-center justify-between text-xs gap-3">
          <button
            onClick={handleCopyCitation}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 border border-archival dark:border-archival-border hover:bg-paper-tint dark:hover:bg-archival-surfaceHover transition-colors text-ink dark:text-archival-bone ${
              isBn ? 'font-bn-text' : 'font-serif'
            }`}
            title={isBn ? 'শিকাগো স্টাইলে উদ্ধৃতি কপি করুন' : 'Copy citation in Chicago Manual of Style format'}
          >
            {copiedCitation ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-700 dark:text-green-500" />
                <span>{isBn ? 'অনুলিপিকৃত!' : 'Copied!'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-ink/60 dark:text-archival-pencil" />
                <span>{isBn ? 'অনুলিপি / Copy Citation' : 'Copy Citation'}</span>
              </>
            )}
          </button>

          <a
            href={`/${locale}/event/${item.id}/`}
            className={`inline-flex items-center gap-1 text-terracotta hover:underline ${
              isBn ? 'font-bn-text' : 'font-serif'
            }`}
          >
            {isBn ? 'নথির পাতা' : 'Record page'}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => setInspectItemId(null)}
            className={`px-4 py-1.5 bg-ink dark:bg-archival-bone text-paper dark:text-archival-base hover:bg-terracotta dark:hover:bg-terracotta transition-colors font-semibold ${
              isBn ? 'font-bn-text' : 'font-serif'
            }`}
          >
            {isBn ? 'বন্ধ করুন / Dismiss' : 'Dismiss'}
          </button>
        </div>
      </div>
    </div>
  );
};

// DetailDrawer alias
export const DetailDrawer = InspectDrawer;
export default InspectDrawer;

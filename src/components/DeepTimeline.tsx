import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  type TLEpoch,
  type TLEvent,
  buildSegments,
  placeEvents,
  ticksFor,
  totalWidth,
} from '@/lib/timeline-layout';

interface Labels {
  zoomIn: string;
  zoomOut: string;
  fit: string;
  scaleNote: string;
  hint: string;
  open: string;
  approx: string;
  minimap: string;
  chart: string;
}

interface Props {
  locale: 'en' | 'bn';
  epochs: TLEpoch[];
  events: TLEvent[];
  domains: { id: string; label: string }[];
  labels: Labels;
}

const HEADER_H = 46;
const AXIS_H = 30;
const ROW_H = 20;
const LANE_PAD = 12;
const ZOOM_MIN = 0.35;
const ZOOM_MAX = 6;
const BN_DIGITS = '০১২৩৪৫৬৭৮৯';

function yearLabel(y: number, locale: 'en' | 'bn') {
  // Calendar years are never grouped ("1950"); deep-time values are ("10,000 BCE").
  const abs = Math.abs(y) >= 10000 ? Math.abs(y).toLocaleString('en-US') : String(Math.abs(y));
  if (locale === 'bn') {
    const d = abs.replace(/\d/g, (c) => BN_DIGITS[Number(c)]);
    return y < 0 ? `খ্রি.পূ. ${d}` : d;
  }
  return y < 0 ? `${abs} BCE` : abs;
}

export default function DeepTimeline({ locale, epochs, events, domains, labels }: Props) {
  const isBn = locale === 'bn';
  const [k, setK] = useState(0.75);
  const [selected, setSelected] = useState<string | null>(null);
  const [view, setView] = useState({ left: 0, width: 1 });
  const scrollRef = useRef<HTMLDivElement>(null);
  const pendingCenter = useRef<number | null>(null);

  const segments = useMemo(() => buildSegments(epochs, events, k), [epochs, events, k]);
  const W = totalWidth(segments);
  const laneIds = useMemo(() => domains.map((d) => d.id), [domains]);
  const { placed, rowsPerLane } = useMemo(
    () => placeEvents(events, segments, laneIds),
    [events, segments, laneIds]
  );

  const laneTops: number[] = [];
  let y = HEADER_H + AXIS_H + 6;
  rowsPerLane.forEach((rows) => {
    laneTops.push(y);
    y += rows * ROW_H + LANE_PAD * 2;
  });
  const H = y + 6;

  const sel = placed.find((p) => p.id === selected) ?? null;

  // ---------- zoom (keeps the centre of the view in place) ----------
  const zoomTo = useCallback(
    (next: number) => {
      const el = scrollRef.current;
      const clamped = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, next));
      if (el && W > 0) pendingCenter.current = (el.scrollLeft + el.clientWidth / 2) / W;
      setK(clamped);
    },
    [W]
  );

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el || pendingCenter.current === null) return;
    el.scrollLeft = pendingCenter.current * W - el.clientWidth / 2;
    pendingCenter.current = null;
  }, [W]);

  const fit = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const base = totalWidth(buildSegments(epochs, events, 1));
    pendingCenter.current = 0.5;
    setK(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, el.clientWidth / base)));
  }, [epochs, events]);

  // Ctrl/⌘ + wheel zooms; plain wheel scrolls as usual.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      setK((cur) => {
        const next = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, cur * (e.deltaY < 0 ? 1.15 : 1 / 1.15)));
        const rect = el.getBoundingClientRect();
        const w = el.scrollWidth;
        pendingCenter.current = (el.scrollLeft + (e.clientX - rect.left)) / w;
        return next;
      });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // ---------- minimap ----------
  const frame = useRef(0);
  const syncView = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (!el || !el.scrollWidth) return;
      setView({ left: el.scrollLeft / el.scrollWidth, width: el.clientWidth / el.scrollWidth });
    });
  }, []);
  useEffect(() => {
    syncView();
    window.addEventListener('resize', syncView);
    return () => window.removeEventListener('resize', syncView);
  }, [syncView, W]);

  const jumpTo = (ratio: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: ratio * el.scrollWidth - el.clientWidth / 2, behavior: 'smooth' });
  };

  const textFont = isBn ? 'font-bn-text' : 'font-academic';
  const metaFont = isBn ? 'font-bn-text' : 'font-mono';
  const btn =
    'h-8 min-w-8 px-2 inline-flex items-center justify-center border border-archival dark:border-archival-border bg-paper-tint dark:bg-archival-surface hover:border-terracotta hover:text-terracotta transition-colors text-sm';

  return (
    <div className="deep-timeline">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <button type="button" className={btn} onClick={() => zoomTo(k / 1.4)} aria-label={labels.zoomOut} title={labels.zoomOut}>
          −
        </button>
        <button type="button" className={btn} onClick={() => zoomTo(k * 1.4)} aria-label={labels.zoomIn} title={labels.zoomIn}>
          +
        </button>
        <button type="button" className={`${btn} text-xs ${metaFont}`} onClick={fit}>
          {labels.fit}
        </button>
        <p className={`text-xs text-ink/60 dark:text-archival-pencil ${isBn ? 'font-bn-text' : 'font-academic italic'}`}>
          {labels.scaleNote}
        </p>
      </div>

      <div className="flex border border-archival dark:border-archival-border">
        {/* Lane labels */}
        <div className="relative shrink-0 w-24 sm:w-36 border-r border-archival dark:border-archival-border bg-paper-tint/70 dark:bg-archival-surface" style={{ height: H }}>
          {domains.map((d, i) => (
            <div
              key={d.id}
              className={`absolute left-0 right-0 px-2 sm:px-3 flex items-center text-[10px] sm:text-[11px] leading-tight text-ink/70 dark:text-archival-pencil ${isBn ? 'font-bn-text' : 'font-mono uppercase tracking-wide'}`}
              style={{ top: laneTops[i], height: rowsPerLane[i] * ROW_H + LANE_PAD * 2 }}
            >
              {d.label}
            </div>
          ))}
        </div>

        {/* Chart */}
        <div ref={scrollRef} className="relative overflow-x-auto overflow-y-hidden flex-1 min-w-0" onScroll={syncView}>
          <svg
            width={W}
            height={H}
            role="img"
            aria-label={labels.chart}
            className="block select-none"
          >
            <defs>
              {segments.map((s) => (
                <clipPath key={s.id} id={`tl-clip-${s.id}`}>
                  <rect x={s.x + 2} y={0} width={Math.max(0, s.width - 4)} height={HEADER_H + AXIS_H} />
                </clipPath>
              ))}
            </defs>

            {/* Epoch bands */}
            {segments.map((s, i) => (
              <g key={s.id}>
                <rect
                  x={s.x}
                  y={0}
                  width={s.width}
                  height={H}
                  className={i % 2 ? 'fill-ink/[0.035] dark:fill-white/[0.03]' : 'fill-transparent'}
                />
                <g clipPath={`url(#tl-clip-${s.id})`}>
                  <a href={`/${locale}/epoch/${s.id}/`}>
                    <text x={s.x + 10} y={19} className={`fill-ink dark:fill-archival-bone text-[13px] ${isBn ? 'font-bn-head' : 'font-headline italic'}`}>
                      {s.title}
                    </text>
                  </a>
                  <text x={s.x + 10} y={36} className={`fill-ink/55 dark:fill-archival-pencil text-[10px] ${metaFont}`}>
                    {s.period}
                  </text>
                </g>
                {i > 0 && (
                  <g className="stroke-terracotta/70" strokeWidth={1.5}>
                    {/* axis break: the scale changes here */}
                    <line x1={s.x - 4} y1={HEADER_H + 10} x2={s.x} y2={HEADER_H + 20} />
                    <line x1={s.x} y1={HEADER_H + 10} x2={s.x + 4} y2={HEADER_H + 20} />
                    <line x1={s.x} y1={HEADER_H + AXIS_H} x2={s.x} y2={H} className="stroke-ink/10 dark:stroke-white/10" strokeWidth={1} />
                  </g>
                )}
                {ticksFor(s).map((t) => {
                  const tx = s.x + ((t - s.start) / (s.end - s.start)) * s.width;
                  return (
                    <g key={t}>
                      <line x1={tx} x2={tx} y1={HEADER_H + 16} y2={HEADER_H + 22} className="stroke-ink/40 dark:stroke-archival-pencil" />
                      <text x={tx} y={HEADER_H + 12} textAnchor="middle" className={`fill-ink/55 dark:fill-archival-pencil text-[10px] ${metaFont}`}>
                        {yearLabel(t, locale)}
                      </text>
                    </g>
                  );
                })}
              </g>
            ))}

            {/* Axis and lane separators */}
            <line x1={0} x2={W} y1={HEADER_H + 22} y2={HEADER_H + 22} className="stroke-ink/30 dark:stroke-archival-borderLight" />
            {laneTops.slice(1).map((t, i) => (
              <line key={i} x1={0} x2={W} y1={t} y2={t} className="stroke-ink/10 dark:stroke-white/10" strokeDasharray="2 4" />
            ))}

            {/* Records */}
            {placed.map((p) => {
              const cy = laneTops[p.lane] + LANE_PAD + p.row * ROW_H + ROW_H / 2;
              const isSel = p.id === selected;
              return (
                <a
                  key={p.id}
                  href={p.href}
                  aria-label={`${p.date}: ${p.headline}`}
                  onMouseEnter={() => setSelected(p.id)}
                  onFocus={() => setSelected(p.id)}
                  className="group outline-none"
                >
                  <title>{`${p.date} — ${p.headline}`}</title>
                  {p.x2 !== undefined ? (
                    <rect
                      x={p.x}
                      y={cy - 4}
                      width={p.x2 - p.x}
                      height={8}
                      rx={4}
                      className={`${p.approx ? 'fill-terracotta/35' : 'fill-terracotta/70'} stroke-terracotta group-hover:fill-terracotta group-focus-visible:fill-terracotta`}
                      strokeWidth={isSel ? 2 : 1}
                      strokeDasharray={p.approx ? '3 2' : undefined}
                    />
                  ) : (
                    <circle
                      cx={p.x}
                      cy={cy}
                      r={isSel ? 7 : 5}
                      className={`${p.approx ? 'fill-paper dark:fill-archival-base' : 'fill-terracotta'} stroke-terracotta group-hover:fill-terracotta group-focus-visible:fill-terracotta`}
                      strokeWidth={p.approx ? 1.5 : 1}
                    />
                  )}
                  {isSel && (
                    <circle cx={p.x2 !== undefined ? (p.x + p.x2) / 2 : p.x} cy={cy} r={11} className="fill-none stroke-terracotta/50" strokeWidth={1} />
                  )}
                </a>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Minimap */}
      <svg
        className="mt-2 w-full h-6 block cursor-pointer"
        viewBox="0 0 1000 24"
        preserveAspectRatio="none"
        role="button"
        tabIndex={0}
        aria-label={labels.minimap}
        onClick={(e) => {
          const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
          jumpTo((e.clientX - r.left) / r.width);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') jumpTo(view.left);
          if (e.key === 'ArrowRight') jumpTo(view.left + view.width);
        }}
      >
        {segments.map((s, i) => (
          <rect key={s.id} x={(s.x / W) * 1000} y={6} width={(s.width / W) * 1000} height={12} className={i % 2 ? 'fill-ink/15 dark:fill-white/15' : 'fill-ink/[0.07] dark:fill-white/[0.07]'} />
        ))}
        {placed.map((p) => (
          <rect key={p.id} x={(p.x / W) * 1000 - 0.5} y={9} width={1} height={6} className="fill-terracotta" />
        ))}
        <rect x={view.left * 1000} y={1} width={Math.max(4, view.width * 1000)} height={22} className="fill-none stroke-terracotta" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Detail card */}
      <div className="mt-4 min-h-[8.5rem] border border-archival dark:border-archival-border bg-paper-tint/60 dark:bg-archival-surface p-4" aria-live="polite">
        {sel ? (
          <>
            <p className={`text-[11px] tracking-wider text-terracotta ${isBn ? 'font-bn-text' : 'font-mono uppercase'}`}>
              {sel.date}
              {sel.approx && <span className="ml-2 text-ink/50 dark:text-archival-pencil normal-case">({labels.approx})</span>}
            </p>
            <p className={`mt-1 text-lg leading-snug text-ink dark:text-archival-bone ${isBn ? 'font-bn-head' : 'font-headline'}`}>{sel.headline}</p>
            <p className={`mt-2 text-sm leading-relaxed text-ink/80 dark:text-archival-bone/90 ${textFont}`}>{sel.summary}</p>
            <a href={sel.href} className={`mt-3 inline-block text-sm text-terracotta hover:underline ${textFont}`}>
              {labels.open} →
            </a>
          </>
        ) : (
          <p className={`text-sm text-ink/60 dark:text-archival-pencil ${isBn ? 'font-bn-text' : 'font-academic italic'}`}>{labels.hint}</p>
        )}
      </div>
    </div>
  );
}

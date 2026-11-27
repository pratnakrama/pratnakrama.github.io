/**
 * Geometry for the deep-time timeline.
 *
 * The axis is piecewise linear: each epoch band gets a width based on how many
 * records it holds (a single linear scale from 20,000 BCE would leave 99% of
 * the axis empty). Within a band, position is linear in time, and each band
 * carries its own year ticks so the change of scale stays visible.
 */

export interface TLEpoch {
  id: string;
  start: number;
  end: number;
  title: string;
  period: string;
}
export interface TLEvent {
  id: string;
  /** Fractional years (BCE negative). */
  start: number;
  end?: number;
  approx: boolean;
  epoch: string;
  domain: string;
  headline: string;
  date: string;
  summary: string;
  href: string;
}
export interface Segment extends TLEpoch {
  x: number;
  width: number;
  count: number;
}

export const BAND_BASE = 140;
export const BAND_PER_EVENT = 64;

export function buildSegments(epochs: TLEpoch[], events: TLEvent[], k: number): Segment[] {
  let x = 0;
  return epochs.map((ep) => {
    const count = events.filter((e) => e.epoch === ep.id).length;
    const width = (BAND_BASE + BAND_PER_EVENT * count) * k;
    const seg = { ...ep, x, width, count };
    x += width;
    return seg;
  });
}

export function totalWidth(segments: Segment[]): number {
  const last = segments[segments.length - 1];
  return last ? last.x + last.width : 0;
}

/** Maps a fractional year to an x position (clamped into its band). */
export function xOf(year: number, segments: Segment[]): number {
  const seg =
    segments.find((s) => year >= s.start && year < s.end) ??
    (year < segments[0].start ? segments[0] : segments[segments.length - 1]);
  const t = Math.min(1, Math.max(0, (year - seg.start) / (seg.end - seg.start)));
  return seg.x + t * seg.width;
}

const STEPS = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000, 10000];

/** Round-year ticks inside a band, spaced at least `minPx` apart. */
export function ticksFor(seg: Segment, minPx = 72): number[] {
  const pxPerYear = seg.width / (seg.end - seg.start);
  const step = STEPS.find((s) => s * pxPerYear >= minPx) ?? STEPS[STEPS.length - 1];
  const first = Math.ceil(seg.start / step) * step;
  const out: number[] = [];
  for (let y = first; y < seg.end; y += step) {
    if (y === 0) continue; // no year 0
    // keep ticks off the band edges so labels don't collide with the break marks
    const x = (y - seg.start) * pxPerYear;
    if (x > 18 && x < seg.width - 18) out.push(y);
  }
  return out;
}

export interface Placed extends TLEvent {
  x: number;
  x2?: number;
  lane: number;
  row: number;
}

/**
 * Places events in domain lanes; events closer than `gap` px (or overlapping
 * ranges) stack into extra rows within the lane.
 */
export function placeEvents(
  events: TLEvent[],
  segments: Segment[],
  domains: string[],
  gap = 16
): { placed: Placed[]; rowsPerLane: number[] } {
  const rowsPerLane = domains.map(() => 1);
  const rowEnds: number[][] = domains.map(() => []);
  const placed: Placed[] = [];
  const sorted = [...events].sort((a, b) => a.start - b.start);
  for (const ev of sorted) {
    const lane = Math.max(0, domains.indexOf(ev.domain));
    const x = xOf(ev.start, segments);
    const x2 = ev.end !== undefined ? Math.max(x + 6, xOf(ev.end, segments)) : undefined;
    const ends = rowEnds[lane];
    let row = ends.findIndex((end) => x >= end + gap);
    if (row === -1) {
      row = ends.length;
      ends.push(0);
    }
    ends[row] = x2 ?? x;
    rowsPerLane[lane] = Math.max(rowsPerLane[lane], row + 1);
    placed.push({ ...ev, x, x2, lane, row });
  }
  return { placed, rowsPerLane };
}

import { type EpochBand } from '@/types/timeline';
import { EPOCH_BANDS } from '@/data/timeline-events';

/**
 * Contiguity of bands is enforced at build time by the content compiler
 * (lib/content/compile.ts).
 *
 * Returns the epoch band containing `sortKey`, using half-open
 * [startYear, endYear) boundaries. Events before the first band fall into
 * the first band; events after the last band fall into the last band.
 */
export function getEpochForSortKey(
  sortKey: number,
  bands: EpochBand[] = EPOCH_BANDS
): EpochBand | undefined {
  if (bands.length === 0) return undefined;
  if (sortKey < bands[0].startYear) return bands[0];
  const match = bands.find((b) => sortKey >= b.startYear && sortKey < b.endYear);
  return match ?? bands[bands.length - 1];
}

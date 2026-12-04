import type { Snapshot } from '../domain/types';
import { validateSnapshot } from '../domain/snapshot';
import demo from '../../../fixtures/demo/snapshot.json';

/**
 * Build-time snapshot selection. PUBLIC_DATA_MODE=verified requires a
 * verified snapshot at data/manifests/latest.json (produced by the ingestion
 * pipeline); until one exists, only the fixture mode can build.
 */
const requested = import.meta.env.PUBLIC_DATA_MODE ?? 'fixture';

const verifiedFiles = import.meta.glob<Snapshot>('../../../data/manifests/latest.json', {
  eager: true,
  import: 'default',
});

function load(): Snapshot {
  if (requested === 'verified') {
    const v = Object.values(verifiedFiles)[0];
    if (!v) throw new Error('PUBLIC_DATA_MODE=verified but data/manifests/latest.json does not exist.');
    return v;
  }
  return demo as Snapshot;
}

export const snapshot: Snapshot = load();

const errors = validateSnapshot(snapshot);
if (errors.length > 0) {
  throw new Error(`Snapshot ${snapshot.id} failed validation:\n- ${errors.join('\n- ')}`);
}

export const isDemo = snapshot.mode === 'fixture';

import { type CompiledContent, type CompiledEvent, type Epoch } from './schema';
import { granularityOf, toIso, toSortKey } from './dates';
import { type Issue } from './issues';
import { type LoadedContent } from './load';

/** Structural checks across files: epochs, cross-references, uniqueness. */
export function checkEpochs(epochs: Epoch[]): Issue[] {
  const issues: Issue[] = [];
  const file = 'content/epochs.yaml';
  const seen = new Set<string>();
  epochs.forEach((e, i) => {
    if (seen.has(e.id)) {
      issues.push({ level: 'error', rule: 'duplicate-id', file, id: e.id, message: 'duplicate epoch id' });
    }
    seen.add(e.id);
    const prev = epochs[i - 1];
    if (prev && e.startYear !== prev.endYear) {
      issues.push({
        level: 'error',
        rule: 'epoch-contiguity',
        file,
        id: e.id,
        message: `starts at ${e.startYear} but "${prev.id}" ends at ${prev.endYear}; bands must be contiguous`,
      });
    }
  });
  return issues;
}

export function findEpoch(epochs: Epoch[], sortKey: number): Epoch | undefined {
  return epochs.find((e) => sortKey >= e.startYear && sortKey < e.endYear);
}

export function compileContent(loaded: LoadedContent): {
  content: CompiledContent;
  issues: Issue[];
} {
  const issues: Issue[] = [...checkEpochs(loaded.epochs)];

  const domainIds = new Set<string>();
  for (const d of loaded.domains) {
    if (domainIds.has(d.id)) {
      issues.push({ level: 'error', rule: 'duplicate-id', file: 'content/domains.yaml', id: d.id, message: 'duplicate domain id' });
    }
    domainIds.add(d.id);
  }

  const sourceIds = new Set<string>();
  for (const { file, data } of loaded.sources) {
    if (sourceIds.has(data.id)) {
      issues.push({ level: 'error', rule: 'duplicate-id', file, id: data.id, message: 'duplicate source id' });
    }
    sourceIds.add(data.id);
  }

  const eventIds = new Set<string>();
  const events: CompiledEvent[] = [];
  for (const { file, data } of loaded.events) {
    const err = (rule: string, message: string, field?: string) =>
      issues.push({ level: 'error', rule, file, id: data.id, field, message });

    if (eventIds.has(data.id)) err('duplicate-id', 'duplicate event id');
    eventIds.add(data.id);

    if (!domainIds.has(data.domain)) err('unknown-domain', `unknown domain "${data.domain}"`, 'domain');

    data.sources.forEach((s, i) => {
      if (!sourceIds.has(s)) err('unknown-source', `unknown source "${s}"`, `sources.${i}`);
    });
    if (new Set(data.sources).size !== data.sources.length) {
      err('duplicate-source', 'a source is listed more than once', 'sources');
    }
    if (new Set(data.tags).size !== data.tags.length) {
      err('duplicate-tag', 'a tag is listed more than once', 'tags');
    }

    const sortKey = toSortKey(data.date.start);
    const epoch = findEpoch(loaded.epochs, sortKey);
    if (!epoch) {
      err('outside-epochs', `date ${sortKey} falls outside every epoch band`, 'date.start');
    }

    events.push({
      ...data,
      sortKey,
      granularity: granularityOf(data.date.start, data.date.approx, Boolean(data.date.end)),
      iso: toIso(data.date.start),
      epochId: epoch?.id ?? '',
    });
  }

  events.sort((a, b) => a.sortKey - b.sortKey || a.id.localeCompare(b.id));

  return {
    content: {
      schemaVersion: 1,
      domains: loaded.domains,
      epochs: loaded.epochs,
      sources: loaded.sources.map((s) => s.data).sort((a, b) => a.id.localeCompare(b.id)),
      events,
    },
    issues,
  };
}

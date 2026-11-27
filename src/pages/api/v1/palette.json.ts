import type { APIRoute } from 'astro';
import { json } from '@/lib/api';
import { domains, epochs, events } from '@/lib/registry';

/** Compact index for the command palette (loaded on first open). */
export const GET: APIRoute = () =>
  json({
    events: events.map((e) => ({
      id: e.id,
      y: e.date.start.year,
      m: e.date.start.month,
      d: e.date.start.day,
      epoch: e.epochId,
      tags: e.tags,
      en: [e.headline.en, e.date.display.en],
      bn: [e.headline.bn, e.date.display.bn],
    })),
    epochs: epochs.map((e) => ({ id: e.id, en: [e.title.en, e.period.en], bn: [e.title.bn, e.period.bn] })),
    domains: domains.map((d) => ({ id: d.id, en: d.label.en, bn: d.label.bn })),
  });

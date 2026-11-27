import type { APIRoute } from 'astro';
import { csvField, eventUrls } from '@/lib/api';
import { events } from '@/lib/registry';

const COLUMNS = [
  'id', 'start_year', 'start_month', 'start_day', 'end_year', 'approx', 'date_en', 'date_bn',
  'epoch', 'domain', 'headline_en', 'headline_bn', 'record_en', 'record_bn', 'sources', 'tags', 'url_en', 'url_bn',
] as const;

export const GET: APIRoute = ({ site }) => {
  const rows = events.map((ev) => {
    const urls = eventUrls(ev, site);
    return [
      ev.id, ev.date.start.year, ev.date.start.month, ev.date.start.day, ev.date.end?.year, ev.date.approx,
      ev.date.display.en, ev.date.display.bn, ev.epochId, ev.domain, ev.headline.en, ev.headline.bn,
      ev.record.en, ev.record.bn, ev.sources.join(';'), ev.tags.join(';'), urls.en, urls.bn,
    ].map(csvField).join(',');
  });
  // BOM so spreadsheet apps detect UTF-8 (Bengali text).
  return new Response('﻿' + [COLUMNS.join(','), ...rows].join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/csv; charset=utf-8' },
  });
};

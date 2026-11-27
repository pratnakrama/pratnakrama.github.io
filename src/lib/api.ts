/** Shapes for the static open-data API under /api/v1/. */
import type { CompiledEvent } from '@/lib/content/schema';
import { localePath, paths } from '@/lib/i18n';

export const API_VERSION = 1;

export function eventUrls(ev: CompiledEvent, site: URL | undefined) {
  return {
    en: new URL(localePath('en', paths.event(ev.id)), site).href,
    bn: new URL(localePath('bn', paths.event(ev.id)), site).href,
  };
}

export function apiEvent(ev: CompiledEvent, site: URL | undefined) {
  const { sortKey, granularity, iso, epochId, ...record } = ev;
  return { ...record, epoch: epochId, sortKey, granularity, iso, urls: eventUrls(ev, site) };
}

export function json(data: unknown) {
  return new Response(JSON.stringify(data, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

/** RFC 4180 field quoting. */
export function csvField(value: unknown): string {
  const s = value === undefined || value === null ? '' : String(value);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

import { messages, type MessageKey } from './messages';
import type { Lang, Localized } from '../domain/types';

export type { MessageKey };
export type Translator = (key: MessageKey, vars?: Record<string, string | number>) => string;

export function translator(lang: Lang): Translator {
  const dict = messages[lang];
  return (key, vars) => {
    let s = dict[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
    return s;
  };
}

export const pick = (l: Localized, lang: Lang) => l[lang];

/** Public route identifiers; the same path exists under /en/. */
export type Route =
  | ''
  | 'rates/'
  | 'banks/'
  | `banks/${string}/`
  | 'methodology/'
  | 'sources/'
  | 'status/'
  | 'about/'
  | 'privacy/'
  | 'tools/actual-charge/'
  | 'words/';

const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

export function href(lang: Lang, route: Route): string {
  return `${BASE}${lang === 'en' ? 'en/' : ''}${route}`;
}

/** URL of a file under public/, respecting the deploy base path. */
export function asset(path: string): string {
  return `${BASE}${path.replace(/^\//, '')}`;
}

export const contactEmail = 'synagogueofsodom@gmail.com';

/** "3 ডিসেম্বর 2026" style date in Asia/Dhaka. Date-only strings stay date-only. */
export function formatDate(isoDate: string, lang: Lang): string {
  const d = new Date(`${isoDate}T00:00:00+06:00`);
  return new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-GB', {
    timeZone: 'Asia/Dhaka',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(d);
}

export function formatDateTime(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-GB', {
    timeZone: 'Asia/Dhaka',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(iso));
}

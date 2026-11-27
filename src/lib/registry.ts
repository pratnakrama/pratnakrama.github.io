/**
 * Build-time accessors over the compiled content, for Astro pages and API routes.
 */
import { CONTENT } from '@/data/timeline-events';
import type { CompiledEvent, Domain, Epoch, Source } from '@/lib/content/schema';

export const events: CompiledEvent[] = CONTENT.events;
export const epochs: Epoch[] = CONTENT.epochs;
export const domains: Domain[] = CONTENT.domains;
export const sources: Source[] = CONTENT.sources;

const byId = <T extends { id: string }>(xs: T[]) => new Map(xs.map((x) => [x.id, x]));
const eventMap = byId(events);
const epochMap = byId(epochs);
const domainMap = byId(domains);
const sourceMap = byId(sources);

export const getEvent = (id: string) => eventMap.get(id);
export const getEpoch = (id: string) => epochMap.get(id);
export const getDomain = (id: string) => domainMap.get(id);
export const getSource = (id: string) => sourceMap.get(id);

export function mustGet<T>(value: T | undefined, what: string): T {
  if (value === undefined) throw new Error(`Missing ${what}`);
  return value;
}

export const allTags: string[] = Array.from(new Set(events.flatMap((e) => e.tags))).sort();

export function eventsInEpoch(id: string) {
  return events.filter((e) => e.epochId === id);
}
export function eventsInDomain(id: string) {
  return events.filter((e) => e.domain === id);
}
export function eventsWithTag(tag: string) {
  return events.filter((e) => e.tags.includes(tag));
}
export function eventsCitingSource(id: string) {
  return events.filter((e) => e.sources.includes(id));
}

export function neighbours(id: string): { prev?: CompiledEvent; next?: CompiledEvent } {
  const i = events.findIndex((e) => e.id === id);
  return { prev: i > 0 ? events[i - 1] : undefined, next: i >= 0 ? events[i + 1] : undefined };
}

/** Short reference line for an event: authored sourceLine, else its primary source title. */
export function sourceLineOf(ev: CompiledEvent) {
  return ev.sourceLine ?? mustGet(getSource(ev.sources[0]), `source ${ev.sources[0]}`).title;
}

import type { APIRoute } from 'astro';
import { API_VERSION, apiEvent, json } from '@/lib/api';
import { events } from '@/lib/registry';

export const GET: APIRoute = ({ site }) =>
  json({ apiVersion: API_VERSION, count: events.length, events: events.map((e) => apiEvent(e, site)) });

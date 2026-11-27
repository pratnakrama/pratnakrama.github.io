import type { APIRoute } from 'astro';
import { API_VERSION, json } from '@/lib/api';
import { domains, epochs, eventsInEpoch } from '@/lib/registry';

export const GET: APIRoute = () =>
  json({
    apiVersion: API_VERSION,
    epochs: epochs.map((e) => ({ ...e, events: eventsInEpoch(e.id).map((ev) => ev.id) })),
    domains,
  });

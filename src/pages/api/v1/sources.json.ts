import type { APIRoute } from 'astro';
import { API_VERSION, json } from '@/lib/api';
import { eventsCitingSource, sources } from '@/lib/registry';

export const GET: APIRoute = () =>
  json({
    apiVersion: API_VERSION,
    count: sources.length,
    sources: sources.map((s) => ({ ...s, citedBy: eventsCitingSource(s.id).map((e) => e.id) })),
  });

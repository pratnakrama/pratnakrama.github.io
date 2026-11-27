import type { APIRoute, GetStaticPaths } from 'astro';
import { API_VERSION, apiEvent, json } from '@/lib/api';
import { events, getSource } from '@/lib/registry';

export const getStaticPaths: GetStaticPaths = () => events.map((ev) => ({ params: { id: ev.id }, props: { ev } }));

export const GET: APIRoute = ({ props, site }) => {
  const ev = props.ev as (typeof events)[number];
  return json({
    apiVersion: API_VERSION,
    event: apiEvent(ev, site),
    sources: ev.sources.map((id) => getSource(id)),
  });
};

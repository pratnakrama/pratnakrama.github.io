import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOg } from '@/lib/og';
import { events, getDomain, getEpoch } from '@/lib/registry';

/**
 * Social preview image for each record: /og/en/{id}.png. Bengali pages use
 * the same image (see src/lib/og.ts for why there are no Bengali images).
 */
export const getStaticPaths: GetStaticPaths = () => events.map((ev) => ({ params: { id: ev.id }, props: { ev } }));

export const GET: APIRoute = ({ props }) => {
  const ev = props.ev as (typeof events)[number];
  const png = renderOg({
    eyebrow: ev.date.display.en,
    headline: ev.headline.en,
    footer: [getEpoch(ev.epochId)?.title.en, getDomain(ev.domain)?.label.en].filter(Boolean).join('  ·  '),
  });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};

import type { APIRoute } from 'astro';
import { renderOg } from '@/lib/og';
import { events } from '@/lib/registry';

/** Default social preview image for pages without their own: /og/site.png */
export const GET: APIRoute = () =>
  new Response(
    renderOg({
      eyebrow: 'c. 10,000 BCE – present',
      headline: 'A bilingual register of Bengal and Bangladesh',
      footer: `${events.length} records  ·  gazettes, statutes, inscriptions, excavation reports`,
    }),
    { headers: { 'Content-Type': 'image/png' } }
  );

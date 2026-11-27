import type { APIRoute, GetStaticPaths } from 'astro';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

/**
 * Self-hosts the Sveltia CMS bundle and the chunks it loads on demand
 * (it looks next to its own script first, then falls back to a CDN).
 */
const DIST = join(process.cwd(), 'node_modules', '@sveltia', 'cms', 'dist');

function list(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? list(path) : [path];
  });
}

export const getStaticPaths: GetStaticPaths = () =>
  list(DIST)
    .filter((p) => p.endsWith('.js') && !p.endsWith('sveltia-cms.mjs'))
    .map((p) => relative(DIST, p).split(sep).join('/'))
    .filter((p) => p === 'sveltia-cms.js' || p.startsWith('chunks/'))
    .map((asset) => ({ params: { asset } }));

export const GET: APIRoute = ({ params }) =>
  new Response(readFileSync(join(DIST, params.asset!)), {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  });

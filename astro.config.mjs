// @ts-check
import { readFileSync, existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Deployed as the GitHub Pages user site for this repository, so no base path.
// Override with SITE_URL when deploying elsewhere (e.g. a custom domain).
const site = process.env.SITE_URL || 'https://kalrekha.github.io';

// Tag pages with a single record are marked noindex (see pages/[locale]/tag);
// keep them out of the sitemap too. Content is compiled before `astro build`.
const contentFile = new URL('./src/data/generated/content.json', import.meta.url);
const tagCounts = new Map();
if (existsSync(contentFile)) {
  const { events } = JSON.parse(readFileSync(contentFile, 'utf8'));
  for (const ev of events) for (const t of ev.tags) tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1);
}

/** @param {string} page */
function inSitemap(page) {
  const path = new URL(page).pathname;
  if (path === '/' || path === '/api/v1/' || path.startsWith('/admin/')) return false;
  if (/^\/(?:en|bn)\/records\/$/.test(path)) return false; // redirect to home
  const tag = path.match(/^\/(?:en|bn)\/tag\/([^/]+)\/$/);
  if (tag) return (tagCounts.get(decodeURIComponent(tag[1])) ?? 0) >= 2;
  return true;
}

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', bn: 'bn' },
      },
      filter: inSitemap,
    }),
  ],
});

// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow
// (actions/configure-pages). Locally the site is served from "/".
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react()],
  devToolbar: { enabled: false },
  // The snapshot lives in the repository root (fixtures/, data/).
  vite: { server: { fs: { allow: ['..'] } } },
});

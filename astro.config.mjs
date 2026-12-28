// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://scansportscards.com',
  trailingSlash: 'never',
  redirects: {
    '/sitemap.xml': '/sitemap-index.xml',
  },
  // The day every page last changed. A change to some pages only needs `serialize` with a date per page.
  integrations: [sitemap({ lastmod: new Date('2026-12-28') })],
  build: {
    inlineStylesheets: 'always',
  },
});

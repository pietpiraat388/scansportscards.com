// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { guides, home } from './src/data';
import { calculatorPage } from './src/data/grading-calculator';

/** @type {Map<string, string>} */
const modifiedByPath = new Map([
  ['/', home.dateModified],
  [calculatorPage.path, calculatorPage.dateModified],
  ...guides.map((g) => /** @type {const} */ ([g.path, g.dateModified])),
]);

export default defineConfig({
  site: 'https://scansportscards.com',
  trailingSlash: 'never',
  redirects: {
    '/sitemap.xml': '/sitemap-index.xml',
  },
  integrations: [
    sitemap({
      serialize(item) {
        const lastmod = modifiedByPath.get(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  build: {
    inlineStylesheets: 'always',
  },
});

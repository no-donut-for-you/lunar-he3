// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import { satteri } from '@astrojs/markdown-satteri';
import { externalLinks } from './src/lib/externalLinks.ts';

export default defineConfig({
  site: 'https://helunar.com',
  trailingSlash: 'always',
  integrations: [preact()],
  // Links that leave helunar.com open in a new tab, in every markdown and content page.
  markdown: { processor: satteri({ hastPlugins: [externalLinks] }) },
  // Page CSS is small (a few KB gzip): inline it so no stylesheet blocks first paint. No CSP restricts inline styles.
  build: { inlineStylesheets: 'always' },
  vite: {
    define: { CESIUM_BASE_URL: JSON.stringify('/cesium/') },
  },
});

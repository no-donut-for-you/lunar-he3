// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

export default defineConfig({
  site: 'https://helunar.com',
  trailingSlash: 'always',
  integrations: [preact()],
  // Page CSS is small (a few KB gzip): inline it so no stylesheet blocks first paint. No CSP restricts inline styles.
  build: { inlineStylesheets: 'always' },
  vite: {
    define: { CESIUM_BASE_URL: JSON.stringify('/cesium/') },
  },
});

// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import { satteri } from '@astrojs/markdown-satteri';
import { externalLinks } from './src/lib/externalLinks.ts';

/** Writes the built URL of the Cesium globe chunk into the atlas code, which downloads it ahead (src/atlas/prefetch.ts). */
const GLOBE_PLACEHOLDER = '__HELUNAR_GLOBE_CHUNK__';
const globeChunk = {
  name: 'helunar-globe-chunk',
  apply: 'build',
  /** @param {unknown} _ @param {Record<string, { type: string; code?: string; fileName: string; facadeModuleId?: string | null }>} bundle */
  generateBundle(_, bundle) {
    const chunks = Object.values(bundle).filter((c) => c.type === 'chunk');
    const globe = chunks.find((c) => c.facadeModuleId?.endsWith('/src/atlas/globe.ts'));
    if (!globe) return;
    for (const c of chunks) if (c.code?.includes(GLOBE_PLACEHOLDER)) c.code = c.code.replaceAll(GLOBE_PLACEHOLDER, `/${globe.fileName}`);
  },
};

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
    plugins: [globeChunk],
  },
});

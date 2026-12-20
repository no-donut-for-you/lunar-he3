// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import { satteri } from '@astrojs/markdown-satteri';
import { fileURLToPath } from 'node:url';
import { externalLinks } from './src/lib/externalLinks.ts';
import { blockAt, writeBlocks } from './src/atlas/build/gridBlocks.ts';
import { lightImageAt, writeLightImages } from './src/atlas/build/lightImages.ts';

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

/**
 * Atlas assets made from the data at build time: the place-panel grids cut into blocks (src/atlas/blocks.ts) and the
 * light globe's lighter image copies (src/atlas/build/lightImages.ts). Written into the build, made on request in dev.
 * @type {import('astro').AstroIntegration}
 */
const atlasAssets = {
  name: 'helunar-atlas-assets',
  hooks: {
    'astro:server:setup': ({ server }) => {
      server.middlewares.use((req, res, next) => {
        const path = (req.url ?? '').split('?')[0];
        const block = path.startsWith('/gridblocks/') ? blockAt(path) : null;
        if (block) { res.setHeader('Content-Type', 'application/octet-stream'); res.end(block); return; }
        const image = lightImageAt(path);
        if (!image) return next();
        image.then((b) => { res.setHeader('Content-Type', 'image/webp'); res.end(b); }, next);
      });
    },
    'astro:build:done': async ({ dir, logger }) => {
      const out = fileURLToPath(dir);
      logger.info(`${writeBlocks(out)} grid blocks, ${await writeLightImages(out)} light globe images`);
    },
  },
};

export default defineConfig({
  site: 'https://helunar.com',
  trailingSlash: 'always',
  integrations: [preact(), atlasAssets],
  // Links that leave helunar.com open in a new tab, in every markdown and content page.
  markdown: { processor: satteri({ hastPlugins: [externalLinks] }) },
  // Page CSS is small (a few KB gzip): inline it so no stylesheet blocks first paint. No CSP restricts inline styles.
  build: { inlineStylesheets: 'always' },
  vite: {
    define: { CESIUM_BASE_URL: JSON.stringify('/cesium/') },
    plugins: [globeChunk],
  },
});

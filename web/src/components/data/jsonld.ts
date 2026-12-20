import type { Release } from './release';
import type { Cff } from './cff';
import { manifest } from '@/story/legends';

const SITE = 'https://helunar.com';
const doiOf = (c = '') => c.match(/doi:\s*(\S+)/i)?.[1]?.replace(/[.,;]$/, '');
const FORMAT: Record<string, string> = { tif: 'image/tiff; application=geotiff; profile=cloud-optimized', zip: 'application/zip', csv: 'text/csv' };

/** schema.org Dataset for Google Dataset Search. */
export function datasetLd(r: Release, cff: Cff, o: { name: string; description: string; url: string; citation: string }) {
  const sources = new Map<string, { '@type': 'CreativeWork'; name: string; url?: string }>();
  for (const l of Object.values(manifest().layers ?? {})) {
    const s = l.source;
    if (!s?.citation || sources.has(s.title)) continue;
    const doi = doiOf(s.citation);
    sources.set(s.title, { '@type': 'CreativeWork', name: s.title, ...(doi ? { url: `https://doi.org/${doi}` } : {}) });
  }
  const download = (f: { name: string; url?: string; bytes?: number }) => ({
    '@type': 'DataDownload', name: f.name, contentUrl: new URL(f.url ?? '', SITE).toString(),
    encodingFormat: FORMAT[f.name.split('.').pop() ?? ''] ?? 'application/octet-stream',
    ...(f.bytes ? { contentSize: `${f.bytes} B` } : {}),
  });
  const files = [...(r.zip ? [r.zip] : []), ...r.tiffs, ...r.fine, ...(r.sites ? [r.sites] : [])].filter((f) => f.url);
  return {
    '@context': 'https://schema.org', '@type': 'Dataset',
    name: o.name, description: o.description, url: o.url,
    version: cff.version ?? r.id.toUpperCase(),
    ...(cff.date ? { datePublished: cff.date } : {}),
    license: 'https://creativecommons.org/licenses/by/4.0/',
    isAccessibleForFree: true,
    creator: { '@type': 'Organization', name: 'Helunar', url: SITE },
    keywords: ['Moon', 'helium-3', 'lunar regolith', 'TiO2', 'GeoTIFF'],
    spatialCoverage: { '@type': 'Place', name: 'Moon' },
    temporalCoverage: '1969/2026',
    distribution: files.map(download),
    isBasedOn: [...sources.values()],
    citation: o.citation,
  };
}

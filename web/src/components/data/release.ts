import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import { createHash } from 'node:crypto';
import { numberFormat } from '@/lib/num';

/** Build-time reader for a data release in data/release/<id>/, served at /downloads/<id>/. Every part may be missing. */
export const RELEASE = 'lha-1.3.2';
/** Earlier releases, newest first, kept byte-identical and downloadable. */
export const PREVIOUS = ['lha-1.3.1', 'lha-1.3', 'lha-1.2', 'lha-1.1'];
const ROOT = join(process.cwd(), '..', 'data', 'release');

interface Layer { title?: string; units?: string; credit?: string; cog?: string; source?: { credit?: string; licence?: string } }
export interface ReleaseFile { name: string; url?: string; bytes?: number; sha256?: string; title?: string; units?: string; licence?: string; credit?: string }
export interface Release { id: string; ready: boolean; date?: string; zip?: ReleaseFile; tiffs: ReleaseFile[]; fine: ReleaseFile[]; sites?: ReleaseFile; sumsUrl?: string; citation?: string; changelog?: string }

/** Units of the near-side detail COGs in fine/ (not in the grids manifest). */
const FINE_UNITS: Record<string, string> = { he3_fine: 'ppb', he3_fine_low: 'ppb', he3_fine_high: 'ppb', he3_fine_sigma: 'ppb', he3_fine_quality: 'code' };

const read = (p: string) => { try { return readFileSync(p, 'utf8'); } catch { return undefined; } };
const hash = (p: string) => { try { return createHash('sha256').update(readFileSync(p)).digest('hex'); } catch { return undefined; } };
const size = (p: string) => { try { return statSync(p).size; } catch { return undefined; } };

/** "hash  path" lines (sha256sum format, optional "*" binary marker). */
function sums(DIR: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const line of (read(join(DIR, 'SHA256SUMS')) ?? '').split('\n')) {
    const m = line.trim().match(/^([0-9a-f]{64})\s+\*?(?:\.\/)?(.+)$/i);
    if (m) out.set(m[2], m[1].toLowerCase());
  }
  return out;
}

function layers(DIR: string): Record<string, Layer> {
  for (const p of [join(DIR, 'grids', 'manifest.json'), join(DIR, 'manifest.json'), join(process.cwd(), 'public', 'grids', 'manifest.json')]) {
    const raw = read(p);
    if (raw) { try { return JSON.parse(raw).layers ?? {}; } catch { /* try the next one */ } }
  }
  return {};
}

const list = (dir: string, ext: string) => { try { return readdirSync(dir).filter((f) => f.endsWith(ext)).sort(); } catch { return []; } };

export function loadRelease(release = RELEASE): Release {
  const DIR = join(ROOT, release);
  const URL_BASE = `/downloads/${release}/`;
  const ready = existsSync(DIR);
  const hashes = sums(DIR);
  const meta = layers(DIR);
  const file = (rel: string, path: string, url: string): ReleaseFile => ({ name: basename(rel), url, bytes: size(path), sha256: hashes.get(rel) });
  // The zip cannot list its own checksum, so it is hashed here.
  const zipFile = (rel: string, path: string, url: string) => { const f = file(rel, path, url); return { ...f, sha256: f.sha256 ?? hash(path) }; };
  const byCog = new Map(Object.entries(meta).map(([k, l]) => [basename(l.cog ?? `${k}.tif`), l]));
  const names = ready ? [...new Set([...[...hashes.keys()].filter((f) => f.endsWith('.tif')), ...list(DIR, '.tif')])] : [...byCog.keys()].filter((n) => n.endsWith('.tif'));
  const tiffs = names.filter((rel) => !rel.includes('/')).map((rel) => {
    const l = byCog.get(basename(rel));
    const f: ReleaseFile = ready ? file(rel, join(DIR, rel), URL_BASE + rel) : { name: basename(rel) };
    return { ...f, title: l?.title, units: l?.units, licence: l?.source?.licence, credit: l?.source?.credit ?? l?.credit };
  });
  const fine = names.filter((rel) => rel.startsWith('fine/')).map((rel) => {
    const key = basename(rel, '.tif');
    return { ...file(rel, join(DIR, rel), URL_BASE + rel), title: key, units: FINE_UNITS[key] };
  });
  const sites = hashes.has('sites.csv') ? { ...file('sites.csv', join(DIR, 'sites.csv'), `${URL_BASE}sites.csv`), title: 'sites', units: 'ppb, wt%' } : undefined;
  const zipIn = list(DIR, '.zip')[0];
  const zipUp = list(ROOT, '.zip').find((f) => f.includes(release));
  const zip = zipIn ? zipFile(zipIn, join(DIR, zipIn), URL_BASE + zipIn) : zipUp ? zipFile(zipUp, join(ROOT, zipUp), `/downloads/${zipUp}`) : undefined;
  return {
    id: release, ready, zip, tiffs, fine, sites,
    sumsUrl: hashes.size ? `${URL_BASE}SHA256SUMS` : undefined,
    citation: read(join(DIR, 'CITATION.cff')),
    date: read(join(DIR, 'CITATION.cff'))?.match(/^date-released:\s*"?([\d-]+)/m)?.[1],
    changelog: read(join(DIR, 'CHANGELOG.md')),
  };
}

/** Bytes in the locale's number format, e.g. "4.1 MB". */
export function fmtBytes(n: number | undefined, locale: string, digits = 1): string {
  if (n == null) return '';
  const units = ['B', 'kB', 'MB', 'GB'];
  let i = 0; let v = n;
  while (v >= 1000 && i < units.length - 1) { v /= 1000; i++; }
  return `${numberFormat(locale, { maximumFractionDigits: i ? digits : 0 }).format(v)} ${units[i]}`;
}

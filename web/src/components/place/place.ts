import sites from '@/data/sites.json';
import landings from '@/data/landings.json';
import { distanceKm } from '@/atlas/geo';
import { placeGround, placeValues } from '@/atlas/build/placeStats';
import { HE3_MAX_LAT } from '@/atlas/reading';
import type { Mission, Site } from '@/atlas/types';
import { independentRows, looRows, registered, type ScoreRow } from '@/components/learn/predictions';
import { manifest } from '@/story/legends';

export const SITES = sites as Site[];
const MISSIONS = landings as Mission[];

interface V { name: string; measured: number; measuredHigh?: number; doi?: string; measuredDois?: string[]; authors?: string; year?: number; source?: string; measuredSource?: string; measuredHighSource?: string }
const validation = () => ((manifest().layers?.he3 as { validation?: V[] } | undefined)?.validation ?? []);

/** Sources of a site's measured value: Slyuta et al. (2007) for Luna 16 and 24 (methodology S23), the per-sample
 * dataset for the bulk-soil means (S58), and the DOIs printed in the source text (Chang'e). */
const SLYUTA = { label: 'Slyuta, Abdrakhimov and Galimov (2007), LPSC XXXVIII, abstract 2175', url: 'https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf' };
const DATASET = { label: 'Helunar per-sample calibration dataset (data/calibration/samples.csv)', url: 'https://github.com/no-donut-for-you/lunar-he3/blob/main/data/calibration/samples.csv' };
function sourcesOf(v: V) {
  const text = [v.measuredSource ?? v.source, v.measuredHighSource].filter(Boolean).join(' ');
  const dois = v.measuredDois?.length ? v.measuredDois : v.doi ? [v.doi] : [...new Set([...text.matchAll(/doi:(10\.\d{4,9}\/[^\s,;:]+[^\s,;:.)])/g)].map((m) => m[1]))];
  const out = dois.map((d) => ({ label: `doi:${d}`, url: `https://doi.org/${d}` }));
  if (/^Slyuta/.test(v.measuredSource ?? '')) out.push(SLYUTA);
  else if (/^Eugster/.test(v.measuredSource ?? '')) out.push({ label: (v.measuredSource ?? '').split(',').slice(0, 2).join(','), url: DATASET.url });
  else if (!out.length) out.push(DATASET);
  return out;
}

export const placeStaticPaths = (locales: ReadonlyArray<{ path: string }>) => locales.flatMap((l) => SITES.map((s) => ({ params: { locale: l.path, id: s.id } })));

/** Everything a place page shows, from the same grids and tables as the atlas. */
export function placeData(id: string) {
  const site = SITES.find((s) => s.id === id)!;
  const he3 = placeValues([site])[0];
  const polar = Math.abs(site.lat) > HE3_MAX_LAT;
  const v = site.sample ? validation().find((x) => x.name === site.sample) : undefined;
  const tests: ScoreRow[] = site.sample ? [...looRows(), ...independentRows()].filter((r) => r.name === site.sample) : [];
  const sampleSources = v ? sourcesOf(v) : [];
  const samples = SITES.filter((s) => s.sample && s.id !== id)
    .map((s) => ({ site: s, km: distanceKm(site, s), v: validation().find((x) => x.name === s.sample) }))
    .sort((a, b) => a.km - b.km).slice(0, 3);
  const missions = MISSIONS.map((m) => ({ m, km: distanceKm(site, m) })).filter((x) => x.km < 600).sort((a, b) => a.km - b.km).slice(0, 5);
  const planned = registered.predictions.filter((p) => 'place' in p && p.place === id);
  const layers = manifest().layers ?? {};
  const credits = ['rocks', 'workable10', 'regolith'].map((k) => layers[k]?.source).filter((s): s is NonNullable<typeof s> => !!s);
  return {
    site, polar, he3: polar ? null : he3, ground: placeGround(site), sample: v ?? null, tests, sampleSources, samples, missions, planned, credits,
    model: String(manifest().model ?? ''),
  };
}
export type PlaceData = ReturnType<typeof placeData>;

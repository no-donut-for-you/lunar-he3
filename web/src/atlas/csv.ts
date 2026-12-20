import type { Ground } from './ground';
import type { Manifest, Point, Stats } from './types';

const q = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

/** Region statistics with units and the source of every layer, so the file stands on its own. */
export function reportCsv(point: Point, radiusKm: number, stats: Record<string, Stats | null>, modelVersion: string, manifest?: Manifest | null): string {
  const rows = [['layer', 'units', 'mean', 'min', 'p10', 'p90', 'max', 'cells', 'source']];
  for (const [id, s] of Object.entries(stats)) {
    const l = manifest?.layers[id];
    if (s) rows.push([id, l?.units ?? '', ...[s.mean, s.min, s.p10, s.p90, s.max].map((n) => String(Math.round(n * 1000) / 1000)), String(s.count), l?.credit ?? '']);
  }
  const head = `# Helunar site report, model ${modelVersion}, center ${point.lat.toFixed(4)},${point.lon.toFixed(4)}, radius ${radiusKm} km, grid 0.25 deg. He-3 is a model estimate, not a measurement. Method: https://helunar.com/en/learn/method/ Licence: CC BY 4.0\n`;
  return head + rows.map((r) => r.map(q).join(',')).join('\n') + '\n';
}

export function downloadText(name: string, text: string, type = 'text/csv') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const r3 = (n: number | null | undefined) => (n == null ? '' : String(Math.round(n * 1000) / 1000));

/** One row per compared place: He-3 central, low and high, slope and how sure, with the model and the method. */
export function compareCsv(items: Array<{ name: string; point: Point; he3: number | null; low: number | null; high: number | null; slope: number | null; sure: string; area: boolean; ground?: Ground | null }>, modelVersion: string): string {
  const rows = [['place', 'lat', 'lon', 'he3_ppb', 'he3_low_ppb', 'he3_high_ppb', 'slope_deg', 'how_sure', 'value_kind', 'workable10_pct', 'workable5_pct', 'slope_median_deg', 'rocks_pct', 'regolith_m', 'regolith_nearest_km']];
  for (const i of items) {
    const g = i.ground;
    rows.push([i.name, i.point.lat.toFixed(4), i.point.lon.toFixed(4), r3(i.he3), r3(i.low), r3(i.high), r3(i.slope), i.sure, i.area ? 'area mean' : 'cell',
      r3(g?.workable10), r3(g?.workable5), r3(g?.slopeMedian), r3(g?.rocks), r3(g?.regolith), r3(g?.regolithNearestKm)]);
  }
  const head = `# Helunar comparison, model ${modelVersion}. He-3 is a model estimate, not a measurement. Ground columns (area means over 50 km, or the place's own circle): slope shares and rocks measured from orbit (LOLA, Diviner), regolith modelled (Rajsic et al. 2026, 67 point estimates). Method: https://helunar.com/en/learn/method/ Licence: CC BY 4.0\n`;
  return head + rows.map((r) => r.map(q).join(',')).join('\n') + '\n';
}

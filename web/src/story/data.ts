import type { Mark } from '@/components/ui/range';
import { manifest } from './legends';
import { numberFormat } from '@/lib/num';

/** Build-time story data: reading time, key figures resolved from the grids manifest, rounding. */
export type Kind = 'measured' | 'modelled' | 'claimed';
export interface KeyIn {
  short?: string; note?: string; kind: Kind; ref?: string; format?: string; unit?: string; rangeCaption?: string; measured?: string;
  range?: { low: number; central: number; high: number; min?: number; max?: number };
  marks?: Mark[];
}
export interface ChapterIn {
  /** claim: the chapter's finding as its page title; lead: two sentences; keyLabel: a short name for the key figure. */
  id: string; title: string; body: string; claim?: string; lead?: string; keyLabel?: string;
  figure?: { value: string; label: string; sources?: string[] };
  key?: KeyIn;
  map?: { site?: string; at?: string; layer?: string; label?: string };
  view?: { layer?: string; lat?: number; lon?: number; zoom?: number };
}
export interface Range { low: number; central: number; high: number; min?: number; max?: number; marks: Mark[] }
export interface KeyFigure {
  /** note: the line under the big number (the key's own, or the figure's short name). */
  kind: Kind; value: string; unit?: string; label: string; short: string; note: string; rangeCaption?: string;
  /** True when the range is ours (from the grids), false for a published span. */
  ours: boolean;
  range?: Range & { lowLabel: string; highLabel: string; label: string };
}

interface Inventory { tonnesTop3m: { low: number; central: number; high: number }; shareHighland: number; medianPpb: Record<string, number> }
interface Site { name: string; measured: number; modelled: number; low: number; high: number }
interface Eval { losoRmse?: number }
const he3 = () => (manifest().layers.he3 ?? {}) as { inventory?: Inventory; validation?: Site[]; validationLoo?: Record<string, Eval> };

export const inventory = () => he3().inventory;
/** The published model's own leave-one-site-out test (validationLoo "<model> / 10 tests", the release gate). */
export const modelEval = () => he3().validationLoo?.[`${String(manifest().model)} / 10 tests`];
/** Out-of-sample error of the central map (leave one site out, RMSE over the landing sites), ppb. */
export const looPpb = () => modelEval()?.losoRmse ?? 0;
/** Number of landing sites the map is tested at (Apollo and Luna, each left out in turn). */
export const fitSites = () => (he3().validation ?? []).filter((s) => !(s as { independent?: boolean }).independent).length;

/** Round to 3 significant digits, never finer than a thousand (66,632 to 67,000; 1,323,902 to 1,320,000). */
export function roundTonnes(n: number) {
  const step = Math.max(1000, 10 ** (Math.floor(Math.log10(Math.abs(n) || 1)) - 2));
  return Math.round(n / step) * step;
}

/** Rounded tonnes in the reader's number format; Japanese counts in 万 (10,000): 449,000 is 44.9万. */
export function formatTonnes(n: number, locale: string) {
  const r = roundTonnes(n);
  if (locale.startsWith('ja') && Math.abs(r) >= 1e4) return `${numberFormat(locale, { maximumFractionDigits: 1 }).format(r / 1e4)}万`;
  return numberFormat(locale).format(r);
}

const CJK = /[぀-ヿ㐀-鿿가-힯]/g;
/** Seconds to read a chapter's open page (lead and figure; the long text waits in an accordion): words at 200 a minute
 * (CJK characters at 450), plus 30 s for the figure, the range and the globe. */
export function readSeconds(c: ChapterIn, locale: string) {
  const text = [c.lead, c.figure?.value, c.figure?.label].filter(Boolean).join(' ');
  const cjk = /^(ja|zh)/.test(locale) ? (text.match(CJK) ?? []).length : 0;
  const words = text.replace(CJK, ' ').split(/\s+/).filter(Boolean).length;
  return (words / 200 + cjk / 450) * 60 + 30;
}

function resolveRange(k: KeyIn): Range | undefined {
  const marks = [...(k.marks ?? [])];
  if (k.ref === 'inventory') {
    const inv = inventory();
    return inv && { ...inv.tonnesTop3m, marks };
  }
  if (k.ref?.startsWith('site:')) {
    const s = he3().validation?.find((v) => v.name === k.ref!.slice(5));
    if (!s) return undefined;
    return { low: s.low, central: s.modelled, high: s.high, min: 0, marks: [{ value: s.measured, kind: 'measured', label: k.measured }, ...marks] };
  }
  return k.range && { ...k.range, marks };
}

/** The key figure of a chapter: big value, kind, optional range with marks, in the reader's number format. */
export function keyFigure(c: ChapterIn, locale: string, rangeText: (low: string, high: string) => string): KeyFigure | undefined {
  const k = c.key;
  if (!k) return undefined;
  const num = numberFormat(locale, { maximumFractionDigits: 1 });
  const fmt = (n: number) => (k.format ?? '{n}').replace('{n}', k.ref === 'inventory' ? formatTonnes(n, locale) : num.format(n));
  const r = resolveRange(k);
  const own = k.ref === 'inventory' && r;
  const value = own ? formatTonnes(r.central, locale) : c.figure?.value ?? '';
  const range = r && {
    ...r, lowLabel: fmt(r.low), highLabel: fmt(r.high),
    label: `${fmt(r.central)}; ${rangeText(fmt(r.low), fmt(r.high))}${r.marks.map((m) => `; ${m.label ?? ''} ${fmt(m.value)}`).join('')}`,
  };
  return {
    kind: k.kind, ours: !!k.ref, value, unit: own ? k.unit : undefined, label: c.keyLabel ?? c.figure?.label ?? '',
    short: k.short ?? (own ? fmt(r.central) : value), note: k.note ?? c.keyLabel ?? '', rangeCaption: k.rangeCaption, range,
  };
}

/** Atlas deep link for a chapter: a named place (?site=) or a point (?at=lat,lon), with the layer when it is not the default. */
export function mapQuery(m: ChapterIn['map']) {
  if (!m) return '';
  const q = new URLSearchParams();
  if (m.layer && m.layer !== 'he3') q.set('layer', m.layer);
  if (m.site) q.set('site', m.site);
  else if (m.at) q.set('at', m.at);
  const s = q.toString().replace(/%2C/g, ',');
  return s ? `?${s}` : '';
}

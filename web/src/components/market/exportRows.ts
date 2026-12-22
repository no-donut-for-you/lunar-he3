import market from '@/data/market.json';
import en from '@/i18n/locales/en.json';

/** The market tracker as reusable data (English): timeline, deals and supply, each with its confidence label and sources. */
type Src = (typeof market.sources)[number];
const CONF = en.market.confidence as Record<string, string>;
const SRC = new Map(market.sources.map((s) => [s.id, s]));
const sources = (ids: string[] = []) => ids.map((id) => SRC.get(id)).filter((s): s is Src => !!s);
export const LICENSE = 'CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Credit "Helunar (helunar.com)" and the original sources listed with each row.';

export interface ExportRow {
  section: 'timeline' | 'deal' | 'supply'; id: string; date: string | null; title: string; detail: string;
  confidence: string | null; confidenceLabel: string | null; sources: Array<{ title: string; publisher: string; url: string; accessed: string | null }>;
  fields: Record<string, unknown>;
}
const row = (section: ExportRow['section'], id: string, date: string | null, title: string, detail: string, x: { confidence?: string; sources?: string[] }, fields: Record<string, unknown>): ExportRow => ({
  section, id, date, title, detail, confidence: x.confidence ?? null, confidenceLabel: x.confidence ? CONF[x.confidence] ?? null : null,
  sources: sources(x.sources).map((s) => ({ title: s.title, publisher: s.publisher, url: s.url, accessed: s.accessed ?? null })), fields,
});
const rest = (o: Record<string, unknown>, drop: string[]) => Object.fromEntries(Object.entries(o).filter(([k]) => !drop.includes(k)));

export function exportRows(): ExportRow[] {
  const common = ['confidence', 'sources'];
  return [
    ...market.timeline.map((e, i) => row('timeline', `timeline-${i + 1}`, e.date, e.title, e.detail, e, rest(e, [...common, 'date', 'title', 'detail']))),
    ...market.contracts.map((c) => row('deal', c.id, c.date ?? null, `${c.buyer} ${c.gas ? 'buys helium-3 from' : 'signs with'} ${c.seller}`, [c.volume, c.period, c.note].filter(Boolean).join('. '), c, rest(c, [...common, 'id', 'date']))),
    ...market.supply.map((s) => row('supply', s.id, s.bar?.year != null ? String(s.bar.year) : null, s.name, s.note, s, rest(s, [...common, 'id', 'name', 'note']))),
  ];
}

const cell = (v: unknown) => { const s = v == null ? '' : typeof v === 'string' ? v : JSON.stringify(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };

export function exportCsv(): string {
  const head = ['section', 'id', 'date', 'title', 'detail', 'confidence', 'confidence_label', 'source_urls', 'source_titles', 'accessed', 'other_fields'];
  const lines = exportRows().map((r) => [r.section, r.id, r.date, r.title, r.detail, r.confidence, r.confidenceLabel,
    r.sources.map((s) => s.url).join(' '), r.sources.map((s) => `${s.title} (${s.publisher})`).join(' | '),
    [...new Set(r.sources.map((s) => s.accessed).filter(Boolean))].join(' '), Object.keys(r.fields).length ? r.fields : ''].map(cell).join(','));
  return [`# Helunar helium-3 market tracker, updated ${market.updated}. ${LICENSE}`, head.join(','), ...lines].join('\n') + '\n';
}

export function exportJson() {
  return { title: 'Helunar helium-3 market tracker', updated: market.updated, license: LICENSE, url: 'https://helunar.com/en/market/', notes: market.notes, rows: exportRows() };
}

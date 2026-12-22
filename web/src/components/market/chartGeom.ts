/** Geometry for the price history chart: years on x, log price on y, one range mark per row. Pure, so it is easy to test. */
/** `years`: the English period label, kept on translated rows (data/market.ts). */
export interface PriceRow { period: string; years?: string; low: number; high: number; note?: string; confidence?: string | null; sources?: string[] }
export type Kind = 'official' | 'reported' | 'estimate';
export interface Mark { row: PriceRow; kind: Kind; now: boolean; x: number; w: number; y: number; h: number; from: number; to: number }
export interface Frame { W: number; H: number; left: number; right: number; top: number; bottom: number }

export const Y0 = 35, Y1 = 4000, X0 = 2000, X1 = 2027;
export const Y_TICKS = [50, 100, 300, 1000, 3000];

/** Year span of a period label: "2009" -> [2009, 2010], "2024-2025" -> [2024, 2026], "pre-2008" -> [X0, 2008]. */
export function span(period: string): [number, number] {
  const years = period.match(/\d{4}/g)?.map(Number) ?? [X1 - 1];
  if (/^pre/i.test(period.trim())) return [X0, years[0]];
  return [years[0], (years[1] ?? years[0]) + 1];
}
export const spanOf = (r: Pick<PriceRow, 'period' | 'years'>) => span(r.years ?? r.period);

/** Colour follows the confidence label: verified sale (official), press report (reported), unconfirmed (estimate). */
export const kindOf = (r: PriceRow): Kind => (r.confidence === 'verified' ? 'official' : r.confidence === 'secondary' ? 'reported' : 'estimate');

/** Longest run of years with no published price, as [first, last] inclusive, e.g. [2012, 2023]. */
export function gapYears(rows: PriceRow[]): [number, number] | null {
  const spans = rows.map(spanOf).sort((a, b) => a[0] - b[0]);
  let best: [number, number] | null = null;
  let end = spans[0]?.[1] ?? 0;
  for (const [from, to] of spans.slice(1)) {
    if (from > end && (!best || from - end > best[1] - best[0] + 1)) best = [end, from - 1];
    end = Math.max(end, to);
  }
  return best;
}

/** Today as a fractional year, for the TODAY line. */
export const yearOf = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`), y = d.getUTCFullYear();
  return y + (d.getTime() - Date.UTC(y, 0, 1)) / (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1));
};

export function scales(f: Frame) {
  const pw = f.W - f.left - f.right, ph = f.H - f.top - f.bottom;
  const x = (yr: number) => f.left + ((yr - X0) / (X1 - X0)) * pw;
  const ly0 = Math.log10(Y0), ly1 = Math.log10(Y1);
  const y = (v: number) => f.top + ph - ((Math.log10(Math.max(Y0, v)) - ly0) / (ly1 - ly0)) * ph;
  return { x, y, pw, ph };
}

export function marks(rows: PriceRow[], current: PriceRow, f: Frame, minW = 10): Mark[] {
  const { x, y } = scales(f);
  const all: Array<[PriceRow, Kind, boolean]> = [...rows.map((r) => [r, kindOf(r), false] as [PriceRow, Kind, boolean]), [current, 'estimate', true]];
  return all.map(([row, kind, now]) => {
    const [from, to] = now ? [X1 - 1, X1] : spanOf(row);
    const x0 = x(from), x1 = x(to), cx = (x0 + x1) / 2, w = Math.max(minW, x1 - x0 - 2);
    const top = y(row.high), bot = y(row.low);
    return { row, kind, now, x: cx - w / 2, w, y: top, h: Math.max(4, bot - top), from, to };
  });
}

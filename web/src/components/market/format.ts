/** Formats partial ISO dates ("2025", "2025-05", "2025-05-07") at their own precision, or no finer than the month. */
export function dateFormatter(locale: string, finest: 'day' | 'month' = 'day') {
  return (d: string | null | undefined) => {
    if (!d) return '';
    const p = String(d).split('-').slice(0, finest === 'day' ? 3 : 2).map(Number);
    const opts: Intl.DateTimeFormatOptions = p.length >= 3 ? { year: 'numeric', month: 'short', day: 'numeric' } : p.length === 2 ? { year: 'numeric', month: 'short' } : { year: 'numeric' };
    return new Intl.DateTimeFormat(locale, { ...opts, timeZone: 'UTC' }).format(new Date(Date.UTC(p[0], (p[1] ?? 1) - 1, p[2] ?? 1)));
  };
}

/** Sort key for partial dates, so "2025" sorts with the start of 2025. */
export const dateKey = (d: string | null | undefined) => String(d ?? '').padEnd(10, '-00').slice(0, 10);

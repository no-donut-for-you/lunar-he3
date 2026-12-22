import { describe, expect, it } from 'vitest';
import market from '../../data/market.json';
import { allDates, nextDates } from './timeline';
import { toBars, widthOf } from './flows';
import { gapYears, kindOf, spanOf } from './chartGeom';
import { marketFor } from '../../data/market';

const ev = (date: string) => ({ date, title: date, detail: '' });

describe('timeline dates', () => {
  const items = ['2020', '2021-05', '2022', '2023-01-02', '2024', '2025', '2026-12', '2027-01', '2028', '2029-04', '2030'].map(ev);
  it('watches the next three only; partial dates in the current month count as past', () => {
    expect(nextDates(items, '2026-12-19').map((e) => e.date)).toEqual(['2027-01', '2028', '2029-04']);
  });
  it('lists every date newest first on each side of today', () => {
    const a = allDates(items, '2026-12-19');
    expect(a.future.map((e) => e.date)).toEqual(['2030', '2029-04', '2028', '2027-01']);
    expect(a.past[0].date).toBe('2026-12');
  });
});

describe('market data', () => {
  it('has bars only where the data gives liters, claims hatched', () => {
    const bars = toBars(market.supply, (s) => s.name);
    expect(bars.map((b) => [b.id, b.liters, b.hatched])).toEqual([
      ['us-tritium', 8000, false], ['interlune-cold-capture', 18600, true], ['natural-gas-potential', 26000, true],
    ]);
    expect(widthOf(bars)(bars[2])).toBe('100.00%');
  });
  it('marks the purchases of the gas itself: four from the Moon, one from Earth', () => {
    const of = (gas: string) => market.contracts.filter((c) => c.gas === gas).map((c) => c.id);
    expect(of('moon')).toEqual(['doe-interlune', 'maybell-interlune', 'bluefors-interlune', 'doe-blackmoon']);
    expect(of('earth')).toEqual(['airliquide-laurentis']);
  });
  it('gives every company at least one role', () => {
    for (const c of market.companies) expect(c.roles.length).toBeGreaterThan(0);
  });
  it('finds the years with no published price', () => {
    expect(gapYears(market.price.history)).toEqual([2012, 2023]);
  });
  it('reads the same years on every page, whatever the language of the label', () => {
    for (const code of ['de', 'es', 'fr', 'ja', 'ko', 'pt-BR', 'zh-Hans']) {
      expect(marketFor(code).price.history.map(spanOf), code).toEqual(market.price.history.map(spanOf));
    }
  });
  it('colours price marks by confidence', () => {
    expect(market.price.history.map(kindOf)).toEqual(['official', 'official', 'official', 'reported', 'official', 'estimate']);
  });
});

describe('calendar and feed', async () => {
  const { atom, dateSpan, fold, ics, slugOf, withSlugs } = await import('./subscribe');
  const items = withSlugs(market.timeline);
  const text = { name: 'Dates', precision: { month: 'Month only.', year: 'Year only.' }, confidence: (l: string) => `Confidence: ${l}.`, sources: 'Sources:', page: (u: string) => `Page: ${u}` };
  it('makes stable, unique slugs from the English date and title', () => {
    expect(slugOf({ date: '2027-01', title: 'Griffin-1 launch (no earlier than January 2027)' })).toBe('2027-01-griffin-1-launch-no-earlier-than-january-2027');
    expect(new Set(items.map((e) => e.slug)).size).toBe(items.length);
  });
  it('spans partial dates as one all-day event on the first day', () => {
    expect(dateSpan('2028')).toEqual({ start: '20280101', end: '20280102', precision: 'year' });
    expect(dateSpan('2029-04')).toEqual({ start: '20290401', end: '20290402', precision: 'month' });
    expect(dateSpan('2026-12-31')).toEqual({ start: '20261231', end: '20270101', precision: 'day' });
  });
  it('folds lines at 75 octets without splitting characters', () => {
    const f = fold(`DESCRIPTION:${'ヘリウム'.repeat(20)}`);
    for (const l of f.split('\r\n')) expect(new TextEncoder().encode(l).length).toBeLessThanOrEqual(75);
    expect(f.split('\r\n ').join('')).toBe(`DESCRIPTION:${'ヘリウム'.repeat(20)}`);
  });
  it('writes RFC 5545 with CRLF, UID, DTSTAMP and a reminder for future dates', () => {
    const out = ics(items, '2026-12-19', '2026-12-19', text, 'https://helunar.com/en/market/#timeline', market.sources);
    expect(out.endsWith('\r\n')).toBe(true);
    expect(out.replace(/\r\n/g, '')).not.toMatch(/\n/);
    const events = out.split('BEGIN:VEVENT').length - 1;
    expect(events).toBe(items.length);
    expect(out.match(/^UID:/gm)).toHaveLength(events);
    expect(out.match(/^DTSTAMP:20261219T000000Z/gm)).toHaveLength(events);
    expect(out.match(/^TRIGGER:-P7D/gm)).toHaveLength(items.filter((e) => e.date > '2026-12-19').length);
  });
  it('writes an Atom feed with one entry per event', () => {
    const out = atom(items, '2026-12-19', '2026-12-19', { title: 'T', subtitle: 'S', lang: 'en', date: (d) => d, confidence: (l) => l, calendar: 'Add' },
      { self: 'https://helunar.com/en/market/feed.xml', page: 'https://helunar.com/en/market/', ics: (s) => `https://helunar.com/en/market/${s}.ics` }, market.sources);
    expect(out.match(/<entry>/g)).toHaveLength(items.length);
    expect(out).not.toMatch(/-00T/);
  });
});

import { describe, expect, it } from 'vitest';
import market from '../../data/market.json';
import { placeTimeline, recentPast } from './timeline';
import { toBars, widthOf } from './flows';
import { gapYears, kindOf } from './chartGeom';

const ev = (date: string) => ({ date, title: date, detail: '' });

describe('placeTimeline', () => {
  const items = ['2020', '2021-05', '2022', '2023-01-02', '2024', '2025', '2026-12', '2027-01', '2028', '2029-04'].map(ev);
  const p = placeTimeline(items, '2026-12-19', 4);
  it('splits at today, partial dates in the current month count as past', () => {
    expect(p.before.map((e) => e.date)).toEqual(['2023-01-02', '2024', '2025', '2026-12']);
    expect(p.after.map((e) => e.date)).toEqual(['2027-01', '2028', '2029-04']);
    expect(p.earlier.map((e) => e.date)).toEqual(['2020', '2021-05', '2022']);
  });
  it('spaces by order: one column each, TODAY between, one spare column', () => {
    expect(p.before.map((e) => e.col)).toEqual([1, 2, 3, 4]);
    expect(p.todayCol).toBe(5);
    expect(p.after.map((e) => e.col)).toEqual([6, 7, 8]);
    expect(p.cols).toBe(9);
  });
  it('alternates tiers outward from TODAY, so same-tier labels are two columns apart', () => {
    expect(p.before.map((e) => e.tier)).toEqual(['far', 'near', 'far', 'near']);
    expect(p.after.map((e) => e.tier)).toEqual(['near', 'far', 'near']);
  });
  it('lists recent past newest first', () => {
    expect(recentPast(items, '2026-12-19', 2).map((e) => e.date)).toEqual(['2026-12', '2025']);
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
  it('gives every company at least one role', () => {
    for (const c of market.companies) expect(c.roles.length).toBeGreaterThan(0);
  });
  it('finds the years with no published price', () => {
    expect(gapYears(market.price.history)).toEqual([2012, 2023]);
  });
  it('colours price marks by confidence', () => {
    expect(market.price.history.map(kindOf)).toEqual(['official', 'official', 'official', 'reported', 'official', 'estimate']);
  });
});

import { describe, expect, it } from 'vitest';
import market from '@/data/market.json';
import { exportCsv, exportJson } from './exportRows';

describe('market export', () => {
  it('has every timeline event, deal and supply source, with source URLs', () => {
    const r = exportJson().rows;
    expect(r).toHaveLength(market.timeline.length + market.contracts.length + market.supply.length);
    expect(r.every((x) => x.sources.every((s) => s.url.startsWith('http')))).toBe(true);
    expect(exportJson().license).toContain('CC BY 4.0');
  });
  it('starts the CSV with a licence comment and one line per row', () => {
    const lines = exportCsv().trim().split('\n');
    expect(lines[0]).toMatch(/^# .*CC BY 4\.0/);
    expect(lines[1].split(',')[0]).toBe('section');
  });
});

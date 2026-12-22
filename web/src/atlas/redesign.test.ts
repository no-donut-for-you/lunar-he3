import { describe, expect, it } from 'vitest';
import { parseCoord, search } from './search';
import { overlaps, largest } from './summary';
import { sampleMarks, sureOf } from './sure';
import { placeTimeline, LRO_YEAR } from './timeline';
import { circleAround, fitting, nameBox, pickBox, placeNames } from './names';
import { distanceKm } from './geo';
import { nextRichest } from './places';
import type { Mission, Sample, Site } from './types';

const apollo11: Sample = { name: 'Apollo 11', lat: 0.674, lon: 23.473, measured: 15.1 };
const ce5: Sample = { name: "Chang'e-5", lat: 43.06, lon: -51.92, measured: 3.74, measuredLow: 3.74, measuredHigh: 11.2 };

describe('atlas redesign helpers', () => {
  it('parses coordinates with hemispheres or signs', () => {
    expect(parseCoord('8.5 N, 31.4 E')).toEqual({ lat: 8.5, lon: 31.4 });
    expect(parseCoord('3° S 23.4° W')).toEqual({ lat: -3, lon: -23.4 });
    expect(parseCoord('-3, -23.4')).toEqual({ lat: -3, lon: -23.4 });
    expect(parseCoord('95, 10')).toBeNull();
    expect(parseCoord('Tycho')).toBeNull();
  });
  it('finds places by name without accents and missions by name', () => {
    const site = { id: 'vonkarman', kind: 'highland', lat: -44.8, lon: 175.9, radiusKm: 60 } as Site;
    const rows = [{ site, name: 'Von Kármán crater', sub: 'Von Kármán' }];
    const m: Mission = { id: 'luna24', name: 'Luna 24', agency: 'USSR', year: '1976', status: 'landed', lat: 12.7, lon: 62.2 };
    expect(search('karman', rows, [m])[0]).toMatchObject({ kind: 'site' });
    expect(search('luna', rows, [m])[0]).toMatchObject({ kind: 'mission' });
  });
  it('never says more than medium, and none where the map has no value', () => {
    expect(sureOf(apollo11, 30, 0, [apollo11]).level).toBe('medium');
    expect(sureOf(apollo11, 30, 0, [apollo11]).where).toBe('inside');
    expect(sureOf({ lat: 80, lon: 0 }, 50, null, [apollo11]).level).toBe('none');
    expect(sureOf({ lat: 62, lon: 0 }, 50, null, [apollo11], true).level).toBe('none');
    expect(sureOf({ lat: -40, lon: 170 }, 50, 1, [apollo11]).where).toBe('far');
  });
  it("marks Chang'e-5 as its measured span", () => {
    expect(sampleMarks(ce5, 'x').map((m) => m.value)).toEqual([3.74, 11.2]);
    expect(sampleMarks(apollo11, 'x')).toHaveLength(1);
  });
  it('flags overlapping ranges and the largest central', () => {
    const a = { he3: 11, low: 6.3, high: 15.2 }, b = { he3: 11.5, low: 6, high: 16 }, c = { he3: 2, low: 0, high: 5 };
    expect(overlaps([a, b, c])).toEqual([[0, 1]]);
    expect(overlaps([{ he3: 20, low: 18, high: 22 }, c])).toEqual([]);
    expect(largest([a, b, c])).toBe(1);
    expect(largest([a])).toBe(-1);
  });
  it('orders a place timeline: missions before LRO, then the model', () => {
    const m: Mission = { id: 'apollo11', name: 'Apollo 11', agency: 'NASA', year: '1969', status: 'landed', lat: 0.674, lon: 23.473 };
    const ev = placeTimeline(apollo11, 30, [m], [apollo11], '2026-12-19');
    expect(ev.map((e) => e.kind)).toEqual(['mission', 'lro', 'model']);
    expect(ev[1].year).toBe(LRO_YEAR);
    expect(ev[0].kind === 'mission' && ev[0].sample?.measured).toBe(15.1);
  });
  it('names a landing site by its mission, once, and the best known places first', () => {
    const site = (id: string, kind: string, lat: number, lon: number) => ({ id, kind, lat, lon, radiusKm: 50 }) as Site;
    const sites = [site('vonkarman', 'highland', -44.8, 175.9), site('apollo11', 'landing', 0.67, 23.47), site('tranquillitatis', 'mare', 8.5, 31.4), site('aristarchus', 'highland', 23.7, -47.4)];
    const missions = [{ id: 'apollo11', name: 'Apollo 11', lat: 0.674, lon: 23.473 }, { id: 'luna17', name: 'Luna 17', lat: 38.2, lon: -35 }] as Mission[];
    const names = placeNames(sites, missions, (s) => s.id);
    expect(names.map((n) => n.text)).toEqual(['tranquillitatis', 'Apollo 11', 'vonkarman', 'aristarchus', 'Luna 17']);
    expect(names.map((n) => n.tier)).toEqual([0, 0, 1, 2, 2]);
    expect(names.at(-1)!.site).toBeNull();
  });
  it('keeps names apart and inside the map, the first ones first', () => {
    const map = { x0: 0, y0: 0, x1: 300, y1: 200 };
    const boxes = [nameBox({ x: 40, y: 50 }, 80), nameBox({ x: 60, y: 55 }, 80), null, nameBox({ x: 260, y: 100 }, 80), nameBox({ x: 40, y: 90 }, 80)];
    expect(fitting(boxes, map)).toEqual([true, false, false, false, true]);
    expect(fitting(boxes, map, [{ x0: 0, y0: 0, x1: 300, y1: 70 }])).toEqual([false, false, false, false, true]);
  });
  it('writes the picked name before its ring where the map ends', () => {
    const map = { x0: 0, y0: 0, x1: 390, y1: 500 };
    expect(pickBox({ x: 100, y: 100 }, 140, map).before).toBe(false);
    expect(pickBox({ x: 280, y: 100 }, 140, map)).toMatchObject({ before: true, box: { x0: 114, x1: 297 } });
    // no room on either side: it stays after the ring
    expect(pickBox({ x: 150, y: 100 }, 380, map).before).toBe(false);
  });
  it('draws the circle of a place at its real size', () => {
    for (const c of circleAround({ lat: 80, lon: 170 }, 120, 12)) expect(distanceKm({ lat: 80, lon: 170 }, c)).toBeCloseTo(120, 3);
  });
  it('steps down the richest list and wraps', () => {
    const s = (id: string) => ({ site: { id } as Site });
    expect(nextRichest([s('a'), s('b')], 'a')?.id).toBe('b');
    expect(nextRichest([s('a'), s('b')], 'b')?.id).toBe('a');
    expect(nextRichest([s('a'), s('b')], null)?.id).toBe('a');
  });
});

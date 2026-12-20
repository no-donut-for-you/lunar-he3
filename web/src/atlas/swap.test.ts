import { afterEach, describe, expect, it, vi } from 'vitest';
import { Handover, IDLE_START_MS, cesiumWhen } from './swap';

/** A light globe and a Cesium globe as the hand-over sees them. */
function rig() {
  const s = { busy: false, version: 0, syncs: 0, commits: 0, onSync: () => {} };
  const h = new Handover({
    sync: async () => { s.syncs++; s.onSync(); },
    version: () => s.version,
    busy: () => s.busy,
    commit: () => { s.commits++; },
  });
  return { s, h };
}

describe('light globe to Cesium hand-over', () => {
  it('commits once Cesium has drawn the same camera', async () => {
    const { s, h } = rig();
    await h.poke();
    expect([s.syncs, s.commits, h.state]).toEqual([1, 1, 'done']);
    await h.poke();
    expect(s.commits).toBe(1);
  });
  it('waits while the reader touches, glides or flies', async () => {
    const { s, h } = rig();
    s.busy = true;
    await h.poke();
    expect([s.syncs, s.commits, h.state]).toEqual([0, 0, 'waiting']);
    s.busy = false;
    await h.poke();
    expect(s.commits).toBe(1);
  });
  it('syncs again when the camera moved while Cesium loaded tiles', async () => {
    const { s, h } = rig();
    s.onSync = () => { if (s.syncs === 1) s.version++; };
    await h.poke();
    expect([s.syncs, s.commits]).toEqual([2, 1]);
  });
  it('goes back to waiting when the reader grabs the globe during the sync', async () => {
    const { s, h } = rig();
    s.onSync = () => { s.busy = true; };
    await h.poke();
    expect([s.commits, h.state]).toEqual([0, 'waiting']);
    s.busy = false; s.onSync = () => {};
    await h.poke();
    expect(s.commits).toBe(1);
  });
  it('never commits after cancel (the atlas unmounted)', async () => {
    const { s, h } = rig();
    let release = () => {};
    s.onSync = () => {};
    const slow = new Handover({ sync: () => new Promise<void>((r) => { release = r; }), version: () => 0, busy: () => false, commit: () => { s.commits++; } });
    const p = slow.poke();
    slow.cancel();
    release();
    await p;
    expect(s.commits).toBe(0);
    h.cancel();
    await h.poke();
    expect(s.commits).toBe(0);
  });
});

describe('when Cesium starts', () => {
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });
  const started = (used: () => boolean, forced: () => boolean = () => false) => {
    vi.useFakeTimers();
    vi.stubGlobal('window', globalThis);
    let on = false;
    void cesiumWhen(() => false, forced, new AbortController().signal, Promise.resolve(), used).then(() => { on = true; });
    return () => on;
  };

  it('waits for the reader to use the globe, then for a pause', async () => {
    let used = false;
    const on = started(() => used);
    await vi.advanceTimersByTimeAsync(10 * IDLE_START_MS);
    expect(on()).toBe(false);
    used = true;
    await vi.advanceTimersByTimeAsync(IDLE_START_MS / 2);
    expect(on()).toBe(false);
    await vi.advanceTimersByTimeAsync(IDLE_START_MS + 200);
    expect(on()).toBe(true);
  });

  it('starts at once when forced, used or not', async () => {
    let forced = false;
    const on = started(() => false, () => forced);
    await vi.advanceTimersByTimeAsync(500);
    expect(on()).toBe(false);
    forced = true;
    await vi.advanceTimersByTimeAsync(150);
    expect(on()).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';
import { Handover } from './swap';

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

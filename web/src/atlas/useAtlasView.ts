import { useEffect, useRef, useState } from 'preact/hooks';
import { readState, writeState, type ViewState } from './state';
import { isMain } from './layers';
import type { Site } from './types';

export type Sheet = 'none' | 'panel' | 'report' | 'compare' | 'screen';

/**
 * View state in the URL (?at, site or place, r, layer, cmp, missions, screen), which sheet is open, whether the layer list
 * is open (small screens) and shows its technical half, and the keys: Escape steps back (layer list, full report, summary,
 * closed) and returns focus to the globe; "/" focuses search.
 */
export function useAtlasView(sites: Site[]) {
  const [state, setState] = useState<ViewState>(() => {
    const s = readState(typeof location === 'undefined' ? '' : location.search);
    const site = s.site ? sites.find((x) => x.id === s.site) : undefined;
    // ?place=<id> or ?site=<id> alone opens that place
    return site && !s.pick ? { ...s, pick: { lat: site.lat, lon: site.lon }, radiusKm: site.radiusKm } : s;
  });
  const [sheet, setSheet] = useState<Sheet>(state.screen ? 'screen' : state.pick ? 'panel' : state.compare.length ? 'compare' : 'none');
  const [layersOpen, setLayersOpen] = useState(false);
  const [more, setMore] = useState(!isMain(state.layer));
  const [copied, setCopied] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const update = (patch: Partial<ViewState>) => setState((s) => ({ ...s, ...patch }));
  const clearPick = () => update({ pick: null, site: null });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) { e.preventDefault(); search.current?.focus(); return; }
      if (e.key !== 'Escape') return;
      if (layersOpen) { setLayersOpen(false); return; }
      if (more && e.target instanceof HTMLElement && e.target.closest('.side')) { setMore(false); return; }
      if (sheet === 'none') return;
      if (sheet === 'report') setSheet('panel');
      else { setSheet('none'); if (sheet === 'panel') clearPick(); }
      container.current?.focus();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [sheet, layersOpen, more]);
  useEffect(() => {
    if (sheet === 'none' || sheet === 'report') return;
    const el = document.querySelector<HTMLElement>('.atlas .sheet:not(.richest)');
    if (el && !el.contains(document.activeElement)) { el.tabIndex = -1; el.focus({ preventScroll: true }); }
  }, [sheet]);
  useEffect(() => { history.replaceState(null, '', `${location.pathname}${writeState(state)}`); }, [state]);

  /** The button that copied the link says so for two seconds. */
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(location.href); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked: the URL bar has the same link */ }
  };
  const share = async () => {
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: document.title, url: location.href });
      else await copyLink();
    } catch { /* share cancelled */ }
  };

  return { state, update, clearPick, sheet, setSheet, layersOpen, setLayersOpen, more, setMore, copied, container, search, copyLink, share };
}

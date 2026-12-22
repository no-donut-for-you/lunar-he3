import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { makeT, type Dict } from '@/i18n/client';
import { makeFormat } from './format';
import { distanceKm, formatCoord } from './geo';
import { available, gridFor, HE3_TOP, lookOf, lowTint, polarOf, tileUrl, versioned } from './layers';
import { fineAt, hasTile } from './fine';
import { nextRichest, richest, siteAt } from './places';
import { percentileOf, readPoint, readRegion, HE3_MAX_LAT } from './reading';
import { fractionAtMost } from './grid';
import { groundOf, workableFrac } from './ground';
import { WORKABLE_DEG } from './score';
import { DEFAULT_CRITERIA, SCREEN_EXTRA, screenCells, screenCsv, type ScreenGroup } from './screen';
import { highlightUrl } from './highlight';
import { Screen } from './ui/Screen';
import { summarize } from './summary';
import { placeTimeline } from './timeline';
import { track } from '@/lib/track';
import { compareCsv, downloadText, reportCsv } from './csv';
import type { AtlasFacts, LayerId, Mission, Point, Site } from './types';
import { useAtlasData } from './useAtlasData';
import { useAtlasView } from './useAtlasView';
import { setDataVersion } from './dataUrl';
import { nearKey, useNearGrids } from './useNearGrids';
import { useGlobe } from './useGlobe';
import { useHover } from './useHover';
import { ext } from '@/lib/external';
import { placeNames, type PlaceName } from './names';
import { Side } from './ui/Side';
import { Search } from './ui/Search';
import { Layers } from './ui/Layers';
import { LegendBar, LegendNotes } from './ui/Legend';
import { Names } from './ui/Names';
import { Loading } from './ui/Loading';
import { Richest } from './ui/Richest';
import { Timeline } from './ui/Timeline';
import { HoverTip } from './ui/HoverTip';
import { Panel } from './ui/Panel';
import { ReportMore } from './ui/Report';
import { Compare } from './ui/Compare';
import { ProSection } from './ui/ProSection';
import type { ViewId } from './ui/Views';
import type { XY } from './light/camera';

const NO_EXTRA: string[] = [];

export interface Props { dict: Dict; locale: string; sites: Site[]; missions: Mission[]; price: { low: number; high: number }; methodHref: string; facts: AtlasFacts; gridsSize: string | null; placeBase: string }

/** Height for a place found by the site search: its lit cells, about 700 km across. */
const CLOSER_KM = 2600;
const WEBGL_HOWTO = 'https://get.webgl.org/';

export default function Atlas({ dict, locale, sites, missions, price, methodHref, facts, gridsSize, placeBase }: Props) {
  setDataVersion(facts.dataVersion);
  const t = useMemo(() => makeT(dict), [dict]);
  const f = useMemo(() => makeFormat(locale), [locale]);
  const v = useAtlasView(sites);
  const { state, update, sheet, setSheet } = v;
  const [hovered, setHovered] = useState(false);
  const [view, setView] = useState<ViewId | null>(state.pick ? null : 'near');
  const screening = sheet === 'screen';
  const site = state.site ? sites.find((s) => s.id === state.site) ?? null : null;
  const nearR = Math.max(state.radiusKm, site?.radiusKm ?? 0);
  // A first pick reads the blocks around the place (useNearGrids); the whole grids follow, then replace them. The panel
  // summary needs only the He-3 grids (its rank on the Moon); every point grid comes with the full report or compare.
  // On a phone whole grids would hold Cesium back: while it is loading and the panel is all that is open, they wait
  // for it (not under a mouse, whose readout reads them).
  const [nearDone, setNearDone] = useState('');
  const [globeFetching, setGlobeFetching] = useState(false);
  const hold = !!state.pick && (nearDone !== nearKey(state.pick, nearR) || (globeFetching && sheet === 'panel' && !hovered));
  const level = sheet === 'compare' || (state.pick && sheet === 'report') ? 2 : state.pick || hovered || screening ? 1 : 0;
  const { manifest, grids, loading, groundLoading } = useAtlasData(level, sheet === 'report' || sheet === 'compare' || screening, screening ? SCREEN_EXTRA : NO_EXTRA, hold);
  const near = useNearGrids(manifest, state.pick, nearR, grids, facts.blockVersions);
  useEffect(() => setNearDone(near.done), [near.done]);
  const pickGrids = useMemo(() => ({ ...near.grids, ...grids }), [near.grids, grids]);
  const [deepLink] = useState(() => !!state.pick);
  const pick = ({ lat, lon }: Point, s: Site | null = siteAt(sites, { lat, lon })) => { track('atlas_pick', { site: s?.id ?? 'point', layer: state.layer }); update({ pick: { lat, lon }, site: s?.id ?? null, radiusKm: s?.radiusKm ?? 50 }); setSheet('panel'); setView(null); };
  const nameHit = useRef<(x: number, y: number) => PlaceName | null>(null);
  const tapped = (p: Point, at: XY) => { const n = nameHit.current?.(at.x, at.y); if (n?.site) pick(n.site, n.site); else pick(n ?? p); };
  const globe = useGlobe(v.container, manifest, state, tapped, deepLink, facts.tileVersions, screening);
  useEffect(() => setGlobeFetching(globe.fetching), [globe.fetching]);
  const hover = useHover(globe.pointAt, () => setHovered(true));

  const layers = available(manifest);
  const activeGrid = gridFor(manifest, state.layer);
  useEffect(() => {
    if (!globe.ready) return;
    const fp = state.layer === 'he3' ? manifest?.fine : undefined;
    const fine = fp ? { ...fp, url: versioned(fp.url, facts.tileVersions), has: (z: number, x: number, y: number) => hasTile(facts.fineTiles, fp.rect, z, x, y) } : null;
    globe.setOverlay(state.layer === 'basemap' || !activeGrid?.tiles ? null : { url: tileUrl(activeGrid, facts.tileVersions), maxZoom: activeGrid.maxZoom ?? 6, tint: lowTint(activeGrid), fine, fade: state.layer === 'he3', polar: polarOf(state.layer), look: lookOf(state.layer) });
  }, [globe.ready, state.layer, activeGrid]);
  // Map detail of the near-side product at a point (tiles only: the numbers still come from the 0.25 degree grid).
  const detail = (p: Point) => fineAt(manifest?.fine, p);

  const placeOf = useMemo(() => new Map(facts.places.map((p) => [p.id, p])), [facts]);
  const he3Of = useMemo(() => new Map(facts.places.map((p) => [p.id, p.he3])), [facts]);
  const order = useMemo(() => richest(sites, facts.places), [sites, facts]);
  const searchSites = useMemo(() => [...order.map((o) => o.site), ...sites.filter((s) => !order.some((o) => o.site.id === s.id))], [order, sites]);
  const samples = manifest?.layers.he3?.samples ?? [];
  const sum = useMemo(() => {
    if (!state.pick) return null;
    const s = summarize(manifest, pickGrids, state.pick, site, state.radiusKm, samples);
    const known = site && placeOf.get(site.id); // the same area means, written into the page at build time: shown while the grids load
    return known && s.he3 == null ? { ...s, he3: known.he3, low: known.low, high: known.high } : s;
  }, [state.pick, site, state.radiusKm, manifest, pickGrids]);
  const region = useMemo(() => (state.pick ? readRegion(manifest, pickGrids, state.pick, state.radiusKm) : {}), [state.pick, state.radiusKm, manifest, pickGrids]);
  const ground = useMemo(() => (state.pick && sheet === 'report' ? groundOf(manifest, grids, state.pick, state.radiusKm) : null), [state.pick, state.radiusKm, sheet, manifest, grids]);
  // Share of the circle at most 10 degrees: from the 237 m workable10 layer, else from the 64 ppd mean-slope cells.
  const workable = useMemo(() => {
    const l = manifest?.layers.slope, g = grids.slope;
    return workableFrac(ground) ?? (state.pick && sheet === 'report' && l && g ? fractionAtMost(l, g, state.pick, state.radiusKm, WORKABLE_DEG) : null);
  }, [ground, state.pick, state.radiusKm, sheet, manifest, grids]);
  const [lastCriteria, setLastCriteria] = useState(state.screen ?? DEFAULT_CRITERIA);
  const criteria = state.screen ?? lastCriteria;
  const screen = useMemo(() => (screening ? screenCells(manifest, grids, criteria, sites) : null), [screening, manifest, grids, criteria, sites]);
  useEffect(() => { if (!screening && state.screen) update({ screen: null }); }, [screening]);
  useEffect(() => { if (globe.ready) globe.setHighlight(screen ? highlightUrl(screen) : null); }, [globe.ready, screen]);
  const pct = useMemo(() => (sum?.he3 != null ? percentileOf(manifest, grids, 'he3', sum.he3) : null), [sum?.he3, manifest, grids]);
  const events = useMemo(() => (state.pick ? placeTimeline(state.pick, site?.radiusKm ?? state.radiusKm, missions, samples, facts.generated) : []), [state.pick, site, manifest]);
  const inCompare = !!state.pick && state.compare.some((c) => distanceKm(c, state.pick!) < 1);
  const nameOf = (s: Site | null, p: Point) => (s ? t(`sites.${s.id}.name`) : `${f.one(p.lat)}°, ${f.one(p.lon)}°`);
  const groupName = (g: ScreenGroup) => (g.site ? t(`sites.${g.site.id}.name`) : formatCoord(g.point, 1));
  const compareItems = state.compare.map((p) => {
    const s = siteAt(sites, p);
    return { sum: summarize(manifest, grids, p, s, 50, samples), title: nameOf(s, p), kindLabel: s ? t(`places.kind.${s.kind}`) : null };
  });

  const goSite = (s: Site) => { pick(s, s); globe.show(s); };
  const goPoint = (p: Point) => { pick(p); globe.show(p); };
  const onView = (id: ViewId) => {
    setView(id);
    v.setLayersOpen(false);
    if (id === 'north' || id === 'south') { setSheet('none'); v.clearPick(); update({ layer: 'illumination' }); }
    globe.home(id);
  };
  const onLayer = (layer: LayerId) => {
    track('atlas_layer', { layer });
    update({ layer });
    v.setLayersOpen(false);
    // A layer that exists only at the poles shows nothing from here, so the Moon turns to the south pole.
    const from = polarOf(layer);
    if (from && view !== 'north' && view !== 'south' && Math.abs(state.pick?.lat ?? 0) < from) { setView('south'); globe.home('south'); }
  };
  const toggleCompare = () => {
    if (!state.pick) return;
    if (!inCompare) track('atlas_compare_add', { count: state.compare.length + 1 });
    update({ compare: inCompare ? state.compare.filter((c) => distanceKm(c, state.pick!) >= 1) : [...state.compare, state.pick].slice(-3) });
  };
  const model = manifest?.version ?? 'LHA';
  const download = () => state.pick && downloadText(`helunar-${state.pick.lat.toFixed(2)}_${state.pick.lon.toFixed(2)}.csv`, reportCsv(state.pick, state.radiusKm, region, model, manifest));
  const csv = () => { track('atlas_csv'); downloadText('helunar-compare.csv', compareCsv(compareItems.map(({ sum: s, title }) => ({ name: title, point: s.point, he3: s.he3, low: s.low, high: s.high, slope: s.slope, sure: s.sure.level, area: !!s.site, ground: s.ground })), model)); };
  const openScreen = () => { track('atlas_screen'); v.clearPick(); update({ screen: criteria }); setSheet('screen'); setView(null); v.setLayersOpen(false); v.setMore(false); };
  const screenPick = (g: ScreenGroup) => { if (g.site) goSite(g.site); else { pick(g.point, null); globe.show(g.point, CLOSER_KM); } };
  const screenCsvDl = () => { if (screen) { track('atlas_screen_csv'); downloadText('helunar-screening.csv', screenCsv(screen, criteria, groupName, model)); } };
  const open = (sheet === 'panel' || sheet === 'report');
  const nextSite = state.pick ? nextRichest(order, state.site) : null;
  const next = nextSite ? { site: nextSite, he3: he3Of.get(nextSite.id) ?? null } : null;
  const names = useMemo(() => placeNames(sites, missions, (s) => t(`sites.${s.id}.name`)).filter((n) => state.missions || !n.landing), [sites, missions, t, state.missions]);
  // The picked place carries its own bold name, so the plain one steps aside.
  const shownNames = useMemo(() => names.filter((n) => n.site?.id !== state.site || !state.pick), [names, state.site, state.pick]);
  const picked = open || screening ? state.pick : null;
  const shown = globe.failed ? layers.filter((id) => id === 'he3') : layers;
  const off = globe.failed;
  const flags = { 'light-on': globe.lightOn, live: globe.painted, moved: globe.moved, close: globe.close, more: v.more };

  return (
    <div class={['atlas', ...Object.entries(flags).filter(([, on]) => on).map(([k]) => k)].join(' ')}>
      <div class="map">
        <div ref={v.container} class="globe" tabIndex={0} role="application" aria-roledescription="globe" aria-label={off ? t('atlas.nogl.alt') : t('atlas.tapHint')}
          onKeyDown={globe.onKey} onClick={globe.onClick} onPointerMove={hover.onMove} onPointerLeave={hover.onLeave}><i class="disc" /></div>
        <Names names={shownNames} pick={picked} pickName={site ? names.find((n) => n.site === site)?.text ?? t(`sites.${site.id}.name`) : null} radiusKm={state.radiusKm} onView={globe.onView} layout={`${state.layer} ${v.more} ${globe.close} ${!!manifest}`} hit={nameHit} />
        {globe.detail ? <Loading class="globe-detail">{t('atlas.loadingDetail')}</Loading>
          : !globe.lightOn && !globe.painted && !off && <Loading class="globe-detail" after={900}>{t('atlas.loadingData')}</Loading>}
        {hover.hover && <HoverTip t={t} f={f} hover={hover.hover} v={readPoint(manifest, pickGrids, hover.hover.p)} polar={Math.abs(hover.hover.p.lat) > HE3_MAX_LAT} />}
      </div>
      <Side t={t} layer={state.layer} open={v.layersOpen} onOpen={v.setLayersOpen}
        search={<Search t={t} f={f} sites={searchSites} he3={he3Of} missions={missions} inputRef={v.search} onSite={goSite} onPoint={goPoint} />}
        legend={<LegendBar t={t} f={f} id={state.layer} layer={activeGrid} />}>
        <Layers t={t} layers={shown} active={state.layer} more={v.more && !off} missions={state.missions} view={view}
          onLayer={onLayer} onMore={() => v.setMore(!v.more)} onMissions={() => update({ missions: !state.missions })} onView={onView} onScreen={openScreen}>
          <LegendNotes t={t} f={f} id={state.layer} layer={activeGrid} basemapCredit={gridFor(manifest, 'basemap')?.credit} methodHref={methodHref} median={facts.median} model={model} fineM={manifest?.fine?.meters ?? null} />
        </Layers>
      </Side>
      {sheet === 'none' && (off ? (
        <Richest t={t} f={f} places={order} onPick={goSite} title={t('atlas.nogl.title')}
          lead={<>{t('atlas.nogl.body')} <a class="link" href={WEBGL_HOWTO} {...ext(WEBGL_HOWTO)}>{t('atlas.nogl.how')}</a></>}>
          <a class="btn btn-arrow" href={facts.gridsHref}>{gridsSize ? t('atlas.nogl.downloadSize', { size: gridsSize }) : t('atlas.nogl.download')}</a>
        </Richest>
      ) : <Richest t={t} f={f} places={order.slice(0, 3)} onPick={goSite} title={t('atlas.tapHint')} lead={t('atlas.first.lead')} short />)}
      {open && sum && (
        <Panel t={t} f={f} sum={sum} title={site ? t(`sites.${site.id}.name`) : null} kindLabel={site ? t(`places.kind.${site.kind}`) : null} blurb={site ? t(`sites.${site.id}.blurb`) : null}
          max={gridFor(manifest, 'he3')?.max ?? HE3_TOP} percentile={pct} loading={loading || !manifest} expanded={sheet === 'report'} copied={v.copied} placeHref={site ? `${placeBase}${site.id}/` : null} next={next}
          compareN={state.compare.length} inCompare={inCompare} onCompare={toggleCompare} onOpenCompare={() => setSheet('compare')} onShare={v.share}
          onNext={goSite} onClose={() => { setSheet('none'); v.clearPick(); }} onExpand={() => setSheet('report')} onCollapse={() => setSheet('panel')}>
          <Timeline t={t} f={f} events={events} model={model} he3={sum.he3} low={sum.low} high={sum.high} locale={locale} />
          <ReportMore t={t} f={f} point={sum.point} radiusKm={state.radiusKm} onRadius={(radiusKm) => update({ radiusKm })} stats={region} missions={missions} price={price} methodHref={methodHref}
            ground={ground} groundLoading={groundLoading} onDownload={download}>
            <ProSection t={t} f={f} point={sum.point} stats={region} price={price} samples={samples} workableFrac={workable} />
          </ReportMore>
        </Panel>
      )}
      {screening && (
        <Screen t={t} f={f} c={criteria} result={screen} name={groupName} detail={detail} copied={v.copied} onChange={(c) => { setLastCriteria(c); update({ screen: c }); }} onPick={screenPick}
          onClose={() => setSheet('none')} onShare={v.copyLink} onCsv={screenCsvDl} />
      )}
      {sheet === 'compare' && (
        <Compare t={t} f={f} items={compareItems} loading={loading} copied={v.copied} onClose={() => setSheet(state.pick ? 'panel' : 'none')} onClear={() => update({ compare: [] })} onShare={v.copyLink} onCsv={csv}
          onRemove={(i) => update({ compare: state.compare.filter((_, n) => n !== i) })} onFocus={goPoint} />
      )}
    </div>
  );
}

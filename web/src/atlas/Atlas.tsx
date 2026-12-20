import { useEffect, useMemo, useState } from 'preact/hooks';
import { makeT, type Dict } from '@/i18n/client';
import { makeFormat } from './format';
import { distanceKm, formatCoord, MOON_RADIUS_KM } from './geo';
import { available, gridFor, lowTint, tileUrl } from './layers';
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
import type { AtlasFacts, Mission, Point, Site } from './types';
import { useAtlasData } from './useAtlasData';
import { useAtlasView } from './useAtlasView';
import { useGlobe } from './useGlobe';
import { useGuide } from './useGuide';
import { useHover } from './useHover';
import { SidePanel } from './ui/SidePanel';
import { MapTop } from './ui/MapTop';
import { Guide, Suggest } from './ui/Guide';
import { HoverTip } from './ui/HoverTip';
import { Legend } from './ui/Legend';
import { MapNav } from './ui/MapNav';
import { NoGL } from './ui/NoGL';
import { Panel } from './ui/Panel';
import { ReportMore } from './ui/Report';
import { Compare } from './ui/Compare';
import { ProSection } from './ui/ProSection';
import type { ViewId } from './ui/Views';

const NO_EXTRA: string[] = [];

interface Props { dict: Dict; locale: string; sites: Site[]; missions: Mission[]; price: { low: number; high: number }; methodHref: string; facts: AtlasFacts; gridsSize: string | null; placeBase: string }

const SIDES: Record<'near' | 'far', Point> = { near: { lat: 10, lon: 15 }, far: { lat: -10, lon: -165 } };

export default function Atlas({ dict, locale, sites, missions, price, methodHref, facts, gridsSize, placeBase }: Props) {
  const t = useMemo(() => makeT(dict), [dict]);
  const f = useMemo(() => makeFormat(locale), [locale]);
  const v = useAtlasView(sites);
  const { state, update, sheet, setSheet } = v;
  const [hovered, setHovered] = useState(false);
  const [view, setView] = useState<ViewId | null>(state.pick ? null : 'near');
  const screening = sheet === 'screen';
  const { manifest, grids, loading, groundLoading } = useAtlasData(state.pick || sheet === 'compare' ? 2 : hovered || screening ? 1 : 0, sheet === 'report' || sheet === 'compare' || screening, screening ? SCREEN_EXTRA : NO_EXTRA);
  const [deepLink] = useState(() => !!state.pick);
  const pick = (p: Point, s: Site | null = siteAt(sites, p)) => { track('atlas_pick', { site: s?.id ?? 'point', layer: state.layer }); update({ pick: p, site: s?.id ?? null, radiusKm: s?.radiusKm ?? 50 }); setSheet('panel'); setView(null); };
  const globe = useGlobe(v.container, manifest, state, missions, (p) => pick(p), deepLink);
  const hover = useHover(globe.pointAt, (p) => readPoint(manifest, grids, p), () => setHovered(true));

  const layers = available(manifest);
  const activeGrid = gridFor(manifest, state.layer);
  useEffect(() => {
    if (!globe.ready) return;
    const fp = state.layer === 'he3' ? manifest?.fine : undefined;
    const fine = fp ? { ...fp, has: (z: number, x: number, y: number) => hasTile(facts.fineTiles, fp.rect, z, x, y) } : null;
    globe.setOverlay(state.layer === 'basemap' || !activeGrid?.tiles ? null : { url: tileUrl(activeGrid), maxZoom: activeGrid.maxZoom ?? 6, tint: lowTint(activeGrid), fine });
  }, [globe.ready, state.layer, activeGrid]);
  // Map detail of the near-side product at a point (tiles only: the numbers still come from the 0.25 degree grid).
  const detail = (p: Point) => fineAt(manifest?.fine, p);
  const cellKm = manifest?.layers.he3 ? (2 * Math.PI * MOON_RADIUS_KM) / manifest.layers.he3.width : null;

  const values = useMemo(() => new Map(facts.places.map((p) => [p.id, p])), [facts]);
  const he3Of = useMemo(() => new Map(facts.places.map((p) => [p.id, p.he3])), [facts]);
  const order = useMemo(() => richest(sites, facts.places), [sites, facts]);
  const searchSites = useMemo(() => [...order.map((o) => o.site), ...sites.filter((s) => !order.some((o) => o.site.id === s.id))], [order, sites]);
  const samples = manifest?.layers.he3?.samples ?? [];
  const site = state.site ? sites.find((s) => s.id === state.site) ?? null : null;
  const sum = useMemo(() => (state.pick ? summarize(manifest, grids, state.pick, site, state.radiusKm, samples) : null), [state.pick, site, state.radiusKm, manifest, grids]);
  const region = useMemo(() => (state.pick ? readRegion(manifest, grids, state.pick, state.radiusKm) : {}), [state.pick, state.radiusKm, manifest, grids]);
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
  const guide = useGuide(!!state.pick, state.compare.length >= 2);

  const goSite = (s: Site) => { pick({ lat: s.lat, lon: s.lon }, s); globe.flyToPick(s, s.kind === 'polar' ? 400 : 1200); };
  const goPole = (north: boolean) => { setSheet('none'); v.clearPick(); globe.flyTo({ lat: north ? 89.9 : -89.9, lon: 0 }, 2600); update({ layer: 'illumination' }); };
  const onView = (id: ViewId) => { setView(id); if (id === 'north' || id === 'south') goPole(id === 'north'); else globe.home(SIDES[id]); };
  const whole = () => { setSheet('none'); v.clearPick(); setView('near'); globe.home(); v.container.current?.focus(); };
  const toggleCompare = () => {
    if (!state.pick) return;
    if (!inCompare) track('atlas_compare_add', { count: state.compare.length + 1 });
    update({ compare: inCompare ? state.compare.filter((c) => distanceKm(c, state.pick!) >= 1) : [...state.compare, state.pick].slice(-3) });
  };
  const model = manifest?.version ?? 'LHA';
  const download = () => state.pick && downloadText(`helunar-${state.pick.lat.toFixed(2)}_${state.pick.lon.toFixed(2)}.csv`, reportCsv(state.pick, state.radiusKm, region, model, manifest));
  const csv = () => { track('atlas_csv'); downloadText('helunar-compare.csv', compareCsv(compareItems.map(({ sum: s, title }) => ({ name: title, point: s.point, he3: s.he3, low: s.low, high: s.high, slope: s.slope, sure: s.sure.level, area: !!s.site, ground: s.ground })), model)); };
  const openScreen = () => { track('atlas_screen'); v.clearPick(); update({ screen: criteria }); setSheet('screen'); setView(null); };
  const screenPick = (g: ScreenGroup) => { if (g.site) goSite(g.site); else { pick(g.point, null); globe.flyToPick(g.point); } };
  const screenCsvDl = () => { if (screen) { track('atlas_screen_csv'); downloadText('helunar-screening.csv', screenCsv(screen, criteria, groupName, model)); } };
  const open = (sheet === 'panel' || sheet === 'report');
  const legend = <Legend t={t} f={f} id={state.layer} layer={activeGrid} basemapCredit={gridFor(manifest, 'basemap')?.credit} methodHref={methodHref} median={facts.median} model={model} fineM={manifest?.fine?.meters ?? null} />;
  const next = state.pick || !guide.show ? nextRichest(order, state.site) : null;
  const firstVisit = guide.show && !globe.failed && sheet === 'none';

  return (
    <div class={`atlas${open || screening ? ' has-report' : ''}${sheet === 'compare' ? ' has-compare' : ''}${globe.painted ? ' live' : ''}${globe.failed ? ' nogl-on' : ''}`}>
      {!globe.failed && (
        <SidePanel t={t} manifest={manifest} layers={layers} active={state.layer} open={sheet === 'layers'} missions={state.missions} legend={legend} view={view}
          onLayer={(layer) => { track('atlas_layer', { layer }); update({ layer }); }} onMissions={() => update({ missions: !state.missions })} onView={onView} onClose={() => setSheet('none')} onScreen={openScreen} />
      )}
      <div class="map">
        <div ref={v.container} class="globe" tabIndex={0} role="application" aria-roledescription="globe" aria-label={t('atlas.tapHint')}
          onKeyDown={globe.onKey} onClick={globe.onClick} onPointerMove={hover.onMove} onPointerLeave={hover.onLeave} />
        {deepLink && !globe.painted && !globe.failed && <div class="globe-msg" role="status">{t('atlas.loading')}</div>}
        {!globe.failed && (
          <MapTop t={t} f={f} sites={searchSites} he3={he3Of} missions={missions} inputRef={v.search} layerId={state.layer} manifest={manifest} view={view}
            layersOpen={sheet === 'layers'} onLayers={() => setSheet(sheet === 'layers' ? 'none' : 'layers')} onSite={goSite} onPoint={(p) => { pick(p); globe.flyToPick(p); }} onView={onView} />
        )}
        {firstVisit && <Guide t={t} steps={guide.steps} layer={t(`atlas.layer.${state.layer}`)} onSkip={guide.dismiss} howHref={methodHref} />}
        {firstVisit && <Suggest t={t} f={f} sites={sites} values={values} onPick={goSite} />}
        {hover.hover && <HoverTip t={t} f={f} hover={hover.hover} polar={Math.abs(hover.hover.p.lat) > HE3_MAX_LAT} lowBelow={gridFor(manifest, 'he3')?.lowBand?.below} />}
        {!globe.failed && !firstVisit && (
          <MapNav t={t} next={next} compareN={state.compare.length} showWhole={!!state.pick} showCompare={sheet !== 'compare'} showScreen={!screening}
            onWhole={whole} onNext={goSite} onCompare={() => setSheet('compare')} onScreen={openScreen} />
        )}
        {v.toast && <div class="toast" role="status">{v.toast}</div>}
      </div>
      {globe.failed && <NoGL t={t} f={f} places={order} gridsHref={facts.gridsHref} gridsSize={gridsSize} legend={legend} placeBase={placeBase} onPick={(s) => pick({ lat: s.lat, lon: s.lon }, s)} />}
      {open && sum && (
        <Panel t={t} f={f} locale={locale} sum={sum} title={site ? t(`sites.${site.id}.name`) : null} kindLabel={site ? t(`places.kind.${site.kind}`) : null}
          iau={site ? t(`sites.${site.id}.iau`) : null} percentile={pct} median={facts.median} loading={loading} detailM={detail(sum.point)} cellKm={cellKm} expanded={sheet === 'report'} events={events} model={model}
          compareN={state.compare.length} inCompare={inCompare} onCompare={toggleCompare} onShare={() => v.share(t('report.copied'))} onDownload={download}
          onClose={() => { setSheet('none'); v.clearPick(); }} onExpand={() => setSheet('report')} onCollapse={() => setSheet('panel')}>
          <ReportMore t={t} f={f} point={sum.point} radiusKm={state.radiusKm} onRadius={(radiusKm) => update({ radiusKm })} stats={region} missions={missions} price={price} methodHref={methodHref}
            ground={ground} groundLoading={groundLoading} placeHref={site ? `${placeBase}${site.id}/` : null}>
            <ProSection t={t} f={f} point={sum.point} stats={region} price={price} samples={samples} workableFrac={workable} />
          </ReportMore>
        </Panel>
      )}
      {screening && (
        <Screen t={t} f={f} c={criteria} result={screen} name={groupName} detail={detail} onChange={(c) => { setLastCriteria(c); update({ screen: c }); }} onPick={screenPick}
          onClose={() => setSheet('none')} onShare={() => v.copyLink(t('report.copied'))} onCsv={screenCsvDl} />
      )}
      {sheet === 'compare' && (
        <Compare t={t} f={f} items={compareItems} loading={loading} onClose={() => setSheet('none')} onClear={() => update({ compare: [] })} onShare={() => v.copyLink(t('report.copied'))} onCsv={csv}
          onRemove={(i) => update({ compare: state.compare.filter((_, n) => n !== i) })} onFocus={(p) => { pick(p); globe.flyToPick(p); }} />
      )}
    </div>
  );
}

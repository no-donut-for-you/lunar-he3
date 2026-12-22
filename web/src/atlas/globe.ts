import {
  Cartesian2, Cartesian3, Cartographic, CesiumWidget, Color, Ellipsoid, GeographicTilingScheme, ImageryLayer, Material, Math as CMath,
  Rectangle, ScreenSpaceEventHandler, ScreenSpaceEventType, SingleTileImageryProvider, TextureMagnificationFilter, UrlTemplateImageryProvider,
} from 'cesium';
import type { PerspectiveFrustum } from 'cesium';
import type { Point, Rect } from './types';
import { MAX_KM, type Cam, type Lens, type XY } from './light/camera';
import { START } from './opening';
import { SIDE_LIGHT } from './light/light';
import { NIGHT, SKY } from './light/shader';
import { BASE_TONE, WARM, rgbOf, type Look, type LowTint } from './layers';
import { faded, polar, stitched, type Get } from './overlayTiles';

Ellipsoid.default = Ellipsoid.MOON;
const MOON = Ellipsoid.MOON;
const R2 = MOON.maximumRadius ** 2;
/** Closest view: about 24 km across the globe's viewport, a few pixels of the finest tiles. */
const MIN_KM = 45;

/** Finer tiles drawn instead of the overlay inside `rect`, from zoom `minZoom` on; `has` says which tiles were written. */
export interface FineSource { url: string; minZoom: number; maxZoom: number; rect: Rect; has: (z: number, x: number, y: number) => boolean }

/** `fade`: the faint end of the ramp fades into the grey Moon (helium-3, see fade.ts). `polar`: mapped only from this latitude to the poles. */
export interface TileSource { url: string; maxZoom: number; credit?: string; tint?: LowTint | null; fine?: FineSource | null; fade?: boolean; polar?: number; look?: Look }

type LayerOpts = ConstructorParameters<typeof ImageryLayer>[1];

const scheme = () => new GeographicTilingScheme({ ellipsoid: MOON });

/** One imagery layer per source: the overlay and, inside the fine rectangle, its finer tiles come from one provider (overlayTiles.ts). */
function layerFrom(src: TileSource, opts: LayerOpts = {}): ImageryLayer {
  const f = src.fine;
  const provider = new UrlTemplateImageryProvider({
    url: src.url, tilingScheme: scheme(), maximumLevel: Math.max(src.maxZoom, f?.maxZoom ?? 0), rectangle: Rectangle.MAX_VALUE, credit: src.credit,
  });
  let get = provider.requestImage.bind(provider) as Get;
  if (f) {
    const fine = new UrlTemplateImageryProvider({ url: f.url, tilingScheme: scheme(), minimumLevel: f.minZoom, maximumLevel: f.maxZoom, rectangle: rectOf(f.rect) });
    get = stitched(provider, fine, src.maxZoom, f);
  }
  if (src.fade) get = faded(get);
  if (src.polar) get = polar(get, src.polar);
  if (f || src.fade || src.polar) provider.requestImage = get as typeof provider.requestImage;
  provider.errorEvent.addEventListener(() => { /* missing tiles at the poles or edges, and zooms a source does not draw, are expected */ });
  return new ImageryLayer(provider, { ...src.look, ...opts });
}

const rectOf = (r: Rect) => Rectangle.fromDegrees(r.west, r.south, r.east, r.north);

/** A one-colour layer up to a latitude: the warm cast over the mosaic, and the wash under the He-3 overlay where the model makes an estimate. */
function tintLayer({ color, alpha, maxLat }: LowTint): ImageryLayer {
  const c = Object.assign(document.createElement('canvas'), { width: 1, height: 1 });
  const g = c.getContext('2d');
  if (g) { g.fillStyle = color; g.fillRect(0, 0, 1, 1); }
  const provider = new SingleTileImageryProvider({ url: c.toDataURL(), tileWidth: 1, tileHeight: 1, ellipsoid: MOON, rectangle: Rectangle.fromDegrees(-180, -maxLat, 180, maxLat) });
  return new ImageryLayer(provider, { alpha });
}

/** The side light of the design's renders, fixed to the screen (light/light.ts), drawn as the night colour over the map. */
const sideLight = () => new Material({
  fabric: {
    type: 'HelunarSideLight',
    source: `${SIDE_LIGHT}
czm_material czm_getMaterial(czm_materialInput m) {
  czm_material o = czm_getDefaultMaterial(m);
  o.diffuse = vec3(${rgbOf(NIGHT).map((v) => (v / 255).toFixed(4)).join(', ')});
  o.alpha = 1.0 - sideLight(normalize(-m.positionToEyeEC - czm_view[3].xyz), normalize(m.positionToEyeEC));
  return o;
}`,
  },
});

export interface GlobeEvents {
  onPick(p: Point, at: XY): void;
  /** After every drawn frame. */
  onPaint(): void;
}

export class Globe {
  readonly viewer: CesiumWidget;
  private overlay: ImageryLayer | null = null;
  private tint: ImageryLayer | null = null;
  private highlight: ImageryLayer | null = null;
  private handler: ScreenSpaceEventHandler;
  private scratch = new Cartesian3();
  private xy = new Cartesian2();
  private carto = new Cartographic();

  constructor(container: HTMLElement, lens: Lens, base: TileSource, ev: GlobeEvents) {
    // CesiumWidget, not Viewer: no widget UI or its stylesheet (atlas.css styles the canvas), about 70 kB less to download.
    this.viewer = new CesiumWidget(container, {
      ellipsoid: MOON,
      baseLayer: layerFrom(base, BASE_TONE),
      skyAtmosphere: false, skyBox: false, requestRenderMode: true, maximumRenderTimeChange: Infinity,
    });
    const { scene } = this.viewer;
    this.viewer.imageryLayers.add(tintLayer({ ...WARM, maxLat: 90 }));
    // Up to 400 tiles stay in memory (a whole turn of the globe and a zoom), so coming back to a side never waits on the
    // network again. Ancestors stay loaded (Cesium default), so a coarser tile fills a gap while its child arrives.
    // Siblings are not preloaded: on a slow phone network they doubled the bytes of a zoom and delayed the visible tiles.
    scene.globe.tileCacheSize = 400;
    scene.globe.showGroundAtmosphere = false;
    scene.globe.enableLighting = false;
    scene.globe.material = sideLight();
    scene.globe.baseColor = Color.fromCssColorString('#2a2a2e');
    // the map background, so the still image and the light globe hand over without the sky changing
    scene.backgroundColor = Color.fromCssColorString(SKY);
    if (scene.sun) scene.sun.show = false;
    if (scene.moon) scene.moon.show = false;
    scene.fog.enabled = false;
    scene.screenSpaceCameraController.minimumZoomDistance = MIN_KM * 1000;
    scene.screenSpaceCameraController.maximumZoomDistance = MAX_KM * 1000;
    scene.postRender.addEventListener(() => ev.onPaint());
    this.setLens(lens);

    if (import.meta.env.DEV) (window as unknown as { __helunar: Globe }).__helunar = this;
    this.handler = new ScreenSpaceEventHandler(scene.canvas);
    this.handler.setInputAction((e: { position: Cartesian2 }) => {
      const { x, y } = e.position, p = this.pointAt(x, y);
      if (p) ev.onPick(p, { x, y });
    }, ScreenSpaceEventType.LEFT_CLICK);
  }

  /** The same focal length as the light globe, so the Moon has the same size at the same height. */
  setLens({ w, h, f }: Lens) {
    (this.viewer.camera.frustum as PerspectiveFrustum).fov = 2 * Math.atan(Math.max(w, h) / 2 / f);
    this.viewer.scene.requestRender();
  }

  setOverlay(src: TileSource | null) {
    const layers = this.viewer.imageryLayers;
    if (this.overlay) layers.remove(this.overlay, true);
    if (this.tint) layers.remove(this.tint, true);
    this.overlay = null;
    this.tint = null;
    if (src?.tint) { this.tint = tintLayer(src.tint); layers.add(this.tint); }
    if (src) { this.overlay = layerFrom(src); layers.add(this.overlay); }
    if (this.highlight) layers.raiseToTop(this.highlight);
    this.viewer.scene.requestRender();
  }

  /** Screen sites: an equirectangular image of the passing cells (whole globe), drawn above every other layer; null removes it. */
  setHighlight(url: string | null) {
    const layers = this.viewer.imageryLayers;
    if (this.highlight) layers.remove(this.highlight, true);
    this.highlight = null;
    if (url) {
      const provider = new SingleTileImageryProvider({ url, tileWidth: 1440, tileHeight: 720, ellipsoid: MOON, rectangle: Rectangle.fromDegrees(-180, -90, 180, 90) });
      this.highlight = new ImageryLayer(provider, { magnificationFilter: TextureMagnificationFilter.NEAREST });
      layers.add(this.highlight);
    }
    this.viewer.scene.requestRender();
  }

  /**
   * Resolves once the current view's tiles are on screen (or after `timeoutMs`), so the still image or the light globe can
   * hand over without a grey flash. Also when nothing new had to load (the view was already drawn).
   */
  whenPainted(timeoutMs = 5000): Promise<void> {
    const { scene } = this.viewer, g = scene.globe;
    return new Promise((resolve) => {
      let settled = false;
      const done = () => { if (settled) return; settled = true; offT(); offR(); clearTimeout(timer); requestAnimationFrame(() => requestAnimationFrame(() => resolve())); };
      const offT = g.tileLoadProgressEvent.addEventListener((queued: number) => { if (queued === 0 && g.tilesLoaded) done(); });
      const offR = scene.postRender.addEventListener(() => { if (g.tilesLoaded) done(); });
      const timer = setTimeout(done, timeoutMs);
      scene.requestRender();
    });
  }

  private view(c: Cam) {
    return { destination: Cartesian3.fromDegrees(c.lon, c.lat, c.km * 1000, MOON), orientation: { heading: CMath.toRadians(c.hdg), pitch: -CMath.PI_OVER_TWO, roll: 0 } };
  }

  /** Flies to a view, never far above the higher of the two ends. */
  flyTo(c: Cam) {
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1.6;
    this.viewer.camera.flyTo({ ...this.view(c), duration, maximumHeight: Math.max(this.km, c.km) * 1150 });
  }

  setView(c: Cam) { this.viewer.camera.setView(this.view(c)); }

  /** Camera height above the ground. */
  get km() { return (MOON.cartesianToCartographic(this.viewer.camera.position)?.height ?? 8.7e6) / 1000; }

  /** The camera is where the still image was taken from. */
  get atStart() {
    const c = MOON.cartesianToCartographic(this.viewer.camera.positionWC, this.carto);
    return !!c && Math.abs(c.height / 1000 - START.km) < 2 && Math.abs(CMath.toDegrees(c.latitude) - START.lat) < 0.02 && Math.abs(CMath.toDegrees(c.longitude) - START.lon) < 0.02;
  }

  zoom(factor: number) {
    const cam = this.viewer.camera, h = this.km * 1000, to = Math.max(MIN_KM * 1000, Math.min(MAX_KM * 1000, h * factor));
    if (to > h) cam.zoomOut(to - h); else cam.zoomIn(h - to);
    this.viewer.scene.requestRender();
  }

  rotate(dLonDeg: number, dLatDeg: number) {
    const cam = this.viewer.camera;
    cam.rotateRight(CMath.toRadians(dLonDeg));
    cam.rotateUp(CMath.toRadians(dLatDeg));
    this.viewer.scene.requestRender();
  }

  /** The surface point at (x, y) of the viewport. */
  pointAt(x: number, y: number): Point | null {
    this.xy.x = x; this.xy.y = y;
    const c = this.viewer.camera.pickEllipsoid(this.xy, MOON);
    if (!c) return null;
    const g = Cartographic.fromCartesian(c, MOON);
    return { lat: CMath.toDegrees(g.latitude), lon: CMath.toDegrees(g.longitude) };
  }

  /** Where a surface point shows in the viewport, or null on the hidden side. */
  at(p: Point): XY | null {
    const c = Cartesian3.fromDegrees(p.lon, p.lat, 0, MOON, this.scratch);
    if (Cartesian3.dot(c, this.viewer.camera.positionWC) < R2) return null;
    const s = this.viewer.scene.cartesianToCanvasCoordinates(c, this.xy);
    return s ? { x: s.x, y: s.y } : null;
  }

  destroy() {
    this.handler.destroy();
    this.viewer.destroy();
  }
}

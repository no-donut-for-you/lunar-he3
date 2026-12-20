import {
  Cartesian2, Cartesian3, Cartographic, CesiumWidget, Color, ConstantProperty, Ellipsoid, Entity, GeographicTilingScheme,
  HorizontalOrigin, ImageryLayer, LabelStyle, Math as CMath, NearFarScalar, Rectangle, ScreenSpaceEventHandler,
  ScreenSpaceEventType, SingleTileImageryProvider, TextureMagnificationFilter, UrlTemplateImageryProvider, VerticalOrigin,
} from 'cesium';
import type { Mission, Point, Rect } from './types';
import { MOON_RADIUS_KM } from './geo';
import { liftedCenter } from './light/camera';
import { BASE_BRIGHTNESS, OVERLAY_ALPHA, type LowTint } from './layers';
import { FADE_COLOR, FADE_CUT } from './fade';
import { stitched } from './overlayTiles';

Ellipsoid.default = Ellipsoid.MOON;
const MOON = Ellipsoid.MOON;
const PICK = Color.WHITE;
const INFO = Color.fromCssColorString('#8DB8F2') // --info;
const INK = Color.fromCssColorString('#0B0C0F') // --bg;

/** Finer tiles drawn instead of the overlay inside `rect`, from zoom `minZoom` on; `has` says which tiles were written. */
export interface FineSource { url: string; minZoom: number; maxZoom: number; rect: Rect; has: (z: number, x: number, y: number) => boolean }

/** `fade`: the faint end of the ramp fades into the grey Moon (helium-3, see fade.ts). */
export interface TileSource { url: string; maxZoom: number; credit?: string; tint?: LowTint | null; fine?: FineSource | null; fade?: boolean }

type LayerOpts = ConstructorParameters<typeof ImageryLayer>[1];

const scheme = () => new GeographicTilingScheme({ ellipsoid: MOON });

/** One imagery layer per source: the overlay and, inside the fine rectangle, its finer tiles come from one provider (overlayTiles.ts). */
function layerFrom(src: TileSource, alpha = 1, opts: LayerOpts = {}): ImageryLayer {
  const f = src.fine;
  const provider = new UrlTemplateImageryProvider({
    url: src.url, tilingScheme: scheme(), maximumLevel: Math.max(src.maxZoom, f?.maxZoom ?? 0), rectangle: Rectangle.MAX_VALUE, credit: src.credit,
  });
  if (f) {
    const fine = new UrlTemplateImageryProvider({ url: f.url, tilingScheme: scheme(), minimumLevel: f.minZoom, maximumLevel: f.maxZoom, rectangle: rectOf(f.rect) });
    provider.requestImage = stitched(provider, fine, src.maxZoom, f) as typeof provider.requestImage;
  }
  provider.errorEvent.addEventListener(() => { /* missing tiles at the poles or edges, and zooms a source does not draw, are expected */ });
  // Helium-3: the faint, dark end of the opaque Helio tiles is cut on the GPU, so low highland soil shows the grey Moon (fade.ts).
  const fade = src.fade ? { colorToAlpha: Color.fromCssColorString(FADE_COLOR), colorToAlphaThreshold: FADE_CUT } : {};
  return new ImageryLayer(provider, { alpha, ...fade, ...opts });
}

const rectOf = (r: Rect) => Rectangle.fromDegrees(r.west, r.south, r.east, r.north);

/** A one-colour layer between the latitudes the model covers (the wash under the He-3 overlay). */
function tintLayer(t: LowTint): ImageryLayer {
  const c = Object.assign(document.createElement('canvas'), { width: 1, height: 1 });
  const g = c.getContext('2d');
  if (g) { g.fillStyle = t.color; g.fillRect(0, 0, 1, 1); }
  const provider = new SingleTileImageryProvider({
    url: c.toDataURL(), tileWidth: 1, tileHeight: 1, ellipsoid: MOON,
    rectangle: Rectangle.fromDegrees(-180, -t.maxLat, 180, t.maxLat),
  });
  return new ImageryLayer(provider, { alpha: t.alpha });
}

export class Globe {
  readonly viewer: CesiumWidget;
  private overlay: ImageryLayer | null = null;
  private tint: ImageryLayer | null = null;
  private highlight: ImageryLayer | null = null;
  private pickEntity: Entity | null = null;
  private missionEntities: Entity[] = [];
  private handler: ScreenSpaceEventHandler;

  constructor(container: HTMLElement, base: TileSource, onPick: (p: Point) => void) {
    // CesiumWidget, not Viewer: no widget UI or its stylesheet (atlas.css styles the canvas), about 70 kB less to download.
    this.viewer = new CesiumWidget(container, {
      ellipsoid: MOON,
      baseLayer: layerFrom(base, 1, { brightness: BASE_BRIGHTNESS }),
      skyAtmosphere: false, skyBox: false, requestRenderMode: true, maximumRenderTimeChange: Infinity,
    });
    const { scene } = this.viewer;
    // Up to 400 tiles stay in memory (a whole turn of the globe and a zoom), so coming back to a side never waits on the
    // network again. Ancestors stay loaded (Cesium default), so a coarser tile fills a gap while its child arrives.
    // Siblings are not preloaded: on a slow phone network they doubled the bytes of a zoom and delayed the visible tiles.
    scene.globe.tileCacheSize = 400;
    scene.globe.showGroundAtmosphere = false;
    scene.globe.enableLighting = false;
    scene.globe.baseColor = Color.fromCssColorString('#2a2a2e');
    // the map background (#0E0F13, atlas.css), so the poster and the light globe hand over without the sky changing
    scene.backgroundColor = Color.fromCssColorString('#0E0F13');
    if (scene.sun) scene.sun.show = false;
    if (scene.moon) scene.moon.show = false;
    scene.fog.enabled = false;
    scene.screenSpaceCameraController.minimumZoomDistance = 20_000;
    scene.screenSpaceCameraController.maximumZoomDistance = 20_000_000;

    if (import.meta.env.DEV) (window as unknown as { __helunar: Globe }).__helunar = this;
    this.handler = new ScreenSpaceEventHandler(scene.canvas);
    this.handler.setInputAction((e: { position: Cartesian2 }) => {
      const p = this.pick(e.position);
      if (p) onPick(p);
    }, ScreenSpaceEventType.LEFT_CLICK);
  }

  pick(pos: Cartesian2): Point | null {
    const c = this.viewer.camera.pickEllipsoid(pos, MOON);
    if (!c) return null;
    const g = Cartographic.fromCartesian(c, MOON);
    return { lat: CMath.toDegrees(g.latitude), lon: CMath.toDegrees(g.longitude) };
  }

  setOverlay(src: TileSource | null, alpha = OVERLAY_ALPHA) {
    const layers = this.viewer.imageryLayers;
    if (this.overlay) layers.remove(this.overlay, true);
    if (this.tint) layers.remove(this.tint, true);
    this.overlay = null;
    this.tint = null;
    if (src?.tint) { this.tint = tintLayer(src.tint); layers.add(this.tint); }
    if (src) { this.overlay = layerFrom(src, alpha); layers.add(this.overlay); }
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
   * Resolves once the current view's tiles are on screen (or after `timeoutMs`), so the poster or the light globe can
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

  /** Flies to a point; heightKm is the camera height above the surface. */
  flyTo(p: Point, heightKm = 1500, liftPx = 0, duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1.6) {
    this.viewer.camera.flyTo({ destination: this.above(p, heightKm, liftPx), duration });
  }

  setView(p: Point, heightKm = 6000, liftPx = 0) {
    this.viewer.camera.setView({ destination: this.above(p, heightKm, liftPx) });
  }

  /** Camera position looking straight down so that p shows `liftPx` above the screen centre (light/camera.ts liftedCenter). */
  private above(p: Point, heightKm: number, liftPx: number): Cartesian3 {
    const fovy = (this.viewer.camera.frustum as { fovy?: number }).fovy ?? 0;
    const c = liftedCenter(p, heightKm, liftPx, this.viewer.scene.canvas.clientHeight, fovy);
    return Cartesian3.fromDegrees(c.lon, c.lat, heightKm * 1000, MOON);
  }

  zoom(factor: number) {
    const cam = this.viewer.camera;
    const h = MOON.cartesianToCartographic(cam.position)?.height ?? 5e6;
    if (factor > 1) cam.zoomOut(h * (factor - 1)); else cam.zoomIn(h * (1 - factor));
    this.viewer.scene.requestRender();
  }

  rotate(dLonDeg: number, dLatDeg: number) {
    const cam = this.viewer.camera;
    cam.rotateRight(CMath.toRadians(dLonDeg));
    cam.rotateUp(CMath.toRadians(dLatDeg));
    this.viewer.scene.requestRender();
  }

  /** The surface point under client coordinates (hover readout). */
  pointAt(clientX: number, clientY: number): Point | null {
    const r = this.viewer.scene.canvas.getBoundingClientRect();
    return this.pick(new Cartesian2(clientX - r.left, clientY - r.top));
  }

  /** Center of the screen on the surface, used for keyboard inspect. */
  centerPoint(): Point | null {
    const canvas = this.viewer.scene.canvas;
    return this.pick(new Cartesian2(canvas.clientWidth / 2, canvas.clientHeight / 2));
  }

  setPick(p: Point | null, radiusKm: number) {
    const ents = this.viewer.entities;
    if (this.pickEntity) ents.remove(this.pickEntity);
    this.pickEntity = null;
    if (p) {
      const radius = Math.min(radiusKm, MOON_RADIUS_KM) * 1000;
      this.pickEntity = ents.add({
        position: Cartesian3.fromDegrees(p.lon, p.lat, 0, MOON),
        point: { pixelSize: 10, color: PICK, outlineColor: INK, outlineWidth: 2.5 },
        ellipse: { semiMajorAxis: radius, semiMinorAxis: radius, material: PICK.withAlpha(0.06), outline: true, outlineColor: PICK.withAlpha(0.85), height: 0 },
      });
    }
    this.viewer.scene.requestRender();
  }

  setMissions(missions: Mission[], visible: boolean, onPick: (m: Mission) => void) {
    const ents = this.viewer.entities;
    this.missionEntities.forEach((e) => ents.remove(e));
    this.missionEntities = [];
    if (!visible) { this.viewer.scene.requestRender(); return; }
    for (const m of missions) {
      const color = m.status === 'planned' ? INFO.withAlpha(0.6) : INFO;
      const e = ents.add({
        id: `mission-${m.id}`,
        position: Cartesian3.fromDegrees(m.lon, m.lat, 0, MOON),
        point: { pixelSize: 7, color, outlineColor: INK, outlineWidth: 1.5 },
        label: {
          text: m.name, font: '500 13px "Inter Variable", system-ui, sans-serif', fillColor: Color.WHITE, outlineColor: INK, outlineWidth: 3,
          style: LabelStyle.FILL_AND_OUTLINE, horizontalOrigin: HorizontalOrigin.LEFT, verticalOrigin: VerticalOrigin.CENTER,
          pixelOffset: new Cartesian2(8, 0), translucencyByDistance: new NearFarScalar(1.5e6, 1, 6e6, 0),
        },
      });
      e.description = new ConstantProperty(m.id);
      this.missionEntities.push(e);
    }
    this.handler.setInputAction((e: { position: Cartesian2 }) => {
      const picked = this.viewer.scene.pick(e.position);
      const id = picked?.id?.id as string | undefined;
      const m = id?.startsWith('mission-') ? missions.find((x) => `mission-${x.id}` === id) : undefined;
      if (m) onPick(m);
    }, ScreenSpaceEventType.LEFT_DOUBLE_CLICK);
    this.viewer.scene.requestRender();
  }

  destroy() {
    this.handler.destroy();
    this.viewer.destroy();
  }
}

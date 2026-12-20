import { VERT } from '@/story/shader';
import { compile } from '@/story/ortho';
import { FADE_COLOR, FADE_CUT } from '../fade';
import { BASE_BRIGHTNESS, OVERLAY_ALPHA, rgbOf, type LowTint } from '../layers';
import { MOON_RADIUS_KM } from '../geo';
import type { Point } from '../types';
import { LIGHT_FRAG } from './shader';
import { frame, project, tanHalf, unproject, type Cam } from './camera';
import { imageBlob } from './prefetch';

const RAD = Math.PI / 180;
/** An overlay as the atlas draws it: `url` null for the basemap alone; `fade` for helium-3 (Cesium's cut, fade.ts); `tint`: the low-band wash. */
export interface LightLayer { url: string | null; fade: boolean; tint: LowTint | null }

async function bitmap(url: string): Promise<ImageBitmap | HTMLImageElement> {
  const blob = await imageBlob(url);
  // Decoded off the main thread, straight alpha (the shader blends as the tiles are blended).
  if ('createImageBitmap' in window) return createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  const img = new Image();
  img.src = URL.createObjectURL(blob);
  await img.decode();
  return img;
}

/** WebGL2 renderer of the light globe: a full-screen triangle pair, two textures, redrawn only when something changed. */
export class LightRenderer {
  private gl: WebGL2RenderingContext;
  private u: (n: string) => WebGLUniformLocation | null;
  private tex = new Map<string, Promise<WebGLTexture>>();
  private base: WebGLTexture | null = null;
  private over: WebGLTexture | null = null;
  private layer: LightLayer = { url: null, fade: false, tint: null };
  private pick: { p: Point; radiusKm: number } | null = null;
  private layerReq = 0;
  private frameId = 0;
  cam: Cam;

  constructor(readonly canvas: HTMLCanvasElement, cam: Cam) {
    const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false, alpha: true });
    if (!gl) throw new Error('webgl2');
    this.gl = gl;
    this.cam = cam;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, LIGHT_FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.u = (n) => gl.getUniformLocation(prog, n);
    gl.uniform1i(this.u('base'), 0);
    gl.uniform1i(this.u('over'), 1);
  }

  private texture(url: string): Promise<WebGLTexture> {
    let p = this.tex.get(url);
    if (!p) {
      const gl = this.gl;
      p = bitmap(url).then((img) => {
        const t = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        if ('close' in img) img.close();
        return t;
      });
      p.catch(() => this.tex.delete(url));
      this.tex.set(url, p);
    }
    return p;
  }

  /** Resolves when the basemap is on the GPU. */
  async setBase(url: string) { this.base = await this.texture(url); this.draw(); }

  /** Resolves when the overlay is on the GPU (the previous overlay stays until then; the last call wins). */
  async setLayer(l: LightLayer) {
    const n = ++this.layerReq;
    const tex = l.url ? await this.texture(l.url) : null;
    if (n !== this.layerReq) return; // a later layer was chosen while this one loaded
    this.layer = l;
    this.over = tex;
    this.draw();
  }

  setPick(p: Point | null, radiusKm: number) { this.pick = p ? { p, radiusKm } : null; this.draw(); }

  /** Device pixels at up to 2x. */
  resize() {
    const c = this.canvas, dpr = Math.min(2, devicePixelRatio || 1);
    const w = Math.max(1, Math.round(c.clientWidth * dpr)), h = Math.max(1, Math.round(c.clientHeight * dpr));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    this.gl.viewport(0, 0, w, h);
    this.draw();
  }

  /** Draws on the next frame (several changes in one frame draw once). */
  draw() {
    if (!this.frameId) this.frameId = requestAnimationFrame(() => { this.frameId = 0; this.paint(); });
  }

  private paint() {
    const { gl, u, cam, canvas } = this;
    if (!this.base) return;
    const w = canvas.clientWidth, h = canvas.clientHeight, dpr = canvas.width / Math.max(1, w);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.base);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.over ?? this.base);
    const l = this.layer, tint = l.tint;
    gl.uniform1f(u('uOver'), this.over ? 1 : 0);
    const [cr, cg, cb] = rgbOf(FADE_COLOR);
    gl.uniform4f(u('uCut'), cr / 255, cg / 255, cb / 255, l.fade ? FADE_CUT : 0);
    const [r, g, b] = tint ? rgbOf(tint.color) : [0, 0, 0];
    gl.uniform4f(u('uTint'), r / 255, g / 255, b / 255, tint?.alpha ?? 0);
    gl.uniform1f(u('uTintLat'), tint ? tint.maxLat * RAD : -1);
    gl.uniform1f(u('uAlpha'), OVERLAY_ALPHA);
    gl.uniform1f(u('uBright'), BASE_BRIGHTNESS);
    const f = frame(cam);
    gl.uniformMatrix3fv(u('uFrame'), false, [...f.e, ...f.n, ...f.u]);
    gl.uniform1f(u('uD'), 1 + cam.km / MOON_RADIUS_KM);
    const t = tanHalf(w, h);
    gl.uniform2f(u('uTan'), t.x, t.y);
    const pk = this.pick;
    const at = pk && project(cam, w, h, pk.p);
    if (pk) {
      const la = pk.p.lat * RAD, lo = pk.p.lon * RAD;
      gl.uniform3f(u('uPickN'), Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la));
    }
    gl.uniform1f(u('uPickAng'), pk ? Math.min(pk.radiusKm, MOON_RADIUS_KM) / MOON_RADIUS_KM : 0);
    gl.uniform2f(u('uPickPx'), (at?.x ?? 0) * dpr, (h - (at?.y ?? 0)) * dpr);
    gl.uniform1f(u('uPickDot'), at ? 5 * dpr : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  pointAt(x: number, y: number): Point | null { return unproject(this.cam, this.canvas.clientWidth, this.canvas.clientHeight, x, y); }

  destroy() {
    cancelAnimationFrame(this.frameId);
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}

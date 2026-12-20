/** WebGL2 renderer for the story globe. Textures are equirectangular images; filtering, limb and lighting happen in the shader. */
import { FRAG, VERT } from './shader';
import { FADE } from '@/atlas/fade';

export interface View { lat: number; lon: number; zoom: number; layer: string; mix: number }
export interface Globe { load(layer: string, url: string): Promise<void>; draw(v: View): void; resize(): void }

const RAD = Math.PI / 180;

export function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
  return s;
}

export async function loadImage(url: string) {
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
  await img.decode();
  return img;
}

/** Device pixels for a square canvas, capped at 2x. */
export function fitCanvas(canvas: HTMLCanvasElement, cap = 2) {
  const s = Math.max(1, Math.round(canvas.clientWidth * Math.min(cap, window.devicePixelRatio || 1)));
  if (canvas.width !== s) canvas.width = canvas.height = s;
  return s;
}

/** Returns null when WebGL2 is not available. */
export function createGlobe(canvas: HTMLCanvasElement): Globe | null {
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  gl.uniform1i(u('base'), 0);
  gl.uniform1i(u('over'), 1);
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const tex: Record<string, WebGLTexture> = {};

  return {
    resize() { gl.viewport(0, 0, fitCanvas(canvas), canvas.height); },
    async load(layer, url) {
      if (tex[layer]) return;
      const img = await loadImage(url);
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      tex[layer] = t;
    },
    draw(v) {
      if (!tex.basemap) return;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const over = v.layer !== 'basemap' ? tex[v.layer] : undefined;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex.basemap);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, over ?? tex.basemap);
      gl.uniform1f(u('mixA'), over ? v.mix : 0);
      gl.uniform2f(u('fadeLo'), v.layer === 'he3' ? FADE.lo / 255 : 0, v.layer === 'he3' ? FADE.hi / 255 : 0);
      gl.uniform1f(u('lat0'), v.lat * RAD);
      gl.uniform1f(u('lon0'), v.lon * RAD);
      gl.uniform1f(u('zoom'), v.zoom);
      gl.uniform1f(u('px'), canvas.width / 2);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}

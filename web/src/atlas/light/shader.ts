import { SAMPLE_EQ } from '@/story/shader';
import { BASE_TONE, WARM, rgbOf } from '../layers';
import { FADE } from '../fade';
import { SIDE_LIGHT } from './light';

const n = (v: number) => v.toFixed(4);
const rgb = (c: string) => `vec3(${rgbOf(c).map((v) => n(v / 255)).join(', ')})`;
/** The dark side of the Moon, a touch darker than the page behind it, as in the design's renders. */
export const NIGHT = '#060503';
/** The map background (--bg). */
export const SKY = '#0A0A0A';

/**
 * GLSL for the atlas light globe: the same perspective camera as Cesium (a ray from the camera to the unit sphere) and the
 * whole-globe images composed as globe.ts composes its tiles: the toned mosaic (layers.ts BASE_TONE) with its warm cast,
 * the low-band wash inside the model's latitudes, the overlay with its look and, for helium-3, the fade (fade.ts), then
 * the side light (light.ts). Names and the picked place are drawn over it in the page (ui/Names.tsx).
 */
export const LIGHT_FRAG = `#version 300 es
precision highp float;
in vec2 v;
out vec4 o;
uniform sampler2D base;
uniform sampler2D over;
uniform float uOver;
uniform float uFade;
uniform vec4 uTint;
uniform float uTintLat;
uniform vec2 uLook;
uniform mat3 uFrame;
uniform float uD;
uniform vec2 uTan;
const float PI = 3.14159265;
const vec3 LUMA = vec3(0.299, 0.587, 0.114);
const vec3 GREY = vec3(0.2125, 0.7154, 0.0721);
${SAMPLE_EQ}
${SIDE_LIGHT}
void main() {
  vec3 r = normalize(vec3(v * uTan, -1.0));
  float b = uD * r.z;
  float dist = sqrt(max(0.0, uD * uD - b * b));
  float a = clamp((1.0 - dist) / max(fwidth(dist), 1e-6) + 0.5, 0.0, 1.0);
  float s = -b - sqrt(max(0.0, b * b - (uD * uD - 1.0)));
  vec3 view = normalize(vec3(0.0, 0.0, uD) + s * r);
  vec3 p = uFrame * view;
  float lat = asin(clamp(p.z, -1.0, 1.0));
  float u = fract(atan(p.y, p.x) / (2.0 * PI) + 0.5);
  float w = 0.5 - lat / PI;
  vec3 c = clamp((pow(sampleEq(base, u, w).rgb, vec3(1.0 / ${n(BASE_TONE.gamma)})) * ${n(BASE_TONE.brightness)} - 0.5) * ${n(BASE_TONE.contrast)} + 0.5, 0.0, 1.0);
  c = mix(c, ${rgb(WARM.color)}, ${n(WARM.alpha)});
  if (abs(lat) <= uTintLat) c = mix(c, uTint.rgb, uTint.a);
  if (uOver > 0.5) {
    vec4 ov = sampleEq(over, u, w);
    // The helium-3 image fades out towards low values by its own transparency; the tiles are opaque there, so only the fade counts.
    float f = uFade > 0.5 ? smoothstep(${n(FADE.lo / 255)}, ${n(FADE.hi / 255)}, dot(ov.rgb, LUMA)) * step(0.02, ov.a) : ov.a;
    c = clamp(mix(c, mix(vec3(dot(ov.rgb, GREY)), ov.rgb, uLook.y), uLook.x * f), 0.0, 1.0);
  }
  c = mix(${rgb(NIGHT)}, c, sideLight(view, -r));
  o = vec4(c * a, a);
}`;

import { SAMPLE_EQ } from '@/story/shader';

/**
 * GLSL for the atlas light globe: the same perspective camera as Cesium (a ray from the camera to the unit sphere),
 * the whole-globe images composed as the atlas composes its tiles (layers.ts, atlas/build/tiles.ts `blend`): the
 * basemap at BASE_BRIGHTNESS, the low-band wash inside the model's latitudes, the overlay at OVERLAY_ALPHA with the
 * helium-3 fade exactly as Cesium's colorToAlpha does it in globe.ts (FADE_COLOR cut up to FADE_CUT, fade.ts). Flat, unlit, as Cesium draws it. The picked place: a filled circle, its outline and the dot.
 */
export const LIGHT_FRAG = `#version 300 es
precision highp float;
in vec2 v;
out vec4 o;
uniform sampler2D base;
uniform sampler2D over;
uniform float uOver;
uniform vec4 uCut;
uniform vec4 uTint;
uniform float uTintLat;
uniform float uAlpha;
uniform float uBright;
uniform mat3 uFrame;
uniform float uD;
uniform vec2 uTan;
uniform vec3 uPickN;
uniform float uPickAng;
uniform vec2 uPickPx;
uniform float uPickDot;
const float PI = 3.14159265;
const vec3 INK = vec3(0.043, 0.047, 0.059);
${SAMPLE_EQ}
void main() {
  vec3 r = normalize(vec3(v * uTan, -1.0));
  float b = uD * r.z;
  float dist = sqrt(max(0.0, uD * uD - b * b));
  float a = clamp((1.0 - dist) / max(fwidth(dist), 1e-6) + 0.5, 0.0, 1.0);
  float s = -b - sqrt(max(0.0, b * b - (uD * uD - 1.0)));
  vec3 n = normalize(uFrame * (vec3(0.0, 0.0, uD) + s * r));
  float lat = asin(clamp(n.z, -1.0, 1.0));
  float u = fract(atan(n.y, n.x) / (2.0 * PI) + 0.5);
  float w = 0.5 - lat / PI;
  vec3 c = sampleEq(base, u, w).rgb * uBright;
  if (abs(lat) <= uTintLat) c = mix(c, uTint.rgb, uTint.a);
  if (uOver > 0.5) {
    vec4 ov = sampleEq(over, u, w);
    vec3 cd = abs(ov.rgb - uCut.rgb);
    float f = uCut.a > 0.0 && max(cd.r, max(cd.g, cd.b)) < uCut.a ? 0.0 : 1.0;
    c = mix(c, ov.rgb, uAlpha * ov.a * f);
  }
  if (uPickAng > 0.0) {
    float ang = acos(clamp(dot(n, uPickN), -1.0, 1.0));
    float aw = max(fwidth(ang), 1e-6);
    if (ang < uPickAng) c = mix(c, vec3(1.0), 0.06);
    c = mix(c, vec3(1.0), 0.85 * (1.0 - smoothstep(0.5 * aw, 1.5 * aw, abs(ang - uPickAng))));
  }
  if (uPickDot > 0.0) {
    float pr = length(gl_FragCoord.xy - uPickPx);
    float ink = 1.0 - smoothstep(uPickDot * 1.5 - 1.0, uPickDot * 1.5, pr);
    c = mix(c, INK, ink);
    c = mix(c, vec3(1.0), 1.0 - smoothstep(uPickDot - 1.0, uPickDot, pr));
    a = max(a, ink);
  }
  o = vec4(c * a, a);
}`;

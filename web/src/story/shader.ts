/** GLSL for the story globe: orthographic projection of an equirectangular texture, mip-filtered, softly lit, with an anti-aliased limb. The Moon is drawn dark grey so helium-3 is the only colour. */
export const VERT = `#version 300 es
in vec2 p;
out vec2 v;
void main() { v = p; gl_Position = vec4(p, 0.0, 1.0); }`;

/** Equirectangular lookup with a mip level that never jumps at the date line (shared with the atlas light globe). */
export const SAMPLE_EQ = `
vec4 sampleEq(sampler2D t, float u, float w) {
  // Two copies of u, one with the seam moved to the front, so mip selection never jumps at the date line.
  float u2 = fract(u + 0.5) - 0.5;
  vec2 d1 = vec2(dFdx(u), dFdy(u)), d2 = vec2(dFdx(u2), dFdy(u2));
  vec2 dw = vec2(dFdx(w), dFdy(w));
  bool useB = dot(d2, d2) < dot(d1, d1) - 1e-9;
  float uu = useB ? u2 : u;
  vec2 du = useB ? d2 : d1;
  return textureGrad(t, vec2(uu, w), vec2(du.x, dw.x), vec2(du.y, dw.y));
}
`;

export const FRAG = `#version 300 es
precision highp float;
in vec2 v;
out vec4 o;
uniform sampler2D base;
uniform sampler2D over;
uniform float mixA;
uniform vec2 fadeLo; // fade.ts FADE (lo, hi) on 0..1 luminance for helium-3, (0, 0) for the others
uniform float lat0;
uniform float lon0;
uniform float zoom;
uniform float px;
const float PI = 3.14159265;
const vec3 LUMA = vec3(0.299, 0.587, 0.114);
const float BASE_LIFT = 0.07;
const float SHADE_MIN = 0.55;
const float SHADE_LAM = 0.5;
const vec3 L = normalize(vec3(-0.55, 0.45, 0.70));

${SAMPLE_EQ}

void main() {
  vec2 q = v / (0.94 * zoom);
  float rr = dot(q, q);
  float r = sqrt(rr);
  q = r > 1.0 ? q / r : q;
  float edge = clamp((1.0 - r) * px * 0.94 * zoom, 0.0, 1.0);
  float z = sqrt(max(0.0, 1.0 - min(rr, 1.0)));
  float sp = sin(lat0), cp = cos(lat0);
  float lat = asin(clamp(q.y * cp + z * sp, -1.0, 1.0));
  float lon = lon0 + atan(q.x, z * cp - q.y * sp);
  float u = fract(lon / (2.0 * PI) + 0.5);
  float w = 0.5 - lat / PI;
  // Dark grey Moon (design v2): the mosaic as luminance, lifted a little, so craters read as soft relief.
  vec3 c = vec3(BASE_LIFT + dot(sampleEq(base, u, w).rgb, LUMA));
  vec3 n = vec3(q, z);
  float lam = max(0.0, dot(n, L));
  float shade = (SHADE_MIN + SHADE_LAM * lam) * mix(0.8, 1.0, pow(z, 0.35));
  vec3 col = c * shade;
  if (mixA > 0.0) {
    vec4 ov = sampleEq(over, u, w);
    float fa = fadeLo.y > 0.0 ? ov.a * smoothstep(fadeLo.x, fadeLo.y, dot(ov.rgb, LUMA)) : ov.a;
    col = mix(col, ov.rgb * (0.72 + 0.34 * lam), fa * mixA);
  }
  // Zoomed views: a soft circular porthole instead of a square crop.
  float port = mix(1.0, 1.0 - smoothstep(0.78, 0.99, length(v)), clamp((zoom - 1.0) * 4.0, 0.0, 1.0));
  float a = edge * port;
  o = vec4(col * a, a);
}`;

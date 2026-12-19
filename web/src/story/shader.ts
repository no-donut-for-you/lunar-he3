/** GLSL for the story globe: orthographic projection of an equirectangular texture, mip-filtered, lit, with an anti-aliased limb and a gold rim on the sunward side. */
export const VERT = `#version 300 es
in vec2 p;
out vec2 v;
void main() { v = p; gl_Position = vec4(p, 0.0, 1.0); }`;

export const FRAG = `#version 300 es
precision highp float;
in vec2 v;
out vec4 o;
uniform sampler2D base;
uniform sampler2D over;
uniform float mixA;
uniform float lat0;
uniform float lon0;
uniform float zoom;
uniform float px;
const float PI = 3.14159265;
const vec3 L = normalize(vec3(-0.55, 0.45, 0.70));
const vec3 GOLD = vec3(0.949, 0.710, 0.267);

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
  vec3 c = min(sampleEq(base, u, w).rgb * 1.7, vec3(1.0));
  vec3 n = vec3(q, z);
  float lam = max(0.0, dot(n, L));
  float shade = clamp(0.16 + 0.98 * lam, 0.0, 1.15) * mix(0.82, 1.0, pow(z, 0.35));
  vec3 col = c * shade;
  if (mixA > 0.0) {
    vec4 ov = sampleEq(over, u, w);
    col = mix(col, ov.rgb * (0.5 + 0.55 * lam), ov.a * mixA);
  }
  float side = max(0.0, dot(normalize(q + 1e-6), normalize(L.xy)));
  float rim = smoothstep(0.93, 1.0, r) * pow(side, 1.6);
  col += GOLD * rim * 0.32;
  // Zoomed views: a soft circular porthole instead of a square crop.
  float port = mix(1.0, 1.0 - smoothstep(0.78, 0.99, length(v)), clamp((zoom - 1.0) * 4.0, 0.0, 1.0));
  float a = edge * port;
  o = vec4(col * a, a);
}`;

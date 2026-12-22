/**
 * The side light of the design's renders, fixed to the screen (from the right, a little up), as one GLSL function used by
 * the light globe and by Cesium (globe.ts): how much of a surface point stays visible, 1 in full light to 0 in the dark.
 * Fitted to assets/scenes/globo-he3.webp: Lommel-Seeliger plus Lambert light through the picture's tone curve.
 * `n`: surface normal, `v`: way to the camera, both in view axes (x right, y up, z to the reader).
 */
export const SIDE_LIGHT = `
const vec3 SUN = vec3(0.633, 0.213, 0.744);
float sideLight(vec3 n, vec3 v) {
  float m0 = max(dot(n, SUN), 0.0), m = max(dot(n, v), 0.02);
  float l = 0.62 * (0.66 * m0 / (m0 + m) + 0.45 * m0);
  return clamp(pow(clamp(l / (l + 0.42) * 1.18 - 0.02, 0.0, 1.0), 0.92) / 0.681, 0.0, 1.0);
}
`;

import sharp from 'sharp';
import { posterPoint, type Framing } from './poster';
import { Pyramid, blend } from './build/tiles';

const LEVEL = 2; // 8 x 4 tiles, 2048 x 1024 px: the same tiles Cesium draws for the opening view

/**
 * The atlas opening view as a square WebP on the map background: basemap with the
 * low-band wash and the helium-3 layer over it at the same opacity Cesium uses. 2 x 2 supersampling smooths the limb.
 */
export async function posterWebp(framing: Framing, size: number): Promise<Buffer> {
  const base = new Pyramid('basemap', LEVEL), he3 = new Pyramid('he3', LEVEL);
  const pts = [];
  for (let lat = -89; lat <= 89; lat += 2) for (let lon = -179; lon <= 179; lon += 2) pts.push({ lat, lon });
  await Promise.all([base.need(pts), he3.need(pts)]);
  const px = Buffer.alloc(size * size * 4);
  const c = [0, 0, 0];
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      let r = 0, g = 0, bl = 0, cov = 0;
      for (let sj = 0; sj < 2; sj++) for (let si = 0; si < 2; si++) {
        const x = ((i + 0.25 + si * 0.5) / size) * 2 - 1, y = 1 - ((j + 0.25 + sj * 0.5) / size) * 2;
        const p = posterPoint(framing, x, y);
        if (!p) continue;
        blend(base, he3, p.lat, p.lon, c);
        r += c[0]; g += c[1]; bl += c[2]; cov++;
      }
      const o = (j * size + i) * 4;
      if (cov) { px[o] = r / cov; px[o + 1] = g / cov; px[o + 2] = bl / cov; px[o + 3] = (cov / 4) * 255; }
    }
  }
  // Flattened on the map background (#0E0F13, atlas.css): no alpha channel to encode, so the LCP image stays small.
  return sharp(px, { raw: { width: size, height: size, channels: 4 } }).flatten({ background: '#0E0F13' }).webp({ quality: 66, effort: 6, smartSubsample: true }).toBuffer();
}

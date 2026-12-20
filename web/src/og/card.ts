import satori from 'satori';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { moonPng } from './moon';
import { cjkFonts } from './cjk';

const W = 1200, H = 630;
const font = (f: string) => readFile(join(process.cwd(), 'node_modules/@fontsource/inter/files', f));
let moon: Promise<Buffer> | null = null;
let mark: Promise<string> | null = null;

export interface Card { kicker: string; title: string; domain: string; lang?: string; /** Optional line under the title (a range, a model version). */ sub?: string }

/** 1200x630 share image: Moon cropped by the right edge, text on the left. */
export async function ogPng({ kicker, title, domain, lang = 'en', sub }: Card) {
  const cjk = await cjkFonts(lang, kicker + title + (sub ?? ''), [400, 600]);
  moon ??= moonPng(W, H, 1065, 315, 445);
  mark ??= readFile(join(process.cwd(), 'src/assets/logo-mark.svg'), 'utf8').then((s) => `data:image/svg+xml;base64,${Buffer.from(s).toString('base64')}`);
  const logo = await mark;
  const [bg, r400, r600, x400, x600] = await Promise.all([moon, font('inter-latin-400-normal.woff'), font('inter-latin-600-normal.woff'), font('inter-latin-ext-400-normal.woff'), font('inter-latin-ext-600-normal.woff')]);
  const el = {
    type: 'div',
    props: {
      style: { width: W, height: H, display: 'flex', position: 'relative', background: '#06070a', fontFamily: ['Inter', ...new Set(cjk.map((f) => f.name))].join(', ') },
      children: [
        { type: 'img', props: { src: `data:image/png;base64,${bg.toString('base64')}`, width: W, height: H, style: { position: 'absolute', left: 0, top: 0 } } },
        { type: 'div', props: { style: { position: 'absolute', left: 0, top: 0, width: 760, height: H, background: 'linear-gradient(90deg, #06070a 55%, rgba(6,7,10,0))' } } },
        {
          type: 'div',
          props: {
            style: { position: 'absolute', left: 80, top: 0, height: H, width: 600, display: 'flex', flexDirection: 'column', justifyContent: 'center' },
            children: [
              { type: 'div', props: { style: { color: '#f2b544', fontSize: 20, fontWeight: 600, letterSpacing: 2.4, textTransform: 'uppercase' }, children: kicker } },
              { type: 'div', props: { style: { color: '#eeece6', fontSize: 64, fontWeight: 600, lineHeight: 1.06, letterSpacing: cjk.length ? 0 : -1.9, marginTop: 24 }, children: title } },
              ...(sub ? [{ type: 'div', props: { style: { color: '#c9c8c2', fontSize: 30, fontWeight: 400, lineHeight: 1.3, marginTop: 20 }, children: sub } }] : []),
              {
                type: 'div',
                props: {
                  style: { display: 'flex', alignItems: 'center', marginTop: 40 },
                  children: [
                    { type: 'img', props: { src: logo, width: 56, height: 56 } },
                    { type: 'div', props: { style: { color: '#eeece6', fontSize: 30, fontWeight: 600, letterSpacing: -0.6, marginLeft: 16 }, children: 'Helunar' } },
                    { type: 'div', props: { style: { color: '#8a8983', fontSize: 24, marginLeft: 20 }, children: domain } },
                  ],
                },
              },
            ],
          },
        },
      ],
    },
  };
  const svg = await satori(el as never, {
    width: W, height: H,
    fonts: [
      { name: 'Inter', data: r400, weight: 400, style: 'normal' }, { name: 'Inter', data: r600, weight: 600, style: 'normal' },
      { name: 'Inter', data: x400, weight: 400, style: 'normal' }, { name: 'Inter', data: x600, weight: 600, style: 'normal' },
      ...cjk,
    ],
  });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true, quality: 92, dither: 0.6 }).toBuffer();
}

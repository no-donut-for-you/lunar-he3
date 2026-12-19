import katex from 'katex';

/** TeX for the formula blocks of the method page, matched by how each code block starts (after whitespace is collapsed). */
export interface Row { tex: string; note?: string; numbered?: boolean }
const BLOCKS: Array<{ starts: string; rows: Row[] }> = [
  {
    starts: 'g(p) = 2 + sin',
    rows: [
      { tex: String.raw`g(p)=\begin{cases}2+\sin(p-f\pi)-\sin(p+f\pi) & p\le\pi(0.5-f)\\ 1+\sin(p-f\pi) & \pi(0.5-f)<p\le\pi(0.5+f)\\ 2 & p>\pi(0.5+f)\end{cases}` },
      { tex: String.raw`F_n=\cos\lambda\,\frac{g(p)}{2}` },
    ],
  },
  { starts: 'C = (1.287', rows: [{ tex: String.raw`C=\frac{(1.287+1.655\,T)\,F_n}{0.437}` }] },
  {
    starts: 'C_low',
    rows: [
      { tex: String.raw`C_{\mathrm{low}}=\max\bigl(0,\ \min(A,B,C)-1.70\bigr)`, note: 'ppb' },
      { tex: String.raw`C_{\mathrm{high}}=\max(A,B,C)+1.70`, note: 'ppb' },
    ],
  },
  {
    starts: 'I [g/m',
    rows: [
      { tex: String.raw`I=C\times10^{-9}\times\rho\times d`, note: 'g/m²' },
      { tex: String.raw`\rho=1{,}660\ \mathrm{kg/m^3},\qquad d=3\ \mathrm{m}`, numbered: false },
    ],
  },
  {
    starts: 'dug = n',
    rows: [
      { tex: String.raw`\mathrm{dug}=n\,R\,H`, note: 't/yr' },
      { tex: String.raw`\mathrm{area}=\frac{\mathrm{dug}}{\rho\,d\,10^{6}}`, note: 'km²/yr' },
      { tex: String.raw`\mathrm{heated}=0.45\,\mathrm{dug}`, note: 't/yr' },
      { tex: String.raw`\eta=0.90\times\mathrm{release}(T)\times0.90` },
      { tex: String.raw`m_{^3\mathrm{He}}=\mathrm{dug}\times1000\times C\times10^{-9}\times\eta`, note: 'kg/yr' },
      { tex: String.raw`V=m_{^3\mathrm{He}}\times7{,}430`, note: 'L/yr' },
      { tex: String.raw`Q=\frac{\mathrm{heated}\times1000\times0.78\times(T-30)\times(1-0.85)}{3.6\times10^{6}}`, note: 'MWh (thermal)/yr' },
      { tex: String.raw`P=Q/H`, note: 'MW' },
      { tex: String.raw`E=\mathrm{dug}\times0.28/1000`, note: 'MWh/yr' },
      { tex: String.raw`m_i=m_{^3\mathrm{He}}\times k_i`, note: 'kg/yr' },
    ],
  },
];
const INLINE: Array<[string, string]> = [
  ['s = clamp(', String.raw`s=\operatorname{clamp}\!\left(\frac{x-x_0}{x_1-x_0},\,0,\,1\right)`],
  ['Score = 100', String.raw`\mathrm{Score}=100\times\frac{\sum_i w_i\,s_i}{\sum_i w_i}`],
];

export const mathml = (tex: string, display: boolean) => katex.renderToString(tex, { output: 'mathml', displayMode: display, throwOnError: false });

export function blockFor(code: string): Row[] | undefined {
  const c = code.replace(/\s+/g, ' ').trim();
  return BLOCKS.find((b) => c.startsWith(b.starts))?.rows;
}

export function inlineFor(code: string): string | undefined {
  const c = code.replace(/\s+/g, ' ').trim();
  const hit = INLINE.find(([s]) => c.startsWith(s));
  return hit ? mathml(hit[1], false) : undefined;
}

import type { ClientT } from '@/i18n/client';
import { ext } from '@/lib/external';
import { RangeBar } from '@/components/ui/RangeBar';
import type { Format } from '../format';
import { POSTER_SIZES, posterXY } from '../poster';
import { SUGGESTED } from '../places';
import type { PlaceValue, Site } from '../types';

interface Props {
  t: ClientT; f: Format; places: Array<{ site: Site; v: PlaceValue }>; gridsHref: string; gridsSize: string | null;
  legend: preact.ComponentChildren; onPick: (s: Site) => void; placeBase: string;
}

const srcset = POSTER_SIZES.map((w) => `/images/atlas-wide-${w}.webp ${w}w`).join(', ');

/** Without WebGL the atlas is never black: a banner, the still map built from the He-3 grid, and every place richest first. */
export function NoGL({ t, f, places, gridsHref, gridsSize, legend, onPick, placeBase }: Props) {
  const max = Math.max(1, ...places.map((p) => p.v.high ?? 0));
  return (
    <div class="nogl">
      <div class="nogl-map">
        <div class="nogl-banner" role="status">
          <p><strong>{t('atlas.nogl.title')}</strong> {t('atlas.nogl.body')}</p>
          <a href="https://get.webgl.org/" {...ext('https://get.webgl.org/')}>{t('atlas.nogl.how')}</a>
        </div>
        <figure class="still">
          <div class="still-disc">
            <img src="/images/atlas-wide-800.webp" srcset={srcset} sizes="(min-width: 901px) 50vw, 90vw" width="800" height="800" alt={t('atlas.nogl.alt')} loading="lazy" decoding="async" />
            {places.filter(({ site }) => site.kind !== 'landing' || SUGGESTED.includes(site.id)).map(({ site }) => {
              const xy = posterXY('wide', site);
              return xy && (
                <span key={site.id} class="still-label" aria-hidden="true" style={{ left: `${((xy.x + 1) / 2) * 100}%`, top: `${((1 - xy.y) / 2) * 100}%` }}>
                  {t(`sites.${site.id}.name`)}
                </span>
              );
            })}
          </div>
          <div class="still-legend">{legend}</div>
          <figcaption class="label-mono">{t('atlas.nogl.caption')}</figcaption>
        </figure>
      </div>
      <section class="nogl-list" aria-labelledby="nogl-h">
        <p class="label-mono">{t('atlas.nogl.kicker')}</p>
        <h2 id="nogl-h" class="nogl-h">{t('atlas.nogl.listTitle')}</h2>
        <ol>
          {places.map(({ site, v }, i) => (
            <li key={site.id}>
              <button type="button" class="nogl-row" onClick={() => onPick(site)}>
                <span class="num muted">{String(i + 1).padStart(2, '0')}</span>
                <span class="nogl-name"><span>{t(`sites.${site.id}.name`)}</span><span class="muted">{t(`sites.${site.id}.iau`)}</span></span>
                {v.he3 != null && <span class="nogl-bar" aria-hidden="true"><RangeBar compact low={v.low ?? v.he3} central={v.he3} high={v.high ?? v.he3} min={0} max={max}
                  label={t('report.rangeLabel', { c: f.ppb(v.he3), low: f.ppb(v.low ?? v.he3), high: f.ppb(v.high ?? v.he3) })} /></span>}
                <span class="num nogl-v">{v.he3 != null ? f.ppb(v.he3) : ''} <small class="muted">{t('units.ppb')}</small></span>
              </button>
              <a class="nogl-page" href={`${placeBase}${site.id}/`}>{t('report.placePage')}<span class="sr-only">: {t(`sites.${site.id}.name`)}</span></a>
            </li>
          ))}
        </ol>
        <a class="btn nogl-dl" href={gridsHref}>{gridsSize ? t('atlas.nogl.downloadSize', { size: gridsSize }) : t('atlas.nogl.download')}</a>
      </section>
    </div>
  );
}

import type { ClientT } from '@/i18n/client';
import { ext } from '@/lib/external';
import { POSTER_SIZES, posterXY } from '../poster';
import { SUGGESTED } from '../places';
import { dataUrl } from '../dataUrl';
import type { PlaceValue, Site } from '../types';

const srcset = () => POSTER_SIZES.map((w) => `${dataUrl(`/images/atlas-wide-${w}.webp`)} ${w}w`).join(', ');

/** Without WebGL the atlas is the same screen with the still map (built from the He-3 grid) in place of the 3D globe. */
export function NoGL({ t, places }: { t: ClientT; places: Array<{ site: Site; v: PlaceValue }> }) {
  return (
    <div class="nogl">
      <p class="nogl-banner" role="status">
        <strong>{t('atlas.nogl.title')}</strong> {t('atlas.nogl.body')}{' '}
        <a href="https://get.webgl.org/" {...ext('https://get.webgl.org/')}>{t('atlas.nogl.how')}</a>
      </p>
      <figure class="still">
        <div class="still-disc">
          <img src={dataUrl('/images/atlas-wide-800.webp')} srcset={srcset()} sizes="(min-width: 901px) 60vh, 90vw" width="800" height="800" alt={t('atlas.nogl.alt')} decoding="async" />
          {places.filter(({ site }) => site.kind !== 'landing' || SUGGESTED.includes(site.id)).map(({ site }) => {
            const xy = posterXY('wide', site);
            return xy && (
              <span key={site.id} class="still-label" aria-hidden="true" style={{ left: `${((xy.x + 1) / 2) * 100}%`, top: `${((1 - xy.y) / 2) * 100}%` }}>
                {t(`sites.${site.id}.name`)}
              </span>
            );
          })}
        </div>
        <figcaption class="sr-only">{t('atlas.nogl.caption')}</figcaption>
      </figure>
    </div>
  );
}

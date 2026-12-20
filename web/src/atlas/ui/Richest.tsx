import type { ComponentChildren } from 'preact';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import type { PlaceValue, Site } from '../types';

interface Props { t: ClientT; f: Format; places: Array<{ site: Site; v: PlaceValue }>; onPick: (s: Site) => void; title?: string; lead?: string; children?: ComponentChildren }

/** Nothing picked yet: "Tap anywhere on the Moon" and the richest places as a plain list, no box. */
export function Richest({ t, f, places, onPick, title = t('atlas.tapHint'), lead = t('atlas.first.lead'), children }: Props) {
  return (
    <section class="richest" aria-labelledby="richest-h">
      <h2 id="richest-h" class="richest-h">{title}</h2>
      <p class="richest-lead">{lead}</p>
      <ol class="richest-list">
        {places.map(({ site, v }) => (
          <li key={site.id}>
            <button type="button" class="richest-row" onClick={() => onPick(site)}>
              <span>{t(`sites.${site.id}.name`)}</span>
              {v.he3 != null && <span class="num gold">{f.ppb(v.he3)} {t('units.ppb')}</span>}
            </button>
          </li>
        ))}
      </ol>
      {children}
    </section>
  );
}

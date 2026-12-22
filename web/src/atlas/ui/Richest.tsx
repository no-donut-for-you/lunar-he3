import type { ComponentChildren } from 'preact';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import type { PlaceValue, Site } from '../types';
import { useSheet } from './useSheet';

interface Props { t: ClientT; f: Format; places: Array<{ site: Site; v: PlaceValue }>; onPick: (s: Site) => void; title: string; lead: ComponentChildren; short?: boolean; children?: ComponentChildren }

/** Nothing picked yet: how to start, and the richest places as plain rows. `short`: small screens show the title and the rows only. */
export function Richest({ t, f, places, onPick, title, lead, short, children }: Props) {
  const { tall, props } = useSheet(title);
  return (
    <section {...props} class={`sheet richest${short ? ' short' : ''}${tall ? ' tall' : ''}`} aria-labelledby="richest-h">
      <h2 id="richest-h" class="rp-name">{title}</h2>
      <p class="rp-blurb">{lead}</p>
      <ol class="rows">
        {places.map(({ site, v }) => (
          <li key={site.id}>
            <button type="button" onClick={() => onPick(site)}>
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

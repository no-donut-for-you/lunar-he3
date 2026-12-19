import { useMemo, useState } from 'preact/hooks';
import type { RefObject } from 'preact';
import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { formatCoord } from '../geo';
import { search, type Hit } from '../search';
import type { Mission, Point, Site } from '../types';

interface Props {
  t: ClientT; f: Format; sites: Site[]; he3: Map<string, number | null>; missions: Mission[]; inputRef: RefObject<HTMLInputElement | null>;
  onSite: (s: Site) => void; onPoint: (p: Point) => void;
}

/** Search a place, a mission or coordinates. "/" focuses it; arrows move, Enter opens, Escape closes the list. */
export function Search({ t, f, sites, he3, missions, inputRef, onSite, onPoint }: Props) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const rows = useMemo(() => sites.map((site) => ({ site, name: t(`sites.${site.id}.name`), sub: t(`sites.${site.id}.iau`) })), [sites, t]);
  const hits = open ? search(q, rows, missions) : [];
  const go = (h: Hit) => {
    setOpen(false); setQ(''); inputRef.current?.blur();
    if (h.kind === 'site') onSite(h.site); else onPoint(h.kind === 'coord' ? h.point : h.mission);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true); setI((n) => (hits.length ? (n + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length : 0)); }
    else if (e.key === 'Enter' && hits[i]) { e.preventDefault(); go(hits[i]); }
    else if (e.key === 'Escape' && open) { e.stopPropagation(); setOpen(false); }
  };
  const label = (h: Hit) => (h.kind === 'coord' ? formatCoord(h.point, 1) : h.name);
  return (
    <div class="search">
      <svg class="search-ico" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="m10.5 10.5 3 3" stroke="currentColor" stroke-width="1.5" /></svg>
      <input ref={inputRef} type="search" role="combobox" list={undefined} aria-expanded={hits.length > 0} aria-controls="search-list" aria-autocomplete="list"
        aria-activedescendant={hits[i] ? `hit-${i}` : undefined} aria-label={t('atlas.search')} placeholder={typeof innerWidth !== 'undefined' && innerWidth < 600 ? t('atlas.search') : t('atlas.searchPh')} value={q}
        onInput={(e) => { setQ((e.target as HTMLInputElement).value); setI(0); setOpen(true); }} onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)} onKeyDown={onKey} />
      <kbd class="search-key" aria-hidden="true">/</kbd>
      {hits.length > 0 && (
        <ul id="search-list" class="search-list" role="listbox" aria-label={t('atlas.search')}>
          {hits.map((h, n) => {
            const v = h.kind === 'site' ? he3.get(h.site.id) : null;
            return (
              <li key={n} id={`hit-${n}`} role="option" aria-selected={n === i} class={n === i ? 'hit on' : 'hit'} onMouseDown={(e) => { e.preventDefault(); go(h); }}>
                <span class="hit-text"><span class="hit-name">{label(h)}</span><span class="hit-sub">{h.kind === 'coord' ? t('atlas.goTo') : h.sub}</span></span>
                {v != null && <span class="hit-val num">{f.ppb(v)} {t('units.ppb')}</span>}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

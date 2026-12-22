import type { ClientT } from '@/i18n/client';

export type ViewId = 'near' | 'far' | 'north' | 'south';
const VIEWS: ViewId[] = ['near', 'far', 'north', 'south'];

/** Near side, far side, north pole, south pole: the whole Moon from each side. */
export function Views({ t, active, onView }: { t: ClientT; active: ViewId | null; onView: (v: ViewId) => void }) {
  return (
    <div class="views" role="group" aria-label={t('atlas.views')}>
      <p class="layers-h">{t('atlas.views')}</p>
      {VIEWS.map((v) => (
        <button key={v} type="button" class={v === active ? 'layer on' : 'layer'} aria-pressed={v === active} onClick={() => onView(v)}>{t(`atlas.view.${v}`)}</button>
      ))}
    </div>
  );
}

import type { ClientT } from '@/i18n/client';

export type ViewId = 'near' | 'far' | 'north' | 'south';
const VIEWS: ViewId[] = ['near', 'far', 'north', 'south'];

/** Near side / Far side / North pole / South pole: whole-Moon camera views. */
export function Views({ t, active, onView, class: cls = '' }: { t: ClientT; active: ViewId | null; onView: (v: ViewId) => void; class?: string }) {
  return (
    <div class={`views ${cls}`} role="group" aria-label={t('atlas.views')}>
      {VIEWS.map((v) => (
        <button key={v} type="button" class={v === active ? 'view on' : 'view'} aria-pressed={v === active} onClick={() => onView(v)}>{t(`atlas.view.${v}`)}</button>
      ))}
    </div>
  );
}

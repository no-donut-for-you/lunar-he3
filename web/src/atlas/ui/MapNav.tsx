import type { ClientT } from '@/i18n/client';
import type { Site } from '../types';

interface Props {
  t: ClientT; next: Site | null; compareN: number; showWhole: boolean; showCompare: boolean; showScreen: boolean;
  onWhole: () => void; onNext: (s: Site) => void; onCompare: () => void; onScreen: () => void;
}

/** On the map: back to the whole Moon, jump to the next richest place, screen sites, open the comparison. */
export function MapNav({ t, next, compareN, showWhole, showCompare, showScreen, onWhole, onNext, onCompare, onScreen }: Props) {
  return (
    <div class="map-nav">
      {showWhole && <button type="button" class="nav-pill back-arrow" onClick={onWhole}>{t('atlas.whole')}</button>}
      {next && <button type="button" class="nav-pill btn-arrow" onClick={() => onNext(next)}>{t('atlas.nextRichest', { name: t(`sites.${next.id}.name`) })}</button>}
      {showScreen && <button type="button" class="nav-pill" onClick={onScreen}>{t('screen.open')}</button>}
      {showCompare && compareN > 0 && <button type="button" class="nav-pill strong" onClick={onCompare}>{t('compare.open', { n: compareN })}</button>}
    </div>
  );
}

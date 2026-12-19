import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import type { PlaceValue, Site } from '../types';

const STEPS = ['layer', 'place', 'compare'] as const;
/** Places offered on the first visit: a rich plain, the largest plain, the first landing and the youngest sample. */
export const SUGGESTED = ['tranquillitatis', 'procellarum', 'apollo11', 'rumker'];

interface Props { t: ClientT; steps: boolean[]; layer: string; onSkip: () => void; howHref: string }

/** "Getting started" card: three steps that tick by themselves, Skip, and a link to how to read the map. */
export function Guide({ t, steps, layer, onSkip, howHref }: Props) {
  const done = steps.filter(Boolean).length;
  const next = steps.findIndex((s) => !s);
  return (
    <section class="guide card-float" aria-labelledby="guide-h">
      <div class="guide-top"><span class="label-mono gold">{t('atlas.guide.kicker')}</span><span class="muted small">{t('atlas.guide.count', { n: done, total: STEPS.length })}</span></div>
      <h2 id="guide-h" class="guide-h">{t('atlas.guide.title')}</h2>
      <ol class="guide-steps">
        {STEPS.map((s, i) => (
          <li key={s} class={steps[i] ? 'done' : i === next ? 'now' : ''}>
            <span class="guide-dot" aria-hidden="true">{steps[i] ? <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" stroke-width="1.8" /></svg> : i + 1}</span>
            <span><span class="guide-t">{t(`atlas.guide.${s}`)}{steps[i] && <span class="sr-only"> ({t('atlas.guide.ticked')})</span>}</span>
              <span class="guide-s">{s === 'layer' ? t('atlas.guide.layerOn', { layer }) : t(`atlas.guide.${s}Sub`)}</span></span>
          </li>
        ))}
      </ol>
      <div class="guide-foot">
        <button type="button" class="link" onClick={onSkip}>{t('atlas.guide.skip')}</button>
        <a class="btn-arrow guide-how" href={howHref}>{t('atlas.guide.how')}</a>
      </div>
    </section>
  );
}

/** Chips of suggested places with their real area mean. */
export function Suggest({ t, f, sites, values, onPick }: { t: ClientT; f: Format; sites: Site[]; values: Map<string, PlaceValue>; onPick: (s: Site) => void }) {
  const list = SUGGESTED.map((id) => sites.find((s) => s.id === id)).filter((s): s is Site => !!s);
  return (
    <div class="suggest">
      <h2 class="label-mono step-h"><span aria-hidden="true">2 · </span>{t('atlas.startPlace')}</h2>
      <div class="chips">
        {list.map((s) => {
          const v = values.get(s.id)?.he3;
          return (
            <button key={s.id} type="button" class="place-chip" onClick={() => onPick(s)}>
              <span>{t(`sites.${s.id}.name`)}</span>{v != null && <span class="num gold">{f.ppb(v)} {t('units.ppb')}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

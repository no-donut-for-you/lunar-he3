import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import { sampleValue } from '../sure';
import type { PlaceEvent } from '../timeline';
import { Kind } from './Kind';

interface Props { t: ClientT; f: Format; events: PlaceEvent[]; model: string; he3: number | null; low: number | null; high: number | null; locale: string }

const monthYear = (iso: string, locale: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d);
};

/** This place over time: missions and their soil, the orbit map, then our model version. */
export function Timeline({ t, f, events, model, he3, low, high, locale }: Props) {
  return (
    <section class="tl-wrap" aria-labelledby="tl-h">
      <h3 id="tl-h" class="label-mono">{t('report.tl.title')}</h3>
      <ol class="tl">
        {events.map((e, i) => {
          if (e.kind === 'mission') {
            const planned = e.mission.status === 'planned';
            return (
              <li key={i} class={e.sample ? 'measured' : planned ? 'claimed' : ''}>
                <span class="tl-when num">{e.year}</span>{e.sample ? <Kind t={t} kind="measured" /> : planned && <Kind t={t} kind="claimed" />}
                <span class="tl-t">{t(`report.tl.${e.mission.status}`, { name: e.mission.name })}</span>
                {e.sample && <span class="tl-s">{t('report.tl.soil', { v: sampleValue(e.sample, f.one, (a, b) => t('report.and', { a, b })) })}</span>}
              </li>
            );
          }
          if (e.kind === 'lro') return <li key={i} class="data"><span class="tl-when num">{e.year}</span><span class="tl-t">{t('report.tl.lro')}</span><span class="tl-s">{t('report.tl.lroSub')}</span></li>;
          return (
            <li key={i} class="model">
              <span class="tl-when num">{monthYear(e.year, locale)}</span><Kind t={t} kind="modelled" />
              <span class="tl-t">{t('report.tl.model', { model })}</span>
              {he3 != null && low != null && high != null && <span class="tl-s">{t('report.tl.modelSub', { c: f.ppb(he3), low: f.ppb(low), high: f.ppb(high) })}</span>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

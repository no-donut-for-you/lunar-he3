import type { ClientT } from '@/i18n/client';
import type { Format } from '../format';
import type { Ground } from '../ground';
import { Kind, type NumKind } from './Kind';
import { Loading } from './Loading';

export interface GroundRow { id: keyof Ground; label: string; value: string; kind: NumKind; sub?: string }

/** The ground rows of a place, formatted once (report and compare). Rows without data are left out. */
export function groundRows(t: ClientT, f: Format, g: Ground | null): GroundRow[] {
  if (!g) return [];
  const pct = (v: number) => `${v < 10 ? f.one(v) : f.int(v)}%`;
  const rows: Array<GroundRow | null> = [
    g.workable10 != null ? { id: 'workable10', label: t('ground.workable10'), value: pct(g.workable10), kind: 'orbit' } : null,
    g.workable5 != null ? { id: 'workable5', label: t('ground.workable5'), value: pct(g.workable5), kind: 'orbit' } : null,
    g.slopeMedian != null ? { id: 'slopeMedian', label: t('ground.slopeMedian'), value: `${f.one(g.slopeMedian)}°`, kind: 'orbit' } : null,
    g.rocks != null ? { id: 'rocks', label: t('ground.rocks'), value: `${f.one(g.rocks)}%`, kind: 'orbit' } : null,
    g.regolith != null ? {
      id: 'regolith', label: t('ground.regolith'), value: `${f.one(g.regolith)} ${t('units.m')}`, kind: 'modelled',
      sub: g.regolithNearestKm != null ? t('ground.nearest', { km: f.int(g.regolithNearestKm) }) : undefined,
    } : null,
  ];
  return rows.filter((r): r is GroundRow => !!r);
}

/** Ground section of the report: slope shares, median slope and rocks measured from orbit, modelled regolith with its nearest estimate. */
export function GroundFacts({ t, f, g, loading }: { t: ClientT; f: Format; g: Ground | null; loading: boolean }) {
  const rows = groundRows(t, f, g);
  if (!rows.length) return loading ? <Loading class="note">{t('atlas.loadingData')}</Loading> : null;
  return (
    <>
      <dl class="facts ground">
        {rows.map((r) => (
          <div key={r.id} class="fact">
            <dt>{r.label} <Kind t={t} kind={r.kind} /></dt>
            <dd class="num">{r.value}{r.sub && <small class="ground-sub">{r.sub}</small>}</dd>
          </div>
        ))}
      </dl>
      <p class="note">{t('ground.note')}</p>
    </>
  );
}

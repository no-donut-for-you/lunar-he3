import { useMemo } from 'preact/hooks';
import { makeT, type Dict } from '@/i18n/client';
import { makeFormat } from '@/atlas/format';
import { ProSection } from '@/atlas/ui/ProSection';
import type { Point, Stats } from '@/atlas/types';

interface Props { dict: Dict; locale: string; point: Point; stats: Record<string, Stats | null>; price: { low: number; high: number }; samples: Point[]; workableFrac: number | null }

/** The prospect score and mining scenario of a place page (an island: its weights and inputs are live). */
export default function PlacePro({ dict, locale, ...p }: Props) {
  const t = useMemo(() => makeT(dict), [dict]);
  const f = useMemo(() => makeFormat(locale), [locale]);
  return <ProSection t={t} f={f} {...p} />;
}

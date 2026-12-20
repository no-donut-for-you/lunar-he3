import type { ClientT } from '@/i18n/client';

/** `orbit`: measured from orbit (rocks, slope), not a lab result. */
export type NumKind = 'measured' | 'modelled' | 'claimed' | 'orbit';

/** Preact twin of NumberKind.astro: the kind-of-number label (copy-rules section 4). */
export function Kind({ t, kind }: { t: ClientT; kind: NumKind }) {
  return <span class={`kind kind-${kind}`} title={t(`kind.hint.${kind}`)}>{t(`kind.${kind}`)}</span>;
}

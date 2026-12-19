import type { ClientT } from '@/i18n/client';

export type NumKind = 'measured' | 'modelled' | 'claimed';

/** Preact twin of NumberKind.astro: the kind-of-number label (copy-rules section 4). */
export function Kind({ t, kind }: { t: ClientT; kind: NumKind }) {
  return <span class={`kind kind-${kind}`} title={t(`kind.hint.${kind}`)}>{t(`kind.${kind}`)}</span>;
}

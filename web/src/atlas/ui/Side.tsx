import { useEffect, useRef } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import type { ClientT } from '@/i18n/client';
import type { LayerId } from '../types';
import { Chevron } from './icons';
import { XButton } from './XButton';

interface Props { t: ClientT; layer: LayerId; open: boolean; onOpen: (open: boolean) => void; search: ComponentChildren; legend: ComponentChildren; children: ComponentChildren }

/**
 * The start side of the atlas. Wide screens: a column of plain text over the map, search then layers. Small screens: two
 * pills over the Moon; the second one, with the layer on show, opens the same list as a sheet.
 */
export function Side({ t, layer, open, onOpen, search, legend, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const was = useRef(open);
  useEffect(() => {
    if (open) box.current?.querySelector<HTMLElement>('input:checked')?.focus({ preventScroll: true });
    else if (was.current && pill.current?.offsetParent) pill.current.focus({ preventScroll: true });
    was.current = open;
  }, [open]);
  return (
    <div class={`side${open ? ' open' : ''}`}>
      <div class="side-top">
        {search}
        <button ref={pill} type="button" class={`pill layer-pill${layer === 'he3' ? ' he3' : ''}`} aria-expanded={open} aria-controls="layer-box" onClick={() => onOpen(!open)}>
          <span class="sr-only">{t('atlas.whatToSee')}: </span><span class="pill-t">{t(`atlas.layer.${layer}`)}</span><Chevron />
        </button>
      </div>
      <div ref={box} id="layer-box" class="layer-box">
        <XButton class="layer-x" label={t('atlas.close')} onClick={() => onOpen(false)} />
        {children}
      </div>
      {legend}
    </div>
  );
}

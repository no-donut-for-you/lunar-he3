import { useEffect, useState } from 'preact/hooks';
import type { ComponentType } from 'preact';
import type { Props } from './Atlas';

/**
 * The poster paints with the HTML (the LCP element). The atlas code is fetched after the load event, so its scripts and
 * number fonts never compete with that first paint. The manifest and the light globe's two images are already on
 * their way by then (light/prefetch.ts EARLY_SCRIPT).
 */
export default function AtlasLoader(props: Props) {
  const [Atlas, setAtlas] = useState<ComponentType<Props> | null>(null);
  useEffect(() => {
    const start = () => void import('./Atlas').then((m) => setAtlas(() => m.default));
    if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
  }, []);
  return Atlas ? <Atlas {...props} /> : null;
}

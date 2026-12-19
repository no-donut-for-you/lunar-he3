/** Send a product event to Google Analytics. Safe to call anywhere: a no-op when gtag is absent. */
type Params = Record<string, string | number | boolean | undefined>;
export function track(name: string, params: Params = {}) {
  try { (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', name, params); } catch { /* never break the page */ }
}

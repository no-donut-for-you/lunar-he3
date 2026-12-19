export type Dict = Record<string, unknown>;

export function makeT(dict: Dict) {
  return (key: string, vars: Record<string, string | number> = {}): string => {
    const v = key.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Dict)[k] : undefined), dict);
    const raw = typeof v === 'string' ? v : key;
    return raw.replace(/\{(\w+)\}/g, (_, n) => String(vars[n] ?? `{${n}}`));
  };
}
export type ClientT = ReturnType<typeof makeT>;

export function deepMerge(base: Dict, over: Dict): Dict {
  const out: Dict = { ...base };
  for (const [k, v] of Object.entries(over)) {
    out[k] = v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object'
      ? deepMerge(base[k] as Dict, v as Dict)
      : v;
  }
  return out;
}

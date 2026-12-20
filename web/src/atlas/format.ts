/** Number formatting with real units: never "K t" or "$1T" (those read as tonnes and trillions mixed up). */
export function makeFormat(locale: string) {
  const nf = (o: Intl.NumberFormatOptions) => new Intl.NumberFormat(locale, o);
  const sig = nf({ maximumSignificantDigits: 2 });
  const int = nf({ maximumFractionDigits: 0 });
  const one = nf({ maximumFractionDigits: 1 });
  const fixed1 = nf({ minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const long = nf({ notation: 'compact', compactDisplay: 'long', maximumSignificantDigits: 2 });
  const usdSmall = nf({ style: 'currency', currency: 'USD', maximumSignificantDigits: 2 });
  /** 2 significant digits, grouped below a million, words above ("4.2 million"); Japanese counts in 万 from 10,000. */
  const big = (n: number) => (Math.abs(n) < (locale.startsWith('ja') ? 1e4 : 1e6) ? sig.format(n) : long.format(n));
  return {
    sig: (n: number) => sig.format(n),
    int: (n: number) => int.format(n),
    one: (n: number) => one.format(n),
    /** Concentrations always with one decimal (11.0 ppb), as the model's precision. */
    ppb: (n: number) => fixed1.format(n),
    big,
    /** Kept for callers that want a short count. */
    compact: big,
    usd: (n: number) => (Math.abs(n) < 1e6 ? usdSmall.format(n) : `${long.format(n)} USD`),
    /** Money range: "6.5 to 7.8 trillion USD" style, unit said once. `join` gives the localized "{low} to {high}". */
    usdRange: (lo: number, hi: number, join: (a: string, b: string) => string) =>
      Math.abs(hi) < 1e6 ? join(usdSmall.format(lo), usdSmall.format(hi)) : `${join(long.format(lo), long.format(hi))} USD`,
    mass: (kg: number) => (kg < 1 ? `${sig.format(kg * 1000)} g` : kg < 1000 ? `${sig.format(kg)} kg` : `${big(kg / 1000)} t`),
    energy: (mwh: number) =>
      mwh < 1 ? `${sig.format(mwh * 1000)} kWh` : mwh < 1e3 ? `${sig.format(mwh)} MWh` : mwh < 1e6 ? `${sig.format(mwh / 1e3)} GWh` : `${sig.format(mwh / 1e6)} TWh`,
  };
}
export type Format = ReturnType<typeof makeFormat>;

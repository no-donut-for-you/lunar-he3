/** Intl.NumberFormat in the style our texts use. German writes four digits without a separator (2400) and groups from five (10.000), as Spanish does by default. */
export const numberFormat = (code: string, o: Intl.NumberFormatOptions = {}) =>
  new Intl.NumberFormat(code, code.startsWith('de') ? { useGrouping: 'min2', ...o } : o);

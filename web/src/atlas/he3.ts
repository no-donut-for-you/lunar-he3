/** Plain mass math for a site report. Inputs are estimates; callers show ranges. */
export const DEFAULTS = { densityTPerM3: 1.66, depthM: 3, efficiency: 0.69 } as const;

/** Kilograms of helium-3 in one square kilometre of soil, down to a depth. */
export function kgPerKm2(ppb: number, depthM: number = DEFAULTS.depthM, density = DEFAULTS.densityTPerM3): number {
  const soilKg = density * 1000 * depthM * 1e6;
  return ppb * 1e-9 * soilKg;
}

export function kgInCircle(ppb: number, radiusKm: number, depthM: number = DEFAULTS.depthM): number {
  return kgPerKm2(ppb, depthM) * Math.PI * radiusKm * radiusKm;
}

/** Tonnes of soil that must be processed to get 1 kg of helium-3. */
export function soilTonnesPerKg(ppb: number, efficiency: number = DEFAULTS.efficiency): number {
  if (ppb <= 0 || efficiency <= 0) return Infinity;
  return 1 / (ppb * 1e-9 * efficiency) / 1000;
}

/** 1 kg of helium-3 gas is about 7,400 L at standard conditions (molar mass 3.016 g, 22.414 L/mol). */
export const LITERS_PER_KG = (1000 / 3.016) * 22.414;


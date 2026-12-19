import { LITERS_PER_KG } from './he3';
/** Mining scenario calculator. Spec and sources: research/prospecting-engineering.md section 3.2. */
export interface MiningInputs {
  ppb: number; depthM: number; density: number;
  ratePerHour: number; hoursPerYear: number; units: number;
  beneficiate: boolean; tempC: number; recuperation: number;
}

export const MINING_DEFAULTS: Omit<MiningInputs, 'ppb'> = {
  depthM: 3, density: 1.66, ratePerHour: 100, hoursPerYear: 3942, units: 1, beneficiate: true, tempC: 700, recuperation: 0.85,
};

const FINES_MASS = 0.45;   // share of mass kept after sieving
const FINES_HE3 = 0.9;     // share of He-3 kept with the fines
const CAPTURE = 0.9;       // capture and isotope separation
const CP_KJ = 0.78;        // heat capacity kJ/(kg K)
const T_IN = 30;
const E_EL_KWH_T = 0.28;   // electricity per tonne dug


/** Cumulative release vs heating temperature (Apollo furnace data), linear between points. */
const RELEASE: Array<[number, number]> = [[20, 0], [500, 0.5], [600, 0.7], [700, 0.85], [800, 0.95], [900, 0.96]];
export function releaseAt(tempC: number): number {
  if (tempC <= RELEASE[0][0]) return 0;
  for (let i = 1; i < RELEASE.length; i++) {
    const [t1, r1] = RELEASE[i]; const [t0, r0] = RELEASE[i - 1];
    if (tempC <= t1) return r0 + ((tempC - t0) / (t1 - t0)) * (r1 - r0);
  }
  return RELEASE[RELEASE.length - 1][1];
}

/** kg of each gas released per kg of He-3 (one Apollo 11 soil heated to 700 C; indicative). */
export const BYPRODUCTS: Record<string, number> = { H2: 6100, He4: 3100, H2O: 3300, CO: 1900, CO2: 1700, CH4: 1600, N2: 500 };

export function mine(i: MiningInputs) {
  const dugT = i.units * i.ratePerHour * i.hoursPerYear;
  const areaKm2 = dugT / (i.density * i.depthM * 1e6);
  const keptMass = i.beneficiate ? FINES_MASS : 1;
  const keptHe3 = i.beneficiate ? FINES_HE3 : 1;
  const heatedT = dugT * keptMass;
  const efficiency = keptHe3 * releaseAt(i.tempC) * CAPTURE;
  const he3Kg = dugT * 1000 * i.ppb * 1e-9 * efficiency;
  const heatMWh = (heatedT * 1000 * CP_KJ * (i.tempC - T_IN) * (1 - i.recuperation)) / 3.6e6;
  return {
    dugT, areaKm2, heatedT, efficiency, he3Kg, he3L: he3Kg * LITERS_PER_KG,
    heatMWh, heatMW: heatMWh / i.hoursPerYear, electricMWh: (dugT * E_EL_KWH_T) / 1000,
    byproductsKg: Object.fromEntries(Object.entries(BYPRODUCTS).map(([k, v]) => [k, he3Kg * v])),
    unitsFor1Kg: he3Kg > 0 ? i.units / he3Kg : Infinity,
  };
}
export type MiningResult = ReturnType<typeof mine>;

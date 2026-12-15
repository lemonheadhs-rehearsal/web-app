/**
 * The tax rate table, shared across repositories.
 *
 * It lives here rather than in the consuming repository so that a change to a
 * tax rate is made once, in one place, and reaches every consumer that
 * depends on this package.
 */

/** Tax rates in basis points, by region. */
export const TAX_RATES_BPS: Record<string, number> = {
  'US-CA': 725,
  'US-NY': 400,
  'US-TX': 625,
  GB: 2_000,
  DE: 1_900,
};

/** The tax rate for a region, in basis points. */
export function taxRateBps(region: string): number {
  const rate = TAX_RATES_BPS[region];
  if (rate === undefined) {
    throw new Error(`unknown region: ${region}`);
  }
  return rate;
}

/** The tax on a subtotal, in cents, rounded half away from zero. */
export function taxCents(subtotalCents: number, region: string): number {
  const exact = (subtotalCents * taxRateBps(region)) / 10_000;
  return exact < 0 ? -Math.round(-exact) : Math.round(exact);
}

// Pricing source of truth: Pet Rinse Repeat's MoeGo service catalog
// (Settings → Services, company 363). Vern: "prices in MoeGo for PRR should match Bark N Roll".
// Every number here is copied from that catalog — nothing is estimated.

export type Tier = { key: "small" | "medium" | "large" | "xl"; label: string; min: number; max: number };

export const tiers: Tier[] = [
  { key: "small", label: "Small", min: 1, max: 22 },
  { key: "medium", label: "Medium", min: 23, max: 57 },
  { key: "large", label: "Large", min: 58, max: 80 },
  { key: "xl", label: "Extra Large", min: 81, max: 120 },
];

export function tierFor(lbs: number): Tier {
  return tiers.find((t) => lbs >= t.min && lbs <= t.max) ?? tiers[tiers.length - 1];
}

// Flat Coat Bath and Brush Out — fixed price by size.
export const flatCoat: Record<Tier["key"], number> = {
  small: 100,
  medium: 120,
  large: 140,
  xl: 165,
};

// Double Coat De-Shed — billed hourly; the first hour is the starting price.
// Small/Medium share one rate; Large has its own. No XL de-shed is defined in the catalog.
export const deshedHourly: Record<Tier["key"], number | null> = {
  small: 130,
  medium: 130,
  large: 170,
  xl: null,
};

// Hour steps the catalog actually offers (1 hr through 2 hr; Large also has 2.5 hr).
export const deshedSteps = {
  smallMedium: [
    { hrs: 1, price: 130 },
    { hrs: 1.25, price: 162.5 },
    { hrs: 1.5, price: 195 },
    { hrs: 1.75, price: 227.5 },
    { hrs: 2, price: 260 },
  ],
  large: [
    { hrs: 1, price: 170 },
    { hrs: 1.25, price: 212.5 },
    { hrs: 1.5, price: 255 },
    { hrs: 1.75, price: 297.5 },
    { hrs: 2, price: 340 },
    { hrs: 2.5, price: 425 },
  ],
};

export const nailCare = { single: 50, additionalDog: 20 };

export const money = (n: number) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

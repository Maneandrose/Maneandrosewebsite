export const REGIONS = ["uk", "us", "europe", "africa"] as const;
export type Region = typeof REGIONS[number];

export const REGION_LABEL: Record<Region, string> = {
  uk: "UK",
  us: "US",
  europe: "Europe",
  africa: "Africa",
};

export function normalizeRegion(input?: string | null): Region | null {
  if (!input) return null;
  const v = input.toLowerCase();
  if (REGIONS.includes(v as Region)) return v as Region;
  return null;
}
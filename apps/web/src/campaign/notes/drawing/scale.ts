/**
 * Why: the numbers behind a map's scale bar and the distance typed beside the measured arrow.
 * Use in: ScaleBar, ScaleGuide. Keep out: lengths of drawn lines (packages/campaign drawing.ts).
 */
import type { MapUnit } from "@wrpg/campaign";

export const UNIT_LABELS: Record<MapUnit, string> = {
  km: "km",
  mi: "mile",
  m: "m",
};

/** The longest 1, 2 or 5 (×10ⁿ) units that fit in `maxWidth` screen pixels. */
export const roundDistance = (
  unitsPerPixel: number,
  unit: MapUnit,
  maxWidth: number,
) => {
  const most = unitsPerPixel * maxWidth;
  const power = 10 ** Math.floor(Math.log10(most));
  const step = [5, 2, 1].find((n) => n * power <= most * 1.000001) ?? 1;
  const distance = step * power;
  return {
    width: distance / unitsPerPixel,
    label: `${distance.toLocaleString("pl-PL", { maximumSignificantDigits: 1 })} ${unit}`,
  };
};

/** "12,5" → 12.5; null for anything that is not a distance. */
export const readDistance = (text: string) => {
  const value = Number(text.trim().replace(/\s/g, "").replace(",", "."));
  return text.trim() && Number.isFinite(value) && value > 0 ? value : null;
};

/**
 * Why: the painted cities and landmarks, one sheet of 6 x 3 cells. Small resamples are kept, so a moving camera never
 * scales the sheet itself.
 * Use in: MapEngine (signs). Keep out: mountains, trees and houses, which are ink drawings (glyphs, surveyPainter).
 */
import type { MapPlace } from "./worldMap";
import type { PlaceKind } from "./worldMapData";

export const LANDMARKS = new Map([
  ["stormwind", 0],
  ["orgrimmar", 1],
  ["silvermoon", 2],
  ["dalaran", 3],
  ["zelazna_kuznia", 4],
  ["cytadela", 5],
  ["darnassus", 6],
  ["thunder_bluff", 7],
  ["mroczny_portal", 11],
  ["exodar", 12],
  ["miasto_suramar", 13],
  ["dazaralor", 14],
  ["boralus", 15],
  ["valdrakken", 16],
  ["czarna_gora", 17],
]);

const SETTLEMENTS: Partial<Record<PlaceKind, number>> = {
  town: 8,
  village: 8,
  fort: 9,
  port: 10,
};
export function illustrationFor(place: MapPlace) {
  return LANDMARKS.get(place.id) ?? SETTLEMENTS[place.kind];
}

export class Illustrations {
  private cache = new Map<number, OffscreenCanvas>();
  private readonly sheet: ImageBitmap;
  constructor(sheet: ImageBitmap) {
    this.sheet = sheet;
  }
  close() {
    this.sheet.close();
    this.cache.clear();
  }
  /** `isStanding`: among ink drawings, so nearer to their colours. */
  stamp(cell: number, pixels: number, isStanding = false) {
    const size = Math.min(
      this.sheet.width / 6,
      Math.max(8, Math.round(pixels / 8) * 8),
    );
    const key = (cell * 1024 + size) * (isStanding ? -1 : 1);
    const known = this.cache.get(key);
    if (known) return known;
    const picture = new OffscreenCanvas(size, size);
    const c = picture.getContext("2d")!;
    c.imageSmoothingQuality = "high";
    const side = this.sheet.width / 6;
    // A little of the paper in the paint, so that cities sit on the map rather than over it.
    c.filter = isStanding
      ? "saturate(0.72) sepia(0.3) brightness(0.97)"
      : "saturate(0.8) sepia(0.16)";
    c.drawImage(
      this.sheet,
      (cell % 6) * side,
      Math.floor(cell / 6) * side,
      side,
      side,
      0,
      0,
      size,
      size,
    );
    this.cache.set(key, picture);
    return picture;
  }
}

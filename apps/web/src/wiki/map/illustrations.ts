/**
 * Sprite sheet for the atlas. The map and its tile workers share the same cell
 * order. Cache small resamples so a moving camera never downsamples the sheet.
 */
import type { DrawingName } from "./mapSprites";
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
  ["exodar", 16],
  ["miasto_suramar", 17],
  ["dazaralor", 18],
  ["boralus", 19],
  ["valdrakken", 20],
  ["czarna_gora", 21],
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

export const TERRAIN_ART: Partial<Record<DrawingName, number>> = {
  tree: 12,
  pine: 13,
  peak: 14,
  peakLeft: 14,
  snowPeak: 14,
  field: 15,
  gold: 22,
  palm: 23,
  violet: 24,
  ashPeak: 25,
  redPeak: 26,
  mesa: 27,
  deadTree: 28,
  tuft: 29,
  cactus: 30,
  snowPine: 31,
  hill: 32,
  dune: 33,
};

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
  stamp(cell: number, pixels: number) {
    const size = Math.min(160, Math.max(8, Math.round(pixels / 4) * 4));
    const key = cell * 256 + size;
    const known = this.cache.get(key);
    if (known) return known;
    const picture = new OffscreenCanvas(size, size);
    const c = picture.getContext("2d")!;
    c.imageSmoothingQuality = "high";
    const side = this.sheet.width / 6;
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

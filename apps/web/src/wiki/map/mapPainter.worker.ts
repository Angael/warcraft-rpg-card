/**
 * Why: paints the map's tiles away from the page's own thread, so that no amount of trees can hold up a gesture.
 * Use in: MapEngine, which starts it, sends the colours once and then asks for one tile at a time.
 */
import { MapPainter, type Palette } from "./mapPainter";

export type PaintOrder = { palette: Palette; density: number } | TileSpot;
export type TileSpot = {
  level: number;
  column: number;
  row: number;
  /** With what belongs to one region: paths, houses, single trees. */
  isNear: boolean;
  /** With the plans of cities: only ever on a tile that has one. */
  hasPlan: boolean;
  /** The plan drawn small: fewer, larger houses and towers, until single ones can be told apart. */
  isSketch: boolean;
  /** Regions so large that they show what is theirs before the others do. Not on a near tile: there all do. */
  opened: readonly string[];
};
export type PaintedTile = TileSpot & { picture: ImageBitmap };

let painter: MapPainter | undefined;
self.onmessage = ({ data }: MessageEvent<PaintOrder>) => {
  if ("palette" in data) {
    painter = new MapPainter(data.palette, data.density);
    return;
  }
  const picture = painter!
    .paint(
      data.level,
      data.column,
      data.row,
      data.isNear,
      data.hasPlan,
      data.isSketch,
      data.opened,
    )
    .transferToImageBitmap();
  const tile: PaintedTile = { ...data, picture };
  self.postMessage(tile, { transfer: [picture] });
};

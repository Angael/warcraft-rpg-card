/**
 * Why: paints the map's tiles away from the page's own thread, so that no amount of trees can hold up a gesture.
 * Use in: MapEngine, which starts it, sends the colours once and then asks for one tile at a time.
 */
import { MapPainter, type Palette } from "./mapPainter";

export type PaintOrder =
  | { palette: Palette; density: number; sheet?: ImageBitmap }
  | { level: number; column: number; row: number };
export type PaintedTile = {
  level: number;
  column: number;
  row: number;
  picture: ImageBitmap;
};

let painter: MapPainter | undefined;
self.onmessage = ({ data }: MessageEvent<PaintOrder>) => {
  if ("palette" in data) {
    painter = new MapPainter(data.palette, data.density, data.sheet);
    return;
  }
  const picture = painter!
    .paint(data.level, data.column, data.row)
    .transferToImageBitmap();
  const tile: PaintedTile = { ...data, picture };
  self.postMessage(tile, { transfer: [picture] });
};

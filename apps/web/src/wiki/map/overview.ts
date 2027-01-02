/**
 * Small chart for WorldMap. Rasterise the coast once and move only the viewfinder
 * as MapEngine pans. Its backing pixels are independent of the page's zoom.
 */
import { type Size, type View, wholeScale } from "./camera";
import { type Palette, pathOf } from "./mapPainter";
import { COAST, MAP_SIZE } from "./worldMap";

export function overview(canvas: HTMLCanvasElement, palette: Palette) {
  const { width, height } = MAP_SIZE;
  const scale = canvas.width / width;
  const base = document.createElement("canvas");
  base.width = canvas.width;
  base.height = canvas.height;
  const pen = base.getContext("2d")!;
  pen.scale(scale, scale);
  pen.fillStyle = palette.shallows;
  pen.fillRect(0, 0, width, height);
  const land = pathOf(COAST, true);
  pen.fillStyle = palette.land;
  pen.fill(land);
  pen.strokeStyle = palette.ink;
  pen.lineWidth = 0.9 / scale;
  pen.stroke(land);
  const c = canvas.getContext("2d")!;
  const button = canvas.parentElement!;
  return (view: View, frame: Size) => {
    const hide = view.k <= 1.35 * wholeScale(frame, MAP_SIZE);
    if (button.hidden !== hide) button.hidden = hide;
    if (hide) return;
    c.drawImage(base, 0, 0);
    const w = Math.min(width, frame.width / view.k) * scale;
    const h = Math.min(height, frame.height / view.k) * scale;
    const x = view.x * scale - w / 2;
    const y = view.y * scale - h / 2;
    c.fillStyle = palette.ink;
    c.globalAlpha = 0.13;
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.globalAlpha = 1;
    c.drawImage(base, x, y, w, h, x, y, w, h);
    c.lineWidth = 7;
    c.strokeStyle = palette.paper;
    c.strokeRect(x, y, w, h);
    c.lineWidth = 4;
    c.strokeStyle = palette.border;
    c.strokeRect(x, y, w, h);
  };
}

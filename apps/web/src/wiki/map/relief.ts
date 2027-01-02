/** Low, hatched ridges printed directly in the terrain wash by the tile worker.
 * Heights and shading are fixed in map space, including across tile edges. */
import type { Ink } from "./mapSprites";

type Pen = OffscreenCanvasRenderingContext2D;

export function ridge(
  c: Pen,
  ink: Ink,
  x: number,
  y: number,
  width: number,
  seed: number,
) {
  c.save();
  c.translate(x, y);
  c.scale(width, width * (0.37 + seed * 0.16));
  const top = seed * 0.24 - 0.12;
  const edge = new Path2D();
  edge.moveTo(-0.57, 0);
  edge.lineTo(-0.43, -0.07);
  edge.lineTo(-0.35, -0.18 - seed * 0.11);
  edge.lineTo(-0.26, -0.23 - seed * 0.08);
  edge.lineTo(top - 0.1, -0.49);
  edge.lineTo(top - 0.08, -0.59);
  edge.lineTo(top, -0.72 - seed * 0.06);
  edge.lineTo(top + 0.11, -0.52);
  edge.lineTo(0.22, -0.33 - seed * 0.09);
  edge.lineTo(0.29, -0.36);
  edge.lineTo(0.39, -0.14);
  edge.lineTo(0.49, -0.12 + seed * 0.07);
  edge.lineTo(0.59, 0);
  const wash = c.createLinearGradient(0, -0.75, 0, 0.03);
  wash.addColorStop(0, ink.straw);
  wash.addColorStop(0.64, ink.rock);
  wash.addColorStop(1, "transparent");
  c.fillStyle = wash;
  c.fill(edge);
  c.strokeStyle = ink.ink;
  c.lineWidth = 0.031;
  c.stroke(edge);
  c.beginPath();
  c.moveTo(top, -0.72 - seed * 0.06);
  c.lineTo(top + 0.025, -0.53);
  c.lineTo(0.12, -0.29);
  c.lineTo(0.09, -0.24);
  c.lineTo(0.26, -0.03);
  c.lineWidth = 0.023;
  c.stroke();
  c.globalAlpha *= 0.58;
  c.beginPath();
  c.moveTo(top - 0.04, -0.55);
  c.lineTo(top - 0.14, -0.27);
  c.lineTo(-0.22, -0.23);
  c.lineTo(-0.36, -0.06);
  c.moveTo(top - 0.02, -0.41);
  c.lineTo(0.015, -0.22);
  c.lineTo(0.16, -0.04);
  c.stroke();
  for (let i = 0; i < 5; i++) {
    const t = i * 0.045;
    c.beginPath();
    c.moveTo(top + 0.05 + t, -0.58 + t * 1.52);
    c.lineTo(0.17 + t, -0.23 + t * 0.6);
    c.lineTo(0.29 + t, -0.05 + t * 0.3);
    c.stroke();
  }
  c.restore();
}

// The path enters the basin through the southern notch.
const rim = Array.from({ length: 60 }, (_, i) => {
  const t = 2.1 + (i % 30) * 0.184 + (i < 30 ? 0 : 0.07);
  const r = (i < 30 ? 10 : 12.6) + Math.sin(i * 17) * 0.72;
  return {
    x: 2530 + Math.cos(t) * r + Math.sin(t) * -2,
    y: 1362 + Math.sin(t) * r * 0.9,
    seed: (Math.sin(i * 42) + 1) / 2,
  };
}).sort((a, b) => a.y - b.y);

export function twilightRim(c: Pen, ink: Ink) {
  c.save();
  const wash = c.createRadialGradient(2530, 1360, 0, 2530, 1360, 18);
  wash.addColorStop(0, ink.pine);
  wash.addColorStop(0.33, ink.pine);
  wash.addColorStop(0.62, ink.rock);
  wash.addColorStop(0.78, ink.rock);
  wash.addColorStop(1, "transparent");
  c.globalAlpha = 0.76;
  c.fillStyle = wash;
  c.fillRect(2512, 1342, 36, 36);
  for (const { x, y, seed } of rim) ridge(c, ink, x, y, 5.1 + seed * 2.4, seed);
  c.restore();
}

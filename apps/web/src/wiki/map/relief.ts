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
  snowy = false,
) {
  c.save();
  c.translate(x, y);
  c.scale(width, width * (0.34 + seed * 0.14));
  c.transform(1, Math.sin(seed * 31) * 0.065, 0, 1, 0, 0);
  const top = seed * 0.24 - 0.12;
  // The foot and tint follow the same projection as the silhouette, including
  // asymmetric ranges and gaps. Only the apron below the rock is translucent.
  const tint = c.createRadialGradient(0, -0.26, 0, 0, -0.26, 0.64);
  tint.addColorStop(0, snowy ? ink.snow : ink.rock);
  tint.addColorStop(1, "transparent");
  c.fillStyle = tint;
  c.fillRect(-0.65, -0.91, 1.3, 1.3);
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
  edge.lineTo(0.39, -0.1 - seed * 0.12);
  edge.lineTo(0.49, -0.12 + seed * 0.07);
  edge.lineTo(0.59, 0);
  const wash = c.createLinearGradient(0, -0.75, 0, 0.06);
  wash.addColorStop(0, snowy ? ink.snow : ink.straw);
  wash.addColorStop(0.78, snowy ? ink.ash : ink.rock);
  wash.addColorStop(1, "transparent");
  c.fillStyle = wash;
  const foot = new Path2D(edge);
  foot.lineTo(0.35, -0.035);
  foot.lineTo(0.14, 0.06);
  foot.lineTo(-0.2, -0.025);
  foot.lineTo(-0.38, 0.03);
  c.fill(foot);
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
const rim = Array.from({ length: 76 }, (_, i) => {
  const t = 2.1 + (i % 38) * 0.145 + (i < 38 ? 0 : 0.07);
  const r = (i < 38 ? 10 : 12.6) + Math.sin(i * 17) * 0.72;
  return {
    x: 2530 + Math.cos(t) * r + Math.sin(t) * -2,
    y: 1362 + Math.sin(t) * r * 0.9,
    seed: (Math.sin(i * 42) + 1) / 2,
  };
}).sort((a, b) => a.y - b.y);

export function twilightRim(c: Pen, ink: Ink) {
  c.save();
  for (const { x, y, seed } of rim) ridge(c, ink, x, y, 4.5 + seed * 2.1, seed);
  c.restore();
}

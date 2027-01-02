/** Duskwood's local cartography. The tile worker prints hachures and buildings
 * at world scale so the paths between them stay open at every detail level. */
import type { Ink } from "./mapSprites";
import { ridge, twilightRim } from "./relief";

type Pen = OffscreenCanvasRenderingContext2D;

// Ridge crests surveyed from the zone chart, ordered with downhill to the right.
const banks = [
  [
    2505, 1351, 2507, 1353, 2506, 1355, 2509, 1357, 2508, 1360, 2510, 1362,
    2509, 1366,
  ],
  [
    2491, 1374, 2493, 1373, 2496, 1373, 2497, 1374, 2502, 1374, 2506, 1372,
    2510, 1373,
  ],
  [
    2521, 1387, 2522, 1384, 2520, 1383, 2516, 1384, 2512, 1382, 2513, 1379,
    2516, 1378, 2521, 1379,
  ],
  [2529, 1389, 2528, 1386, 2529, 1382, 2531, 1381],
  [
    2535, 1373, 2539, 1374, 2541, 1373, 2544, 1374, 2548, 1372, 2550, 1367,
    2551, 1362, 2553, 1359, 2551, 1355, 2554, 1350,
  ],
  [2545, 1386, 2542, 1385, 2544, 1380, 2547, 1377, 2551, 1376, 2554, 1379],
  [2556, 1386, 2553, 1384, 2551, 1387, 2548, 1388, 2546, 1387],
  [2564, 1369, 2562, 1367, 2566, 1367, 2567, 1371],
  [2568, 1357, 2565, 1360, 2563, 1362, 2560, 1361, 2559, 1359],
];

function hachures(c: Pen, points: number[]) {
  c.beginPath();
  for (let i = 2; i < points.length; i += 2) {
    const x = points[i - 2]!;
    const y = points[i - 1]!;
    const dx = points[i]! - x;
    const dy = points[i + 1]! - y;
    const n = Math.ceil(Math.hypot(dx, dy) * 3);
    c.moveTo(x, y);
    c.lineTo(x + dx, y + dy);
    for (let j = 0; j < n; j++) {
      const u = x + (dx * j) / n;
      const v = y + (dy * j) / n;
      const length =
        (2.8 + 1.25 * Math.sin(u * 2 + v) + 0.48 * Math.sin(j * 21)) / n;
      c.moveTo(u, v);
      c.quadraticCurveTo(
        u - dy * length * 0.52,
        v + dx * length * 0.52,
        u - (dy + dx * 0.33) * length,
        v + (dx - dy * 0.33) * length,
      );
    }
  }
  c.stroke();
}

export function paintValley(c: Pen, ink: Ink, k: number) {
  c.save();
  // Break up the canopy with clearings along the inhabited valley.
  for (const [x, y, r] of [
    [2499, 1363, 15],
    [2501, 1382, 8],
    [2529, 1360, 16],
    [2535, 1384, 10],
    [2549, 1383, 9],
    [2559, 1365, 14],
    [2565, 1383, 9],
  ] as const) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, ink.sand);
    g.addColorStop(0.55, ink.leaf);
    g.addColorStop(1, "transparent");
    c.globalAlpha = 0.78;
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  c.globalAlpha = 1;
  twilightRim(c, ink);
  // Escarpment south of the orchard, with a pass towards the eastern road.
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 10; i++) {
      const seed = (1 + Math.sin(17 * i + row * 7)) / 2;
      const x = 2551 + i * 2.7 + row * 0.9;
      const y = 1394 + row * 1.6 - Math.max(0, i - 5) * 1.5 + seed;
      ridge(c, ink, x, y, 4.8 + seed * 2, seed);
    }
  }
  if (k >= 4) {
    c.globalAlpha = 0.78;
    c.strokeStyle = ink.ink;
    c.lineWidth = 0.105;
    for (const bank of banks) hachures(c, bank);
  }
  c.restore();
}

export function paintHamlets(c: Pen, ink: Ink) {
  c.save();
  c.strokeStyle = c.fillStyle = ink.ink;
  c.lineWidth = 0.12;
  const house = (x: number, y: number, chapel = false) => {
    c.save();
    c.translate(x, y);
    if (chapel) c.scale(1.35, 1.55);
    c.fillStyle = ink.straw;
    c.fillRect(-0.41, -0.25, 0.82, 0.56);
    c.strokeRect(-0.41, -0.25, 0.82, 0.56);
    c.fillStyle = ink.ink;
    c.fillRect(-0.12, -0.09, 0.24, 0.4);
    c.beginPath();
    c.moveTo(-0.61, -0.19);
    c.lineTo(0, -0.61);
    c.lineTo(0.61, -0.19);
    c.closePath();
    c.fill();
    if (chapel) {
      c.fillRect(-0.06, -0.96, 0.12, 0.4);
      c.fillRect(-0.2, -0.85, 0.4, 0.1);
      c.fillRect(-0.55, 0.33, 1.1, 0.09);
    }
    c.restore();
  };
  for (const [x, y] of [
    [2497.5, 1372.5],
    [2500, 1373],
    [2496, 1356],
    [2556, 1365],
    [2559.8, 1364],
    [2561, 1366.5],
    [2557, 1369],
    [2560.5, 1369],
    [2563, 1358],
    [2503.5, 1386.7],
    [2536.8, 1385.5],
    [2552.5, 1385],
  ] as const)
    house(x, y);
  for (const [x, y] of [
    [2494.7, 1360],
    [2502, 1356.4],
    [2566, 1384],
    [2558.4, 1365.2],
  ] as const)
    house(x, y, true);
  for (const [x, y] of [
    [2496, 1358.2],
    [2497.8, 1359],
    [2499, 1357.5],
    [2500.6, 1358],
    [2494.9, 1362.4],
    [2496, 1364],
    [2497.3, 1362.9],
    [2498.9, 1362],
    [2501.7, 1361],
    [2503.2, 1361.7],
    [2502, 1364],
    [2503.4, 1364.6],
    [2496.8, 1366.4],
    [2498, 1366],
    [2501, 1366],
    [2501.8, 1367.4],
    [2563, 1382],
    [2564, 1383.5],
    [2566, 1381.5],
    [2567, 1382.7],
  ] as const) {
    c.fillRect(x - 0.09, y - 0.5, 0.18, 0.95);
    c.fillRect(x - 0.34, y - 0.25, 0.68, 0.16);
    c.fillRect(x - 0.23, y + 0.38, 0.46, 0.11);
  }
  for (const [x, y, a] of [
    [2502.4, 1383.8, 0.05],
    [2534.5, 1383.5, -0.72],
    [2549, 1384.3, 0.68],
  ] as const) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.fillStyle = ink.rock;
    c.fillRect(-1.9, -1.7, 3.8, 3.4);
    c.strokeRect(-1.9, -1.7, 3.8, 3.4);
    for (let j = -4; j <= 4; j++) {
      c.beginPath();
      c.moveTo(-1.6, j * 0.34);
      c.lineTo(1.6, j * 0.34 + 0.1 * Math.sin(j));
      c.stroke();
    }
    c.restore();
  }
  c.restore();
}

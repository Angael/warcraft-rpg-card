/**
 * Why: draws the map of Azeroth engraved on the page background (`apps/web/src/assets/world-map.svg`): rough coasts,
 * water lines around them, mountains, forests, the Maelstrom with its rhumb lines and a compass rose.
 * Use: `node scripts/draw-world-map.ts` after changing a shape here; never edit the SVG by hand. The output is
 * the same on every run. `index.css` uses the file as a mask, so only opacity matters: the ink is `--page-ink`.
 */
import { writeFileSync } from "node:fs";

type Point = [number, number];
const W = 1920;
const H = 1080;
const CELL = 4;
const MAELSTROM: Point = [960, 540];
const ROSE: Point = [1165, 872];

const LAND: Point[][] = [
  // Kalimdor
  [
    [318, 150],
    [372, 118],
    [430, 128],
    [452, 172],
    [512, 186],
    [548, 232],
    [520, 282],
    [470, 300],
    [478, 350],
    [530, 372],
    [552, 430],
    [520, 470],
    [528, 520],
    [498, 560],
    [506, 612],
    [560, 640],
    [572, 700],
    [530, 742],
    [540, 800],
    [508, 862],
    [440, 900],
    [372, 892],
    [318, 850],
    [300, 780],
    [248, 742],
    [262, 690],
    [232, 640],
    [262, 590],
    [250, 520],
    [282, 470],
    [262, 400],
    [300, 350],
    [282, 290],
    [318, 240],
    [296, 196],
  ],
  // Teldrassil, Azuremyst
  [
    [244, 92],
    [282, 84],
    [296, 116],
    [264, 138],
    [236, 122],
  ],
  [
    [176, 214],
    [212, 196],
    [226, 236],
    [204, 268],
    [172, 252],
  ],
  // Northrend
  [
    [700, 176],
    [724, 122],
    [790, 104],
    [830, 62],
    [902, 74],
    [958, 44],
    [1030, 62],
    [1092, 58],
    [1120, 104],
    [1188, 122],
    [1214, 176],
    [1172, 214],
    [1108, 206],
    [1066, 240],
    [1004, 222],
    [950, 248],
    [886, 226],
    [826, 246],
    [770, 218],
  ],
  // Eastern Kingdoms: Quel'Thalas and Lordaeron, Khaz Modan, Stormwind, Stranglethorn
  [
    [1556, 92],
    [1612, 78],
    [1664, 112],
    [1672, 176],
    [1640, 214],
    [1694, 252],
    [1704, 318],
    [1652, 352],
    [1664, 398],
    [1620, 428],
    [1634, 470],
    [1700, 492],
    [1722, 556],
    [1688, 604],
    [1700, 660],
    [1660, 694],
    [1690, 744],
    [1676, 806],
    [1622, 826],
    [1596, 880],
    [1560, 956],
    [1520, 948],
    [1524, 886],
    [1490, 846],
    [1430, 828],
    [1414, 770],
    [1460, 736],
    [1452, 680],
    [1486, 640],
    [1462, 580],
    [1490, 528],
    [1540, 500],
    [1546, 452],
    [1508, 420],
    [1440, 424],
    [1400, 380],
    [1418, 318],
    [1470, 296],
    [1478, 246],
    [1534, 220],
    [1526, 150],
  ],
  // Pandaria
  [
    [782, 938],
    [832, 902],
    [896, 912],
    [940, 888],
    [1004, 906],
    [1040, 950],
    [1012, 1000],
    [948, 1012],
    [890, 1034],
    [822, 1012],
    [786, 984],
  ],
  // Broken Isles, Kul Tiras, Zandalar, Kezan
  [
    [1086, 372],
    [1130, 346],
    [1176, 366],
    [1184, 410],
    [1140, 438],
    [1098, 420],
  ],
  [
    [1262, 556],
    [1302, 534],
    [1340, 566],
    [1328, 622],
    [1284, 640],
    [1254, 604],
  ],
  [
    [700, 664],
    [748, 640],
    [792, 668],
    [788, 724],
    [740, 748],
    [698, 716],
  ],
  [
    [1268, 760],
    [1300, 748],
    [1316, 776],
    [1286, 796],
  ],
];

const RIDGES: Point[][] = [
  [
    [330, 210],
    [400, 190],
    [480, 226],
  ],
  [
    [296, 420],
    [320, 500],
    [300, 580],
    [310, 650],
  ],
  [
    [420, 560],
    [440, 620],
    [500, 660],
  ],
  [
    [360, 760],
    [430, 740],
    [490, 770],
  ],
  [
    [770, 160],
    [850, 130],
    [930, 150],
  ],
  [
    [1020, 110],
    [1080, 150],
    [1150, 160],
  ],
  [
    [1470, 360],
    [1530, 340],
    [1590, 380],
  ],
  [
    [1600, 180],
    [1610, 250],
    [1650, 290],
  ],
  [
    [1510, 560],
    [1580, 540],
    [1650, 570],
  ],
  [
    [1530, 690],
    [1600, 670],
    [1630, 740],
  ],
  [
    [860, 960],
    [920, 940],
    [980, 956],
  ],
  [
    [1120, 390],
    [1155, 392],
  ],
  [
    [1292, 580],
    [1304, 604],
  ],
];

const FORESTS: [number, number, number][] = [
  [390, 260, 46],
  [400, 410, 52],
  [420, 840, 48],
  [380, 660, 36],
  [1590, 130, 36],
  [1560, 280, 44],
  [1500, 780, 46],
  [1560, 890, 26],
  [1560, 620, 34],
  [980, 190, 40],
  [850, 196, 32],
  [960, 980, 34],
  [745, 694, 34],
];

// ---------- Deterministic noise ----------
let seed = 20041123;
const random = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 2 ** 32;
};
const lattice = Array.from({ length: 4096 }, () => random() * 2 - 1);
const at = (x: number, y: number) => lattice[((y & 63) << 6) | (x & 63)];
const smooth = (t: number) => t * t * (3 - 2 * t);
const noise = (x: number, y: number) => {
  const [ix, iy] = [Math.floor(x), Math.floor(y)];
  const [u, v] = [smooth(x - ix), smooth(y - iy)];
  const top = at(ix, iy) * (1 - u) + at(ix + 1, iy) * u;
  const bottom = at(ix, iy + 1) * (1 - u) + at(ix + 1, iy + 1) * u;
  return top * (1 - v) + bottom * v;
};

// ---------- Distance to the coast: below 0 on land ----------
const distanceToPolygon = (x: number, y: number, polygon: Point[]) => {
  let nearest = Number.POSITIVE_INFINITY;
  let inside = false;
  polygon.forEach(([ax, ay], i) => {
    const [bx, by] = polygon[(i + 1) % polygon.length];
    const [dx, dy] = [bx - ax, by - ay];
    const t = Math.min(
      1,
      Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)),
    );
    nearest = Math.min(nearest, Math.hypot(x - ax - t * dx, y - ay - t * dy));
    if (ay > y !== by > y && x < ax + ((y - ay) / dy) * dx) inside = !inside;
  });
  return inside ? -nearest : nearest;
};
const coast = (x: number, y: number) => {
  const distance = Math.min(
    ...LAND.map((polygon) => distanceToPolygon(x, y, polygon)),
  );
  // The further from the coast, the calmer the line.
  const calm = 1 / (1 + Math.max(0, distance) / 40);
  return (
    distance +
    calm *
      (noise(x / 46, y / 46) * 17 +
        noise(x / 17, y / 17) * 9 +
        noise(x / 8, y / 8) * 3)
  );
};

const columns = W / CELL + 1;
const rows = H / CELL + 1;
const field = Array.from({ length: rows }, (_, j) =>
  Array.from({ length: columns }, (_, i) => coast(i * CELL, j * CELL)),
);

// ---------- Contours (marching squares, chained into lines) ----------
function contour(level: number): Point[][] {
  const links = new Map<string, { point: Point; next: string[] }>();
  const edge = (i: number, j: number, vertical: boolean) => {
    const key = `${i},${j},${vertical}`;
    if (!links.has(key)) {
      const a = field[j][i];
      const b = vertical ? field[j + 1][i] : field[j][i + 1];
      const t = (level - a) / (b - a);
      links.set(key, {
        point: [
          (i + (vertical ? 0 : t)) * CELL,
          (j + (vertical ? t : 0)) * CELL,
        ],
        next: [],
      });
    }
    return key;
  };
  const join = (a: string, b: string) => {
    links.get(a)?.next.push(b);
    links.get(b)?.next.push(a);
  };
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < columns - 1; i++) {
      const [a, b, c, d] = [
        field[j][i],
        field[j][i + 1],
        field[j + 1][i + 1],
        field[j + 1][i],
      ].map((v) => v < level);
      const crossings = [
        a !== b && edge(i, j, false),
        b !== c && edge(i + 1, j, true),
        c !== d && edge(i, j + 1, false),
        d !== a && edge(i, j, true),
      ].filter((key) => key !== false);
      for (let k = 0; k + 1 < crossings.length; k += 2)
        join(crossings[k], crossings[k + 1]);
    }
  }
  const seen = new Set<string>();
  const lines: Point[][] = [];
  // Open lines first, from their ends; what is left are closed loops.
  const starts = [...links.keys()].sort(
    (a, b) =>
      (links.get(a)?.next.length ?? 0) - (links.get(b)?.next.length ?? 0),
  );
  for (const start of starts) {
    if (seen.has(start)) continue;
    const line: Point[] = [];
    let key: string | undefined = start;
    while (key) {
      seen.add(key);
      const link = links.get(key);
      if (!link) break;
      line.push(link.point);
      key = link.next.find((next) => !seen.has(next));
    }
    if (links.get(start)?.next.length === 2) line.push(line[0]);
    if (line.length > 10) lines.push(line);
  }
  return lines;
}

// ---------- SVG ----------
const n = (value: number) => String(Math.round(value * 10) / 10);
const path = (points: Point[]) => {
  let [x, y] = points[0].map((v) => Math.round(v * 10) / 10);
  let d = `M${n(x)} ${n(y)}l`;
  for (const [px, py] of points.slice(1)) {
    const [dx, dy] = [
      Math.round((px - x) * 10) / 10,
      Math.round((py - y) * 10) / 10,
    ];
    d += `${n(dx)} ${n(dy)} `;
    x += dx;
    y += dy;
  }
  return d.trim();
};
const simplify = (points: Point[], tolerance: number): Point[] => {
  const [a, b] = [points[0], points[points.length - 1]];
  let [far, index] = [0, 0];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  points.forEach((p, i) => {
    const off = length
      ? Math.abs(
          (b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1]),
        ) / length
      : Math.hypot(p[0] - a[0], p[1] - a[1]);
    if (off > far) [far, index] = [off, i];
  });
  if (far <= tolerance) return [a, b];
  return [
    ...simplify(points.slice(0, index + 1), tolerance),
    ...simplify(points.slice(index), tolerance).slice(1),
  ];
};
const lines = (level: number, tolerance = 0.45) =>
  contour(level)
    .map((line) => path(simplify(line, tolerance)))
    .join("");
const stroke = (d: string, width: number, opacity: number, extra = "") =>
  `<path d="${d}" stroke-width="${width}" opacity="${opacity}"${extra}/>`;

const shore = lines(0, 0.3);
const parts = [
  `<path d="${shore}" fill="#000" stroke="none" opacity=".16"/>`,
  stroke(shore, 1.7, 1),
  ...[6, 13, 21, 30.5].map((level, i) =>
    stroke(lines(level), 0.9 - i * 0.1, [0.72, 0.52, 0.36, 0.22][i]),
  ),
  stroke(lines(58, 0.8), 0.8, 0.22, ' stroke-dasharray="1.5 6"'),
];

// Rhumb lines: 32 winds from the Maelstrom, drawn over the sea only.
const winds = ["", "", ""];
for (let k = 0; k < 32; k++) {
  const angle = (k * Math.PI) / 16;
  let from: Point | undefined;
  for (let r = 104; r < 1160; r += 4) {
    const p: Point = [
      MAELSTROM[0] + Math.cos(angle) * r,
      MAELSTROM[1] + Math.sin(angle) * r,
    ];
    const sea =
      p[0] >= 0 &&
      p[1] >= 0 &&
      p[0] <= W &&
      p[1] <= H &&
      field[Math.round(p[1] / CELL)][Math.round(p[0] / CELL)] > 34 &&
      Math.hypot(p[0] - ROSE[0], p[1] - ROSE[1]) > 84;
    if (sea) from ??= p;
    if ((!sea || r >= 1156) && from) {
      winds[k % 4 === 0 ? 0 : k % 2 === 0 ? 1 : 2] +=
        `M${from.map(n).join(" ")}L${p.map(n).join(" ")}`;
      from = undefined;
    }
  }
}
parts.push(
  stroke(winds[0], 0.9, 0.5),
  stroke(winds[1], 0.7, 0.36),
  stroke(winds[2], 0.6, 0.24),
);

// The Maelstrom: arms of a closing spiral, heavier towards the eye.
for (let arm = 0; arm < 9; arm++) {
  const points: Point[] = [];
  const reach = 92 - (arm % 3) * 12;
  for (let t = 0; t <= 1; t += 0.025) {
    const r = 7 + (reach - 7) * t ** 1.25;
    const angle = (arm * 2 * Math.PI) / 9 + 4.1 * (1 - t) ** 1.15;
    points.push([
      MAELSTROM[0] + Math.cos(angle) * r,
      MAELSTROM[1] + Math.sin(angle) * r * 0.9,
    ]);
  }
  parts.push(
    stroke(path(points.slice(0, 24)), 1.6, 0.8),
    stroke(path(points.slice(23)), 0.9, 0.55),
  );
}

// Mountains: a peak with a hatched lee side.
const summits: Point[] = [];
for (const ridge of RIDGES) {
  for (let i = 0; i < ridge.length - 1; i++) {
    const [[ax, ay], [bx, by]] = [ridge[i], ridge[i + 1]];
    // Peaks stand upright, so a range running north to south zigzags instead of stacking them like fishbones.
    const steep = Math.abs(by - ay) / Math.hypot(bx - ax, by - ay);
    const steps = Math.round(Math.hypot(bx - ax, by - ay) / 16);
    for (let k = 0; k < steps; k++) {
      const side = (k % 2 === 0 ? 1 : -1) * steep * 13;
      summits.push([
        ax + ((bx - ax) * k) / steps + side + random() * 6 - 3,
        ay + ((by - ay) * k) / steps + random() * 8 - 4,
      ]);
    }
  }
}
let peaks = "";
let hatching = "";
for (const [x, y] of summits) {
  const h = 13 + random() * 10;
  const w = h * 0.66;
  peaks += `M${n(x - w)} ${n(y)}l${n(w * 0.55)} ${n(-h * 0.62)} ${n(w * 0.45)} ${n(-h * 0.38)} ${n(w * 0.38)} ${n(h * 0.45)} ${n(w * 0.62)} ${n(h * 0.55)}`;
  for (let m = 1; m < 4; m++)
    hatching += `M${n(x + w * 0.22 * m)} ${n(y - h * (0.98 - 0.26 * m))}l${n(-w * 0.2)} ${n(h * 0.3)}`;
}
parts.push(stroke(peaks, 1.2, 0.85), stroke(hatching, 0.8, 0.6));

// Forests: round crowns on a short trunk.
let trees = "";
for (const [cx, cy, radius] of FORESTS) {
  for (let k = 0; k < radius / 1.9; k++) {
    const angle = k * 2.39996;
    const r = radius * Math.sqrt((k + 0.5) / (radius / 1.9));
    const [x, y] = [
      cx + Math.cos(angle) * r + random() * 4,
      cy + Math.sin(angle) * r * 0.62 + random() * 4,
    ];
    if (field[Math.round(y / CELL)][Math.round(x / CELL)] < -9)
      trees += `M${n(x - 3)} ${n(y)}a3.4 4 0 1 1 6 0M${n(x)} ${n(y - 1)}v4`;
  }
}
parts.push(stroke(trees, 0.9, 0.7));

// Compass rose: 16 points, the left half of each one inked.
const point = (angle: number, length: number, half: number) => {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const to = (along: number, across: number) =>
    [ROSE[0] + c * along - s * across, ROSE[1] + s * along + c * across]
      .map(n)
      .join(" ");
  const outline = `M${to(0, 0)}L${to(half * 1.5, -half)}L${to(length, 0)}L${to(half * 1.5, half)}Z`;
  const inked = `M${to(0, 0)}L${to(half * 1.5, -half)}L${to(length, 0)}Z`;
  return `<path d="${outline}" stroke-width=".8"/><path d="${inked}" fill="#000" stroke="none"/>`;
};
const circle = (r: number, width: number, extra = "") =>
  `<circle cx="${ROSE[0]}" cy="${ROSE[1]}" r="${r}" stroke-width="${width}"${extra}/>`;
parts.push(
  `<g opacity=".75">${circle(50, 1.1)}${circle(46, 0.6)}${circle(53.5, 3, ' stroke-dasharray=".8 4.45"')}${circle(22, 0.6)}${Array.from(
    { length: 16 },
    (_, k) =>
      k % 4 === 0
        ? ""
        : point(
            (k * Math.PI) / 8,
            k % 2 === 0 ? 45 : 30,
            k % 2 === 0 ? 6 : 3.5,
          ),
  ).join(
    "",
  )}${[0, 1, 2, 3].map((k) => point((k * Math.PI) / 2, k === 3 ? 76 : 66, 8)).join("")}</g>`,
);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${parts.join("")}</svg>\n`;
const target = new URL("../apps/web/src/assets/world-map.svg", import.meta.url);
writeFileSync(target, svg);
console.log(`world-map.svg: ${Math.round(svg.length / 1024)} KB`);

/**
 * Local survey for the atlas. Positions and junctions estimated from the Classic
 * Duskwood chart (https://wow.zamimg.com/images/wow/maps/enus/original/10.jpg).
 * Keep these in map units so paths, relief and campaign marks share one plane.
 */
import type { Line } from "./worldMap";
import type { Place } from "./worldMapData";
import { FRAMES } from "./worldMapShapes";

export const DUSKWOOD_PLACES = [
  ["twilight_grove", "Twilight Grove", "portal", 2529.7, 1359],
  ["brightwood_grove", "Brightwood Grove", "grove", 2547.4, 1360],
  ["raven_hill_cemetery", "Raven Hill Cemetery", "cemetery", 2500.3, 1360.2],
  ["tranquil_gardens", "Tranquil Gardens Cemetery", "cemetery", 2565, 1382.7],
  ["addles_stead", "Addle’s Stead", "farm", 2502.4, 1383.8],
  ["yorgen_farmstead", "The Yorgen Farmstead", "farm", 2534.5, 1383.5],
  ["rotting_orchard", "The Rotting Orchard", "farm", 2549, 1384.3],
  ["vulgol", "Vul’Gol Ogre Mound", "cave", 2516, 1382],
  ["rolands_doom", "Roland’s Doom", "cave", 2557.6, 1387],
  ["dawning_wood_catacombs", "Dawning Wood Catacombs", "cave", 2505, 1356],
  ["beggars_haunt", "Beggar’s Haunt", "ruin", 2571, 1358],
  ["manor_mistmantle", "Manor Mistmantle", "ruin", 2562, 1359],
  ["darkened_bank", "The Darkened Bank", "grove", 2531, 1346.7],
] as const satisfies readonly [string, string, Place["kind"], number, number][];

const { left, top, scale } = FRAMES.wschodnie;
export const localPlaces: Place[] = DUSKWOOD_PLACES.map(
  ([id, name, kind, x, y]) => ({
    id,
    name,
    kind,
    at: ["wschodnie", (top - y) / scale, (left - x) / scale],
  }),
);

// Keep the generated grid junctions outside the survey. Through the zone
// the trunk follows the valley, with separate forks for Raven Hill and the south.
// Round corners within each leg while retaining every junction exactly.
function path(points: number[]): Line {
  const values = points.slice(0, 2);
  for (let i = 2; i < points.length - 2; i += 2) {
    if (junctions.has(points.slice(i, i + 2).join(","))) {
      values.push(points[i]!, points[i + 1]!);
      continue;
    }
    for (const offset of [-2, 2]) {
      for (const j of [i, i + 1])
        values.push(points[j]! * 0.82 + points[j + offset]! * 0.18);
    }
  }
  return Float32Array.from(values.concat(points.slice(-2)));
}
const mainLegs = [
  [
    2475.9, 1357.1, 2478, 1361, 2477, 1366, 2479, 1371, 2484, 1375, 2488,
    1376.5, 2494, 1375, 2499.3, 1375.8,
  ],
  [2497.5, 1372.5, 2498.8, 1373.5, 2499.3, 1375.8],
  [
    2499.3, 1375.8, 2503, 1375.4, 2507, 1373.6, 2511, 1374.7, 2515, 1375.2,
    2520, 1377, 2525.5, 1378.5,
  ],
  [
    2525.5, 1378.5, 2532, 1379.2, 2536, 1381, 2539.5, 1379.7, 2544.8, 1375.7,
    2549, 1374.6, 2552, 1375, 2557, 1373.6, 2559.4, 1370, 2558.6, 1367, 2557.5,
    1366.5,
  ],
  [
    2599.5, 1315.5, 2590, 1319, 2584, 1325, 2575, 1333, 2570, 1338, 2563, 1341,
    2558, 1343, 2556, 1347, 2557, 1353, 2555.9, 1358.1, 2555, 1361, 2557.5,
    1366.5,
  ],
  [
    2557.5, 1366.5, 2562, 1365, 2566, 1365, 2569.5, 1362, 2575, 1362, 2579.7,
    1369.5, 2581, 1372.7, 2583.3, 1378.5, 2585.2, 1381.5, 2590.5, 1387.5,
  ],
  [
    2525.5, 1378.5, 2525, 1381.7, 2526, 1386, 2526, 1390, 2523.4, 1393.4,
    2518.5, 1396.5,
  ],
];

export function surveyedRoads(generated: Line[]) {
  // Replace only legs touching the old Raven Hill and Darkshire grid nodes.
  const replaced = [
    [2497.5, 1372.5],
    [2557.5, 1366.5],
    [2555.9, 1358.1],
  ] as const;
  return generated
    .filter(
      (line) =>
        !replaced.some(
          ([x, y]) =>
            (line[0] === Math.fround(x) && line[1] === Math.fround(y)) ||
            (line.at(-2) === Math.fround(x) && line.at(-1) === Math.fround(y)),
        ),
    )
    .concat(highway);
}

const trailLegs = [
  [
    2498.8, 1373.5, 2498, 1370, 2500, 1367, 2499.1, 1364, 2500.3, 1360.2, 2503,
    1359, 2505, 1356,
  ],
  [
    2500.3, 1360.2, 2498.7, 1360.8, 2497.3, 1359.8, 2496.4, 1359.6, 2497,
    1357.1, 2496, 1356,
  ],
  [2499.1, 1364, 2497.8, 1364.9, 2496.4, 1365.2, 2495.7, 1363.7],
  [2499.1, 1364, 2500.7, 1363, 2502.7, 1363.4, 2504.3, 1364.1],
  [2500.3, 1360.2, 2501.9, 1360.3, 2503.4, 1358.5],
  [2503, 1375.4, 2501, 1379, 2502.4, 1383.8],
  [2525.5, 1378.5, 2523.4, 1380.2, 2519, 1381.5, 2516, 1382],
  [2526, 1369, 2528.3, 1367.4, 2529.8, 1365, 2529.7, 1359],
  [2525.5, 1378.5, 2526, 1376.3, 2525, 1374.6, 2526, 1372, 2526, 1369],
  [2532, 1379.2, 2533, 1381, 2534.5, 1383.5],
  [2544.8, 1375.7, 2545, 1379, 2548, 1381, 2549, 1384.3],
  [2559.4, 1370, 2562, 1372, 2561, 1376, 2563.5, 1379, 2565, 1382.7],
  [2557, 1353, 2559, 1356, 2562, 1359],
  [2569.5, 1362, 2571, 1358],
];

const junctions = new Set(
  [...mainLegs, ...trailLegs].flatMap((leg) => [
    leg.slice(0, 2).join(","),
    leg.slice(-2).join(","),
  ]),
);
junctions.add("2581,1372.7"); // Existing branch to Stonard.
export const highway = mainLegs.map(path);
export const trails = trailLegs.map(path);

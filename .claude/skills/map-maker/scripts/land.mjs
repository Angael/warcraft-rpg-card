/**
 * Why: what the map knows about a region, worked out from the app's own modules without a browser: how the chart and
 * the map relate, the neighbours and who owns each shared border, where roads stop short, which names lie on something.
 * Use in: map.mjs, which prints it. Keep out: pictures (map.mjs), git and GitHub (board.mjs).
 */
const round = (v) => Math.round(v * 10) / 10;
export const inPixels = (origin, x, y) =>
  `${Math.round((x - origin.x) / origin.sx)}, ${Math.round((y - origin.y) / origin.sy)}`;
const ends = (line) => [
  [line[0], line[1]],
  [line.at(-2), line.at(-1)],
];

/** `load` imports a module of the app by its name in `src/wiki/map`. */
export async function readLand(load) {
  const names = ["worldMap", "worldMapShapes", "survey", "geometry", "labels"];
  const [map, shapes, survey, geometry, labels] = await Promise.all(
    names.map(load),
  );
  return { ...map, ...shapes, ...survey, ...geometry, ...labels };
}

const regionOf = (land, id) => {
  const region = land.MAP_REGIONS.find((region) => region.id === id);
  if (!region)
    throw new Error(`No region "${id}": its id is in worldMapData.ts.`);
  return region;
};

/** Continents have frames of their own: the right one puts the chart over the region. */
export function originOf(land, regionId, chart) {
  const { box } = regionOf(land, regionId);
  const surveyed = land.SURVEYS.find(({ region }) => region === regionId);
  const all = Object.entries(land.FRAMES).map(([frameId, frame]) => {
    const origin = {
      x: frame.left - chart.west * frame.scale,
      y: frame.top - chart.north * frame.scale,
      sx: ((chart.west - chart.east) * frame.scale) / chart.width,
      sy: ((chart.north - chart.south) * frame.scale) / chart.height,
    };
    const over = (from, to, size, low, high) =>
      Math.min(from + to * size, high) - Math.max(from, low);
    const w = over(origin.x, origin.sx, chart.width, box.left, box.right);
    const h = over(origin.y, origin.sy, chart.height, box.top, box.bottom);
    const own = surveyed
      ? -Math.hypot(surveyed.box.left - origin.x, surveyed.box.top - origin.y)
      : w > 0 && h > 0
        ? w * h
        : Number.NEGATIVE_INFINITY;
    return { frameId, origin, fits: own };
  });
  const best = all.sort((a, b) => b.fits - a.fits)[0];
  if (best.fits === Number.NEGATIVE_INFINITY)
    throw new Error(`The chart lies nowhere near "${regionId}".`);
  return best;
}

/** Every line near the chart, in its pixels, for `lines`. */
export function linesOn(land, chart, origin, isGenerated) {
  const lines = [];
  const add = (color, name, line, note = "") => {
    const points = Array.from(line, (v, i) =>
      i % 2 ? (v - origin.y) / origin.sy : (v - origin.x) / origin.sx,
    );
    const isHere = points.some(
      (v, i) =>
        i % 2 === 0 &&
        v > -60 &&
        v < chart.width + 60 &&
        points[i + 1] > -60 &&
        points[i + 1] < chart.height + 60,
    );
    if (!isHere) return;
    const [from, to] = ends(line).map((at) => at.map(round).join(", "));
    lines.push({
      color,
      points,
      name,
      note: `${name} ${note} [${from}] … [${to}]`,
    });
  };
  const read = (packed) => packed.map(land.readLine);
  const ids = Object.keys(land.REGION_SHAPES);
  if (isGenerated)
    for (const [i, [a, b, line]] of land.LINES.entries())
      add("#f44", `b${i}`, land.readLine(line), `${ids[a] ?? "sea"}|${ids[b]}`);
  else {
    for (const [i, line] of land.BORDERS.entries()) add("#f44", `b${i}`, line);
    for (const [i, line] of land.COAST.entries()) add("#f8f", `c${i}`, line);
  }
  const [rivers, roads, lakes] = [land.RIVERS, land.ROADS, land.LAKES].map(
    read,
  );
  for (const [color, letter, all] of [
    ["#4bf", "r", isGenerated ? rivers : land.keptRivers(rivers)],
    ["#fff", "d", isGenerated ? roads : land.surveyedRoads(roads)],
    ["#0ff", "l", isGenerated ? lakes : land.keptLakes(lakes)],
  ])
    for (const [i, line] of all.entries()) add(color, `${letter}${i}`, line);
  if (!isGenerated)
    for (const survey of land.SURVEYS) {
      for (const { line } of survey.rivers) add("#4bf", "", line);
      for (const { rings } of survey.lakes)
        for (const line of rings) add("#0ff", "", line);
      for (const line of survey.trails) add("#fc6", "", line);
      for (const line of survey.banks) add("#6f6", "", line);
      for (const line of survey.crests)
        add(
          "#fa0",
          "",
          line.filter((_, i) => i % 3 < 2),
        );
    }
  return lines;
}

/** Regions with a border in common, and which survey it belongs to. */
export function neighboursOf(land, regionId) {
  const ids = Object.keys(land.REGION_SHAPES);
  const found = new Map();
  const add = (a, b, owner) => {
    if (a !== regionId && b !== regionId) return;
    const other = a === regionId ? b : a;
    if (other && other !== "sea") found.set(other, owner);
  };
  for (const [a, b] of land.LINES) add(ids[a], ids[b], undefined);
  for (const { region, borders, replaces } of land.SURVEYS) {
    for (const [a, b] of replaces.borders) {
      const other = a === regionId ? b : b === regionId ? a : undefined;
      if (other) found.delete(other);
    }
    for (const { between } of borders) add(...between, region);
  }
  return [...found].map(([id, owner]) => ({
    id,
    owner,
    isSurveyed: land.SURVEYS.some(({ region }) => region === id),
  }));
}

const inside = (land, regionId, [x, y]) =>
  land.isInside({ x, y }, regionOf(land, regionId).rings);

/** What the generator guessed here, to be listed in `replaces`, and its roads over the border. */
export function guessedIn(land, regionId) {
  const isIn = (at) => inside(land, regionId, at);
  const read = (packed) => packed.map(land.readLine);
  const kept = land.surveyedRoads(read(land.ROADS));
  const drawn = new Set(land.SURVEYS.flatMap(({ roads }) => roads));
  const roads = kept.filter((line) => !drawn.has(line));
  return {
    roads: roads
      .filter((line) => ends(line).every(isIn))
      .map((line) => ends(line)[0].map(round)),
    leaving: roads
      .filter((line) => ends(line).some(isIn) && !ends(line).every(isIn))
      .map((line) => {
        const [first, last] = ends(line);
        return isIn(first) ? [first, last] : [last, first];
      }),
    rivers: land
      .keptRivers(read(land.RIVERS))
      .map((line) => ends(line)[0])
      .filter(isIn)
      .map((at) => at.map(round)),
    lakes: land
      .keptLakes(read(land.LAKES))
      .map((line) => ends(line)[0])
      .filter(isIn)
      .map((at) => at.map(round)),
  };
}

/** A survey that draws nothing yet, with all that can be known before reading the chart. */
export function scaffold(land, regionId, chart, name) {
  const { frameId, origin } = originOf(land, regionId, chart);
  const px = (x, y) => inPixels(origin, x, y);
  const { roads, leaving, rivers, lakes } = guessedIn(land, regionId);
  const places = land.MAP_PLACES.filter(
    ({ region }) => region?.id === regionId,
  );
  const list = (points) =>
    points.map((at) => `\n      [${at.join(", ")}],`).join("");
  const comment = (lines) => lines.map((line) => `\n  // ${line}`).join("");
  return `import type { SurveyChart } from "../survey";

/** ${name}, read off ${chart.source}. Format: SurveyChart. */
const ${regionId.replace(/_(\w)/g, (_, c) => c.toUpperCase())}: SurveyChart = {
  region: "${regionId}",
  chart: {
    frame: "${frameId}",
    west: ${chart.west},
    north: ${chart.north},
    east: ${chart.east},
    south: ${chart.south},
    width: ${chart.width},
    height: ${chart.height},
  },${comment(
    places.length
      ? [
          "Already on the map; correct them in worldMapData.ts, do not list them again:",
          ...places.map(({ id, x, y }) => `${id} at ${px(x, y)}`),
        ]
      : [],
  )}
  places: [],
  labels: {},
  replaces: {
    junctions: [],
    // All the generator guessed within the region. Empty a list to keep its guess while you read.
    roads: [${list(roads)}
    ],
    rivers: [${list(rivers)}
    ],
    borders: [],
    lakes: [${list(lakes)}
    ],
  },
  borders: [],
  rivers: [],${comment(
    leaving.map(
      ([from, to]) =>
        `A road of the generator leaves the region: from ${px(...from)} to ${px(...to)}, in map units [${to.map(round).join(", ")}]`,
    ),
  )}
  roads: [],
  trails: [],
  crests: [],
  banks: [],
  marks: {},
  fields: [],
  fences: [],
  woods: [],
};
export default ${regionId.replace(/_(\w)/g, (_, c) => c.toUpperCase())};
`;
}

/** Marks as boxes of ink around their foot, roughly. */
const INK = {
  cathedral: [1.6, 3],
  abbey: [2, 3],
  keep: [2.7, 5],
  spire: [0.9, 4],
  garrison: [1.8, 2],
  gate: [1.4, 2],
  tower: [0.6, 2.4],
};
const SMALL = new Set(["cross", "stone", "menhir", "stump", "logs", "tent"]);

/** What tests do not know: loose ends of roads and rivers, names on things, roads through lakes. In chart pixels. */
export function troublesOf(land, regionId, chart) {
  const survey = land.SURVEYS.find(({ region }) => region === regionId);
  if (!survey)
    throw new Error(
      `surveys/${regionId}.ts is not there. Run \`start\` first.`,
    );
  const { origin } = originOf(land, regionId, chart);
  const px = (x, y) => inPixels(origin, x, y);
  const found = [];
  const say = (what, x, y, note = "") =>
    found.push(`${what} at ${px(x, y)}${note && `: ${note}`}`);

  const roads = land.surveyedRoads(land.ROADS.map(land.readLine));
  const trails = land.SURVEYS.flatMap(({ trails }) => trails);
  const ways = [...roads, ...trails];
  const own = new Set(survey.roads);
  const settled = [...survey.marks, ...land.MAP_PLACES];
  const border = regionOf(land, regionId).rings;
  const toBorder = ([x, y]) =>
    Math.min(...border.map((ring) => land.reach(ring, x, y).d));
  for (const line of roads)
    for (const [x, y] of ends(line)) {
      const isOwn = own.has(line);
      if (!isOwn && toBorder([x, y]) > 3) continue;
      const gap = Math.min(
        ...ways
          .filter((other) => other !== line)
          .map((other) => land.reach(other, x, y).d),
      );
      if (gap < 0.3) continue;
      const isAtPlace = settled.some(
        (at) => Math.hypot(at.x - x, at.y - y) < 2.2,
      );
      if (isAtPlace) continue;
      say(
        isOwn
          ? "Road ends in the open"
          : "A neighbour's road stops at our border",
        x,
        y,
        `the next way is ${round(gap)} map units off`,
      );
    }
  const waters = [
    ...land.SURVEYS.flatMap(({ lakes }) => lakes.map(({ rings }) => rings[0])),
    ...land.keptLakes(land.LAKES.map(land.readLine)),
    ...land.COAST,
  ];
  const streams = [
    ...land.SURVEYS.flatMap(({ rivers }) => rivers.map(({ line }) => line)),
    ...land.keptRivers(land.RIVERS.map(land.readLine)),
  ];
  for (const { line, isCity } of survey.rivers) {
    if (isCity) continue;
    const [x, y] = ends(line)[1];
    const all = [...waters, ...streams.filter((other) => other !== line)];
    const isInLake = waters.some((ring) => land.isInside({ x, y }, [ring]));
    if (!isInLake && Math.min(...all.map((w) => land.reach(w, x, y).d)) > 1)
      say("River ends on dry land", x, y);
  }
  for (const line of survey.roads)
    for (let i = 0; i < line.length; i += 2) {
      const at = { x: line[i], y: line[i + 1] };
      const isWet = survey.lakes.some(
        ({ rings, isCity }) => !isCity && land.isInside(at, rings),
      );
      const isOnDeck = survey.decks.some(
        ({ x, y, length }) => Math.hypot(x - at.x, y - at.y) < length / 2 + 0.3,
      );
      if (!isWet || isOnDeck) continue;
      say("Road through a lake without a deck", at.x, at.y);
      break;
    }

  // Names as printed when the region opens, on a laptop and the GM's screen. On a phone they always cover
  // something until one comes closer: look at the picture instead.
  const named = new Map();
  for (const frame of [
    { width: 1400, height: 900 },
    { width: 1920, height: 950 },
  ])
    for (const label of land.layOut(frame, (text) => text.length * 0.5)) {
      if (label.spot?.region?.id !== regionId || label.sign) continue;
      const k = Math.max(label.from, land.steps(frame).near);
      const { name } = land.boxesOf(label, k, (text) => text.length * 0.5);
      const box = {
        left: name.left / k,
        right: name.right / k,
        top: name.top / k,
        bottom: name.bottom / k,
      };
      for (const { kind, x, y } of survey.marks) {
        if (SMALL.has(kind)) continue;
        const [half, tall] = INK[kind] ?? [0.7, 1.3];
        const across =
          Math.min(box.right, x + half) - Math.max(box.left, x - half);
        const along =
          Math.min(box.bottom, y + 0.5) - Math.max(box.top, y + 0.5 - tall);
        if (across > half * 0.6 && along > tall * 0.3)
          named.set(`${label.text}: ${kind}`, [
            `Name “${label.text}” lies on a ${kind}`,
            x,
            y,
          ]);
      }
    }
  for (const args of named.values()) say(...args);
  return found;
}

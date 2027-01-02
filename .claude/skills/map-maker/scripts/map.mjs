/**
 * Why: the eyes of the map-maker skill. Fetches the game's chart of a zone, puts a pixel grid on it to read points
 * from, draws our data over it, and photographs the map at every step of detail, next to the chart.
 * Use in: drawing a region (SKILL.md says when to run what). Needs the dev server for everything but `chart`.
 * Keep out: anything the app or its tests need. Output goes to tmp/map-maker/<region>, which git ignores.
 *
 *   node .claude/skills/map-maker/scripts/map.mjs chart <region> "<English zone name>"
 *   node .claude/skills/map-maker/scripts/map.mjs grid <region> [x,y,w,h]
 *   node .claude/skills/map-maker/scripts/map.mjs lines <region> [x,y,w,h] [--generated]
 *   node .claude/skills/map-maker/scripts/map.mjs shots <region> [x,y,w,h]
 *   node .claude/skills/map-maker/scripts/map.mjs compare <region> [x,y,w,h]
 *
 * Boxes are in pixels of the chart, like everything in a survey. --url=http://localhost:5173 picks the server.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../../../", import.meta.url));
const flags = process.argv.filter((arg) => arg.startsWith("--"));
const [command, region, extra] = process.argv
  .slice(2)
  .filter((arg) => !arg.startsWith("--"));
const url =
  flags.find((flag) => flag.startsWith("--url="))?.slice(6) ??
  "http://localhost:5173";
const COMMANDS = { chart, grid, lines, shots, compare };
if (!COMMANDS[command] || !region) {
  console.error("map.mjs chart|grid|lines|shots|compare <region> …");
  process.exit(1);
}
const OUT = `${ROOT}tmp/map-maker/${region}/`;
mkdirSync(OUT, { recursive: true });

// ---------- The source ----------
async function chart() {
  const table = async (name) => {
    const reply = await fetch(`https://wago.tools/db2/${name}/csv`);
    if (!reply.ok) throw new Error(`${name}: ${reply.status}`);
    const [head, ...rows] = (await reply.text()).trim().split("\n").map(cells);
    return rows.map((row) =>
      Object.fromEntries(head.map((key, i) => [key, row[i]])),
    );
  };
  const [maps, assignments] = await Promise.all([
    table("UiMap"),
    table("UiMapAssignment"),
  ]);
  // Type 3 is a zone, system 0 the ordinary world map. Phases and other versions have the same name: the first is it.
  const map = maps.find(
    (row) => row.Name_lang === extra && row.Type === "3" && row.System === "0",
  );
  if (!map) throw new Error(`No zone is called "${extra}".`);
  const corners = assignments.find(
    (row) =>
      row.UiMapID === map.ID &&
      +row.AreaID > 0 &&
      +row.UiMin_0 === 0 &&
      +row.UiMax_0 === 1 &&
      +row.UiMin_1 === 0 &&
      +row.UiMax_1 === 1,
  );
  if (!corners) throw new Error(`No chart corners for UiMap ${map.ID}.`);
  const source = `https://wow.zamimg.com/images/wow/maps/enus/original/${corners.AreaID}.jpg`;
  const picture = await fetch(source);
  if (!picture.ok) throw new Error(`${source}: ${picture.status}`);
  const bytes = Buffer.from(await picture.arrayBuffer());
  writeFileSync(`${OUT}chart.jpg`, bytes);
  const edge = (key) => Math.round(+corners[key] * 100) / 100;
  const data = {
    source,
    west: edge("Region_4"),
    north: edge("Region_3"),
    east: edge("Region_1"),
    south: edge("Region_0"),
    ...sizeOf(bytes),
  };
  writeFileSync(`${OUT}chart.json`, JSON.stringify(data, null, 2));
  console.log(data, `\n${OUT}chart.jpg`);
}
/** One line of CSV, with quoted cells. */
function cells(line) {
  return [
    ...line.trimEnd().matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g),
  ].map(([, quoted, plain]) => quoted?.replaceAll('""', '"') ?? plain);
}
/** Of a JPEG, from its frame header. */
function sizeOf(bytes) {
  for (let i = 2; i < bytes.length; i += 2 + bytes.readUInt16BE(i + 2)) {
    const marker = bytes[i + 1];
    if (
      marker >= 0xc0 &&
      marker <= 0xcf &&
      ![0xc4, 0xc8, 0xcc].includes(marker)
    )
      return {
        width: bytes.readUInt16BE(i + 7),
        height: bytes.readUInt16BE(i + 5),
      };
  }
  throw new Error("Not a JPEG.");
}

// ---------- In the browser ----------
/** Each job gets a page of its own; three at a time, since painting the map keeps a processor busy. */
async function withPages(jobs) {
  const require = createRequire(`${ROOT}apps/web/package.json`);
  const { chromium } = require("@playwright/test");
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH ?? "/usr/bin/chromium",
  });
  try {
    const queue = [...jobs];
    await Promise.all(
      [1, 2, 3].map(async () => {
        for (let job = queue.shift(); job; job = queue.shift()) {
          const page = await browser.newPage({
            viewport: { width: 1400, height: 900 },
          });
          page.on("pageerror", (error) =>
            console.error("page:", error.message),
          );
          await job(page);
          await page.close();
        }
      }),
    );
  } finally {
    await browser.close();
  }
}
const withPage = (job) => withPages([job]);
const save = (name, dataUrl) => {
  writeFileSync(OUT + name, Buffer.from(dataUrl.split(",")[1], "base64"));
  console.log(OUT + name);
};
const known = () => JSON.parse(readFileSync(`${OUT}chart.json`, "utf8"));
const picture = () =>
  `data:image/jpeg;base64,${readFileSync(`${OUT}chart.jpg`).toString("base64")}`;
/** What was asked for, or the whole chart in six overlapping parts. */
function parts({ width, height }) {
  if (extra) {
    const [x, y, w, h] = extra.split(",").map(Number);
    return [{ name: extra.replaceAll(",", "-"), x, y, w, h }];
  }
  const [w, h] = [Math.round(width * 0.38), Math.round(height * 0.55)];
  return ["n", "s"].flatMap((row) =>
    ["w", "", "e"].map((column, i) => ({
      name: row + column,
      x: Math.round(((width - w) * i) / 2),
      y: row === "n" ? 0 : height - h,
      w,
      h,
    })),
  );
}
/** Draws part of the chart, enlarged; `lines` are in pixels of the chart. */
function sheet(page, part, { lines = [], isGridded }) {
  return page.evaluate(
    async ({ picture, part, lines, isGridded }) => {
      const image = new Image();
      image.src = picture;
      await image.decode();
      const { x, y, w, h } = part;
      const scale = Math.min(6, 1300 / w, 1300 / h);
      const canvas = document.createElement("canvas");
      canvas.width = w * scale;
      canvas.height = h * scale;
      const c = canvas.getContext("2d");
      c.scale(scale, scale);
      c.translate(-x, -y);
      c.imageSmoothingQuality = "high";
      c.drawImage(image, 0, 0);
      const write = (text, tx, ty, color) => {
        c.font = `${12 / scale}px sans-serif`;
        c.lineWidth = 3 / scale;
        c.strokeStyle = "#000";
        c.strokeText(text, tx, ty);
        c.fillStyle = color;
        c.fillText(text, tx, ty);
      };
      if (isGridded) {
        const step = w > 250 ? 20 : 10;
        for (const axis of [0, 1]) {
          const [from, size] = axis ? [y, h] : [x, w];
          for (
            let at = Math.ceil(from / step) * step;
            at < from + size;
            at += step
          ) {
            c.globalAlpha = at % 100 ? 0.3 : 0.75;
            c.strokeStyle = "#fff";
            c.lineWidth = 1 / scale;
            c.beginPath();
            if (axis) c.moveTo(x, at), c.lineTo(x + w, at);
            else c.moveTo(at, y), c.lineTo(at, y + h);
            c.stroke();
            c.globalAlpha = 1;
            if (axis) write(at, x + 2 / scale, at - 2 / scale, "#ff0");
            else write(at, at + 2 / scale, y + 12 / scale, "#ff0");
          }
        }
      }
      for (const { color, points, name } of lines) {
        c.strokeStyle = color;
        c.lineWidth = 2 / scale;
        c.beginPath();
        for (let i = 0; i < points.length; i += 2)
          c.lineTo(points[i], points[i + 1]);
        c.stroke();
        const inside = [];
        for (let i = 0; i < points.length; i += 2)
          if (
            points[i] > x &&
            points[i] < x + w &&
            points[i + 1] > y &&
            points[i + 1] < y + h
          )
            inside.push(i);
        const at = inside[inside.length >> 1];
        if (name && at !== undefined)
          write(name, points[at], points[at + 1], color);
      }
      return canvas.toDataURL("image/png");
    },
    { picture: picture(), part, lines, isGridded },
  );
}

async function grid() {
  await withPage(async (page) => {
    for (const part of parts(known()))
      save(
        `grid-${part.name}.png`,
        await sheet(page, part, { isGridded: true }),
      );
  });
}

/** How map units and pixels of the chart relate, and the lines of the map in those pixels. */
function readMap(page, isGenerated) {
  return page.evaluate(
    async ({ region, chart, isGenerated }) => {
      const load = (name) => import(`/src/wiki/map/${name}.ts`);
      const [map, shapes, { SURVEYS, surveyedRoads, keptRivers, keptLakes }] =
        await Promise.all(["worldMap", "worldMapShapes", "survey"].map(load));
      const inside = map.MAP_PLACES.find(
        (place) => place.region?.id === region,
      );
      if (!inside)
        throw new Error(
          `No place lies in "${region}": check its id in worldMapData.`,
        );
      const frameId = inside.at[0];
      const frame = shapes.FRAMES[frameId];
      const origin = {
        x: frame.left - chart.west * frame.scale,
        y: frame.top - chart.north * frame.scale,
        sx: ((chart.west - chart.east) * frame.scale) / chart.width,
        sy: ((chart.north - chart.south) * frame.scale) / chart.height,
      };
      const lines = [];
      const add = (color, kind, line, note = "") => {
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
        const end = (i) =>
          `${(+line.at(i)).toFixed(1)}, ${(+line.at(i + 1)).toFixed(1)}`;
        lines.push({
          color,
          points,
          name: kind,
          note: `${kind} ${note} [${end(0)}] … [${end(-2)}]`,
        });
      };
      const ids = Object.keys(shapes.REGION_SHAPES);
      const read = (packed) => packed.map(map.readLine);
      if (isGenerated)
        shapes.LINES.forEach(([a, b, line], i) =>
          add(
            "#f44",
            `b${i}`,
            map.readLine(line),
            `${ids[a] ?? "sea"}|${ids[b]}`,
          ),
        );
      else {
        for (const [i, line] of map.BORDERS.entries())
          add("#f44", `b${i}`, line);
        for (const [i, line] of map.COAST.entries()) add("#f8f", `c${i}`, line);
      }
      const rivers = read(shapes.RIVERS);
      const roads = read(shapes.ROADS);
      (isGenerated ? rivers : keptRivers(rivers)).forEach((line, i) =>
        add("#4bf", `r${i}`, line),
      );
      (isGenerated ? roads : surveyedRoads(roads)).forEach((line, i) =>
        add("#fff", `d${i}`, line),
      );
      const lakes = read(shapes.LAKES);
      (isGenerated ? lakes : keptLakes(lakes)).forEach((line, i) =>
        add("#0ff", `l${i}`, line),
      );
      if (!isGenerated)
        for (const survey of SURVEYS) {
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
      const { box } = map.MAP_REGIONS.find(({ id }) => id === region);
      return { frameId, origin, lines, box };
    },
    { region, chart: known(), isGenerated },
  );
}

async function lines() {
  const isGenerated = flags.includes("--generated");
  await withPage(async (page) => {
    await page.goto(`${url}/wiki/mapa`);
    const { frameId, lines } = await readMap(page, isGenerated);
    console.log(
      `frame: "${frameId}". Ends in map units, as \`replaces\` wants them:`,
    );
    for (const { name, note } of lines) if (name) console.log(note);
    for (const part of parts(known()))
      save(
        `lines-${isGenerated ? "generated-" : ""}${part.name}.png`,
        await sheet(page, part, { lines, isGridded: true }),
      );
  });
}

// ---------- What it looks like ----------
async function rest(page) {
  await page.waitForTimeout(250);
  const canvas = page.locator("section > canvas[data-view]").first();
  await canvas.waitFor({ timeout: 30_000 });
  const [x, y, k] = (await canvas.getAttribute("data-view"))
    .split(" ")
    .map(Number);
  return { x, y, k };
}
/** With the wheel over the spot, like a person: the page needs no hook for this. */
async function zoomTo(page, { x, y, k: wanted }) {
  const { CLOSEST } = await page.evaluate(() =>
    import("/src/wiki/map/camera.ts").then(({ CLOSEST }) => ({ CLOSEST })),
  );
  const k = Math.min(CLOSEST, wanted);
  const frame = await page.locator("section > canvas").first().boundingBox();
  let before;
  for (let turn = 0; turn < 60; turn++) {
    const view = await rest(page);
    // At the edge of the world the map stays where it is.
    const isStuck =
      before && Math.hypot(view.x - before.x, view.y - before.y) * view.k < 1;
    const at = [
      (x - view.x) * view.k + frame.width / 2,
      (y - view.y) * view.k + frame.height / 2,
    ];
    const isClose = Math.abs(Math.log(k / view.k)) < 0.06;
    const isCentred =
      Math.hypot(at[0] - frame.width / 2, at[1] - frame.height / 2) < 12;
    if (isClose && (isCentred || isStuck)) return view;
    before = isClose ? view : undefined;
    if (isClose) {
      // Drag the spot to the middle, in steps that stay on the page.
      const by = [frame.width / 2 - at[0], frame.height / 2 - at[1]];
      const share = Math.min(
        1,
        300 / Math.max(Math.abs(by[0]), Math.abs(by[1])),
      );
      const from = [frame.x + frame.width / 2, frame.y + frame.height / 2];
      await page.mouse.move(...from);
      await page.mouse.down();
      await page.mouse.move(from[0] + by[0] * share, from[1] + by[1] * share, {
        steps: 6,
      });
      await page.waitForTimeout(120);
      await page.mouse.up();
      continue;
    }
    const inside = (v, size) => Math.min(size * 0.8, Math.max(size * 0.2, v));
    await page.mouse.move(
      frame.x + inside(at[0], frame.width),
      frame.y + inside(at[1], frame.height),
    );
    await page.mouse.wheel(
      0,
      Math.max(-240, Math.min(240, -400 * Math.log(k / view.k))),
    );
  }
  const view = await rest(page);
  console.warn("Stopped short of", { x, y, k }, "at", view);
  return view;
}

async function shots() {
  if (extra) return closeUp();
  /** Name, screen, and how much closer than the whole region; none is the whole world. */
  const views = [
    ["1-world", 1400, 900],
    ["2-continent", 1400, 900, 0.14],
    ["3-neighbours", 1400, 900, 0.4],
    ["4-region", 1400, 900, 1],
    ["5-close", 1400, 900, 1.8],
    ["gm", 1920, 950, 1],
    ["phone", 400, 850, 1],
  ];
  await withPages(
    views.map(([name, width, height, closer]) => async (page) => {
      await page.setViewportSize({ width, height });
      await page.goto(`${url}/wiki/mapa${closer ? `?miejsce=${region}` : ""}`);
      let view = await rest(page);
      if (closer && closer !== 1)
        view = await zoomTo(page, { ...view, k: view.k * closer });
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${OUT}shot-${name}.png` });
      console.log(`${OUT}shot-${name}.png`, `k ${view.k.toFixed(2)}`);
    }),
  );
}

/** One part of the region, as large as the screen shows it. */
async function closeUp() {
  const [part] = parts(known());
  await withPage(async (page) => {
    await page.goto(`${url}/wiki/mapa?miejsce=${region}`);
    await rest(page);
    const { origin } = await readMap(page, false);
    const view = await zoomTo(page, {
      x: origin.x + (part.x + part.w / 2) * origin.sx,
      y: origin.y + (part.y + part.h / 2) * origin.sy,
      k: Math.min(1400 / (part.w * origin.sx), 900 / (part.h * origin.sy)),
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}shot-${part.name}.png` });
    console.log(`${OUT}shot-${part.name}.png`, `k ${view.k.toFixed(2)}`);
  });
}

/** The chart on the left, the same land on our map on the right. */
async function compare() {
  await withPages(
    parts(known()).map((part) => async (page) => {
      await page.goto(`${url}/wiki/mapa?miejsce=${region}`);
      await rest(page);
      const { origin } = await readMap(page, false);
      const k =
        Math.min(1400 / (part.w * origin.sx), 900 / (part.h * origin.sy)) *
        0.94;
      const view = await zoomTo(page, {
        x: origin.x + (part.x + part.w / 2) * origin.sx,
        y: origin.y + (part.y + part.h / 2) * origin.sy,
        k,
      });
      await page.waitForTimeout(500);
      const left = await sheet(page, part, {});
      const both = await page.evaluate(
        async ({ left, part, view, origin }) => {
          const image = new Image();
          image.src = left;
          await image.decode();
          const map = document.querySelector("section > canvas");
          const density = map.width / map.clientWidth;
          const at = (v, o, s, middle, half) =>
            ((o + v * s - middle) * view.k + half) * density;
          const x = at(
            part.x,
            origin.x,
            origin.sx,
            view.x,
            map.clientWidth / 2,
          );
          const y = at(
            part.y,
            origin.y,
            origin.sy,
            view.y,
            map.clientHeight / 2,
          );
          const w = part.w * origin.sx * view.k * density;
          const h = part.h * origin.sy * view.k * density;
          const canvas = document.createElement("canvas");
          const [width, height] = [900, (900 * part.h) / part.w];
          canvas.width = width * 2 + 12;
          canvas.height = height;
          const c = canvas.getContext("2d");
          c.imageSmoothingQuality = "high";
          c.drawImage(image, 0, 0, width, height);
          c.drawImage(map, x, y, w, h, width + 12, 0, width, height);
          return canvas.toDataURL("image/png");
        },
        { left, part, view, origin },
      );
      save(`compare-${part.name}.png`, both);
    }),
  );
}

await COMMANDS[command]();

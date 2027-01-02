/**
 * Why: the hands and eyes of the map-maker skill. Starts a region's file from what is known, puts a pixel grid on the
 * game's chart to read points from, checks the joints with the neighbours, photographs the map next to the chart and
 * makes the pictures of a PR. Starts its own dev server, so there is none to start or to kill.
 * Use in: drawing a region (SKILL.md says when to run what).
 * Keep out: anything the app or its tests need. What the map knows is in land.mjs, GitHub in board.mjs. Output goes to
 * tmp/map-maker/<region>, which git ignores.
 *
 *   map.mjs start <region> "<English zone name>"   chart, guessed lines, neighbours, surveys/<region>.ts, pictures from before
 *   map.mjs before <region>                        the pictures `review` compares with, taken anew
 *   map.mjs chart <region> "<English zone name>"   only the chart (also of a city)
 *   map.mjs grid <region> [x,y,w,h …]              the chart under a pixel grid: the whole, or parts close up
 *   map.mjs lines <region> [x,y,w,h …] [--generated]
 *   map.mjs check <region>                         joints, names and tests; no pictures
 *   map.mjs review <region>                        one sheet with every step of detail, and what changed next door
 *   map.mjs compare <region> [x,y,w,h …]           chart and map side by side
 *   map.mjs shots <region> [x,y,w,h …]             single full-size pictures
 *   map.mjs zooms <place> [k …] [--phone]          one place cut out at several closenesses, in and out again
 *   map.mjs media <region> [x,y,w,h]               WebP and WebM for the PR
 *   map.mjs status                                 who else works on the map
 *   map.mjs issue <region> start|pr|merged [link] [--write]
 *
 * Boxes are in pixels of the chart, like everything in a survey. --url=http://localhost:5173 uses a server that runs.
 */
import { execFileSync, spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { othersAtWork, updateIssue } from "./board.mjs";
import {
  guessedIn,
  linesOn,
  neighboursOf,
  originOf,
  readLand,
  scaffold,
  troublesOf,
} from "./land.mjs";

const ROOT = fileURLToPath(new URL("../../../../", import.meta.url));
const WEB = `${ROOT}apps/web/`;
const flags = process.argv.filter((arg) => arg.startsWith("--"));
const [command, region, ...extras] = process.argv
  .slice(2)
  .filter((arg) => !arg.startsWith("--"));
const extra = extras[0];
const given = flags.find((flag) => flag.startsWith("--url="))?.slice(6);
const COMMANDS = {
  start,
  before: again,
  chart,
  grid,
  lines,
  check,
  review,
  compare,
  shots,
  zooms,
  media,
  status,
  issue,
};
if (!COMMANDS[command] || (!region && command !== "status")) {
  console.error(
    `map.mjs ${Object.keys(COMMANDS).join("|")} <region> …  (see the top of the file)`,
  );
  process.exit(1);
}
const outOf = (id) => `${ROOT}tmp/map-maker/${id}/`;
const OUT = outOf(region);
if (region) mkdirSync(OUT, { recursive: true });
/** Downloads are the same in every worktree. */
const CACHE = `${process.env.XDG_CACHE_HOME ?? `${homedir()}/.cache`}/wrpg-map-maker/`;
const DAY = 86_400_000;
async function cached(name, url, days) {
  const path = CACHE + name;
  if (existsSync(path) && Date.now() - statSync(path).mtimeMs < days * DAY)
    return readFileSync(path);
  const reply = await fetch(url);
  if (!reply.ok) throw new Error(`${url}: ${reply.status}`);
  const bytes = Buffer.from(await reply.arrayBuffer());
  mkdirSync(CACHE, { recursive: true });
  writeFileSync(path, bytes);
  return bytes;
}

// ---------- The app, from its own sources ----------
let serving;
/** One Vite for everything: it hands modules to this script and pages to the browser, and ends with it. */
function app() {
  serving ??= (async () => {
    const require = createRequire(`${WEB}package.json`);
    const { createServer } = await import(
      pathToFileURL(
        require
          .resolve("vite/package.json")
          .replace("package.json", "dist/node/index.js"),
      )
    );
    const server = await createServer({
      root: WEB,
      configFile: `${WEB}vite.config.ts`,
      // Silent: without the API every page would log a failed proxy.
      logLevel: "silent",
      // Any free port: other worktrees have servers too. No reloads while pictures are taken.
      server: { port: 20_000 + (process.pid % 20_000), hmr: false },
    });
    return server;
  })();
  return serving;
}
let served;
/** Where the pages are. */
function site() {
  served ??= (async () => {
    if (given) return given;
    const server = await app();
    await server.listen();
    return server.resolvedUrls.local[0].replace(/\/$/, "");
  })();
  return served;
}
let read;
function land() {
  read ??= app().then((server) =>
    readLand((name) => server.ssrLoadModule(`/src/wiki/map/${name}.ts`)),
  );
  return read;
}

// ---------- The source ----------
async function chart() {
  const table = async (name) => {
    const table = await cached(
      `${name}.csv`,
      `https://wago.tools/db2/${name}/csv`,
      30,
    );
    const [head, ...rows] = table.toString().trim().split("\n").map(cells);
    return rows.map((row) =>
      Object.fromEntries(head.map((key, i) => [key, row[i]])),
    );
  };
  const [maps, assignments] = await Promise.all([
    table("UiMap"),
    table("UiMapAssignment"),
  ]);
  // Type 3 is a zone, system 0 the ordinary world map. Phases and other versions have the same name: the first is it.
  const plain = (text) => text.replaceAll("’", "'").toLowerCase();
  if (!extra) throw new Error("Give the game's English name of the zone too.");
  const map = maps.find(
    (row) =>
      plain(row.Name_lang) === plain(extra) &&
      row.Type === "3" &&
      row.System === "0",
  );
  if (!map) {
    const close = maps.filter(
      (row) =>
        row.Type === "3" &&
        plain(extra)
          .split(" ")
          .some((word) => plain(row.Name_lang).includes(word)),
    );
    throw new Error(
      `No zone is called "${extra}". Close: ${[...new Set(close.map((row) => row.Name_lang))].slice(0, 12).join(", ")}`,
    );
  }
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
  const bytes = await cached(`${corners.AreaID}.jpg`, source, 365);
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
/** Of a region or city that has a file already, the chart needs no name: its file says where it comes from. */
async function chartOfSurvey() {
  if (existsSync(`${OUT}chart.json`) && existsSync(`${OUT}chart.jpg`)) return;
  const name = ["surveys", "surveys/cities"]
    .map((folder) => `${folder}/${region}`)
    .find((path) => existsSync(`${WEB}src/wiki/map/${path}.ts`));
  if (!name) return;
  const source = /https:\S+?\/(\d+)\.jpg/.exec(
    readFileSync(`${WEB}src/wiki/map/${name}.ts`, "utf8"),
  );
  if (!source) return;
  const server = await app();
  const { chart } = (await server.ssrLoadModule(`/src/wiki/map/${name}.ts`))
    .default;
  writeFileSync(
    `${OUT}chart.jpg`,
    await cached(`${source[1]}.jpg`, source[0], 365),
  );
  writeFileSync(
    `${OUT}chart.json`,
    JSON.stringify({ source: source[0], ...chart }, null, 2),
  );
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
/** What was asked for, or the whole chart. Six overlapping close-ups with --parts. */
function parts({ width, height }) {
  if (extras.length)
    return extras.map((box) => {
      const [x, y, w, h] = box.split(",").map(Number);
      if (!(w > 0 && h > 0)) throw new Error(`Not a box x,y,w,h: ${box}`);
      return { name: box.replaceAll(",", "-"), x, y, w, h };
    });
  if (!flags.includes("--parts"))
    return [{ name: "whole", x: 0, y: 0, w: width, h: height }];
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
      const scale = Math.min(6, 1400 / w, 1100 / h);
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
        // Charts are 1000 to 3840 pixels wide: lines about 45 px apart on the picture either way.
        const step = [5, 10, 20, 50, 100, 200].find((n) => n * scale > 30);
        for (const axis of [0, 1]) {
          const [from, size] = axis ? [y, h] : [x, w];
          for (
            let at = Math.ceil(from / step) * step;
            at < from + size;
            at += step
          ) {
            c.globalAlpha = at % (step * 5) ? 0.3 : 0.75;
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

async function lines() {
  const isGenerated = flags.includes("--generated");
  const map = await land();
  const { frameId, origin } = originOf(map, region, known());
  const all = linesOn(map, known(), origin, isGenerated);
  // Long, and wanted only for odd cases: `start` has filled in `replaces`.
  const notes = all.filter(({ name }) => name).map(({ note }) => note);
  writeFileSync(`${OUT}lines.txt`, notes.join("\n"));
  console.log(`frame: "${frameId}". Ends in map units: ${OUT}lines.txt`);
  await withPage(async (page) => {
    for (const part of parts(known()))
      save(
        `lines-${isGenerated ? "generated-" : ""}${part.name}.png`,
        await sheet(page, part, { lines: all, isGridded: true }),
      );
  });
}

// ---------- Before drawing ----------
async function start() {
  await chart();
  const map = await land();
  const file = `${WEB}src/wiki/map/surveys/${region}.ts`;
  if (existsSync(file)) console.log(`\n${file} is there already: left alone.`);
  const neighbours = neighboursOf(map, region);
  const busy = atWork();
  console.log("\nNeighbours, and whose the shared border is:");
  for (const { id, owner, isSurveyed } of neighbours)
    console.log(
      `  ${id}: ${owner ? `${owner} has it, keep that line` : "free, draw it"}${isSurveyed ? "; surveyed, join its roads" : "; generated"}`,
    );
  for (const { who, regions } of busy) {
    const near = regions.filter(
      (id) => id === region || neighbours.some((other) => other.id === id),
    );
    if (near.length)
      console.log(`  STOP: ${who} works on ${near.join(", ")}. Ask first.`);
  }
  // Pictures from before go first: the new file changes the map.
  await before([
    region,
    ...neighbours.filter((n) => n.isSurveyed).map(({ id }) => id),
  ]);
  const { origin } = originOf(map, region, known());
  const guessed = linesOn(map, known(), origin, true);
  await withPage(async (page) => {
    const [part] = [
      { name: "whole", x: 0, y: 0, w: known().width, h: known().height },
    ];
    save(
      "lines-generated-whole.png",
      await sheet(page, part, { lines: guessed, isGridded: true }),
    );
  });
  if (!existsSync(file)) {
    writeFileSync(file, scaffold(map, region, known(), extra));
    spawnSync("pnpm", ["exec", "biome", "format", "--write", file], {
      cwd: ROOT,
    });
    const { roads, rivers, lakes } = guessedIn(map, region);
    console.log(
      `\n${file}\n  corners, frame and replaces filled in: ${roads.length} roads, ${rivers.length} rivers, ${lakes.length} lakes.`,
    );
  }
}
function atWork() {
  try {
    return othersAtWork(ROOT);
  } catch (error) {
    console.warn(
      `Cannot tell who else is at work: ${error.message.split("\n")[0]}`,
    );
    return [];
  }
}
function status() {
  const all = atWork();
  for (const { who, branch, regions, shared } of all)
    console.log(
      `${who} (${branch}): ${[...regions, ...(shared ? [`${shared} shared files`] : [])].join(", ")}`,
    );
  if (!all.length) console.log("Nobody else has the map open.");
}
function issue() {
  const [step, link] = extras;
  if (!["start", "pr", "merged"].includes(step))
    throw new Error(
      "issue <region> start|pr|merged [link to the PR] [--write]",
    );
  updateIssue(ROOT, region, step, link, flags.includes("--write"));
}

/** Without a picture: seconds, and nothing to look at. */
async function check() {
  const map = await land();
  const found = troublesOf(map, region, known());
  console.log(
    found.length
      ? `Look at these, in chart pixels:\n${found.map((line) => `  ${line}`).join("\n")}`
      : "No loose ends, no names on things.",
  );
  const report = `${OUT}tests.json`;
  rmSync(report, { force: true });
  const tests = spawnSync(
    "pnpm",
    [
      "exec",
      "vitest",
      "run",
      "src/wiki/map",
      "--reporter=json",
      `--outputFile=${report}`,
    ],
    { cwd: WEB, encoding: "utf8", maxBuffer: 1e8 },
  );
  if (!existsSync(report))
    throw new Error(`The tests did not run:\n${tests.stderr}`);
  const result = JSON.parse(readFileSync(report, "utf8"));
  console.log(
    `Tests: ${result.numPassedTests} passed, ${result.numFailedTests} failed.`,
  );
  for (const { message, assertionResults } of result.testResults) {
    if (message) console.log(message.split("\n").slice(0, 12).join("\n"));
    for (const { status, title, failureMessages } of assertionResults)
      if (status === "failed")
        console.log(
          `  ${title}\n${failureMessages.join("\n").split("\n").slice(0, 24).join("\n")}`,
        );
  }
  if (!result.success) process.exitCode = 1;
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
  const k = Math.min(24, wanted);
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

/** Name, screen, and how much closer than the whole region; none is the whole world. */
const VIEWS = [
  ["1-world", 1400, 900],
  ["2-continent", 1400, 900, 0.14],
  ["3-neighbours", 1400, 900, 0.4],
  ["4-region", 1400, 900, 1],
  ["5-close", 1400, 900, 1.8],
  ["gm", 1920, 950, 1],
  ["phone", 400, 850, 1],
];
const shoot =
  ([name, width, height, closer], id = region, folder = OUT) =>
  async (page) => {
    await page.setViewportSize({ width, height });
    await page.goto(
      `${await site()}/wiki/mapa${closer ? `?miejsce=${id}` : ""}`,
    );
    let view = await rest(page);
    if (closer && closer !== 1)
      view = await zoomTo(page, { ...view, k: view.k * closer });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${folder}shot-${name}.png` });
  };
async function shots() {
  if (extra) return closeUp();
  await withPages(VIEWS.map((view) => shoot(view)));
  for (const [name] of VIEWS) console.log(`${OUT}shot-${name}.png`);
}
async function again() {
  rmSync(`${OUT}before/`, { recursive: true, force: true });
  const next = neighboursOf(await land(), region);
  await before([
    region,
    ...next.filter(({ isSurveyed }) => isSurveyed).map(({ id }) => id),
  ]);
}
/** How the region and its surveyed neighbours look now, for `review` to compare with. Kept once taken. */
async function before(ids) {
  mkdirSync(`${OUT}before/`, { recursive: true });
  const missing = ids.filter(
    (id) => !existsSync(`${OUT}before/shot-${id}.png`),
  );
  await withPages(
    missing.map((id) => shoot([id, 1400, 900, 1], id, `${OUT}before/`)),
  );
  console.log(
    `\nFrom before, for \`review\`: ${ids.join(", ")} in ${OUT}before/`,
  );
}

const dataUrl = (path) =>
  `data:image/png;base64,${readFileSync(path).toString("base64")}`;
/** Pictures side by side in one, each with its name: one look instead of ten. */
function contact(page, pictures, columns, cell) {
  return page.evaluate(
    async ({ pictures, columns, cell }) => {
      const images = await Promise.all(
        pictures.map(async ({ src }) => {
          const image = new Image();
          image.src = src;
          await image.decode();
          return image;
        }),
      );
      const canvas = document.createElement("canvas");
      const rows = Math.ceil(images.length / columns);
      const height = Math.round(cell * 0.64);
      canvas.width = columns * (cell + 6);
      canvas.height = rows * (height + 6);
      const c = canvas.getContext("2d");
      c.imageSmoothingQuality = "high";
      images.forEach((image, i) => {
        const [x, y] = [
          (i % columns) * (cell + 6),
          Math.floor(i / columns) * (height + 6),
        ];
        const scale = Math.min(cell / image.width, height / image.height);
        c.drawImage(image, x, y, image.width * scale, image.height * scale);
        c.font = "bold 15px sans-serif";
        c.lineWidth = 4;
        c.strokeStyle = "#000";
        c.strokeText(pictures[i].name, x + 6, y + height - 8);
        c.fillStyle = "#ff0";
        c.fillText(pictures[i].name, x + 6, y + height - 8);
      });
      return canvas.toDataURL("image/jpeg", 0.88);
    },
    { pictures, columns, cell },
  );
}
/** Share of pixels that differ clearly, and the box around them in shares of the picture. */
function difference(page, a, b) {
  return page.evaluate(
    async (sources) => {
      const [one, two] = await Promise.all(
        sources.map(async (src) => {
          const image = new Image();
          image.src = src;
          await image.decode();
          const canvas = new OffscreenCanvas(700, 450);
          const c = canvas.getContext("2d");
          c.drawImage(image, 0, 0, 700, 450);
          return c.getImageData(0, 0, 700, 450).data;
        }),
      );
      let count = 0;
      const box = [700, 450, 0, 0];
      for (let i = 0; i < one.length; i += 4) {
        const by =
          Math.abs(one[i] - two[i]) +
          Math.abs(one[i + 1] - two[i + 1]) +
          Math.abs(one[i + 2] - two[i + 2]);
        if (by < 60) continue;
        count++;
        const [x, y] = [(i / 4) % 700, Math.floor(i / 4 / 700)];
        box[0] = Math.min(box[0], x);
        box[1] = Math.min(box[1], y);
        box[2] = Math.max(box[2], x);
        box[3] = Math.max(box[3], y);
      }
      return { share: (count * 4) / one.length, box: box.map((v) => v * 2) };
    },
    [a, b],
  );
}

/** One round of looking: every step of detail in one sheet, and only the neighbours that changed in another. */
async function review() {
  const map = await land();
  const rounds = readdirSync(OUT).filter((name) => /^review-\d+/.test(name));
  const round = rounds.length + 1;
  const next = neighboursOf(map, region)
    .filter(({ isSurveyed }) => isSurveyed)
    .map(({ id }) => id)
    .filter((id) => existsSync(`${OUT}before/shot-${id}.png`));
  const now = `${OUT}now/`;
  mkdirSync(now, { recursive: true });
  const jobs = VIEWS.map((view) => shoot(view));
  jobs.push(...next.map((id) => shoot([id, 1400, 900, 1], id, now)));
  await withPages(jobs);
  await withPage(async (page) => {
    const views = VIEWS.map(([name]) => ({
      name,
      src: dataUrl(`${OUT}shot-${name}.png`),
    }));
    save(`review-${round}.jpg`, await contact(page, views, 4, 480));
    const changed = [];
    for (const id of next) {
      const [was, is] = [`${OUT}before/`, now].map((folder) =>
        dataUrl(`${folder}shot-${id}.png`),
      );
      const { share, box } = await difference(page, was, is);
      const isChanged = share > 0.002;
      console.log(
        `${id}: ${(share * 100).toFixed(1)}% of its picture changed${isChanged ? `, within ${box.join(", ")}` : ""}`,
      );
      if (isChanged)
        changed.push(
          { name: `${id} before`, src: was },
          { name: `${id} now`, src: is },
        );
    }
    if (changed.length)
      save(`neighbours-${round}.jpg`, await contact(page, changed, 2, 800));
    else if (next.length)
      console.log("No neighbour changed: nothing to look at.");
    else console.log("No pictures from before: the neighbours are unchecked.");
  });
  const left = `Round ${round}.`;
  console.log(round < 3 ? `${left} At least ${3 - round} more to go.` : left);
}

/** One place on the way in and out again: what changes with closeness has to change back. */
async function zooms() {
  const isPhone = flags.includes("--phone");
  const steps = extras.length
    ? extras.map(Number)
    : [1.4, 2, 2.3, 3.5, 5.5, 7.5, 12];
  // Out again in two strides: enough to catch a tile that stayed behind.
  const way = [...steps, steps[Math.floor(steps.length / 2)], steps[0]];
  await withPage(async (page) => {
    await page.setViewportSize(
      isPhone ? { width: 400, height: 850 } : { width: 1400, height: 900 },
    );
    await page.goto(`${await site()}/wiki/mapa?miejsce=${region}`);
    const at = await rest(page);
    const pictures = [];
    for (const [i, k] of way.entries()) {
      await zoomTo(page, { ...at, k });
      // Only the place itself: a whole screen made small hides what is wrong with it.
      const png = await page.screenshot({
        clip: isPhone
          ? { x: 0, y: 297, width: 400, height: 256 }
          : { x: 380, y: 245, width: 640, height: 410 },
      });
      const cities = await page
        .locator("section > canvas")
        .first()
        .getAttribute("data-cities");
      pictures.push({
        name: `${i < steps.length ? "in" : "out"} ${k} ${cities}`,
        src: `data:image/png;base64,${png.toString("base64")}`,
      });
    }
    const name = `zooms-${region}${isPhone ? "-phone" : ""}.jpg`;
    save(
      name,
      await contact(page, pictures, 3, isPhone ? 400 : 640),
    );
  });
}

/** For the PR: pictures as WebP and a flight in and back as WebM. */
async function media() {
  const pr = `${OUT}pr/`;
  rmSync(pr, { recursive: true, force: true });
  mkdirSync(pr, { recursive: true });
  const map = await land();
  const name = (map.getSpot(region) ?? { name: region }).name;
  const isPlace = map.getSpot(region)?.type === "place";
  const webp = async (page, file, png) => {
    const url = await page.evaluate(
      async (src) => {
        const image = new Image();
        image.src = src;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        canvas.getContext("2d").drawImage(image, 0, 0);
        return canvas.toDataURL("image/webp", 0.88);
      },
      `data:image/png;base64,${png.toString("base64")}`,
    );
    writeFileSync(pr + file, Buffer.from(url.split(",")[1], "base64"));
  };
  const views = [
    ["region", 1400, 900, 1],
    ["neighbours", 1400, 900, 0.4],
    ["phone", 400, 850, 1],
  ].map(([file, width, height, closer]) => async (page) => {
    await page.setViewportSize({ width, height });
    await page.goto(`${await site()}/wiki/mapa?miejsce=${region}`);
    const view = await rest(page);
    if (closer !== 1) await zoomTo(page, { ...view, k: view.k * closer });
    await webp(page, `${file}.webp`, await page.screenshot());
  });
  const target = extra && !isPlace ? spotOf(map, parts(known())[0]) : undefined;
  if (target)
    views.push(async (page) => {
      await page.goto(`${await site()}/wiki/mapa?miejsce=${region}`);
      await rest(page);
      await zoomTo(page, target);
      await webp(page, "close.webp", await page.screenshot());
    });
  await withPages(views);
  await withPage((page) => film(page, `${pr}flight.webm`, name, target));
  const files = readdirSync(pr);
  const shown = files
    .map((file) =>
      file.endsWith(".webm")
        ? `[Przelot: ${name}](${file})`
        : `![${name}: ${file.replace(".webp", "")}](${file})`,
    )
    .join("\n\n");
  writeFileSync(`${pr}body.md`, `${shown}\n`);
  console.log(
    `${files.map((file) => pr + file).join("\n")}\n\nPut ${pr}body.md under your description, then from ${pr}:\n  gh pr edit <PR> --body-file body.md ${files.map((file) => `--attach ${file}`).join(" ")}`,
  );
}
async function film(page, file, name, target) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${await site()}/wiki/mapa`);
  await rest(page);
  const frames = `${OUT}frames/`;
  rmSync(frames, { recursive: true, force: true });
  mkdirSync(frames);
  const session = await page.context().newCDPSession(page);
  const taken = [];
  session.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
    const path = `${frames}${taken.length}.jpg`;
    writeFileSync(path, Buffer.from(data, "base64"));
    taken.push({ path, at: metadata.timestamp });
    session.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
  });
  await session.send("Page.startScreencast", { format: "jpeg", quality: 92 });
  const search = page.getByRole("combobox", { name: "Szukaj na mapie" });
  await search.fill(name);
  await search.press("Enter");
  await page.waitForTimeout(600);
  const there = await rest(page);
  await page.waitForTimeout(700);
  const glide = async (k, turns) => {
    const { width, height } = page.viewportSize();
    await page.mouse.move(width / 2, height / 2);
    const from = (await rest(page)).k;
    for (let i = 0; i < turns; i++) {
      await page.mouse.wheel(0, (-Math.log(k / from) / 0.0021 / turns) | 0);
      await page.waitForTimeout(70);
    }
    await rest(page);
    await page.waitForTimeout(700);
  };
  if (target) await zoomTo(page, target);
  await glide(target ? target.k : Math.min(24, there.k * 2), 24);
  // Far enough out to see a city give way to its picture.
  await glide(1.5, 44);
  await session.send("Page.stopScreencast");
  const list = taken
    .map(({ path, at }, i) => {
      const length = Math.min(1, (taken[i + 1]?.at ?? at + 0.6) - at);
      return `file '${path}'\nduration ${length.toFixed(4)}`;
    })
    .join("\n");
  writeFileSync(`${frames}list.txt`, list);
  execFileSync(
    "ffmpeg",
    `-y -loglevel error -f concat -safe 0 -i ${frames}list.txt -vf fps=30 -c:v libvpx-vp9 -crf 32 -b:v 0 -row-mt 1 -deadline good -cpu-used 4 -pix_fmt yuv420p`
      .split(" ")
      .concat(file),
  );
  rmSync(frames, { recursive: true });
}
/** A box of the chart, as the middle and closeness that show it. */
function spotOf(map, part, share = 1) {
  const { origin } = originOf(map, region, known());
  return {
    x: origin.x + (part.x + part.w / 2) * origin.sx,
    y: origin.y + (part.y + part.h / 2) * origin.sy,
    k: Math.min(
      24,
      share * Math.min(1400 / (part.w * origin.sx), 900 / (part.h * origin.sy)),
    ),
  };
}

/** Parts of the region, as large as the screen shows them. */
async function closeUp() {
  const map = await land();
  await withPages(
    parts(known()).map((part) => async (page) => {
      await page.goto(`${await site()}/wiki/mapa?miejsce=${region}`);
      await rest(page);
      const view = await zoomTo(page, spotOf(map, part));
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${OUT}shot-${part.name}.png` });
      console.log(`${OUT}shot-${part.name}.png`, `k ${view.k.toFixed(2)}`);
    }),
  );
}

/** The chart on the left, the same land on our map on the right. */
async function compare() {
  const map = await land();
  const { origin } = originOf(map, region, known());
  await withPages(
    parts(known()).map((part) => async (page) => {
      await page.goto(`${await site()}/wiki/mapa?miejsce=${region}`);
      await rest(page);
      const view = await zoomTo(page, spotOf(map, part, 0.94));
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

try {
  const needsChart = ["grid", "lines", "check", "review", "compare", "shots"];
  if (needsChart.includes(command) || (command === "media" && extra))
    await chartOfSurvey();
  await COMMANDS[command]();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await (await serving)?.close();
}

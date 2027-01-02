---
name: map-maker
description: Draw or improve a region of the world map (`/wiki/mapa`) to the standard of Duskwood, from the game's own chart. Use when asked to add, redraw, polish or review a region, zone, city or other piece of the Azeroth map, or to change how the map draws mountains, woods, water, names or levels of detail.
---

# Map maker

Duskwood (`/wiki/mapa?miejsce=duskwood`) is the standard: the owner calls it impeccable and wants every region like it. Las Elwynn (`miejsce=elwynn`) is the example for a coast, lakes and a large city. Vol’dun (`miejsce=voldun`) is the one for a desert, old ruins and a coast shared with two neighbours. Look at the one nearest in kind, and at its chart, before you draw anything.

A region is **data read off the game's chart** in `apps/web/src/wiki/map/surveys/<region>.ts`, drawn by an engine all regions share. Your time goes into reading the chart well and looking at the result, not into code for one region.

## What makes a map great, in this order

When two of these pull apart, the higher one wins.

1. **It is the real place.** Roads, rivers, borders, ranges, valleys and settlements lie where the chart has them, and roads go where they really go. Someone who knows the game finds their way without reading a name. Never guess what you can read.
2. **Each step closer shows its own things, and only those.** World: continents. Then regions, without continents. Then capitals, then towns. Then the land opens, all regions at once: houses, paths, single trees and the names of villages and forts. A step later its farms, caves and lakes. **How close that is depends on what can be read, not on the size of the screen,** or a 4K monitor shows bare land beside a finished city. **From very far a city is a painted picture, up close it is a real map, and the one gives way to the other early,** while both are small. A large picture that suddenly turns into a town is jarring.
3. **It has a soul.** A place looks like itself: Raven Hill is lanes between graves with chapels and a fence, not a house icon with a name. Find the three or four things this region is known for and spend your effort there.
4. **Everything is one drawing.** Ink on parchment: brown outlines, olive woods, ochre ridges. Nothing looks pasted on: no hard edge between a mountain and the ground under it, no bright sticker, no generated picture of terrain. Painted pictures are for capitals and great landmarks only, and give way to a plan where there is one.
5. **The land explains its colours.** Tint follows height, scarps and woods, with ragged edges. No circles, no blobs, no even grid of the same tree or the same field.
6. **Up close there is always something to look at:** trees in clumps with clearings between them, small fields at farms, hatched scarps. Texture alone is not detail.
7. **Nothing lies on anything else.** No tree in a river, farm on a farm, house on a road, name on a mountain. Near peaks hide the ones behind them; nothing is see-through.
8. **Calm.** Names are printed on the map and never move while panning. Nothing jumps on hover, no tooltips, no clicks on towns. A picked region gets a clear border and the rest goes dark.
9. **It stays smooth,** on a wide screen too.

**Shift left:** when something looks wrong, ask whether the next region would have it too. If so, fix the engine for every region, and where it can be checked, add a test to `worldMap.test.ts`. Nudge points by hand only when the reading was wrong.

## Who does what: issue #199

[Issue #199](https://github.com/Angael/warcraft-rpg-card/issues/199) is the one list of what is done, in hand and next. **The thread that draws a region keeps its line there up to date itself**, three times:

| When | Command (`M` is below) |
|---|---|
| Before you read the chart | `M issue voldun start --write` |
| The PR is open | `M issue voldun pr <link> --write` |
| The PR is on `main` | `M issue voldun merged <link> --write` |

- Without `--write` it only shows the change. It reads the issue anew, changes the one line (and the count in the TLDR), and looks whether that held. Never paste back a whole description you read earlier: another thread has written since. Leave other lines, the order and the user's words alone.
- If you don't see the merge yourself, say in your report that the last step is still to be done, and by whom.
- Take the first free region from the top.
- `M status` shows open PRs and worktrees that change the map. Don't take a region that shares a border with one in hand. Never change, rebase or merge somebody else's branch or PR, and don't touch their worktree.

## How to draw a region

`M` is `node .claude/skills/map-maker/scripts/map.mjs`. It starts and stops its own server; several worktrees can use it at once. Pictures go to `tmp/map-maker/<region>/`, which git ignores, downloads to `~/.cache/wrpg-map-maker`. Boxes are `x,y,w,h` in chart pixels, and you can give several.

**Spend little.** The pictures are what costs. Open one sheet instead of ten files, and a full-size picture only of the spot you are working on. Read `duskwood.ts` or the survey nearest in kind as the example, `survey.ts` for the format, and no other engine file until you change it. Don't read old threads or PRs: what they taught is here.

### 1. Start

```sh
M issue voldun start --write
M start voldun "Vol'dun"           # our region id, the game's English zone name
```

`start` gets the chart, says who owns each shared border and who is at work next door, photographs the region and its surveyed neighbours for later, and writes `surveys/voldun.ts` with the corners, the frame and `replaces` filled in. The file is found by itself: there is no list to add it to. In it are also the pixels of places that are on the map already, and where the generator's roads leave the region.

Open `lines-generated-whole.png`: the whole chart with what the generator guessed. Write down for yourself what this region is known for and what its neighbours share with it. Then read points from close up:

```sh
M grid voldun 1900,900,700,500 1200,700,700,500
```

A city or a dungeon may have a chart of its own, with its own corners: `M chart orgrimmar "Orgrimmar"`, under its own id.

The chart is Blizzard's. Read it, link to it, and never commit it or attach it to a PR, `grid`, `lines` and `compare` pictures included.

### 2. Read it, from large to small

Fill in `surveys/<region>.ts`. Read every point off the grid, at 3x or closer; a guess from the whole chart is visibly off. In this order, with `M lines <region>` after the second and the fourth step and `M check <region>` after each:

1. **Coast, lakes, borders and rivers.**
   - A coast is a border with `"sea"` as the first of the two; list all of it, islands too. Where the chart ends before the region does, keep the generator's line and say so. First look at the neighbour's chart (`M chart <neighbour> "<Name>"`): it often shows the missing shore. The generator may even have put sea where the two regions meet.
   - A lake is a shore with `islands`. Drop the generated one in `replaces.lakes`.
   - A border follows the river or the ridge it follows in the game. The same point list for both, where they run together.
   - A line shared with a surveyed neighbour belongs to one survey, and a test says so. Keep the neighbour's line and junctions and leave it out of yours; when your chart shows more of it, move the whole line, never draw it twice.
   - A river has one width all along. Where it widens, put a lake on it.
2. **Roads, then paths.** Every road on the chart, with its forks. Branches start on a point of the road they leave. Roads that leave the region end on a road of the neighbour: take its end from `check`, which gives it in your pixels. When an old road of the neighbour runs on into your region, cut it at the border in its file, and change nothing else there. Bridges draw themselves where a road or path crosses a river, a neighbour's too; over a lake it takes a deck (`decks`). End a path at a house, not in a field.
3. **Crests and banks.** A crest is the middle of a range, with half its width at each point; vary the width, or it looks like a wall. Leave passes open where roads go through. A bank falls to the **right** of the way it is listed: check each one, a flipped bank turns a valley into a hill.
4. **Woods.** Several overlapping patches of different sizes, with clearings. Dense where the chart is dark.
5. **Places, fields, fences, marks.** Every name on the chart. Then compose the ones with a soul from `marks`: lanes, graves, houses around a square. A farm has its house beside the field, not on it. A field may name its crop (`Crop`). All marks are in `Mark`.
   - For dry and ruined land there are `dunes` (long crests, steep side to the right), `flats` (salt and dry river beds), `oases` (green, with palms), `terraces` (stone platforms seen from above), `ruins` (what is left of walls) and `piers` (over the sea, where `decks` are for lakes). Put signs beside a wall, never on it: a test says so.
   - Names and places the chart leaves out have exact positions in the game's tables: flight points in `https://wago.tools/db2/TaxiNodes/csv`, others in `AreaPOI`. A name without a position is left out, not guessed.
6. **`replaces`.** `start` lists all roads, rivers and lakes that lie within the region. Add the ones that cross the border and that you draw anew; `M lines <region> --generated` writes the ends of all of them to `lines.txt`.
7. **A city**, if there is one with a chart of its own: `surveys/cities/<city>.ts`, in the pixels of that chart (`CityChart`), listed in the region's `cities`.
   - `ground` is all the city covers, out to its walls: it is paved and nothing wild grows there. Then quarters, `gardens`, walls, canals, streets and quays; houses and garden trees are packed in by `cities.ts`.
   - Close the walls wherever the chart has them. They are what tells a city from a wood at first sight.
   - Mark the seat of power (`keep`) and two or three great buildings.
   - A city has three steps. You draw the plan; the engine makes the rest of it:
     1. **Picture**, the painted one, from very far only (up to `steps().cities`). It covers the whole city and grows with the land, so coming closer never makes it look smaller. Its name stands where it will stand on the plan.
     2. **Sketch**, from `steps().cities`, while several regions are still in view: ground, water, walls and streets where they are, fewer and larger houses, towers and great buildings (`sketchOf`, `paintCitySketch`), fewest from furthest away.
     3. **Full plan with the names of its quarters**, from `steps().plans`, a little after the land around it opens: every house, cobbles, bridges, ships.
   - When the change looks bad, make it happen from further away or the picture cover more of the city. Don't keep the picture longer.
   - Judge the sketch on its own: at 2.3 and 3.5 one should know the city by its outline, its water and two or three great buildings. If not, the plan lacks a `keep` or great buildings, or its walls are open.
   - Quarters are of the kind `district`, and all of them should have a name at 5.5. Give one that lies at the edge its own place for the name, outside the walls, when it would end up over another quarter.
   - Picture and plan never show together. A capital without a plan keeps its picture at every closeness. A lake that a river of the land runs into is `isOutside`, or the river would end in a meadow. Look with `M zooms <city>` and `M zooms <city> --phone`: go along the sheet picture by picture and ask whether a step between two looks wrong, and whether each name lies on its own quarter.
8. **Names.** The kind of a place decides from when it is named (`STEP_OF` in `labels.ts`), the same in every region: pick the kind that is true, and `district` only for parts of a city. The tests fail when a name comes later than others of its kind, mostly because a neighbour's name is in the way. Then move one of the two. If there is truly no room, add the place to `LATE` in `worldMap.test.ts` with the reason. Never raise a number in `LATEST` for one region.
   Set where a name goes when it would cover something worth seeing: `check` lists names that lie on buildings.

Names are the game's English proper names unless the map or the handbook already has a Polish one. New ids are English snake_case and never change later: they are in shared links.

### 3. When the format is not enough

A region that needs something new gets it as a **new field of `SurveyChart`** or a new mark that any region can use, drawn by the shared painter. No `if (region === …)`. Known gaps, until somebody closes them:

- Rivers don't change width along the way.
- What a generated neighbour does next to a surveyed border is the generator's guess: a road or a river may stop or turn there until that region has its own survey.
- Names of places may lie on water. `check` catches names on buildings, the tests names on names and regions on lakes.

New drawings go to `marks.ts` (single buildings and signs), `surveyPainter.ts` (fields, fences, scarps), `cityPainter.ts` (cities) or `glyphs.ts` (what grows), in the same ink, a few lines each, recognisable at 20 px.

### 4. Look, name what is wrong, fix, look again

```sh
M check voldun                     # seconds, no pictures: loose ends, names on things, all map tests
M review voldun                    # one sheet: every step of detail, the GM's screen, a phone
M compare voldun                   # chart on the left, our map on the right; with boxes, closer
M shots voldun 1900,900,700,500    # one corner up close, full size
```

Run `check` first: don't pay for a picture of something it would have told you. Then open the sheet `review` names. It also compares the surveyed neighbours with how they looked at `start`, and makes a second sheet only of those that changed: nothing there may get worse, and the seam must not show. Before you change the engine, run `M before <region>`, so that the pictures are from just before.

Go through the nine points above and write down the **three worst things you see**, then fix them. Do at least three rounds, and stop only when a round finds nothing you would mention to the owner. The first picture that "works" is the start, not the end. In every round look at:

- `compare`: is each road, ridge, river and place where it should be? Is one missing?
- `5-close`, `4-region` and one corner at full size: would you print it and put it on the table? Does it have more or less soul than the chart?
- `3-neighbours`, `2-continent`, `1-world`: is it calm? No houses but those of a city's sketch, no specks of colour. Does the new region stand out from the others, or has it a visible edge?
- `gm` and `phone`: do names fit, and is none cut off or on a roof?

These came back in every region so far, so look for them: a gap in a road just before a bridge, buildings on each other around a mine or a fort, a tower in front of a roof, an islet that touches the shore, a path through a fence without a gate.

Judge as a stranger would. Saying "the mountains are still too regular" in the report is worth more than a list of what was added.

### 5. Finish

- The tests go through every survey: nothing may stand or grow on a road, water, a field or a sign. When one fails, move the thing in the survey, don't loosen the test.
- `pnpm lint:fix`, `M check <region>`, and the map's browser tests: `E2E_PORT=5297 PLAYWRIGHT_CHROMIUM_PATH=/usr/bin/chromium pnpm --filter @wrpg/web exec playwright test e2e/worldMap.spec.ts`.
- When the engine changed, drag and zoom over the region at 1920 x 950 and compare frame times with `main`, with nothing else running, unless the user says not to. Don't ship a slower map.
- Merge `origin/main` in before the PR and run `check` again: a neighbour may have landed, and its roads have to meet yours.
- `M media voldun 1900,900,700,500` makes the pictures (the region, several regions, a phone, your best corner) and a film of the flight in and out, and prints the command that attaches them. Look at them before you attach them.
- PR: say what is still not good. Then `M issue <region> pr <link> --write`, and `merged` once it is on `main`.

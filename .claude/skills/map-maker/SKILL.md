---
name: map-maker
description: Draw or improve a region of the world map (`/wiki/mapa`) to the standard of Duskwood, from the game's own chart. Use when asked to add, redraw, polish or review a region, zone, city or other piece of the Azeroth map, or to change how the map draws mountains, woods, water, names or levels of detail.
---

# Map maker

Duskwood (`/wiki/mapa?miejsce=duskwood`) is the standard: the owner calls it impeccable and wants every region like it. Las Elwynn (`miejsce=elwynn`) is the example for a coast, lakes and a large city. Look at both, and at their charts, before you draw anything. The list of regions left is in [issue #199](https://github.com/Angael/warcraft-rpg-card/issues/199).

A region is **data read off the game's chart** in `apps/web/src/wiki/map/surveys/<region>.ts`, drawn by an engine all regions share. Your time goes into reading the chart well and looking at the result, not into code for one region.

## What makes a map great, in this order

When two of these pull apart, the higher one wins.

1. **It is the real place.** Roads, rivers, borders, ranges, valleys and settlements lie where the chart has them, and roads go where they really go. Someone who knows the game finds their way without reading a name. Never guess what you can read.
2. **Each step closer shows its own things, and only those.** World: continents. Then regions, without continents. Then capitals, then towns. Only when a region fills the view: its villages, farms, caves, paths, single trees. Several regions in view means no small names, paths or houses. When in doubt, show less.
3. **It has a soul.** A place looks like itself: Raven Hill is lanes between graves with chapels and a fence, not a house icon with a name. Find the three or four things this region is known for and spend your effort there.
4. **Everything is one drawing.** Ink on parchment: brown outlines, olive woods, ochre ridges. Nothing looks pasted on: no hard edge between a mountain and the ground under it, no bright sticker, no generated picture of terrain. Painted pictures are for capitals and great landmarks only.
5. **The land explains its colours.** Tint follows height, scarps and woods, with ragged edges. No circles, no blobs, no even grid of the same tree or the same field.
6. **Up close there is always something to look at:** trees in clumps with clearings between them, small fields at farms, hatched scarps. Texture alone is not detail.
7. **Nothing lies on anything else.** No tree in a river, farm on a farm, house on a road, name on a mountain. Near peaks hide the ones behind them; nothing is see-through.
8. **Calm.** Names are printed on the map and never move while panning. Nothing jumps on hover, no tooltips, no clicks on towns. A picked region gets a clear border and the rest goes dark.
9. **It stays smooth,** on a wide screen too.

**Shift left:** when something looks wrong, ask whether the next region would have it too. If so, fix the engine for every region, and where it can be checked, add a test to `worldMap.test.ts`. Nudge points by hand only when the reading was wrong.

## How to draw a region

`M` is `node .claude/skills/map-maker/scripts/map.mjs`. It writes to `tmp/map-maker/<region>/`, which git ignores. Everything but `chart` and `grid` needs the dev server: `pnpm --filter @wrpg/web exec vite --port 5372 --strictPort --bypass-lock`, then `--url=http://localhost:5372` (another port when that one is taken). Kill the server when you are done. Boxes are `x,y,w,h` in chart pixels.

### 1. Get the chart and look

```sh
M chart elwynn "Elwynn Forest"     # our region id, the game's English zone name
M grid elwynn                      # the chart in six parts under a pixel grid
M grid elwynn 430,200,160,160      # any part, closer
M lines elwynn --generated         # what the generator guessed, over the chart
```

`chart` prints the source and the corners for the `chart` field; `lines` prints the `frame`. Look at the whole chart first and write down for yourself what this region is known for and what its neighbours share with it. A city or a dungeon may have a chart of its own, with its own corners: use it to get shapes right. `chart` takes any zone name, but writes over the picture of the same id: give a city its own, `M chart stormwind "Stormwind City"`.

The chart is Blizzard's. Read it, link to it, and never commit it or attach it to a PR, `grid` and `compare` pictures included.

### 2. Read it, from large to small

Write `surveys/<region>.ts` in the format of `SurveyChart` (`survey.ts`) and add it to `CHARTS`. Read every point off the grid, at 3x or closer; a guess from the whole chart is visibly off. In this order, checking with `M lines` after the second and the fourth step:

1. **Coast, lakes, borders and rivers.**
   - A coast is a border with `"sea"` as the first of the two; list all of it, islands too. Where the chart ends before the region does, keep the generator's line and say so.
   - A lake is a shore with `islands`. Drop the generated one in `replaces.lakes`.
   - A border follows the river or the ridge it follows in the game. The same point list for both, where they run together.
   - A line shared with a surveyed neighbour belongs to one survey. Keep the neighbour's line and junctions and leave it out of yours; when your chart shows more of it, move the whole line, never draw it twice.
   - A river has one width all along. Where it widens, put a lake on it.
2. **Roads, then paths.** Every road on the chart, with its forks. Branches start on a point of the road they leave. Roads that leave the region end on a road of the neighbour. Bridges draw themselves where a road or path crosses water. End a path at a house, not in a field.
3. **Crests and banks.** A crest is the middle of a range, with half its width at each point; vary the width, or it looks like a wall. Leave passes open where roads go through. A bank falls to the **right** of the way it is listed: check each one, a flipped bank turns a valley into a hill.
4. **Woods.** Several overlapping patches of different sizes, with clearings. Dense where the chart is dark.
5. **Places, fields, fences, marks.** Every name on the chart. Then compose the ones with a soul from `marks`: lanes, graves, houses around a square. A farm has its house beside the field, not on it. A field may name its crop (`Crop`). All marks are in `Mark`.
6. **`replaces`.** Remove what the generator guessed here. `M lines --generated` prints the ends of its lines the way `replaces` wants them.
7. **A city**, if there is one with a chart of its own: `surveys/<city>.ts`, in the pixels of that chart (`CityChart`), listed in the region's `cities`. Quarters, walls, canals, streets and quays; houses are packed into the quarters by `cities.ts`. The painted picture stands at the place's `at` and grows with the land.
8. **Names.** Set where a name goes when it would cover something worth seeing.

Names are the game's English proper names unless the map or the handbook already has a Polish one. New ids are English snake_case and never change later: they are in shared links.

### 3. When the format is not enough

A region that needs something new gets it as a **new field of `SurveyChart`** or a new mark that any region can use, drawn by the shared painter. No `if (region === …)`. Known gaps, until somebody closes them:

- Rivers don't change width along the way.
- What a generated neighbour does next to a surveyed border is the generator's guess: a road or a river may stop or turn there until that region has its own survey.
- Names of places may lie on the water or the crest beside them. Tests catch only names on names and regions on lakes.

New drawings go to `marks.ts` (single buildings and signs), `surveyPainter.ts` (fields, fences, scarps), `cityPainter.ts` (cities) or `glyphs.ts` (what grows), in the same ink, a few lines each, recognisable at 20 px.

### 4. Look, name what is wrong, fix, look again

```sh
M compare elwynn                   # chart on the left, our map on the right, the same land
M compare elwynn 30,180,400,260
M shots elwynn                     # every step of detail, the GM's screen, a phone
M shots elwynn 120,0,260,170       # one corner up close: what `shots` misses
```

Open the pictures. Go through the nine points above and write down the **three worst things you see**, then fix them. Do at least three rounds, and stop only when a round finds nothing you would mention to the owner. The first picture that "works" is the start, not the end. In every round look at:

- `compare`: is each road, ridge, river and place where it should be? Is one missing?
- `shot-5-close` and `shot-4-region`: would you print it and put it on the table? Does it have more or less soul than the chart?
- `shot-3-neighbours`, `2-continent`, `1-world`: is it calm? Does the new region stand out from the others, or has it a visible edge?
- `shot-gm` and `shot-phone`: do names fit?
- The neighbours that already have a survey, Duskwood first: run `M shots duskwood` before and after. Nothing there may get worse. Copy the pictures from before elsewhere first: the next run writes over them. Look along the shared border for a seam.

Judge as a stranger would. Saying "the mountains are still too regular" in the report is worth more than a list of what was added.

### 5. Finish

- The tests of `worldMap.test.ts` go through every survey: nothing may stand or grow on a road, water, a field or a sign. When one fails, move the thing in the survey, don't loosen the test.
- `pnpm lint:fix`, `pnpm --filter @wrpg/web test src/wiki/map`, and the map's browser tests (`e2e/worldMap.spec.ts`).
- When the engine changed, drag and zoom over the region at 1920 x 950 and compare frame times with `main`. Don't ship a slower map.
- Tick the region in issue #199 when its PR is merged.
- PR: the region at full view, its best corner up close, several regions together, a phone, and a short film of a flight into it. Say what is still not good.

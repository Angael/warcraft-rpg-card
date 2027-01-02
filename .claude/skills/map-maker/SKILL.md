---
name: map-maker
description: Draw or improve a region of the world map (`/wiki/mapa`) to the standard of Duskwood, from the game's own chart. Use when asked to add, redraw, polish or review a region, zone, city or other piece of the Azeroth map, or to change how the map draws mountains, woods, water, names or levels of detail.
---

# Map maker

Duskwood (`/wiki/mapa?miejsce=duskwood`) is the standard: the owner calls it impeccable and wants every region like it. Look at it, and at its chart, before you draw anything. The list of regions left is in [issue #199](https://github.com/Angael/warcraft-rpg-card/issues/199).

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

`M` is `node .claude/skills/map-maker/scripts/map.mjs`. It writes to `tmp/map-maker/<region>/`, which git ignores. Everything but `chart` and `grid` needs the dev server: `pnpm --filter @wrpg/web exec vite --port 5372 --strictPort --bypass-lock`, then `--url=http://localhost:5372`. Boxes are `x,y,w,h` in chart pixels.

### 1. Get the chart and look

```sh
M chart elwynn "Elwynn Forest"     # our region id, the game's English zone name
M grid elwynn                      # the chart in six parts under a pixel grid
M grid elwynn 430,200,160,160      # any part, closer
M lines elwynn --generated         # what the generator guessed, over the chart
```

`chart` prints the source and the corners for the `chart` field; `lines` prints the `frame`. Look at the whole chart first and write down for yourself what this region is known for and what its neighbours share with it. A city or a dungeon may have a chart of its own, with its own corners: use it to get shapes right.

The chart is Blizzard's. Read it, link to it, and never commit it or attach it to a PR, `grid` and `compare` pictures included.

### 2. Read it, from large to small

Write `surveys/<region>.ts` in the format of `SurveyChart` (`survey.ts`) and add it to `CHARTS`. Read every point off the grid, at 3x or closer; a guess from the whole chart is visibly off. In this order, checking with `M lines` after the second and the fourth step:

1. **Borders and rivers.** A border follows the river or the ridge it follows in the game. The same point list for both, where they run together. A border with a neighbour is one line: if the neighbour has a survey, keep its line and its junctions.
2. **Roads, then paths.** Every road on the chart, with its forks. Branches start on a point of the road they leave. Roads that leave the region end on a road of the neighbour.
3. **Crests and banks.** A crest is the middle of a range, with half its width at each point; vary the width, or it looks like a wall. Leave passes open where roads go through. A bank falls to the **right** of the way it is listed: check each one, a flipped bank turns a valley into a hill.
4. **Woods.** Several overlapping patches of different sizes, with clearings. Dense where the chart is dark.
5. **Places, fields, fences, marks.** Every name on the chart. Then compose the ones with a soul from `marks`: lanes, graves, houses around a square. A farm has its house beside the field, not on it.
6. **`replaces`.** Remove what the generator guessed here. `M lines --generated` prints the ends of its lines the way `replaces` wants them.
7. **Names.** Set where a name goes when it would cover something worth seeing.

Names are the game's English proper names unless the map or the handbook already has a Polish one. New ids are English snake_case and never change later: they are in shared links.

### 3. When the format is not enough

Duskwood has no coast, no lake, no large city and no surveyed neighbour. A region that needs something new gets it as a **new field of `SurveyChart`** or a new mark that any region can use, drawn by the shared painter. No `if (region === …)`. Known gaps, until somebody closes them:

- `SurveyChart` has no coastline and no lakes, and `replaces` can't drop a generated lake.
- `Ground` picks the survey for a spot by the box around its region (`lieAt` in `ground.ts`). Boxes of neighbours overlap, so near a shared border the first one in `CHARTS` wins. It has to go by the region itself.
- A later survey replaces the whole border it shares with an earlier one (`surveyedBorders`).
- `worldMap.test.ts` names places of Duskwood; run the same checks on every survey.

New drawings go to `surveyPainter.ts` (what people built) or `glyphs.ts` (what grows), in the same ink, a few lines each, recognisable at 20 px.

### 4. Look, name what is wrong, fix, look again

```sh
M compare elwynn                   # chart on the left, our map on the right, the same land
M compare elwynn 30,180,400,260
M shots elwynn                     # every step of detail, the GM's screen, a phone
```

Open the pictures. Go through the nine points above and write down the **three worst things you see**, then fix them. Do at least three rounds, and stop only when a round finds nothing you would mention to the owner. The first picture that "works" is the start, not the end. In every round look at:

- `compare`: is each road, ridge, river and place where it should be? Is one missing?
- `shot-5-close` and `shot-4-region`: would you print it and put it on the table? Does it have more or less soul than the chart?
- `shot-3-neighbours`, `2-continent`, `1-world`: is it calm? Does the new region stand out from the others, or has it a visible edge?
- `shot-gm` and `shot-phone`: do names fit?
- The neighbours that already have a survey, Duskwood first: run `M shots duskwood` before and after. Nothing there may get worse.

Judge as a stranger would. Saying "the mountains are still too regular" in the report is worth more than a list of what was added.

### 5. Finish

- `pnpm lint:fix`, `pnpm --filter @wrpg/web test src/wiki/map`, and the map's browser tests (`e2e/worldMap.spec.ts`).
- When the engine changed, drag and zoom over the region at 1920 x 950 and compare frame times with `main`. Don't ship a slower map.
- Tick the region in issue #199 when its PR is merged.
- PR: the region at full view, its best corner up close, several regions together, a phone, and a short film of a flight into it. Say what is still not good.

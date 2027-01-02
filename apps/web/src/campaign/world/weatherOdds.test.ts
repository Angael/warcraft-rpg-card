import { WEATHER_KINDS } from "@wrpg/campaign";
import { expect, it } from "vitest";
import { LAND_GROUPS, WEATHER_LANDS } from "./weatherLands";
import {
  type WeatherOdds,
  changeOdds,
  currentOdds,
  drawWeather,
  lampPath,
  landOdds,
  landOf,
  percentsOf,
} from "./weatherOdds";

const only = (some: Partial<WeatherOdds>): WeatherOdds => ({
  ...(Object.fromEntries(WEATHER_KINDS.map((k) => [k, 0])) as WeatherOdds),
  ...some,
});

it("every land has its own id, name and whole chances, shown as written", () => {
  expect(new Set(WEATHER_LANDS.map(({ id }) => id)).size).toBe(
    WEATHER_LANDS.length,
  );
  expect(new Set(WEATHER_LANDS.map(({ name }) => name)).size).toBe(
    WEATHER_LANDS.length,
  );
  expect(new Set(WEATHER_LANDS.map(({ group }) => group))).toEqual(
    new Set(LAND_GROUPS),
  );
  for (const land of WEATHER_LANDS)
    expect([land.id, percentsOf(landOdds(land))]).toEqual([
      land.id,
      only(land.odds),
    ]);
  expect(landOf("duskwood").name).toBe("Duskwood");
});

it("draws by the chances and never what has none", () => {
  const odds = only({ rain: 3, snow: 1 });
  expect(percentsOf(odds)).toEqual(only({ rain: 75, snow: 25 }));
  expect(drawWeather(odds, 0)).toBe("rain");
  expect(drawWeather(odds, 0.74)).toBe("rain");
  expect(drawWeather(odds, 0.75)).toBe("snow");
  expect(drawWeather(odds, 0.999)).toBe("snow");
  expect(drawWeather(only({}))).toBeUndefined();
  expect(percentsOf(only({}))).toEqual(only({}));
});

it("the light stops on the drawn weather and passes only possible ones", () => {
  const typical = landOdds(landOf("typical"));
  expect(lampPath(typical, "heat").at(-1)).toBe("heat");
  const path = lampPath(only({ rain: 3, snow: 1 }), "snow");
  expect(new Set(path)).toEqual(new Set(["rain", "snow"]));
  expect(lampPath(only({ fog: 1 }), "fog")).toEqual(["fog"]);
});

it("a change stays with its land until the land's own chances are set again", () => {
  const start = { land: "duskwood", changed: {} };
  const own = currentOdds(start);
  const changed = changeOdds(start, { ...own, clear: 90 });
  expect(currentOdds(changed).clear).toBe(90);
  expect(currentOdds({ ...changed, land: "tanaris" })).toEqual(
    landOdds(landOf("tanaris")),
  );
  expect(changeOdds(changed, own)).toEqual(start);
});

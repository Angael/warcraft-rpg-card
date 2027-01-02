/**
 * Why: the chances the GM draws the weather from: every land has its own (weatherLands.ts), the GM's changes to a land stay with it,
 * and the last land is remembered, all on this device for each campaign. Also the draw itself and the way the light runs over the
 * lamps to the drawn one. A chance is the height of a bar: its share is counted from the sum of all.
 * Use in: WeatherDraw, LandPicker. Keep out: timers and the look (WeatherDraw), the GM's own weather (never drawn).
 */
import { WEATHER_KINDS, type WeatherKind } from "@wrpg/campaign";
import { WEATHER_LANDS, type WeatherLand } from "./weatherLands";

export type WeatherOdds = Record<WeatherKind, number>;
export const MAX_ODDS = 100;

const oddsFrom = (read: (kind: WeatherKind) => number) =>
  Object.fromEntries(
    WEATHER_KINDS.map((kind) => [kind, read(kind)]),
  ) as WeatherOdds;
const sumOf = (odds: WeatherOdds) =>
  WEATHER_KINDS.reduce((total, kind) => total + odds[kind], 0);

const LANDS = new Map(WEATHER_LANDS.map((land) => [land.id, land]));
const FIRST_LAND = WEATHER_LANDS[0] as WeatherLand;
/** The first land when there is no such one. */
export const landOf = (id: string): WeatherLand => LANDS.get(id) ?? FIRST_LAND;

/** The land's own chances as bars: the likeliest weather fills its bar, so the others are easy to compare and to change. */
export const landOdds = ({ odds }: WeatherLand): WeatherOdds => {
  const most = Math.max(...Object.values(odds));
  return oddsFrom((kind) => Math.round(((odds[kind] ?? 0) / most) * MAX_ODDS));
};

/** The chances in whole percents, always 100 together (or all 0): what rounding cuts off goes to the biggest remainders. */
export const percentsOf = (odds: WeatherOdds): WeatherOdds => {
  const sum = sumOf(odds);
  const exact = oddsFrom((kind) => (sum ? (odds[kind] / sum) * 100 : 0));
  const whole = oddsFrom((kind) => Math.floor(exact[kind]));
  const short = Math.round(sumOf(exact)) - sumOf(whole);
  const next = [...WEATHER_KINDS]
    .sort((a, b) => exact[b] - whole[b] - (exact[a] - whole[a]))
    .slice(0, short);
  for (const kind of next) whole[kind] += 1;
  return whole;
};

/** `random` is from 0 up to, not including, 1. Undefined when nothing has a chance. */
export const drawWeather = (
  odds: WeatherOdds,
  random = Math.random(),
): WeatherKind | undefined => {
  const possible = WEATHER_KINDS.filter((kind) => odds[kind] > 0);
  let left = random * sumOf(odds);
  return (
    possible.find((kind) => {
      left -= odds[kind];
      return left < 0;
    }) ?? possible.at(-1)
  );
};

const MIN_STEPS = 24;
/** The lamps in the order they light up: round and round over those with a chance, ending on the drawn one. */
export const lampPath = (
  odds: WeatherOdds,
  drawn: WeatherKind,
): WeatherKind[] => {
  const lamps = WEATHER_KINDS.filter((kind) => odds[kind] > 0);
  if (lamps.length < 2) return [drawn];
  const path: WeatherKind[] = [];
  while (path.length < MIN_STEPS || path.at(-1) !== drawn)
    path.push(lamps[path.length % lamps.length] ?? drawn);
  return path;
};

/** What the GM has set: the land picked last and the lands whose chances they changed. */
export interface OddsBook {
  land: string;
  changed: Readonly<Record<string, WeatherOdds>>;
}
export const currentOdds = ({ land, changed }: OddsBook): WeatherOdds =>
  changed[land] ?? landOdds(landOf(land));

/** The land's own chances again, also when the GM has set them back by hand. */
export const resetLand = ({ land, changed }: OddsBook): OddsBook => {
  const { [land]: _, ...others } = changed;
  return { land, changed: others };
};
export const changeOdds = (book: OddsBook, odds: WeatherOdds): OddsBook => {
  const own = landOdds(landOf(book.land));
  return WEATHER_KINDS.every((kind) => own[kind] === odds[kind])
    ? resetLand(book)
    : { ...book, changed: { ...book.changed, [book.land]: odds } };
};

const keyOf = (campaignId: string) => `wrpg:weather-lands:${campaignId}`;
const isOdds = (value: unknown): value is WeatherOdds =>
  !!value &&
  typeof value === "object" &&
  WEATHER_KINDS.every((kind) => {
    const odds = (value as Record<string, unknown>)[kind];
    return (
      Number.isInteger(odds) &&
      (odds as number) >= 0 &&
      (odds as number) <= MAX_ODDS
    );
  });

export const readBook = (campaignId: string): OddsBook => {
  try {
    const saved = JSON.parse(localStorage.getItem(keyOf(campaignId)) ?? "{}");
    return {
      land: landOf(saved.land).id,
      changed: Object.fromEntries(
        Object.entries(saved.changed ?? {}).filter(
          (entry): entry is [string, WeatherOdds] =>
            LANDS.has(entry[0]) && isOdds(entry[1]),
        ),
      ),
    };
  } catch {
    // Unreadable: as if nothing was set.
    return { land: FIRST_LAND.id, changed: {} };
  }
};
export const rememberBook = (campaignId: string, book: OddsBook) => {
  try {
    localStorage.setItem(keyOf(campaignId), JSON.stringify(book));
  } catch {
    // Not remembered: it still works.
  }
};

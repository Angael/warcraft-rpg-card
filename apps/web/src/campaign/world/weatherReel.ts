/**
 * Why: the reel of the weather draw, worked out from the draw alone, so the GM's and every player's screen show the same tiles at the
 * same moment. A weather has as many tiles as its chance, so a likely one is seen passing often and a rare one hardly ever.
 * Use in: WeatherReel. Keep out: who wins (weatherOdds.ts), drawing and timers (WeatherReel).
 */
import {
  WEATHER_KINDS,
  type WeatherKind,
  type WeatherSpin,
} from "@wrpg/campaign";

const TILES = 36;
/** The first tile under the pointer and the drawn one: on both sides there is enough to fill the widest window. */
const FIRST = 2;
const STOP = 32;
const TRAVEL_MS = 4600;
const SETTLE_MS = 550;
export const SPIN_MS = TRAVEL_MS + SETTLE_MS;

/** The same row of numbers from 0 to 1 for the same seed (mulberry32). */
const randomFrom = (seed: number) => {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
};

/** How many tiles each weather gets: by its chance, at least one. */
const tileCounts = (shares: WeatherSpin["shares"]) => {
  const kinds = WEATHER_KINDS.filter((kind) => shares[kind]);
  const share = (kind: WeatherKind) => shares[kind] ?? 0;
  const sum = kinds.reduce((total, kind) => total + share(kind), 0);
  const counts = new Map<WeatherKind, number>(kinds.map((kind) => [kind, 1]));
  // One by one to the weather that has the fewest for its chance.
  for (let left = TILES - kinds.length; left > 0; left -= 1) {
    const missing = (kind: WeatherKind) =>
      (share(kind) / sum) * TILES - (counts.get(kind) ?? 0);
    const next = kinds.reduce((a, b) => (missing(b) > missing(a) ? b : a));
    counts.set(next, (counts.get(next) ?? 0) + 1);
  }
  return counts;
};

export interface Reel {
  tiles: readonly WeatherKind[];
  /** Which tile is under the pointer so long after the start; 4.5 is the edge between two. */
  at: (ms: number) => number;
}

export const reelOf = ({ kind, shares, seed }: WeatherSpin): Reel => {
  const random = randomFrom(seed);
  const tiles = [...tileCounts(shares)].flatMap(([of, count]) =>
    Array.from({ length: count }, () => of),
  );
  for (let i = tiles.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j] as WeatherKind, tiles[i] as WeatherKind];
  }
  // One of the drawn weather's own tiles goes under the pointer, so the numbers of tiles stay right.
  const own = tiles.flatMap((of, i) => (of === kind ? [i] : []));
  const from = own[Math.floor(random() * own.length)] ?? STOP;
  [tiles[STOP], tiles[from]] = [kind, tiles[STOP] as WeatherKind];

  // It stops by an edge of the tile, as if it could still go to the next one, and then rolls to the middle.
  const nearly = STOP + (random() < 0.5 ? -1 : 1) * (0.28 + random() * 0.18);
  return {
    tiles,
    at: (ms) => {
      if (ms <= 0) return FIRST;
      if (ms < TRAVEL_MS)
        return FIRST + (nearly - FIRST) * (1 - (1 - ms / TRAVEL_MS) ** 3);
      const t = Math.min(1, (ms - TRAVEL_MS) / SETTLE_MS);
      return nearly + (STOP - nearly) * t * t * (3 - 2 * t);
    },
  };
};

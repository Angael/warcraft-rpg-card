/**
 * Why: the campaign's own time: which day it is in Azeroth, the hour, the weather and the planned events. Each of the three
 * parts is a feature the GM turns on (`features`); a part that is off keeps its data, stands still and is not sent to players.
 * The calendar is ours (the same months and weekdays); only the years are counted from the opening of the Dark Portal. A day is
 * one whole number, so days can be compared and added: 0 is 1 January of the year the Portal opened.
 * Use in: actions.ts (the GM's and the players' changes, time passing), the API and the web app's calendar.
 * Keep out: names and wording (web `campaign/world/worldText.ts`) and notes pinned to a day (`CampaignNote.day`, notes.ts).
 */
export const WORLD_FEATURES = ["calendar", "time", "weather"] as const;
export type WorldFeature = (typeof WORLD_FEATURES)[number];

export const WEATHER_KINDS = [
  "clear",
  "clouds",
  "fog",
  "rain",
  "storm",
  "wind",
  "snow",
  "frost",
  "heat",
  "sandstorm",
] as const;
export type WeatherKind = (typeof WEATHER_KINDS)[number];

/** The pictures and colours to choose from for an event or the GM's own weather. They are saved: never rename one. */
export const EVENT_ICONS = [
  "star",
  "flag",
  "handshake",
  "crown",
  "swords",
  "shield",
  "skull",
  "target",
  "compass",
  "map",
  "ship",
  "anchor",
  "tent",
  "castle",
  "landmark",
  "scroll",
  "key",
  "coins",
  "gem",
  "hammer",
  "beer",
  "music",
  "gift",
  "heart",
  "bell",
  "hourglass",
  "eye",
  "moon",
  "sparkles",
  "orbit",
  "flame",
  "zap",
  "snowflake",
  "droplets",
  "leaf",
  "paw",
] as const;
/** Only what can hang over a land in Azeroth: few, so the choice is quick. */
export const WEATHER_ICONS = [
  "sparkles",
  "flame",
  "zap",
  "tornado",
  "droplets",
  "snowflake",
  "rainbow",
  "moon",
  "eclipse",
  "skull",
  "bug",
  "leaf",
] as const;
export type MarkIcon =
  | (typeof EVENT_ICONS)[number]
  | (typeof WEATHER_ICONS)[number];
export const MARK_COLORS = [
  "blue",
  "indigo",
  "purple",
  "rose",
  "red",
  "orange",
  "brown",
  "green",
  "teal",
  "gray",
] as const;
export type MarkColor = (typeof MARK_COLORS)[number];
export interface Mark {
  icon: MarkIcon;
  color: MarkColor;
}

/** One of the ready kinds, or the GM's own: its look and its name, empty until the GM writes it. */
export type Weather =
  | { kind: WeatherKind }
  | ({ kind: "custom"; name: string } & Mark);

/**
 * The GM's draw of the weather as everybody watches it: the same numbers turn the same reel on every screen. The weather
 * itself changes only when the GM takes what was drawn (`setWeather`); `stopWeatherSpin` gives the draw up.
 */
export interface WeatherSpin {
  /** Made by the GM's page (`newEventId`). */
  id: string;
  /** The one drawn. */
  kind: WeatherKind;
  /** Whole percents; a kind left out had no chance. */
  shares: Partial<Record<WeatherKind, number>>;
  /** Lays out the reel. */
  seed: number;
  /** The GM has made it the weather. */
  taken?: true;
}
export const MAX_SPIN_SEED = 2 ** 31 - 1;

export interface WorldEvent extends Mark {
  /** Made by the sender (`newEventId`). */
  id: string;
  day: number;
  title: string;
  /** Absent when empty. */
  text?: string;
  /** Only the GM sees it. Never of a player's event. */
  secret?: true;
  /** The character whose player added it; absent: the GM's. */
  byId?: string;
}

export interface CampaignWorld {
  features: Partial<Record<WorldFeature, true>>;
  /** Today. */
  day: number;
  /** Now, in minutes from midnight. */
  minute: number;
  weather?: Weather;
  spin?: WeatherSpin;
  events: WorldEvent[];
}

export const MINUTES_PER_DAY = 24 * 60;
/** When the night is over: sleeping lasts at least until now, and a new day called by the GM begins with it. */
export const DAWN = 6 * 60;
export const MIN_YEAR = -15_000;
export const MAX_YEAR = 9_999;
const MAX_EVENTS = 500;
export const MAX_EVENT_TEXT = 4000;
export const MAX_EVENT_TITLE = 80;
export const MAX_WEATHER_NAME = 40;

const DAY_MS = 86_400_000;
const msOf = (year: number, month: number, date: number) => {
  // Date.UTC takes the years 0–99 for 1900–1999.
  const at = new Date(0);
  at.setUTCFullYear(year, month - 1, date);
  return at.getTime();
};
const START_MS = msOf(0, 1, 1);

export interface WorldDate {
  /** Below 0: before the Portal opened. */
  year: number;
  /** 1–12. */
  month: number;
  date: number;
}

export const dayOf = ({ year, month, date }: WorldDate): number =>
  (msOf(year, month, date) - START_MS) / DAY_MS;
export const dateOf = (day: number): WorldDate => {
  const at = new Date(START_MS + day * DAY_MS);
  return {
    year: at.getUTCFullYear(),
    month: at.getUTCMonth() + 1,
    date: at.getUTCDate(),
  };
};
/** 0 = Monday. */
export const weekdayOf = (day: number): number =>
  (new Date(START_MS + day * DAY_MS).getUTCDay() + 6) % 7;
export const daysInMonth = (year: number, month: number): number =>
  dateOf(dayOf({ year, month: month + 1, date: 1 }) - 1).date;
/** The date, or the last day of a shorter month. */
export const dayIn = ({ year, month, date }: WorldDate): number =>
  dayOf({ year, month, date: Math.min(date, daysInMonth(year, month)) });

const MIN_DAY = dayOf({ year: MIN_YEAR, month: 1, date: 1 });
const MAX_DAY = dayOf({ year: MAX_YEAR, month: 12, date: 31 });
const inRange = (day: number) => Math.min(MAX_DAY, Math.max(MIN_DAY, day));

/** The year the handbook's world is in: 33 years after the Portal opened, in the morning. */
export const NEW_WORLD: CampaignWorld = {
  features: {},
  day: dayOf({ year: 33, month: 1, date: 1 }),
  minute: 8 * 60,
  events: [],
};

export const hasFeature = (
  world: CampaignWorld | undefined,
  feature: WorldFeature,
): boolean => world?.features[feature] === true;

export const newEventId = () => crypto.randomUUID();

export type WorldAction =
  | { type: "setFeature"; feature: WorldFeature; on: boolean }
  /** A correction: nothing passes and nothing renews. Time that passes is `timePassed`. */
  | { type: "setWorldTime"; day?: number; minute?: number }
  | { type: "setWeather"; weather: Weather | null }
  | { type: "spinWeather"; spin: WeatherSpin }
  | { type: "stopWeatherSpin" }
  /**
   * Adds the event or replaces the one with its id. `participantId`: the player's own character, who may touch only their own
   * events; null = the GM.
   */
  | {
      type: "putEvent";
      participantId: string | null;
      event: Omit<WorldEvent, "byId">;
    }
  | { type: "removeEvent"; participantId: string | null; eventId: string };

type Json = Record<string, unknown>;
const int = (value: unknown, min: number, max: number): value is number =>
  Number.isInteger(value) &&
  (value as number) >= min &&
  (value as number) <= max;
const text = (value: unknown, max: number): value is string =>
  typeof value === "string" && value.length <= max;
const oneOf = <T extends string>(
  values: readonly T[],
  value: unknown,
): value is T => (values as readonly unknown[]).includes(value);
const isObject = (value: unknown): value is Json =>
  !!value && typeof value === "object";

export const isWorldDay = (value: unknown): value is number =>
  int(value, MIN_DAY, MAX_DAY);
const isMinute = (value: unknown): value is number =>
  int(value, 0, MINUTES_PER_DAY - 1);
const isEventId = (value: unknown): value is string =>
  typeof value === "string" && /^[\w-]{8,64}$/.test(value);

const parseMark = ({ icon, color }: Json): Mark | null =>
  (oneOf(EVENT_ICONS, icon) || oneOf(WEATHER_ICONS, icon)) &&
  oneOf(MARK_COLORS, color)
    ? { icon, color }
    : null;

const parseWeather = (value: unknown): Weather | null => {
  if (!isObject(value)) return null;
  const { kind, name } = value;
  if (oneOf(WEATHER_KINDS, kind)) return { kind };
  const mark = parseMark(value);
  return kind === "custom" && mark && text(name, MAX_WEATHER_NAME)
    ? { kind, name: name.trim(), ...mark }
    : null;
};

const parseSpin = (value: unknown): WeatherSpin | null => {
  if (!isObject(value) || !isObject(value.shares)) return null;
  const { id, kind, seed } = value;
  const shares: WeatherSpin["shares"] = {};
  for (const [of, share] of Object.entries(value.shares)) {
    if (!oneOf(WEATHER_KINDS, of) || !int(share, 1, 100)) return null;
    shares[of] = share;
  }
  return isEventId(id) &&
    oneOf(WEATHER_KINDS, kind) &&
    shares[kind] &&
    int(seed, 0, MAX_SPIN_SEED)
    ? { id, kind, shares, seed }
    : null;
};

const parseEvent = (value: unknown): Omit<WorldEvent, "byId"> | null => {
  if (!isObject(value)) return null;
  const { id, day, title, text: body = "", secret } = value;
  const mark = parseMark(value);
  if (
    !isEventId(id) ||
    !isWorldDay(day) ||
    !mark ||
    !text(title, MAX_EVENT_TITLE) ||
    !title.trim() ||
    !text(body, MAX_EVENT_TEXT) ||
    !(secret === undefined || secret === true)
  )
    return null;
  return {
    id,
    day,
    ...mark,
    title: title.trim(),
    ...(body.trim() ? { text: body.trim() } : {}),
    ...(secret ? { secret } : {}),
  };
};

/** The action in an untrusted body; undefined when it is not one of the world's, null when it is a bad one. */
export const parseWorldAction = (a: Json): WorldAction | null | undefined => {
  const { type, participantId } = a;
  const isActor = participantId === null || text(participantId, 200);
  switch (type) {
    case "setFeature":
      return oneOf(WORLD_FEATURES, a.feature) && typeof a.on === "boolean"
        ? { type, feature: a.feature, on: a.on }
        : null;
    case "setWorldTime": {
      const { day, minute } = a;
      if (
        (day === undefined && minute === undefined) ||
        !(day === undefined || isWorldDay(day)) ||
        !(minute === undefined || isMinute(minute))
      )
        return null;
      return {
        type,
        ...(day === undefined ? {} : { day }),
        ...(minute === undefined ? {} : { minute }),
      };
    }
    case "setWeather": {
      if (a.weather === null) return { type, weather: null };
      const weather = parseWeather(a.weather);
      return weather && { type, weather };
    }
    case "spinWeather": {
      const spin = parseSpin(a.spin);
      return spin && { type, spin };
    }
    case "stopWeatherSpin":
      return { type };
    case "putEvent": {
      const event = parseEvent(a.event);
      return event && isActor
        ? { type, participantId: participantId as string | null, event }
        : null;
    }
    case "removeEvent":
      return isActor && isEventId(a.eventId)
        ? {
            type,
            participantId: participantId as string | null,
            eventId: a.eventId,
          }
        : null;
    default:
      return undefined;
  }
};

/** Returns the same world when the action changes nothing or its player may not do it. */
export const applyWorldAction = (
  world: CampaignWorld,
  action: WorldAction,
): CampaignWorld => {
  switch (action.type) {
    case "setFeature": {
      const { feature, on } = action;
      if (hasFeature(world, feature) === on) return world;
      const { [feature]: _, ...others } = world.features;
      return {
        ...world,
        features: on ? { ...others, [feature]: true } : others,
      };
    }
    case "setWorldTime": {
      const { day = world.day, minute = world.minute } = action;
      return day === world.day && minute === world.minute
        ? world
        : { ...world, day, minute };
    }
    case "setWeather": {
      const { weather: _, spin, ...rest } = world;
      if (!action.weather) return rest;
      return {
        ...rest,
        weather: action.weather,
        ...(spin?.kind === action.weather.kind
          ? { spin: { ...spin, taken: true as const } }
          : {}),
      };
    }
    case "spinWeather":
      return hasFeature(world, "weather")
        ? { ...world, spin: action.spin }
        : world;
    case "stopWeatherSpin": {
      const { spin, ...rest } = world;
      return spin ? rest : world;
    }
    case "putEvent": {
      const { participantId: by, event } = action;
      const old = world.events.find(({ id }) => id === event.id);
      if (
        !hasFeature(world, "calendar") ||
        (old
          ? by !== null && old.byId !== by
          : world.events.length >= MAX_EVENTS)
      )
        return world;
      const byId = old ? old.byId : (by ?? undefined);
      const { secret, ...shared } = event;
      const next: WorldEvent = byId
        ? { ...shared, byId }
        : { ...shared, ...(secret ? { secret } : {}) };
      return {
        ...world,
        // In the order they were added within a day; a change keeps the place.
        events: (old
          ? world.events.map((e) => (e === old ? next : e))
          : [...world.events, next]
        ).sort((a, b) => a.day - b.day),
      };
    }
    case "removeEvent": {
      const { participantId: by, eventId } = action;
      const old = world.events.find(({ id }) => id === eventId);
      return !old || (by !== null && old.byId !== by)
        ? world
        : { ...world, events: world.events.filter((e) => e !== old) };
    }
  }
};

/**
 * The day and the hour after time passes. With the clock on they follow the minutes; a new day that the minutes did not reach
 * begins at dawn. Without it only whole days count: the GM's "new day" is one, and several passed at once are as many.
 */
export const worldAfter = <
  T extends Pick<CampaignWorld, "features" | "day" | "minute">,
>(
  world: T,
  { minutes, newDay }: { minutes: number; newDay: boolean },
): T => {
  if (world.features.time) {
    const total = world.minute + minutes;
    const passed = Math.floor(total / MINUTES_PER_DAY);
    // After midnight the date has already changed: then the new day is the one that is just beginning.
    return newDay && !passed && world.minute >= DAWN
      ? { ...world, day: inRange(world.day + 1), minute: DAWN }
      : {
          ...world,
          day: inRange(world.day + passed),
          minute: total % MINUTES_PER_DAY,
        };
  }
  if (!world.features.calendar) return world;
  const days = Math.max(newDay ? 1 : 0, Math.floor(minutes / MINUTES_PER_DAY));
  return days ? { ...world, day: inRange(world.day + days) } : world;
};

/** A night's sleep: the handbook's 8 hours, or longer when dawn is further away. */
export const nightMinutes = (world: CampaignWorld | undefined): number =>
  world?.features.time
    ? Math.max(
        8 * 60,
        (DAWN - world.minute + MINUTES_PER_DAY) % MINUTES_PER_DAY,
      )
    : 8 * 60;

/** A new day begins at dawn: whether so much time from now brings one. */
export const reachesDawn = (
  { minute }: Pick<CampaignWorld, "minute">,
  minutes: number,
): boolean =>
  minute + minutes >= (minute < DAWN ? DAWN : DAWN + MINUTES_PER_DAY);

/** How long it is to the next such hour; a whole day when it is that hour now. */
export const minutesUntil = (
  { minute }: Pick<CampaignWorld, "minute">,
  target: number,
): number =>
  (target - minute + MINUTES_PER_DAY) % MINUTES_PER_DAY || MINUTES_PER_DAY;

/** Only the parts that are on, without the GM's secret events. Undefined when all are off. */
export const worldForPlayers = (
  world: CampaignWorld | undefined,
): CampaignWorld | undefined => {
  if (!world || !WORLD_FEATURES.some((f) => world.features[f]))
    return undefined;
  const { weather, spin, events, ...rest } = world;
  return {
    ...rest,
    ...(rest.features.time ? {} : { minute: NEW_WORLD.minute }),
    ...(rest.features.calendar ? {} : { day: NEW_WORLD.day }),
    ...(weather && rest.features.weather ? { weather } : {}),
    ...(spin && rest.features.weather ? { spin } : {}),
    events: rest.features.calendar ? events.filter((e) => !e.secret) : [],
  };
};

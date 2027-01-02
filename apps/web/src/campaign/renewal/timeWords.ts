/**
 * Why: reads what a GM writes about time ("25 min", "3 dni", "1,5 h", "19:45") and lists the ready picks that make sense from
 * the campaign's hour. Without the clock there are no hours to go to, and only a night or whole days bring a new day.
 * Use in: PassTime. Keep out: the rules of time (packages/campaign › world.ts) and dates (worldText).
 */
import { plural } from "@/lib/plural";
import {
  type CampaignWorld,
  MINUTES_PER_DAY as DAY,
  type Elapsed,
  MAX_TIME_MINUTES,
  hasFeature,
  minutesUntil,
  nightMinutes,
  reachesDawn,
} from "@wrpg/campaign";
import { PARTS_OF_DAY, type PartOfDay, partOfDay } from "../world/worldText";
import { formatDuration } from "./renewal";

type World = CampaignWorld | undefined;

/** "3 dni", "9 godz. 30 min". */
const amountText = (minutes: number) => {
  const days = Math.floor(minutes / DAY);
  const rest = minutes % DAY;
  if (!days) return formatDuration(minutes);
  const inDays = `${days} ${plural(days, "dzień", "dni", "dni")}`;
  return rest ? `${inDays} ${formatDuration(rest)}` : inDays;
};

/** The words of each unit, as they are said and shortened. */
const UNITS: [RegExp, number][] = [
  [/^(d|dni|dzień|dzien|dnia|doba|doby|dób|dob)$/, DAY],
  [/^(t|tydzień|tydzien|tyg)$/, 7 * DAY],
  [/^(g|h|godz|godzina|godziny|godzin|godzinę|godzine)$/, 60],
  [/^(m|min|minut|minuty|minuta|minutę|minute)$/, 1],
];
const unitOf = (word: string) =>
  UNITS.find(([pattern]) => pattern.test(word))?.[1];

/** All that the text may mean, in minutes from now; a bare number may be hours or minutes. */
const readAmount = (text: string, world: World): number[] => {
  const clean = text.trim().toLocaleLowerCase("pl").replaceAll(",", ".");
  const hour = /^(\d{1,2}):(\d{2})$/.exec(clean);
  if (hour) {
    const at = Number(hour[1]) * 60 + Number(hour[2]);
    return world &&
      hasFeature(world, "time") &&
      at < DAY &&
      Number(hour[2]) < 60
      ? [minutesUntil(world, at)]
      : [];
  }
  const inRange = (minutes: number) =>
    minutes >= 1 && minutes <= MAX_TIME_MINUTES;
  if (/^\d+(\.\d+)?$/.test(clean)) {
    const count = Number(clean);
    const both = count <= 12 ? [count * 60, count] : [count, count * 60];
    return both.map(Math.round).filter(inRange);
  }
  const word = unitOf(clean.replaceAll(".", ""));
  if (word) return [word];
  let total = 0;
  let rest = clean;
  while (rest) {
    const part = /^(\d+(?:\.\d+)?)\s*(\p{L}+)?\.?\s*(?:i\s+)?/u.exec(rest);
    const unit = part?.[2] ? unitOf(part[2]) : total ? 1 : undefined;
    if (!part || !unit) return [];
    total += Number(part[1]) * unit;
    rest = rest.slice(part[0].length);
  }
  return [Math.round(total)].filter(inRange);
};

/** One thing the GM can choose. */
export interface TimePick {
  id: string;
  label: string;
  elapsed: Elapsed;
  kind: "amount" | "night" | PartOfDay;
}

const UNTIL: Record<PartOfDay, string> = {
  dawn: "Do świtu",
  morning: "Do rana",
  afternoon: "Do popołudnia",
  evening: "Do wieczora",
  night: "Do nocy",
};
const AMOUNTS = [10, 60, 240];
/** How many parts of the day are offered beside the amounts. */
const PARTS = 2;

const elapsedOf = (world: World, minutes: number): Elapsed => ({
  minutes,
  newDay:
    world && hasFeature(world, "time")
      ? reachesDawn(world, minutes)
      : minutes >= DAY,
});
const amountPick = (world: World, minutes: number): TimePick => ({
  id: String(minutes),
  label: amountText(minutes),
  elapsed: elapsedOf(world, minutes),
  kind: "amount",
});

/** What happens at a table: a moment, an hour, a march, the next parts of the day and a night's sleep. */
export const readyPicks = (world: World): TimePick[] => {
  const night = nightMinutes(world);
  const parts =
    world && hasFeature(world, "time")
      ? (Object.keys(PARTS_OF_DAY) as PartOfDay[])
          .filter((part) => part !== partOfDay(world.minute))
          .map((part) => ({
            part,
            minutes: minutesUntil(world, PARTS_OF_DAY[part].at * 60),
          }))
          .sort((a, b) => a.minutes - b.minutes)
          .slice(0, PARTS)
          // The same hour is not offered twice.
          .filter(({ minutes }) => ![...AMOUNTS, night].includes(minutes))
      : [];
  return [
    ...AMOUNTS.map((minutes) => amountPick(world, minutes)),
    ...parts.map(({ part, minutes }) => ({
      id: part,
      label: UNTIL[part],
      elapsed: elapsedOf(world, minutes),
      kind: part,
    })),
    {
      id: "sleep",
      label: "Nocleg",
      elapsed: { minutes: night, newDay: true },
      kind: "night",
    },
  ];
};

/** What the written text may mean, the likeliest first. */
export const writtenPicks = (world: World, text: string): TimePick[] =>
  readAmount(text, world).map((minutes) => amountPick(world, minutes));

/**
 * Why: every word about the campaign's time in one place: dates, years around the Dark Portal, hours, parts of the day, how far
 * a day is, and the names of the weather, icons and colours.
 * Use in: the campaign's calendar, strip and pinned notes. Keep out: counting days (packages/campaign › world.ts), icons
 * (WorldIcons) and the feasts (feasts.ts).
 */
import { plural } from "@/lib/plural";
import {
  type MarkColor,
  type MarkIcon,
  type Weather,
  type WeatherKind,
  dateOf,
  weekdayOf,
} from "@wrpg/campaign";

export const MONTHS = [
  "Styczeń",
  "Luty",
  "Marzec",
  "Kwiecień",
  "Maj",
  "Czerwiec",
  "Lipiec",
  "Sierpień",
  "Wrzesień",
  "Październik",
  "Listopad",
  "Grudzień",
] as const;
/** "14 marca": the month after a day. */
export const MONTHS_OF = [
  "stycznia",
  "lutego",
  "marca",
  "kwietnia",
  "maja",
  "czerwca",
  "lipca",
  "sierpnia",
  "września",
  "października",
  "listopada",
  "grudnia",
] as const;
export const WEEKDAYS = [
  "Poniedziałek",
  "Wtorek",
  "Środa",
  "Czwartek",
  "Piątek",
  "Sobota",
  "Niedziela",
] as const;
export const WEEKDAYS_SHORT = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"];

const plain = (year: number) => Math.abs(year).toLocaleString("pl-PL");

/** "33", "10 000 przed Portalem". */
export const shortYear = (year: number): string =>
  year < 0 ? `${plain(year)} przed Portalem` : plain(year);

/** What the year is counted from: "33 lata po otwarciu Mrocznego Portalu". */
export const yearMeaning = (year: number): string => {
  if (year === 0) return "Rok otwarcia Mrocznego Portalu";
  const count = Math.abs(year);
  return `${plain(year)} ${plural(count, "rok", "lata", "lat")} ${
    year > 0 ? "po otwarciu" : "przed otwarciem"
  } Mrocznego Portalu`;
};

/** "14 marca". */
export const dayAndMonth = (day: number): string => {
  const { month, date } = dateOf(day);
  return `${date} ${MONTHS_OF[month - 1]}`;
};
/** "14 marca 33". */
export const fullDate = (day: number): string =>
  `${dayAndMonth(day)} ${shortYear(dateOf(day).year)}`;
export const weekday = (day: number): string => WEEKDAYS[weekdayOf(day)] ?? "";

/** "Dziś", "Jutro", "Za 3 dni", "3 dni temu". */
export const relativeDay = (day: number, today: number): string => {
  const ahead = day - today;
  if (ahead === 0) return "Dziś";
  if (ahead === 1) return "Jutro";
  if (ahead === -1) return "Wczoraj";
  const count = Math.abs(ahead);
  const days = `${count.toLocaleString("pl-PL")} ${plural(count, "dzień", "dni", "dni")}`;
  return ahead > 0 ? `Za ${days}` : `${days} temu`;
};

/** As `relativeDay`, but a long way off in months, then in years: "Za 5 miesięcy", "3 lata temu". */
export const roughlyAway = (day: number, today: number): string => {
  // Any 62 days hold at least two whole months.
  if (Math.abs(day - today) < 62) return relativeDay(day, today);
  const from = dateOf(Math.min(day, today));
  const to = dateOf(Math.max(day, today));
  const months =
    (to.year - from.year) * 12 +
    to.month -
    from.month -
    (to.date < from.date ? 1 : 0);
  const years = Math.floor(months / 12);
  const span =
    months < 24
      ? `${months} ${plural(months, "miesiąc", "miesiące", "miesięcy")}`
      : `${plain(years)} ${plural(years, "rok", "lata", "lat")}`;
  return day > today ? `Za ${span}` : `${span} temu`;
};

/** "08:05". */
export const clockOf = (minute: number): string =>
  `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
/** The minute of an `<input type="time">`; null when it is empty. */
export const minuteOf = (clock: string): number | null => {
  const [, hours, minutes] = /^(\d{2}):(\d{2})/.exec(clock) ?? [];
  return hours && minutes ? Number(hours) * 60 + Number(minutes) : null;
};

export type PartOfDay = "dawn" | "morning" | "afternoon" | "evening" | "night";
/** Each part, the hour it begins and the one a GM means by its name. */
export const PARTS_OF_DAY: Record<
  PartOfDay,
  { name: string; from: number; at: number }
> = {
  dawn: { name: "Świt", from: 5, at: 6 },
  morning: { name: "Rano", from: 8, at: 9 },
  afternoon: { name: "Popołudnie", from: 12, at: 14 },
  evening: { name: "Wieczór", from: 18, at: 19 },
  night: { name: "Noc", from: 22, at: 23 },
};
export const partOfDay = (minute: number): PartOfDay =>
  (Object.keys(PARTS_OF_DAY) as PartOfDay[])
    .reverse()
    .find((part) => minute >= PARTS_OF_DAY[part].from * 60) ?? "night";

export const WEATHER_NAMES: Record<WeatherKind, string> = {
  clear: "Pogodnie",
  clouds: "Pochmurno",
  fog: "Mgła",
  rain: "Deszcz",
  storm: "Burza",
  wind: "Wichura",
  snow: "Śnieg",
  frost: "Mróz",
  heat: "Upał",
  sandstorm: "Burza piaskowa",
};

export const weatherName = (weather: Weather): string =>
  weather.kind === "custom"
    ? weather.name || "Niezwykła pogoda"
    : WEATHER_NAMES[weather.kind];

/** Read out in the picker, and its hints. */
export const MARK_ICON_NAMES: Record<MarkIcon, string> = {
  star: "Gwiazda",
  flag: "Flaga",
  handshake: "Spotkanie",
  crown: "Korona",
  swords: "Walka",
  shield: "Tarcza",
  skull: "Czaszka",
  target: "Cel",
  compass: "Kompas",
  map: "Mapa",
  ship: "Statek",
  anchor: "Kotwica",
  tent: "Obóz",
  castle: "Zamek",
  landmark: "Świątynia",
  scroll: "Zwój",
  key: "Klucz",
  coins: "Monety",
  gem: "Klejnot",
  hammer: "Młot",
  beer: "Kufel",
  music: "Muzyka",
  gift: "Prezent",
  heart: "Serce",
  bell: "Dzwon",
  hourglass: "Klepsydra",
  eye: "Oko",
  moon: "Księżyc",
  sparkles: "Magia",
  orbit: "Gwiazdy i planety",
  flame: "Ogień",
  zap: "Piorun",
  snowflake: "Płatek śniegu",
  droplets: "Krople",
  leaf: "Liść",
  paw: "Łapa",
  tornado: "Trąba powietrzna",
  rainbow: "Tęcza",
  eclipse: "Zaćmienie",
  bug: "Plaga owadów",
};
export const MARK_COLOR_NAMES: Record<MarkColor, string> = {
  blue: "Niebieski",
  indigo: "Indygo",
  purple: "Fioletowy",
  rose: "Różowy",
  red: "Czerwony",
  orange: "Pomarańczowy",
  brown: "Brązowy",
  green: "Zielony",
  teal: "Morski",
  gray: "Szary",
};

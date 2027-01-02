/**
 * Why: the feasts of Azeroth on the campaign's calendar. Their names and dates are the handbook's table of feasts (the one the
 * Priest of the Feast chooses a bonus from by the nearest date); this file only reads its dates.
 * Use in: the calendar page. Keep out: what a feast does (the wiki shows the table) and retyped dates.
 */
import { tableRows } from "@/lib/handbookRules";
import { dateOf, dayOf, weekdayOf } from "@wrpg/campaign";
import { MONTHS_OF } from "./worldText";

export const FEASTS_TABLE = "table:tabela_swiatecznych_uczt";

export interface Feast {
  name: string;
  /** As the handbook prints it. */
  when: string;
  isOn: (day: number) => boolean;
}

interface MonthDay {
  month: number;
  date: number;
}
const monthDay = (text: string): MonthDay => {
  const [, date, name] = /^(\d{1,2}) (\p{L}+)$/u.exec(text.trim()) ?? [];
  const month = (MONTHS_OF as readonly string[]).indexOf(name ?? "") + 1;
  if (!month) throw new Error(`Not a day in the table of feasts: ${text}`);
  return { month, date: Number(date) };
};

const rule = (when: string): Feast["isOn"] => {
  const sunday = /^pierwsza niedziela po (.+)$/.exec(when);
  if (sunday) {
    const after = monthDay(sunday[1] ?? "");
    return (day) => {
      const ahead = day - dayOf({ year: dateOf(day).year, ...after });
      return weekdayOf(day) === 6 && ahead >= 1 && ahead <= 7;
    };
  }
  const [from = "", to = ""] = when.split("–");
  const number = ({ month, date }: MonthDay) => month * 100 + date;
  const first = number(monthDay(from));
  const last = number(monthDay(to));
  return (day) => {
    const at = number(dateOf(day));
    // Over the turn of the year the last day comes before the first.
    return first <= last
      ? at >= first && at <= last
      : at >= first || at <= last;
  };
};

export const FEASTS: readonly Feast[] = tableRows(FEASTS_TABLE).map(
  ([name = "", when = ""]) => ({ name, when, isOn: rule(when) }),
);

export const feastsOn = (day: number): Feast[] =>
  FEASTS.filter((feast) => feast.isOn(day));

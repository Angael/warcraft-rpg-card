import { dateOf, dayOf, weekdayOf } from "@wrpg/campaign";
import { describe, expect, it } from "vitest";
import { FEASTS, feastsOn } from "./feasts";
import {
  clockOf,
  fullDate,
  minuteOf,
  partOfDay,
  relativeDay,
  roughlyAway,
  yearMeaning,
} from "./worldText";

const day = (year: number, month: number, date: number) =>
  dayOf({ year, month, date });
const names = (at: number) => feastsOn(at).map(({ name }) => name);

describe("the handbook's feasts", () => {
  it("are all read from the table", () => {
    expect(FEASTS.length).toBe(7);
    // Every feast happens every year.
    for (const year of [33, 36])
      for (const feast of FEASTS)
        expect(
          Array.from({ length: 365 }, (_, i) => day(year, 1, 1) + i).some(
            feast.isOn,
          ),
        ).toBe(true);
  });

  it("last from their first to their last day, also over the new year", () => {
    expect(names(day(33, 12, 31))).toEqual(["Święto Nowego Roku"]);
    expect(names(day(34, 1, 1))).toEqual(["Święto Nowego Roku"]);
    expect(names(day(34, 1, 2))).toEqual([]);
    expect(names(day(33, 9, 19))).toEqual([]);
    expect(names(day(33, 9, 20))).toEqual(["Święto Piwowaru"]);
    expect(names(day(33, 10, 4))).toEqual(["Święto Piwowaru"]);
  });

  it("Noblegarden is one day a year: the first Sunday after 21 March", () => {
    for (let year = 20; year < 48; year++) {
      const march = Array.from({ length: 60 }, (_, i) => day(year, 3, 1) + i);
      const found = march.filter((at) =>
        names(at).includes("Święto Miłogrodu"),
      );
      expect(found).toHaveLength(1);
      expect(weekdayOf(found[0]!)).toBe(6);
      expect(dateOf(found[0]!)).toMatchObject({ month: 3 });
      expect(dateOf(found[0]!).date).toBeGreaterThan(21);
    }
  });
});

describe("words about time", () => {
  it("name days and years", () => {
    expect(fullDate(day(33, 3, 14))).toBe("14 marca 33");
    expect(yearMeaning(33)).toBe("33 lata po otwarciu Mrocznego Portalu");
    expect(yearMeaning(-1)).toBe("1 rok przed otwarciem Mrocznego Portalu");
    expect(yearMeaning(0)).toBe("Rok otwarcia Mrocznego Portalu");
    expect([0, 1, -1, 3, -22].map((by) => relativeDay(50 + by, 50))).toEqual([
      "Dziś",
      "Jutro",
      "Wczoraj",
      "Za 3 dni",
      "22 dni temu",
    ]);
  });

  it("count a long way in months and years", () => {
    const from = day(33, 7, 2);
    expect(
      [
        day(33, 9, 1),
        day(33, 9, 2),
        day(33, 12, 1),
        day(35, 7, 1),
        day(36, 7, 2),
        day(28, 7, 2),
      ].map((at) => roughlyAway(at, from)),
    ).toEqual([
      "Za 61 dni",
      "Za 2 miesiące",
      "Za 4 miesiące",
      "Za 23 miesiące",
      "Za 3 lata",
      "5 lat temu",
    ]);
  });

  it("name hours", () => {
    expect(clockOf(485)).toBe("08:05");
    expect(minuteOf("08:05")).toBe(485);
    expect(minuteOf("00:00")).toBe(0);
    expect(minuteOf("")).toBeNull();
    expect([0, 299, 300, 480, 720, 1080, 1320].map(partOfDay)).toEqual([
      "night",
      "night",
      "dawn",
      "morning",
      "afternoon",
      "evening",
      "night",
    ]);
  });
});

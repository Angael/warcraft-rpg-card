import { expect, it } from "vitest";
import {
  STATUS_PRESETS,
  isPresetName,
  matchPresets,
  statusProgress,
  statusRule,
  turnsLabel,
} from "./statuses";

it("every quick pick exists in the handbook and has a rule to show", () => {
  expect(STATUS_PRESETS).toHaveLength(12);
  expect(STATUS_PRESETS[0]?.name).toBe("Ogłuszenie");
  for (const preset of STATUS_PRESETS) {
    expect(preset.name).not.toContain("(");
    expect(statusRule(preset)).toBeTruthy();
    expect(statusRule(preset)).not.toContain("[[");
  }
});

it("counts turns in Polish", () => {
  expect([1, 2, 5, 12, 22].map(turnsLabel)).toEqual([
    "1 tura",
    "2 tury",
    "5 tur",
    "12 tur",
    "22 tury",
  ]);
});

it("filters quick picks by letters in order, ignoring case and diacritics", () => {
  const names = (query: string) => matchPresets(query).map((p) => p.name);
  const all = names("");
  expect(all).toHaveLength(STATUS_PRESETS.length);
  expect(all).toEqual([...all].sort((a, b) => a.localeCompare(b, "pl")));
  expect(names("OGLU")[0]).toBe("Ogłuszenie");
  expect(names("sptn")).toContain("Spętanie");
  expect(names("zzz")).toEqual([]);
  // A name that starts with the query comes before one that only contains its letters.
  expect(names("s")[0]?.toLowerCase().startsWith("s")).toBe(true);
  expect(isPresetName(" ogłuszenie")).toBe(true);
  expect(isPresetName("Ogień")).toBe(false);
});

it("a timed status shows how many of its turns have passed", () => {
  expect(statusProgress({ turns: 2, total: 2 })).toBe("0/2 tur");
  expect(statusProgress({ turns: 1, total: 2 })).toBe("1/2 tur");
  expect(statusProgress({ turns: 3 })).toBe("3 tury");
  expect(statusProgress({ turns: null })).toBeNull();
});

import { expect, it } from "vitest";
import { STATUS_PRESETS, statusRule, turnsLabel } from "./statuses";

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

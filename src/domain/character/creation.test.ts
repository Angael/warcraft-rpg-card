import { describe, expect, it } from "vitest";
import {
  BASE_CHARACTERISTIC_POOL,
  buildValueCountMap,
  createInitialBaseCharacteristics,
  getBaseValueOptions,
  mapSkillRanks,
  statLabel,
} from "./creation";

describe("character creation helpers", () => {
  it("creates dev-mode base characteristics from the default pool", () => {
    const initial = createInitialBaseCharacteristics(true);
    expect(Object.values(initial)).toEqual(BASE_CHARACTERISTIC_POOL);
  });

  it("builds available base value options respecting assigned duplicates", () => {
    const baseCharacteristics = createInitialBaseCharacteristics(false);
    baseCharacteristics.WS = 18;
    baseCharacteristics.BS = 18;

    const poolCounts = buildValueCountMap(BASE_CHARACTERISTIC_POOL);
    const assignedCounts = buildValueCountMap(
      Object.values(baseCharacteristics),
    );
    const options = getBaseValueOptions(
      "STR",
      baseCharacteristics,
      poolCounts,
      assignedCounts,
    );

    expect(options.some((option) => option.value === "18")).toBe(false);
    expect(options.some((option) => option.value === "20")).toBe(true);
  });

  it("keeps current value selectable even if the pool is otherwise exhausted", () => {
    const baseCharacteristics = createInitialBaseCharacteristics(false);
    baseCharacteristics.WS = 18;
    baseCharacteristics.BS = 18;

    const poolCounts = buildValueCountMap(BASE_CHARACTERISTIC_POOL);
    const assignedCounts = buildValueCountMap(
      Object.values(baseCharacteristics),
    );
    const options = getBaseValueOptions(
      "WS",
      baseCharacteristics,
      poolCounts,
      assignedCounts,
    );

    expect(options.some((option) => option.value === "18")).toBe(true);
  });

  it("maps skill grants to skill keys and skips weaker duplicates", () => {
    const mapped = mapSkillRanks({ parada: { rank: 1 } }, [
      { name: "Parada", rank: 1 },
      { name: "Sztuki Walki", rank: 2 },
    ]);

    expect(mapped).toEqual([
      { skillKey: "sztuki-walki", rank: 2, previousRank: 0 },
    ]);
  });

  it("formats stat labels consistently", () => {
    expect(statLabel("STR", 2)).toBe("STR (Siła) +2");
  });
});

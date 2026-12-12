/**
 * Engine tests for `derivedStat` grants and formula amounts: flat bonuses land in `derivedStats`,
 * formulas are computed for the character (level, characteristics), characteristic formulas read
 * the level only.
 */
import { describe, expect, it } from "vitest";
import { derive } from "./derive";
import { grantFormulaValue } from "./derivedStats";
import { collectHandbookGrants } from "./handbookGrants";
import type { EngineInputs } from "./inputs";

const base = (owned: string[], level = 10): EngineInputs => ({
  schemaVersion: 1,
  level,
  size: "Średni",
  characteristics: Object.fromEntries(
    ["WS", "BS", "STR", "AGY", "STA", "INT", "SPT", "CHA", "PER"].map((s) => [
      s,
      { base: 30, development: 0 },
    ]),
  ) as EngineInputs["characteristics"],
  grantChoices: {},
  pathOptionIds: [],
  talentIds: [],
  completedAlchemyQuestIds: [],
  boughtAbilityIds: owned,
  boughtSkillLevels: {},
  modifiers: [],
});

describe("derivedStat grants", () => {
  it("flat bonuses with their source", () => {
    const derived = derive(base(["ability:dyscyplina:samodyscyplina"]));
    expect(derived.derivedStats.courage.total).toBe(10);
    expect(derived.derivedStats.courage.parts[0]?.sourceId).toBe(
      "ability:dyscyplina:samodyscyplina",
    );
    expect(derived.derivedStats.magicResistance.total).toBe(0);
  });
  it("formula amounts read characteristics (1/15 AGY, 1/20 AGY)", () => {
    const derived = derive(
      base(["ability:ksiega_magii_chaosu:demoniczny_skok"]),
    );
    expect(derived.derivedStats.longJump.total).toBeCloseTo(2);
    expect(derived.derivedStats.highJump.total).toBeCloseTo(1.5);
  });
  it("resource formula (1+1/15 STA) raises the maximum, rounded once", () => {
    const without = derive(base([]));
    const withIt = derive(base(["ability:gorzelnik:bycze_zycie"]));
    expect(withIt.resources.energy.bonus.total).toBeCloseTo(3);
    expect(withIt.resources.energy.max).toBe(without.resources.energy.max + 3);
  });
  it("characteristic formulas are collected and read the level (2+1/5 poziomu)", () => {
    const { stats } = collectHandbookGrants(
      [{ sourceId: "src", entryId: "talent:wojownik:5:bohaterski_wizerunek" }],
      {},
      10,
    );
    expect(stats.formulas).toHaveLength(9);
    expect(stats.formulas[0]).toMatchObject({
      target: { kind: "characteristic" },
      formula: "2+1/5 poziomu",
    });
    expect(grantFormulaValue("2+1/5 poziomu", { poziom: 10 })).toBe(4);
  });
});

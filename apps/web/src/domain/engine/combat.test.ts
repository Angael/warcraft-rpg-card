/** Engine coverage for handbook combat ownership, action matching and sheet stat integration. */
import { createDefaultCharacter } from "@/types/character";
import { type CombatBonus, HANDBOOK_COMBAT } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { sourceLabel } from "./characterDerived";
import {
  abilityNotes,
  combatBreakdown,
  combatReminders,
  isCombatSource,
} from "./combat";
import { derive } from "./derive";
import { inputsFromCharacter } from "./inputs";

const STANCE = "ability:orez:stan_bitewny";
const IMPROVED = "ability:orez:ulepszony_stan_bitewny";
const basicAttack = { kind: "basicAttack" } as const;

const stanceInputs = () => ({
  ...inputsFromCharacter(createDefaultCharacter()),
  boughtAbilityIds: [STANCE, IMPROVED],
});

const stanceEffect = (...bonuses: CombatBonus[]) => ({
  ...HANDBOOK_COMBAT,
  [STANCE]: { effect: { kind: "stance" as const, bonuses } },
});

describe("handbook combat bonuses", () => {
  it("counts passive two-handed damage without the stance", () => {
    const derived = derive(stanceInputs());
    expect(derived.combat.active).toEqual([]);
    expect(combatBreakdown(derived, "chance", basicAttack).total).toBe(0);
    expect(
      combatBreakdown(derived, "damageFlat", {
        ...basicAttack,
        weapons: ["twoHanded"],
      }).dice,
    ).toEqual([{ sourceId: IMPROVED, amount: "1d4-1" }]);
    expect(
      combatBreakdown(derived, "damageFlat", {
        ...basicAttack,
        weapons: ["oneHanded"],
      }).dice,
    ).toEqual([]);
    expect(combatBreakdown(derived, "damageFlat", basicAttack).dice).toEqual(
      [],
    );
    expect(isCombatSource(derived, STANCE)).toBe(false);
    expect(isCombatSource(derived, IMPROVED)).toBe(true);
  });

  it("adds the stance's chance bonus to basic attacks, reactions and strikes", () => {
    const derived = derive({ ...stanceInputs(), activeEffects: [STANCE] });
    expect(derived.combat.active).toEqual([STANCE]);
    expect(combatBreakdown(derived, "chance", basicAttack)).toMatchObject({
      total: 5,
      parts: [{ sourceId: STANCE, amount: 5 }],
    });
    expect(combatBreakdown(derived, "chance", { kind: "reaction" }).total).toBe(
      5,
    );
    for (const [type, total] of [
      ["uderzenie", 5],
      ["pocisk", 0],
    ] as const) {
      expect(
        combatBreakdown(derived, "chance", { kind: "ability", types: [type] })
          .total,
      ).toBe(total);
    }
    expect(
      combatBreakdown(derived, "chance", { kind: "basicShot" }).total,
    ).toBe(0);
    expect(isCombatSource(derived, STANCE)).toBe(true);
    expect(sourceLabel(STANCE)).toBe("Stan bitewny");
  });

  it("leaves the improved critical multiplier to judgment while the stance is active", () => {
    const inputs = stanceInputs();
    const off = derive(inputs);
    const on = derive({ ...inputs, activeEffects: [STANCE] });
    const multiplier = (derived: typeof on) =>
      derived.combat.bonuses.find(
        ({ bonus }) => bonus.kind === "critMultiplier",
      );
    const improvedReminders = (derived: typeof on) =>
      combatReminders(derived).filter(({ sourceId }) => sourceId === IMPROVED);
    expect(multiplier(off)?.holds).toBe(false);
    expect(multiplier(on)?.holds).toBe("judged");
    expect(improvedReminders(off)).toEqual([]);
    expect(improvedReminders(on)).toEqual([
      { sourceId: IMPROVED, note: expect.stringContaining("połowa wartości") },
      { sourceId: IMPROVED, note: expect.stringContaining("Heroiczny Cios") },
    ]);
  });

  it("ignores unowned effects and owned entries without effects", () => {
    const derived = derive({
      ...stanceInputs(),
      boughtAbilityIds: [IMPROVED],
      activeEffects: [STANCE, IMPROVED],
    });
    expect(derived.combat.active).toEqual([]);
    expect(combatBreakdown(derived, "chance", basicAttack).total).toBe(0);
  });

  it("applies effect stats to the sheet under the entry id while active", () => {
    const combatData = stanceEffect(
      { kind: "stat", grant: { kind: "armor", amount: 2 } },
      {
        kind: "stat",
        grant: { kind: "characteristic", stat: "AGY", amount: 5 },
      },
      {
        kind: "stat",
        grant: { kind: "movement", movement: 2, charge: 3, run: 4 },
      },
      { kind: "stat", grant: { kind: "speed", amount: 1 } },
      {
        kind: "stat",
        grant: { kind: "resourceMax", resource: "health", amount: 3 },
      },
      {
        kind: "stat",
        grant: { kind: "skillChance", skillId: "skill:unik", amount: 4 },
      },
    );
    const inputs = { ...stanceInputs(), combatData };
    const off = derive(inputs);
    const on = derive({ ...inputs, activeEffects: [STANCE, STANCE] });
    expect(on.combat.active).toEqual([STANCE]);
    expect(off.armorBonus.parts).toEqual([]);
    expect(on.armorBonus.parts).toEqual([{ sourceId: STANCE, amount: 2 }]);
    expect(on.characteristics.AGY.grants).toEqual(
      off.characteristics.AGY.grants,
    );
    expect(on.characteristics.AGY.temporary.parts).toEqual([
      { sourceId: STANCE, amount: 5 },
    ]);
    expect(on.characteristics.AGY.total).toBe(
      off.characteristics.AGY.total + 5,
    );
    expect(on.movement.bonus.run.parts).toEqual([
      { sourceId: STANCE, amount: 4 },
    ]);
    expect(on.speed.parts).toEqual([{ sourceId: STANCE, amount: 1 }]);
    expect(on.resources.health.max).toBe(off.resources.health.max + 3);
    expect(on.resources.health.bonus.parts).toEqual([
      { sourceId: STANCE, amount: 3 },
    ]);
    expect(on.skills["skill:unik"].chanceBonus.parts).toEqual([
      { sourceId: STANCE, amount: 4 },
    ]);
  });

  it("counts reactions and numeric damage, and reports unknown or judged conditions", () => {
    const combatData = stanceEffect(
      { kind: "reactionsPerTurn", amount: 1, when: [{ kind: "inFight" }] },
      { kind: "damage", scope: basicAttack, amount: 3 },
      { kind: "damage", scope: basicAttack, amount: 2 },
      {
        kind: "critRange",
        scope: basicAttack,
        amount: 2,
        when: [{ kind: "poolAtLeast", pool: { resource: "rage" }, amount: 6 }],
      },
      {
        kind: "critRange",
        scope: basicAttack,
        amount: 2,
        when: [{ kind: "judged", note: "Bliski cel" }],
      },
    );
    const inputs = { ...stanceInputs(), activeEffects: [STANCE], combatData };
    expect(derive(inputs).combat.reactionsPerTurn.total).toBe(0);
    const derived = derive({ ...inputs, inFight: true });
    expect(derived.combat.reactionsPerTurn).toEqual({
      total: 1,
      parts: [{ sourceId: STANCE, amount: 1 }],
    });
    expect(combatBreakdown(derived, "damageFlat", basicAttack).parts).toEqual([
      { sourceId: STANCE, amount: 5 },
    ]);
    expect(combatBreakdown(derived, "critRange", basicAttack)).toEqual({
      total: 0,
      parts: [],
      dice: [],
      judged: [{ sourceId: STANCE }, { sourceId: STANCE, note: "Bliski cel" }],
    });
  });
});

describe("abilityNote", () => {
  it("is listed on the target ability while the source is owned, not as a reminder", () => {
    const combatData = {
      ...HANDBOOK_COMBAT,
      [IMPROVED]: {
        passive: [
          {
            kind: "abilityNote" as const,
            abilityIds: [STANCE],
            note: "kość rośnie do d8",
          },
        ],
      },
    };
    const owned = derive({ ...stanceInputs(), combatData });
    expect(abilityNotes(owned, STANCE)).toEqual([
      { sourceId: IMPROVED, note: "kość rośnie do d8" },
    ]);
    expect(abilityNotes(owned, IMPROVED)).toEqual([]);
    expect(
      combatReminders(owned).some(({ note }) => note === "kość rośnie do d8"),
    ).toBe(false);
    const notOwned = derive({
      ...stanceInputs(),
      boughtAbilityIds: [STANCE],
      combatData,
    });
    expect(abilityNotes(notOwned, STANCE)).toEqual([]);
  });
});

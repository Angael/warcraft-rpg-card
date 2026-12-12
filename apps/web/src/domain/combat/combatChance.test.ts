import type { CharacterDerived } from "@/domain/engine/characterDerived";
/** Formula amounts, weapon kinds and scope matching behind the combat chances on the sheet. */
import {
  amountValue,
  combatBreakdown,
  isDiceAmount,
} from "@/domain/engine/combat";
import { derive } from "@/domain/engine/derive";
import { inputsFromCharacter } from "@/domain/engine/inputs";
import { createDefaultCharacter } from "@/types/character";
import type { Weapon } from "@/types/schemas/combat";
import { HANDBOOK_COMBAT, scopeMatches } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { reactionChance, weaponFilters } from "./combatChance";

const STANCE = "ability:orez:stan_bitewny";

const character = () => {
  const c = createDefaultCharacter();
  c.characteristics.SPT.base = 45;
  c.characteristics.AGY.base = 38;
  return c;
};

const weapon = (name: string, type: Weapon["type"], notes = ""): Weapon => ({
  name,
  type,
  damage: "",
  hitModifier: 0,
  count: 1,
  weight: 1,
  notes,
});

describe("combat amounts", () => {
  const derived = derive(inputsFromCharacter(character()));

  it("tells dice from formulas", () => {
    expect(isDiceAmount("1d4-1")).toBe(true);
    expect(isDiceAmount("2d4+2")).toBe(true);
    expect(isDiceAmount("1/20 SPT")).toBe(false);
    expect(isDiceAmount(5)).toBe(false);
  });

  it("evaluates formula amounts against the character, rounded down", () => {
    const spt = derived.characteristics.SPT.total;
    const agy = derived.characteristics.AGY.total;
    expect(amountValue(derived, 5)).toBe(5);
    expect(amountValue(derived, "1/20 SPT")).toBe(Math.floor(spt / 20));
    expect(amountValue(derived, "2+1/10 SPT")).toBe(2 + Math.floor(spt / 10));
    expect(amountValue(derived, "1/20 AGY")).toBe(Math.floor(agy / 20));
    expect(amountValue(derived, "1d4-1")).toBeUndefined();
  });

  it("adds a formula chance and keeps dice apart", () => {
    const inputs = {
      ...inputsFromCharacter(character()),
      boughtAbilityIds: [STANCE],
      activeEffects: [STANCE],
      combatData: {
        ...HANDBOOK_COMBAT,
        [STANCE]: {
          effect: {
            kind: "stance" as const,
            bonuses: [
              {
                kind: "chance" as const,
                scope: { kind: "basicAttack" as const },
                amount: "2+1/10 SPT",
              },
              {
                kind: "chance" as const,
                scope: { kind: "basicAttack" as const },
                amount: "1d4",
              },
            ],
          },
        },
      },
    };
    const on = derive(inputs);
    const spt = on.characteristics.SPT.total;
    const chance = combatBreakdown(on, "chance", { kind: "basicAttack" });
    expect(chance.total).toBe(2 + Math.floor(spt / 10));
    expect(chance.dice).toEqual([{ sourceId: STANCE, amount: "1d4" }]);
  });
});

describe("weapon kinds and scopes", () => {
  it("reads hands from the handbook tables or the name", () => {
    expect(weaponFilters(weapon("Miecz dwuręczny", "melee"))).toEqual([
      "melee",
      "twoHanded",
    ]);
    expect(weaponFilters(weapon("Kostur", "melee"))).toContain("twoHanded");
    expect(weaponFilters(weapon("Topór jednoręczny", "melee"))).toEqual([
      "melee",
      "oneHanded",
    ]);
    expect(weaponFilters(weapon("Tarcza", "other"))).toEqual(["shield"]);
    expect(weaponFilters(weapon("Łuk", "ranged"))).toContain("ranged");
  });

  it("matches a weapon-scoped bonus only with that weapon", () => {
    const scope = { kind: "basicAttack", weapon: "twoHanded" } as const;
    const two = weaponFilters(weapon("Miecz dwuręczny", "melee"));
    const one = weaponFilters(weapon("Topór jednoręczny", "melee"));
    expect(scopeMatches(scope, { kind: "basicAttack", weapons: two })).toBe(
      true,
    );
    expect(scopeMatches(scope, { kind: "basicAttack", weapons: one })).toBe(
      false,
    );
    expect(scopeMatches(scope, { kind: "basicAttack" })).toBe(false);
    expect(scopeMatches(scope, { kind: "basicShot", weapons: two })).toBe(
      false,
    );
    expect(scopeMatches({ kind: "all" }, { kind: "ability" })).toBe(true);
  });
});

describe("reaction chances", () => {
  const passive = (scope: Record<string, unknown>, amount: number) => ({
    kind: "chance" as const,
    scope,
    amount,
  });
  const derivedWith = (bonuses: ReturnType<typeof passive>[]) =>
    ({
      ...derive({
        ...inputsFromCharacter(character()),
        boughtAbilityIds: [STANCE],
        combatData: {
          ...HANDBOOK_COMBAT,
          // biome-ignore lint/suspicious/noExplicitAny: test data with loose scopes
          [STANCE]: { passive: bonuses as any },
        },
      }),
      modifierLabels: {},
    }) as unknown as CharacterDerived;

  it("adds reaction, listed-skill and all-scoped bonuses to the matching reactions", () => {
    const derived = derivedWith([
      passive({ kind: "reaction" }, 5),
      passive({ kind: "reaction", skillIds: ["skill:unik"] }, 3),
      passive({ kind: "reaction", exceptSkillIds: ["skill:parada"] }, 2),
      passive({ kind: "all" }, 1),
      passive({ kind: "basicAttack" }, 50),
    ]);
    const base = (id: `skill:${string}`) => derived.skills[id]?.chances[0] ?? 0;
    const dodge = reactionChance(derived, "skill:unik");
    expect(dodge.bonus).toBe(11);
    expect(dodge.chances[0]).toBe(base("skill:unik") + 11);
    expect(dodge.bonuses.every((part) => part.combat)).toBe(true);
    expect(reactionChance(derived, "skill:parada").bonus).toBe(6);
    expect(reactionChance(derived, "skill:koncentracja").bonus).toBe(8);
  });

  it("gives a skill that isn't a reaction no combat bonus", () => {
    const derived = derivedWith([passive({ kind: "all" }, 4)]);
    expect(reactionChance(derived, "skill:ukrycie").bonus).toBe(0);
  });
});

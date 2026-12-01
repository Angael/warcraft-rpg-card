import { setSkillRank } from "@/domain/character/mutations";
import { parseStoredCharacter } from "@/domain/character/persistence";
import { getCharacteristicTotal } from "@/lib/calculations";
import { calculateComputedPUSpending } from "@/lib/puSpending";
import { type Character, createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { deriveFromV1 } from "./fromV1";
import { compareWithLegacy } from "./shadow";

// Level-10 Wojownik; rule data gives Parada 1 (class grant).
const load = (edit: (character: Character) => void): Character => {
  const character = createDefaultCharacter();
  character.isCreated = true;
  character.experience.level = 10;
  edit(character);
  const parsed = parseStoredCharacter(JSON.parse(JSON.stringify(character)));
  if (!parsed) throw new Error("save did not parse");
  return parsed;
};

const parada = (character: Character) => deriveFromV1(character).skills.parada;

describe("v1 ledger skill grants (stop-gap until grants are rebuilt)", () => {
  it("keeps a ledger grant above the rule-data grant, with a bought level on top", () => {
    const character = load((c) => {
      c.skills.parada = { rank: 3 };
      c.grantLedger.skillRankGrantsByKey.parada = { "class:wojownik": 2 };
    });
    expect(parada(character)).toMatchObject({
      grantedRank: 2,
      rank: 3,
      puSpent: 3,
      refunds: [],
    });
    expect(calculateComputedPUSpending(character).breakdown.battleSkills).toBe(
      3,
    );
    // Shadow mode still shows that rule data grants only 1.
    expect(compareWithLegacy(character).mismatches).toContainEqual(
      expect.objectContaining({
        area: "skill_granted_rank",
        id: "parada",
        old: "2",
        new: "1",
      }),
    );
  });

  it("charges levels the ledger does not grant, even where rule data would", () => {
    const character = load((c) => {
      c.skills.parada = { rank: 3 };
      c.grantLedger.skillRankGrantsByKey.parada = {};
    });
    expect(parada(character)).toMatchObject({
      grantedRank: 0,
      rank: 3,
      puSpent: 6,
      refunds: [],
    });
    expect(calculateComputedPUSpending(character).breakdown.battleSkills).toBe(
      6,
    );
  });

  it("reads back a typed rank on the ledger baseline", () => {
    const character = load((c) => {
      c.skills.parada = { rank: 2 };
      c.grantLedger.skillRankGrantsByKey.parada = { "class:wojownik": 2 };
    });
    for (const typed of [2, 3]) {
      const next = parseStoredCharacter(
        JSON.parse(JSON.stringify(setSkillRank(character, "parada", typed))),
      );
      expect(next && parada(next).rank).toBe(typed);
    }
  });
});

describe("v1 hand-edited bonuses", () => {
  const edit = (c: Character) => {
    c.characteristics.AGY.bonus += 10;
    c.skillChanceBonusesByKey.unik = 5;
  };

  it("adds residual characteristic and chance bonuses on load", () => {
    const plain = deriveFromV1(load(() => {}));
    const edited = deriveFromV1(load(edit));
    expect(edited.characteristics.AGY.total).toBe(
      plain.characteristics.AGY.total + 10,
    );
    expect(edited.skills.unik.chanceBonus.total).toBe(
      plain.skills.unik.chanceBonus.total + 5,
    );
    expect(edited.skills.unik.chances).not.toEqual(plain.skills.unik.chances);
  });

  it("keeps them after a later edit", () => {
    const edited = load(edit);
    const before = deriveFromV1(edited);
    const after = deriveFromV1(setSkillRank(edited, "unik", 1));
    expect(after.characteristics.AGY.total).toBe(
      before.characteristics.AGY.total,
    );
    expect(after.skills.unik.chanceBonus.total).toBe(
      before.skills.unik.chanceBonus.total,
    );
  });
});

describe("v1 ledger stat and chance grants (stop-gap until grants are rebuilt)", () => {
  it("matches main when ledger grants differ from rule data, and shadow still reports it", () => {
    const character = load((c) => {
      // An old save whose class stat and chance grants differ from rule data.
      c.grantLedger.statBonuses.STR = { "class:wojownik": 7 };
      c.characteristics.STR.bonus = 7;
      c.grantLedger.skillChanceBonusesByKey.unik = { "class:wojownik": 4 };
      c.skillChanceBonusesByKey.unik = 4;
    });
    const derived = deriveFromV1(character);
    expect(derived.characteristics.STR.total).toBe(
      getCharacteristicTotal(character.characteristics, "STR"),
    );
    expect(derived.skills.unik.chanceBonus.total).toBe(4);
    const shadow = compareWithLegacy(character).mismatches;
    expect(shadow.some((m) => m.id === "STR")).toBe(true);
  });
});

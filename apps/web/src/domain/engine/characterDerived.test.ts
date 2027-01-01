import { setSkillRank } from "@/domain/character/mutations";
import { createAlchemyWithStock } from "@/domain/save/legacyInventory";
import {
  parseStoredCharacter,
  parseStoredCharacterAsync,
  toPersistedCharacter,
} from "@/domain/save/persist";
import { v1SkillKeyFromHandbook } from "@/domain/save/v1/skillKeys";
import {
  type V1CharacterRecord,
  createEmptyGrantLedger,
} from "@/domain/save/v1/types";
import { getCharacteristicTotal } from "@/lib/calculations";
import { calculateComputedPUSpending } from "@/lib/puSpending";
import {
  type Character,
  V1_SCHEMA_VERSION,
  createDefaultCharacter,
} from "@/types/character";
import { produce } from "immer";
import { describe, expect, it } from "vitest";
import { deriveCharacter, sourceLabel } from "./characterDerived";
import { LEGACY_SKILL_GRANT_SOURCE } from "./derive";

// A v1 save of a level-10 Wojownik, loaded (migrated to v2); rule data gives
// Parada 1 (class grant).
const load = async (
  edit: (character: V1CharacterRecord) => void,
): Promise<Character> => {
  const defaults = createDefaultCharacter();
  const character = {
    ...defaults,
    resources: {
      ...defaults.resources,
      energy: { current: 0, max: 10 },
      energyName: "Gniew",
      other: { name: "", current: 0, max: 0 },
      maxEnergyBonus: 0,
    },
    alchemy: { ...createAlchemyWithStock(), completedQuestIds: [] },
    grantLedger: createEmptyGrantLedger(),
    skills: {} as V1CharacterRecord["skills"],
  };
  character.schemaVersion = V1_SCHEMA_VERSION;
  character.raceId = "ludzie";
  character.classId = "wojownik";
  character.isCreated = true;
  character.experience.level = 10;
  edit(character);
  const parsed = await parseStoredCharacterAsync(
    JSON.parse(JSON.stringify(character)),
  );
  if (!parsed) throw new Error("save did not parse");
  return parsed;
};

const parada = (character: Character) =>
  deriveCharacter(character).skills["skill:parada"];

describe("handbook skill grants on the sheet path", () => {
  it("keeps a ledger grant above the handbook as a legacy floor, with a bought level on top", async () => {
    const character = await load((c) => {
      c.skills[v1SkillKeyFromHandbook("skill:parada")] = { rank: 3 };
      c.grantLedger.skillRankGrantsByKey[
        v1SkillKeyFromHandbook("skill:parada")
      ] = { "class:wojownik": 2 };
    });
    expect(parada(character)).toMatchObject({
      grantedRank: 2,
      grantedBy: [
        { sourceId: "class:wojownik", amount: 1 },
        { sourceId: LEGACY_SKILL_GRANT_SOURCE, amount: 2 },
      ],
      rank: 3,
      puSpent: 3,
      refunds: [],
    });
    expect(calculateComputedPUSpending(character).breakdown.battleSkills).toBe(
      3,
    );
    // The migration report lists the kept grant: the ledger says 2, the handbook 1.
    expect(character.migration?.report).toContainEqual({
      kind: "legacyGrant",
      id: "skill:parada",
      oldValue: 2,
      newValue: 1,
      action: "keptAsCustomGrant",
    });
  });

  it("refunds a bought level the handbook grant covers", async () => {
    const character = await load((c) => {
      c.skills[v1SkillKeyFromHandbook("skill:parada")] = { rank: 3 };
      c.grantLedger.skillRankGrantsByKey[
        v1SkillKeyFromHandbook("skill:parada")
      ] = {};
    });
    expect(parada(character)).toMatchObject({
      grantedRank: 1,
      boughtLevels: [2, 3],
      rank: 3,
      puSpent: 5,
      refunds: [{ level: 1, pu: 1, reason: "covered" }],
    });
    expect(calculateComputedPUSpending(character).breakdown.battleSkills).toBe(
      5,
    );
  });

  it("reads back a typed rank as bought levels, above a legacy floor too", async () => {
    const character = await load((c) => {
      c.skills[v1SkillKeyFromHandbook("skill:parada")] = { rank: 2 };
      c.grantLedger.skillRankGrantsByKey[
        v1SkillKeyFromHandbook("skill:parada")
      ] = { "class:wojownik": 2 };
    });
    for (const typed of [1, 2, 3]) {
      const next = parseStoredCharacter(
        JSON.parse(
          JSON.stringify(
            toPersistedCharacter(
              setSkillRank(character, "skill:parada", typed),
            ),
          ),
        ),
      );
      // Can't go below the free levels (class grant plus the legacy floor).
      expect(next && parada(next).rank).toBe(Math.max(2, typed));
    }
    const raised = setSkillRank(character, "skill:parada", 3);
    expect(raised.skills["skill:parada"]).toEqual({
      rank: 3,
      boughtLevels: [3],
    });
  });

  it("buys one level above a free level, not two", async () => {
    // "Magia w Żyłach": SM (1) from nothing; one typed level up is one level.
    const elf = await load((c) => {
      c.raceId = "wysokie_elfy";
      c.originId = "";
    });
    const sm = (character: Character) =>
      deriveCharacter(character).skills["skill:sztuka_magiczna"];
    expect(sm(elf)).toMatchObject({ rank: 1, freeLevels: [1] });
    const bought = setSkillRank(elf, "skill:sztuka_magiczna", 2);
    expect(sm(bought)).toMatchObject({
      rank: 2,
      boughtLevels: [1],
      freeLevels: [2],
      puSpent: 2,
    });
    expect(sm(setSkillRank(bought, "skill:sztuka_magiczna", 1))).toMatchObject({
      rank: 1,
      boughtLevels: [],
      puSpent: 0,
    });
  });

  it("buys a level from inside an Immer draft, as the store calls it", async () => {
    const elf = await load((c) => {
      c.raceId = "wysokie_elfy";
      c.originId = "";
    });
    const next = produce({ character: elf }, (state) => {
      state.character = setSkillRank(
        state.character,
        "skill:sztuka_magiczna",
        2,
      );
    });
    expect(next.character.skills["skill:sztuka_magiczna"]).toEqual({
      rank: 2,
      boughtLevels: [1],
    });
  });

  it("reads stored bought levels, not the v1 rank, and keeps them through v1 rank writes", async () => {
    const character = await load((c) => {
      c.skills[v1SkillKeyFromHandbook("skill:parada")] = {
        rank: 0,
        boughtLevels: [3, 2, 9, 2],
      };
    });
    expect(character.skills["skill:parada"]).toEqual({
      rank: 3,
      boughtLevels: [2, 3],
    });
    expect(parada(character)).toMatchObject({ rank: 3, puSpent: 5 });
    const skills = structuredClone(character.skills);
    skills["skill:parada"].rank = 0;
    expect(skills["skill:parada"]).toEqual({ rank: 0, boughtLevels: [2, 3] });
    // A rank write is a cache: the levels are what's saved.
  });
});

describe("v1 hand-edited bonuses", () => {
  const edit = (c: Character) => {
    c.characteristics.AGY.bonus += 10;
    c.skillChanceBonusesByKey[v1SkillKeyFromHandbook("skill:unik")] = 5;
  };

  it("adds residual characteristic and chance bonuses on load", async () => {
    const plain = deriveCharacter(await load(() => {}));
    const edited = deriveCharacter(await load(edit));
    expect(edited.characteristics.AGY.total).toBe(
      plain.characteristics.AGY.total + 10,
    );
    expect(edited.skills["skill:unik"].chanceBonus.total).toBe(
      plain.skills["skill:unik"].chanceBonus.total + 5,
    );
    expect(edited.skills["skill:unik"].chances).not.toEqual(
      plain.skills["skill:unik"].chances,
    );
  });

  it("keeps them after a later edit", async () => {
    const edited = await load(edit);
    const before = deriveCharacter(edited);
    const after = deriveCharacter(setSkillRank(edited, "skill:unik", 1));
    expect(after.characteristics.AGY.total).toBe(
      before.characteristics.AGY.total,
    );
    expect(after.skills["skill:unik"].chanceBonus.total).toBe(
      before.skills["skill:unik"].chanceBonus.total,
    );
  });
});

describe("v1 ledger stat grants above the handbook (legacy floor)", () => {
  it("keeps a ledger stat grant above the handbook; chance grants come from the handbook", async () => {
    const character = await load((c) => {
      // An old save whose class stat and chance grants differ from rule data.
      c.grantLedger.statBonuses.STR = { "class:wojownik": 7 };
      c.characteristics.STR.bonus = 7;
      c.grantLedger.skillChanceBonusesByKey[
        v1SkillKeyFromHandbook("skill:unik")
      ] = { "class:wojownik": 4 };
      c.skillChanceBonusesByKey[v1SkillKeyFromHandbook("skill:unik")] = 4;
    });
    const derived = deriveCharacter(character);
    expect(derived.characteristics.STR.total).toBe(
      getCharacteristicTotal(character.characteristics, "STR"),
    );
    // The ledger's chance grant is not in the handbook: kept as a
    // legacy-grant modifier and reported, like the stat grant.
    expect(derived.skills["skill:unik"].chanceBonus.total).toBe(4);
    expect(character.migration?.report).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          kind: "legacyGrant",
          id: "characteristic:STR",
        }),
        expect.objectContaining({
          kind: "legacyGrant",
          id: `chance:${v1SkillKeyFromHandbook("skill:unik")}`,
        }),
      ]),
    );
  });
});

describe("handbook identity breakdown labels", () => {
  it("uses the handbook name for origins with a colon-separated ID", () => {
    expect(sourceLabel("origin:ludzie:upadle_krolestwa")).toBe(
      "Pochodzenie: Upadłe Królestwa",
    );
  });

  it("uses the handbook name for classes", () => {
    expect(sourceLabel("class:wojownik")).toBe("Klasa: Wojownik");
    expect(sourceLabel("ability:protekcja:wiara_w_miesnie")).toBe(
      "Zdolność: Wiara w mięśnie",
    );
  });
});

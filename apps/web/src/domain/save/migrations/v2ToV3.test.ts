/**
 * The v2 → v3 step on the production v2 saves (__fixtures__/v2-saves) must give exactly the saves
 * the v1 migrator now writes (__fixtures__/v3-saves): ability ids mapped, nothing else changed.
 * Plus the edge cases: duplicates merged, unmapped ids kept as custom abilities and reported.
 */
import { describe, expect, it } from "vitest";
import { parseStoredCharacterAsync } from "../persist";
import { SAVE_VERSION, type SaveV2, toSave } from "../saveV2";
import { migrateV2ToV3 } from "./v2ToV3";

const v2 = import.meta.glob<{ default: SaveV2 }>(
  "../__fixtures__/v2-saves/*[!t].json",
  { eager: true },
);
const v3 = import.meta.glob<{ default: unknown }>(
  "../__fixtures__/v3-saves/*[!t].json",
  { eager: true },
);

const base = (Object.values(v2)[0] as { default: SaveV2 }).default;
const withAbilities = (
  abilities: SaveV2["abilities"],
  abilityOrder?: string[],
): SaveV2 => {
  const { migration: _m, ...rest } = structuredClone(base);
  return { ...rest, abilities, ...(abilityOrder ? { abilityOrder } : {}) };
};

describe("v2 → v3 save migration", () => {
  const names = Object.keys(v2);
  it("has the real fixtures", () => expect(names.length).toBe(8));
  for (const path of names) {
    const name = path.split("/").pop();
    it(`maps ${name} to the committed v3 save`, () => {
      const save = structuredClone((v2[path] as { default: SaveV2 }).default);
      const expected = (
        v3[path.replace("v2-saves", "v3-saves")] as { default: unknown }
      ).default;
      expect(migrateV2ToV3(save).save).toEqual(expected);
    });
    it(`loads ${name} through persist and writes the latest save`, async () => {
      const save = structuredClone((v2[path] as { default: SaveV2 }).default);
      const character = await parseStoredCharacterAsync({ character: save });
      expect(character).not.toBeNull();
      const written = toSave(character!);
      expect(written.schemaVersion).toBe(SAVE_VERSION);
      for (const ability of written.abilities)
        expect(ability.abilityId ?? "").not.toMatch(
          /^(school|race|origin|path|class):/,
        );
    });
  }

  it("merges two v1 ids of one handbook ability", () => {
    const { save } = migrateV2ToV3(
      withAbilities(
        [
          { abilityId: "school:orez:prawdziwa_szarza", bought: true },
          {
            abilityId: "school:orez:prawdziwa_szarza",
            bought: false,
            helperNote: "x",
          },
        ],
        ["school:orez:prawdziwa_szarza", "school:orez:prawdziwa_szarza"],
      ),
    );
    expect(save.abilities).toEqual([
      {
        abilityId: "ability:orez:prawdziwa_szarza",
        bought: true,
        helperNote: "x",
      },
    ]);
    expect(save.abilityOrder).toEqual(["ability:orez:prawdziwa_szarza"]);
  });

  it("keeps an unmapped v1 ability as a custom one with its v1 text, and reports it", () => {
    const { save, report } = migrateV2ToV3(
      withAbilities(
        [
          { name: "Mine", description: "d", bought: true },
          {
            abilityId: "school:wladza_nad_zwierzetami:oswojenie",
            bought: true,
            helperNote: "note",
          },
        ],
        [
          "school:orez:triumf",
          "custom:0",
          "school:wladza_nad_zwierzetami:oswojenie",
        ],
      ),
      "2026-12-06T00:00:00.000Z",
    );
    expect(save.abilities[1]).toMatchObject({
      name: "Oswojenie",
      isPassive: false,
      puCost: 1,
      bought: true,
      helperNote: "note",
    });
    expect(save.abilities[1]).not.toHaveProperty("abilityId");
    expect(save.abilityOrder).toEqual([
      "ability:orez:triumf",
      "custom:0",
      "custom:1",
    ]);
    expect(report).toEqual([
      {
        kind: "unmappedAbility",
        id: "school:wladza_nad_zwierzetami:oswojenie",
        oldValue: "school:wladza_nad_zwierzetami:oswojenie",
        newValue: null,
        action: "keptAsCustomAbility",
      },
    ]);
    expect(save.migration).toMatchObject({ from: 2, report });
  });
});

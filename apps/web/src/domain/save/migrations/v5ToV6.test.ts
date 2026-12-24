/** Exercises v5 skill migration through the pure step and the shared load path. */
import { withLegacyInventory } from "@/test/legacySave";
import { createDefaultCharacter } from "@/types/character";
import { describe, expect, it } from "vitest";
import { parseStoredCharacterAsync } from "../persist";
import {
  SAVE_V5_VERSION,
  SAVE_V6_VERSION,
  type SaveV5,
  toSave,
} from "../saveV2";
import { migrateV5ToV6 } from "./v5ToV6";

const now = "2026-12-06T00:00:00.000Z";
const v5: SaveV5 = {
  ...withLegacyInventory(toSave(createDefaultCharacter())),
  schemaVersion: SAVE_V5_VERSION,
};

describe("v5 → v6 skill migration", () => {
  it("renames purchased skills, custom ranks, and modifier targets", () => {
    const modifier = {
      id: "gm:healing",
      target: { kind: "skill", skillKey: "pierwsza-pomoc", aspect: "chance" },
      amount: 5,
      source: "gm",
      label: "Healing",
      temporary: false,
      freeFromGm: true,
    } as const;
    const input: SaveV5 = {
      ...v5,
      skills: {
        "pierwsza-pomoc": { boughtLevels: [2] },
        "skill:pierwsza_pomoc_medycyna": { boughtLevels: [3] },
      },
      customSkillRanks: { "wyczucie-aury": 2 },
      modifiers: [modifier],
    };
    const { save, report } = migrateV5ToV6(input, now);
    expect(save.schemaVersion).toBe(SAVE_V6_VERSION);
    expect(save.skills).toEqual({
      "skill:pierwsza_pomoc_medycyna": { boughtLevels: [2, 3] },
    });
    expect(save.customSkillRanks).toEqual({ "skill:wyczucie_aury": 2 });
    expect(save.modifiers).toEqual([
      {
        ...modifier,
        target: {
          ...modifier.target,
          skillKey: "skill:pierwsza_pomoc_medycyna",
        },
      },
    ]);
    expect(report).toEqual([]);
    expect(input.schemaVersion).toBe(SAVE_V5_VERSION);
    expect(input.skills["pierwsza-pomoc"]).toEqual({ boughtLevels: [2] });
  });

  it("flags an unknown skill key and preserves it when re-saving", async () => {
    const input: SaveV5 = {
      ...v5,
      skills: { "unknown-skill": { boughtLevels: [1] } },
      customSkillRanks: { "unknown-skill": 2 },
    };
    const { save, report } = migrateV5ToV6(input, now);
    expect(save.skills).toEqual(input.skills);
    expect(report).toEqual([
      {
        kind: "unmappedSkill",
        id: "unknown-skill",
        oldValue: "unknown-skill",
        newValue: "unknown-skill",
        action: "flagged",
      },
    ]);
    expect(save.migration?.report).toContainEqual(report[0]);
    const character = await parseStoredCharacterAsync(
      { character: input },
      { now },
    );
    expect(character).not.toBeNull();
    if (!character) return;
    expect(toSave(character)).toMatchObject({
      skills: input.skills,
      customSkillRanks: input.customSkillRanks,
    });
  });

  it("returns an already-v6 save untouched", () => {
    const { save } = migrateV5ToV6(v5, now);
    const repeated = migrateV5ToV6(save, now);
    expect(repeated.save).toBe(save);
    expect(repeated.report).toEqual([]);
  });

  it("rewrites v1 skill picks while preserving existing and unrelated option IDs", async () => {
    const input: SaveV5 = {
      ...v5,
      classId: "class:lowca",
      grantChoices: {
        "class:lowca/advanced_skill": "mbs",
        "class:lotr/advanced_skill": "mistrzostwo_broni_bialej",
        "class:lowca/starter_ability": "mbs",
        "class:wojownik/characteristic": "sta",
      },
    };
    const { save, report } = migrateV5ToV6(input, now);
    expect(save.grantChoices).toEqual({
      ...input.grantChoices,
      "class:lowca/advanced_skill": "mistrzostwo_broni_strzeleckiej",
    });
    expect(report).toEqual([]);
    const character = await parseStoredCharacterAsync(input, { now });
    expect(
      character?.skills["skill:mistrzostwo_broni_strzeleckiej"]?.rank,
    ).toBeGreaterThanOrEqual(2);
  });
});

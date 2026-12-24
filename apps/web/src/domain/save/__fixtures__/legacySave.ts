/**
 * Why: a save in the form before v8 (one class pool in `energy`, with its name), for tests of the older migrations.
 * Use in: tests only. The version is the caller's.
 */
import { type SaveV7, toSave } from "@/domain/save/saveV2";
import type { V1CharacterRecord } from "@/domain/save/v1/types";
import { withLegacyInventory } from "@/test/legacySave";
import type { Character } from "@/types/character";

export const legacySaveOf = (
  character: Character | V1CharacterRecord,
): Omit<SaveV7, "schemaVersion"> => {
  const { resources, ...save } = withLegacyInventory(toSave(character));
  const {
    energy,
    rage,
    triumph,
    runicPower: _runic,
    custom,
    ...rest
  } = resources;
  return {
    ...save,
    alchemy: { completedQuestIds: [], ...save.alchemy },
    resources: {
      ...rest,
      other:
        "other" in character.resources
          ? character.resources.other
          : triumph === undefined
            ? (custom[0] ?? { name: "", current: 0, max: 0 })
            : { name: "Triumf", current: triumph },
      energy: energy ?? rage ?? 0,
      energyName:
        "energyName" in character.resources
          ? character.resources.energyName
          : energy === undefined
            ? "Gniew"
            : "Energia",
    },
  };
};

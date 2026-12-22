/**
 * Why: a save in the form before v8 (one class pool in `energy`, with its name), for tests of the older migrations.
 * Use in: tests only. The version is the caller's.
 */
import { type SaveV7, toSave } from "@/domain/save/saveV2";
import type { V1CharacterRecord } from "@/domain/save/v1/types";
import type { Character } from "@/types/character";

export const legacySaveOf = (
  character: Character | V1CharacterRecord,
): Omit<SaveV7, "schemaVersion"> => {
  const { schemaVersion: _version, resources, ...save } = toSave(character);
  const { energy, rage, ...rest } = resources;
  return {
    ...save,
    resources: {
      ...rest,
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

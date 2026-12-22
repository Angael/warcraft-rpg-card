/**
 * Why: characters that own both Energia and Gniew through a given handbook entry, for tests and stories.
 * Use in: tests and Storybook only.
 */
import {
  abilityOrderKeys,
  characterFromSave,
  toSave,
} from "@/domain/save/saveV2";
import { type Character, createDefaultCharacter } from "@/types/character";

/**
 * The entry decides the class: a path option brings its own path, a race's ability its race on a warrior, a bought
 * ability of a book makes a rogue. `edit` changes the character before the rules are applied.
 */
export const bothPools = (
  entryId: string,
  edit: (character: Character) => Character = (character) => character,
  raceId = "race:ludzie",
): Character => {
  const [kind, owner = "", path = ""] = entryId.split(":");
  const isPath = kind === "pathOption";
  const base = createDefaultCharacter();
  const characteristics = { ...base.characteristics };
  for (const stat of ["STA", "SPT", "INT", "CHA"] as const)
    characteristics[stat] = { ...characteristics[stat], base: 30 };
  const isRogue = owner.startsWith("ksiega_");
  const abilities = isRogue ? [{ abilityId: entryId, bought: true }] : [];
  const character = edit({
    ...base,
    name: "Obie pule",
    raceId,
    classId: `class:${isPath ? owner : isRogue ? "lotr" : "wojownik"}`,
    pathId: isPath ? `classPath:${owner}:${path}` : "",
    classPathId: isPath ? `classPath:${owner}:${path}` : "",
    pathOptionIds: isPath ? [entryId] : [],
    experience: { ...base.experience, level: 10 },
    characteristics,
    abilities: { ...base.abilities, abilities },
    resources: {
      ...base.resources,
      health: { current: 24, max: 0 },
      energy: { current: 11, max: 0 },
      stamina: { current: 6, max: 0 },
      energyName:
        owner === "wojownik" || !(isPath || isRogue) ? "Gniew" : "Energia",
    },
    isCreated: true,
  });
  const save = toSave(character);
  return characterFromSave({
    ...save,
    abilityOrder: abilityOrderKeys(character.abilities.abilities),
  });
};

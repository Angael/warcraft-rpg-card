/**
 * v7 kept a character's one class pool in `energy`, whose name said whether it is Energia or Gniew. v8 has a field for
 * each, so a warrior's points (and hand-made changes of their maximum) move from `energy` to `rage`.
 * Until v8 owning a "Zielarz" quest gave its reward, done or not. Now only a done quest does, so an owned one is marked
 * done: the sheet's numbers stay, and the player can take the mark back.
 */
import { ALCHEMY_QUESTS_BY_ID } from "@/domain/alchemy/handbookAlchemy";
import { SAVE_V8_VERSION, type SaveV7, type SaveV8 } from "../saveV2";

const withOwnedQuests = (
  completed: readonly string[],
  ownedIds: readonly (string | undefined)[],
): string[] => [
  ...new Set([
    ...completed,
    ...ownedIds.flatMap((id) => (id && ALCHEMY_QUESTS_BY_ID[id] ? [id] : [])),
  ]),
];

export const migrateV7ToV8 = (save: SaveV7): SaveV8 => {
  const { energy, energyName, ...resources } = save.resources;
  const isRage = /gniew/i.test(energyName);
  return {
    ...save,
    schemaVersion: SAVE_V8_VERSION,
    alchemy: {
      ...save.alchemy,
      completedQuestIds: withOwnedQuests(
        save.alchemy?.completedQuestIds ?? [],
        (save.abilities ?? []).map(({ abilityId }) => abilityId),
      ),
    },
    resources: { ...resources, [isRage ? "rage" : "energy"]: energy },
    modifiers: save.modifiers.map((modifier) =>
      isRage &&
      modifier.target.kind === "resourceMax" &&
      modifier.target.resource === "energy"
        ? { ...modifier, target: { ...modifier.target, resource: "rage" } }
        : modifier,
    ),
  };
};

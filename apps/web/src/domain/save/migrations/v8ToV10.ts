/**
 * v8 had one slot for an extra resource, told apart by its name: Triumf, Moc Runiczna or anything the player typed. v10
 * gives the first two a field of their own and keeps the player's as a list, so none pushes another out.
 * v8 also kept the player's marks of the "Zielarz" quests beside the counter of Preparation Points that measures them.
 * v10 has the counter alone, so a marked quest lifts it to its target: no reward is lost.
 * (9 is the item list of #116, made from v7 at the same time: ./v9ToV12.ts.)
 */
import { HERBALISM_QUESTS } from "@/domain/alchemy/handbookAlchemy";
import {
  CLASS_RESOURCES,
  type ClassResourceKey,
} from "@/domain/engine/classResources";
import { createDefaultCharacterAlchemyState } from "@/types/alchemy";
import {
  SAVE_VERSION,
  type SaveV8,
  type SaveV10,
  characterFromSave,
} from "../saveV2";

/** What the slot was, by the name on the sheet; players shorten Moc Runiczna. */
const knownKey = (name: string): ClassResourceKey | undefined => {
  const key = name.trim().toLocaleLowerCase("pl-PL");
  if (/^(energia runiczna|mr)$/.test(key)) return "runicPower";
  return CLASS_RESOURCES.find(
    (rule) => rule.name.toLocaleLowerCase("pl-PL") === key,
  )?.key;
};

/** The counter with the quests marked done counted in. */
export const herbalismWithMarks = (
  spent: number,
  completedQuestIds: readonly string[],
): number =>
  HERBALISM_QUESTS.reduce(
    (total, { id, target }) =>
      completedQuestIds.includes(id) ? Math.max(total, target) : total,
    spent,
  );

export const migrateV8ToV10 = (save: SaveV8): SaveV10 => {
  const { other, ...resources } = save.resources;
  const { completedQuestIds, ...alchemy } = {
    ...createDefaultCharacterAlchemyState(),
    ...save.alchemy,
  };
  const next: SaveV10 = {
    ...save,
    alchemy: {
      ...alchemy,
      herbalismPrepSpentTotal: herbalismWithMarks(
        alchemy.herbalismPrepSpentTotal,
        completedQuestIds ?? [],
      ),
    },
    schemaVersion: 10,
    resources: { ...resources, custom: [] },
    // The one class resource with a bonus to its maximum was Triumf ("Zwiększa bazową wartość Triumfu").
    modifiers: save.modifiers.map((modifier) =>
      modifier.target.kind === "resourceMax" &&
      (modifier.target.resource as string) === "classResource"
        ? { ...modifier, target: { ...modifier.target, resource: "triumph" } }
        : modifier,
    ),
  };
  const name = other?.name.trim() ?? "";
  const key = knownKey(name);
  // Only a character that owns the ability has the resource; otherwise it was the player's own one.
  // Items cannot give one, so the old inventory is left out.
  const owner = characterFromSave({
    ...next,
    schemaVersion: SAVE_VERSION,
    gear: [],
    companions: [],
    riddenCompanionId: null,
    extraPu: [],
  });
  if (key && owner.resources[key]) {
    next.resources[key] = other.current;
  } else if (name && other.max) {
    const { current, max } = other;
    next.resources.custom = [{ id: "1", name, current, max }];
  }
  return next;
};

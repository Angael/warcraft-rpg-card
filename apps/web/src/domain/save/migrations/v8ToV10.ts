/**
 * v8 had one slot for an extra resource, told apart by its name: Triumf, Moc Runiczna or anything the player typed. v10
 * gives the first two a field of their own and keeps the player's as a list, so none pushes another out.
 * (9 was only written by previews of the item list, #116.)
 */
import {
  CLASS_RESOURCE_RULES,
  type ClassResourceKey,
} from "@/domain/engine/classResources";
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
  return CLASS_RESOURCE_RULES.find(
    (rule) => rule.name.toLocaleLowerCase("pl-PL") === key,
  )?.key;
};

export const migrateV8ToV10 = (save: SaveV8): SaveV10 => {
  const { other, ...resources } = save.resources;
  const next: SaveV10 = {
    ...save,
    schemaVersion: SAVE_VERSION,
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
  if (key && characterFromSave(next).resources[key]) {
    next.resources[key] = other.current;
  } else if (name && other.max) {
    const { current, max } = other;
    next.resources.custom = [{ id: "1", name, current, max }];
  }
  return next;
};

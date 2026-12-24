/**
 * v7 kept a character's one class pool in `energy`, whose name said whether it is Energia or Gniew. v8 has a field for
 * each, so a warrior's points (and hand-made changes of their maximum) move from `energy` to `rage`.
 */
import { SAVE_V8_VERSION, type SaveV7, type SaveV8 } from "../saveV2";

export const migrateV7ToV8 = (save: SaveV7): SaveV8 => {
  const { energy, energyName, ...resources } = save.resources;
  const isRage = /gniew/i.test(energyName);
  return {
    ...save,
    schemaVersion: SAVE_V8_VERSION,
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

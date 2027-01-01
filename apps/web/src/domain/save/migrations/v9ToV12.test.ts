/** A v9 save (the item list of #116, v7 resources) must keep its items and get the resources of v12. */
import { legacySaveOf } from "@/domain/save/__fixtures__/legacySave";
import { bothPools } from "@/test/bothPools";
import { expect, it } from "vitest";
import { parseStoredCharacterAsync } from "../persist";
import type { SaveV7, SaveV9 } from "../saveV2";

const warrior = bothPools("pathOption:wojownik:rycerz:1:swiety_wojownik");
const resources: SaveV7["resources"] = {
  ...legacySaveOf(warrior).resources,
  energy: 2,
  energyName: "Gniew",
  other: { name: "Triumf", current: 1 },
};
const armband = {
  id: "a",
  name: "Opaska",
  type: "other" as const,
  count: 1,
  weight: 0,
  notes: "+3 STA",
  enabledBonuses: [0],
};

it("a v9 save keeps its items and gets separate resources", async () => {
  const {
    weapons: _weapons,
    bumBonusFromEquipment: _um,
    equipment: { armor: _armor, inventoryNotes: _notes, ...equipment },
    ...shared
  } = legacySaveOf(warrior);
  const save: SaveV9 = {
    ...shared,
    schemaVersion: 9,
    resources,
    equipment,
    gear: [armband],
  };
  const loaded = await parseStoredCharacterAsync({ character: save });
  expect(loaded?.gear).toEqual([armband]);
  expect(loaded?.characteristics.STA.equipment).toBe(3);
  expect(loaded?.resources.rage?.current).toBe(2);
  expect(loaded?.resources.triumph?.current).toBe(1);
  expect(loaded?.resources.custom.map(({ id }) => id)).toEqual([
    "determinacja",
  ]);
});

it("reads both shapes that were written as version 8", async () => {
  const old = { ...legacySaveOf(warrior), schemaVersion: 8, resources };
  const { energyName: _name, energy, ...rest } = resources;
  for (const shape of [resources, { ...rest, rage: energy }]) {
    const loaded = await parseStoredCharacterAsync({
      character: { ...old, resources: shape },
    });
    expect(loaded?.resources.rage?.current).toBe(2);
    expect(loaded?.resources.triumph?.current).toBe(1);
  }
});

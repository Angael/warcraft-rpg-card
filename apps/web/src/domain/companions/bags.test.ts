/** Saddlebags: moving items between the character and a mount, and what they stop doing there. */
import {
  characterArmor,
  characterLoad,
} from "@/domain/character/combatSummary";
import { createGear, isBattleGear } from "@/domain/character/gear";
import {
  addCompanion,
  moveGear,
  removeCompanion,
} from "@/domain/character/mutations";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { type Character, createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import { companionBags } from "./bags";

const owner: Character = addCompanion(
  {
    ...createDefaultCharacter(),
    gear: [
      createGear({ id: "helmet", name: "Hełm", armorValue: 2, weight: 1 }),
      createGear({
        id: "ring",
        name: "Pierścień",
        notes: "+3 INT",
        enabledBonuses: [0],
      }),
      createGear({ id: "rope", name: "Lina", count: 3, weight: 5 }),
      createGear({ id: "sword", name: "Miecz", weight: 1 }),
    ],
  },
  {
    id: "horse",
    kind: "mount",
    creatureId: "creature:wierzchowiec_bojowy_duzy",
    name: "Gallant",
    health: null,
    active: true,
    note: "",
  },
);
const bagsOf = ({ companions, gear }: Character) =>
  companionBags(companions, gear, null);

it("packed items weigh on the mount and give the character nothing", () => {
  const packed = moveGear(owner, ["helmet", "ring", "sword"], "horse");
  expect(characterLoad(owner)).toBe(17);
  expect(characterLoad(packed)).toBe(15);
  expect(bagsOf(packed)[0]).toMatchObject({
    name: "Gallant",
    load: 2,
    over: 0,
  });
  expect(characterArmor(owner) - characterArmor(packed)).toBe(2);
  const int = (character: Character) =>
    deriveCharacter(character).characteristics.INT.total;
  expect(int(owner) - int(packed)).toBe(3);
  expect(packed.gear.some(isBattleGear)).toBe(false);

  const back = moveGear(packed, ["helmet", "ring"], null);
  // The bonus works again; armour waits to be put on.
  expect(int(back)).toBe(int(owner));
  expect(back.gear.find(({ id }) => id === "helmet")?.stowed).toBe(true);
});

it("splits a stack and joins it again without copies", () => {
  const one = moveGear(owner, ["rope"], "horse", 1);
  const two = moveGear(one, ["rope"], "horse", 1);
  const ropes = ({ gear }: Character) =>
    gear
      .filter(({ name }) => name === "Lina")
      .map(({ count, carriedBy }) => [count, carriedBy]);
  expect(ropes(two)).toEqual([
    [1, undefined],
    [2, "horse"],
  ]);
  const all = moveGear(two, ["rope"], "horse");
  expect(ropes(all)).toEqual([[3, "horse"]]);
  expect(new Set(two.gear.map(({ id }) => id)).size).toBe(two.gear.length);
});

it("says by how much a bag is too heavy", () => {
  const packed = moveGear(owner, ["rope"], "horse");
  const [bag] = bagsOf(packed);
  expect(bag?.over).toBe(15 - (bag?.capacity ?? 0));
});

it("survives a save, and a lost mount leaves its load to the character", () => {
  const packed = moveGear(owner, ["rope"], "horse");
  expect(characterFromSave(toSave(packed)).gear).toEqual(packed.gear);
  expect(characterLoad(removeCompanion(packed, "horse"))).toBe(17);
  const orphaned = characterFromSave({ ...toSave(packed), companions: [] });
  expect(characterLoad(orphaned)).toBe(17);
});

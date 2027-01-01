/** The upgrade must not change a number on the sheet. Cases are modelled on real backpacks. */
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { withLegacyInventory } from "@/test/legacySave";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import { expect, it } from "vitest";
import type { LegacyWeapon } from "../legacyInventory";
import { createDefaultLoadedCharacter } from "../persist";
import { type SaveV11, characterFromSave, toSave } from "../saveV2";
import { migrateV11ToV12 } from "./v11ToV12";
import { migrateV12ToV13 } from "./v12ToV13";
import { migrateV13ToV14 } from "./v13ToV14";
import { migrateV14ToV15 } from "./v14ToV15";
import { migrateV15ToV16 } from "./v15ToV16";
import { migrateV16ToV17 } from "./v16ToV17";
import { migrateV17ToV18 } from "./v17ToV18";
import { migrateV18ToV19 } from "./v18ToV19";
import { migrateV19ToV20 } from "./v19ToV20";
import { migrateV20ToV21 } from "./v20ToV21";

function v11({
  totals = {},
  um = 0,
  weapons = [],
  notes = "",
}: {
  totals?: Partial<Record<Characteristic, number>>;
  um?: number;
  weapons?: Partial<LegacyWeapon>[];
  notes?: string;
}): SaveV11 {
  const save = withLegacyInventory(toSave(createDefaultLoadedCharacter()));
  return {
    ...save,
    schemaVersion: 11,
    bumBonusFromEquipment: um,
    modifiers: CHARACTERISTICS.flatMap((stat) =>
      totals[stat]
        ? [
            {
              id: `equipment:${stat}`,
              source: "equipment",
              target: { kind: "characteristic" as const, stat },
              amount: totals[stat],
              label: "Ekwipunek",
              temporary: false,
              freeFromGm: false,
            },
          ]
        : [],
    ),
    weapons: weapons.map((weapon) => ({
      name: "",
      type: "other",
      damage: "",
      hitModifier: 0,
      count: 1,
      weight: 0,
      notes: "",
      ...weapon,
    })),
    equipment: { ...save.equipment, inventoryNotes: notes },
  };
}

function upgrade(save: SaveV11) {
  const before = structuredClone(save);
  const next = migrateV20ToV21(
    migrateV19ToV20(
      migrateV18ToV19(
        migrateV17ToV18(
          migrateV16ToV17(
            migrateV15ToV16(
              migrateV14ToV15(
                migrateV13ToV14(migrateV12ToV13(migrateV11ToV12(save))),
              ),
            ),
          ),
        ),
      ),
    ),
  );
  expect(save).toEqual(before);
  expect(next.modifiers.some((m) => m.source === "equipment")).toBe(false);
  const character = characterFromSave(next);
  for (const stat of CHARACTERISTICS)
    expect(character.characteristics[stat].equipment).toBe(
      save.modifiers.find(
        (m) => m.target.kind === "characteristic" && m.target.stat === stat,
      )?.amount ?? 0,
    );
  expect(deriveCharacter(character).magicSkill.equipment).toBe(
    save.bumBonusFromEquipment,
  );
  expect(toSave(characterFromSave(toSave(character)))).toEqual(
    toSave(character),
  );
  return next.gear;
}

it("merges an item written in two places and counts its bonus once", () => {
  const gear = upgrade(
    v11({
      totals: { STA: 3, SPT: 2 },
      weapons: [
        { name: 'Opończa panicza na "N"', notes: "+3 STA, chroni" },
        { name: "Krzyż Światła", notes: "Wzmacniasz uzdrowienie" },
      ],
      notes:
        '- zielona peleryna - Opończa panicza na "N" - +3 STA, chroni\n- krzyż światła +2 SPT (Wzmacniasz uzdrowienie)',
    }),
  );
  expect(gear).toHaveLength(2);
  expect(gear[0]).toMatchObject({ type: "other", enabledBonuses: [0] });
  expect(gear[1]).toMatchObject({
    name: "Krzyż Światła",
    notes: "+2 SPT (Wzmacniasz uzdrowienie)",
    enabledBonuses: [0],
  });
});

it("keeps two items apart when the match is uncertain", () => {
  const twice = v11({
    weapons: [{ name: "Miecz" }, { name: "Miecz" }],
    notes: "Miecz 1 j",
  });
  expect(upgrade(twice)).toHaveLength(3);
});

it("merges gloves from the backpack into the worn piece that only names the material", () => {
  const save = v11({ notes: "Skórzane rękawice\nSkórzane buty" });
  save.equipment.armor = [
    { slot: "Ręce", name: "Skórzany", armorValue: 0.5, weight: 0, notes: "" },
  ];
  expect(upgrade(save)).toMatchObject([
    { name: "Skórzane rękawice", slot: "Ręce", armorValue: 0.5 },
    { name: "Skórzane buty", slot: "Nogi", armorValue: 0 },
  ]);
});

it("puts totals no description explains into one active item", () => {
  const all = Object.fromEntries(CHARACTERISTICS.map((stat) => [stat, 4]));
  const gear = upgrade(
    v11({ totals: { ...all, INT: 11 }, um: 3, notes: "Czapka +7 INT" }),
  );
  expect(gear.at(-1)).toMatchObject({
    name: "Premie wyposażenia",
    notes: "+4 do wszystkich cech\n+3 UM",
  });
});

it("names random bonuses and the staff's UM when the totals are unambiguous", () => {
  const gear = upgrade(
    v11({
      totals: { WS: 2, SPT: 2 },
      um: 5,
      notes:
        "Kostur 1j\nZnak lasu (+2 losowej statystyki, +2 losowej statystyki)",
    }),
  );
  expect(gear.map((item) => item.notes)).toEqual(["+5 UM", "+2 WS, +2 SPT"]);
});

it("leaves bonuses off when the player never counted them", () => {
  const [item] = upgrade(v11({ notes: "Broszka +2 INT" }));
  expect(item?.enabledBonuses).toBeUndefined();
});

import { describe, expect, it } from "vitest";
import { gearFromText } from "./gear";
import {
  GEAR_CATALOG,
  gearFromCatalog,
  namedAlchemy,
  namedItem,
  suggestGear,
} from "./gearCatalog";

const named = (name: string) => {
  const found = GEAR_CATALOG.find((item) => item.name === name);
  if (!found) throw new Error(`Not in the catalog: ${name}`);
  return found;
};

describe("handbook items for the inventory", () => {
  it("reads weight, description and the numbers of each type", () => {
    expect(named("Mikstura Lecząca")).toEqual({
      alchemyId: "recipe:mikstura_leczaca",
      name: "Mikstura Lecząca",
      type: "potion",
      weight: 0.25,
      notes: "Po wypiciu przywraca 1d8+2+1/15 INT Życia.",
    });
    expect(named("Kostur")).toMatchObject({
      type: "melee",
      damage: "1d8+1/10 STR",
      weaponKind: "staff",
      twoHanded: true,
      weight: 1.5,
    });
    expect(named("Harpun")).toMatchObject({ type: "thrown", weight: 1 });
    expect(named("Hełm lekki")).toMatchObject({
      type: "armor",
      slot: "Głowa",
      armorKind: "light",
      armorValue: 0.75,
      weight: 0.5,
    });
    expect(named("Tarcza")).toMatchObject({ type: "shield", blockChance: 15 });
    expect(named("Zbroja z tkaniny wierzchowca")).toMatchObject({
      type: "other",
      weight: 1.5,
    });
    expect(named("Granat")).toMatchObject({ type: "thrown", damage: "1d8+3" });
    expect(named("Strzelba Ognia")).toMatchObject({
      type: "ranged",
      damage: "1d10+3",
      magical: true,
      weight: 2.5,
    });
    expect(named("Arkano-Amplifikator M4N4").notes).toContain(
      "Zwiększa UM o 5",
    );
  });

  it("has each name once, without markup, and no enchantments or mounts", () => {
    const names = GEAR_CATALOG.map((item) => item.name.toLowerCase());
    expect(new Set(names).size).toBe(names.length);
    for (const { name, notes } of GEAR_CATALOG) {
      expect(name).not.toMatch(/^1x |undefined/);
      expect(notes).not.toMatch(/\[\[|\*\*|^#/m);
    }
    expect(names).not.toContain("buty szybkości");
    expect(names).not.toContain("mega gorący pręt");
    // The herb with its description, not the shop row.
    expect(named("Krew Królów").notes).not.toBe("");
  });

  it("finds items by a part of the name, without diacritics", () => {
    expect(suggestGear("mikstura lecz")[0]?.name).toBe("Mikstura Lecząca");
    expect(suggestGear("helm").map((item) => item.name)).toContain(
      "Hełm płytowy",
    );
    expect(suggestGear("mikstura życia").map((item) => item.name)).toContain(
      "Mikstura Lecząca",
    );
    expect(suggestGear("m")).toEqual([]);
    expect(suggestGear("Broszka Alor'el")).toEqual([]);
  });

  it("knows a whole name, also with a bracket in it", () => {
    const written = (text: string) => {
      const read = gearFromText(text);
      return namedItem(suggestGear(read.name), read)?.name;
    };
    expect(written("2x kostur +3 INT")).toBe("Kostur");
    expect(written("butelka feromonów (T)")).toBe("Butelka Feromonów (T)");
    expect(written("Butelka feromonów")).toBe("Butelka Feromonów (T)");
    expect(written("Lina [10 metrów]")).toBe("Lina [10 metrów]");
    // Two items have this name, and the bracket tells them apart.
    expect(written("Radiostacja")).toBeUndefined();
    expect(written("Radiostacja [Stacjonarna]")).toBe(
      "Radiostacja [Stacjonarna]",
    );
    expect(written("mikstura lecz")).toBeUndefined();
    const bottle = named("Butelka Feromonów (T)");
    expect(
      gearFromCatalog(bottle, gearFromText("butelka feromonów (T)")).notes,
    ).toBe("");
  });

  it("links a plant to the handbook and keeps only the player's note", () => {
    const written = gearFromText("3x czarny lotos (od Zhaary) 2 j");
    const lotus = namedAlchemy(written);
    expect(lotus && gearFromCatalog(lotus, written)).toEqual({
      id: expect.any(String),
      alchemyId: "ingredient:czarny_lotos",
      name: "Czarny Lotos",
      type: "other",
      count: 3,
      weight: 0.05,
      notes: "od Zhaary",
    });
    expect(namedAlchemy(gearFromText("Kostur"))).toBeUndefined();
  });

  it("keeps the quantity, weight and bonuses the player wrote", () => {
    expect(
      gearFromCatalog(named("Kostur"), gearFromText("2x kostur +3 INT 2 j")),
    ).toMatchObject({
      name: "Kostur",
      count: 2,
      weight: 1,
      notes: `+3 INT\n${named("Kostur").notes}`,
    });
    // Its name reads as armour worn by the character.
    expect(
      gearFromCatalog(
        named("Zbroja lekka wierzchowca"),
        gearFromText("zbroja"),
      ),
    ).toMatchObject({ type: "other", typePicked: true, weight: 5 });
  });
});

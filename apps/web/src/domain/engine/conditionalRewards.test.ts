/** Check handbook thresholds against the actual inventory and recipe spending on a live sheet. */
import { ALCHEMY_RECIPES } from "@/domain/alchemy/handbookAlchemy";
import { boughtRecipeCount } from "@/domain/alchemy/recipeSlots";
import { createGear } from "@/domain/character/gear";
import { createDefaultCharacter } from "@/types/character";
import { CHARACTERISTICS } from "@/types/enums";
import { expect, it } from "vitest";
import { deriveCharacter } from "./characterDerived";

it("counts cloth and leather independently, skipping stowed, empty and packed armour", () => {
  const c = createDefaultCharacter();
  c.classId = "class:szaman";
  c.pathId = "classPath:szaman:wiedzma";
  const base = deriveCharacter(c).characteristics;
  const cloth = createGear({
    type: "armor",
    name: "Szata",
    armorKind: "cloth",
  });
  const leather = createGear({
    type: "armor",
    name: "Buty",
    armorKind: "leather",
  });
  c.gear = [
    cloth,
    leather,
    { ...cloth, id: "empty", count: 0 },
    { ...leather, id: "packed", carriedBy: "pony" },
    { ...cloth, id: "off", stowed: true },
  ];
  const stats = deriveCharacter({ ...c }).characteristics;
  for (const stat of ["AGY", "STA", "SPT", "INT"] as const)
    expect(stats[stat].total - base[stat].total).toBe(stat === "INT" ? 2 : 1);
});

const recipes = ALCHEMY_RECIPES.filter((r) => r.puCost > 0).map((r) => r.id);
it("ignores free slots, free recipes, unknown ids and duplicate entries", () => {
  const ids = ALCHEMY_RECIPES.filter((r) => r.circle === 1 && r.puCost > 0)
    .slice(0, 3)
    .map((r) => r.id);
  expect(
    boughtRecipeCount(
      [
        ...ids,
        ...ids,
        ...ALCHEMY_RECIPES.filter((r) => !r.puCost).map((r) => r.id),
        "missing",
      ],
      (circle) => (circle === 1 ? 2 : 0),
    ),
  ).toBe(1);
});

it("grants all nine stats every five purchases and destiny strictly above twenty", () => {
  const c = createDefaultCharacter();
  c.classId = "class:mnich";
  c.pathId = "classPath:mnich:droga_ziol";
  c.pathOptionIds = ["pathOption:mnich:droga_ziol:19:kolekcjoner_panaceum"];
  c.experience.level = 19;
  const base = deriveCharacter(c);
  for (const count of [4, 5, 20, 21, 25, 30]) {
    const d = deriveCharacter({
      ...c,
      alchemy: { ...c.alchemy, knownRecipeIds: recipes.slice(0, count) },
    });
    for (const key of CHARACTERISTICS)
      expect(
        d.characteristics[key].total - base.characteristics[key].total,
      ).toBe(Math.min(5, Math.floor(count / 5)));
    expect(
      d.resources.destinyPoints.max - base.resources.destinyPoints.max,
    ).toBe(count > 20 ? 1 : 0);
  }
});

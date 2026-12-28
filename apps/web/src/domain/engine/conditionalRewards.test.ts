import { ALCHEMY_RECIPES } from "@/domain/alchemy/handbookAlchemy";
import { boughtRecipeCount } from "@/domain/alchemy/recipeSlots";
import { createGear } from "@/domain/character/gear";
/** Check handbook thresholds against the actual inventory and recipe spending on a live sheet. */
import { moveGear } from "@/domain/character/mutations/equipment";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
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

it("keeps the harpoon link through renames and a save, never guesses it during migration", async () => {
  const c = createDefaultCharacter();
  c.classId = "class:wojownik";
  c.pathId = "classPath:wojownik:pogromca";
  c.experience.level = 10;
  c.pathOptionIds = [
    "pathOption:wojownik:pogromca:10:orez_pogromcy_specjalizacja_orez",
  ];
  const item = createGear({
    type: "melee",
    name: "Błękit",
    rewardId: "pathOption:wojownik:pogromca:1:harpun",
    inUse: true,
  });
  c.gear = [item];
  const save = toSave(c);
  const old = await parseStoredCharacterAsync({
    character: { ...save, schemaVersion: 15 },
  });
  if (!old) throw Error("v15 save failed");
  expect(old.gear[0]?.rewardId).toBeUndefined();
  const base = deriveCharacter(old);
  const d = deriveCharacter(characterFromSave(save));
  for (const stat of ["STR", "STA", "PER", "AGY"] as const)
    expect(
      d.characteristics[stat].total - base.characteristics[stat].total,
    ).toBe(4);
  expect(d.skills["skill:parada"]?.chanceBonus.total).toBe(
    (base.skills["skill:parada"]?.chanceBonus.total ?? 0) + 5,
  );
  expect(
    deriveCharacter(moveGear(c, [item.id], "pony")).characteristics.STR.total,
  ).toBe(base.characteristics.STR.total);
});
it("requires both a completed quest and a held grimoire", () => {
  const c = createDefaultCharacter();
  c.classId = "class:czarnoksieznik";
  c.experience.level = 10;
  const rewardId = "talent:czarnoksieznik:5:grymuar";
  c.talentIds = [rewardId];
  c.gear = [
    createGear({ name: "Grymuar", type: "other", rewardId, inUse: true }),
  ];
  const before = deriveCharacter(c);
  const done = { ...c, quests: { [rewardId]: { done: true } } };
  const after = deriveCharacter(done);
  for (const stat of ["INT", "SPT"] as const) {
    expect(
      after.characteristics[stat].total - before.characteristics[stat].total,
    ).toBe(3);
    expect(
      deriveCharacter({ ...done, gear: [] }).characteristics[stat].total,
    ).toBe(before.characteristics[stat].total);
  }
});

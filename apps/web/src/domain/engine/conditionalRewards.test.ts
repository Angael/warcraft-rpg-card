/** Handbook thresholds and restricted rewards on a live sheet. */
import { isForm } from "@/domain/abilities/abilityTypes";
import { ALCHEMY_RECIPES } from "@/domain/alchemy/handbookAlchemy";
import { boughtRecipeCount } from "@/domain/alchemy/recipeSlots";
import { createGear } from "@/domain/character/gear";
import { moveGear } from "@/domain/character/mutations/equipment";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { createDefaultCharacter } from "@/types/character";
import { CHARACTERISTICS } from "@/types/enums";
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { expect, it } from "vitest";
import { deriveCharacter } from "./characterDerived";
import { derive } from "./derive";
import { inputsFromCharacter } from "./inputs";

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

it("charges the Avenger's agility penalty once for either armour type", () => {
  const c = createDefaultCharacter();
  c.classId = "class:lotr";
  c.pathId = "classPath:lotr:msciciel";
  c.experience.level = 8;
  c.pathOptionIds = ["pathOption:lotr:msciciel:8:pancerz_sprawiedliwosci"];
  const light = createGear({
    type: "armor",
    name: "Napierśnik",
    armorKind: "light",
  });
  const plate = createGear({ type: "armor", name: "Hełm", armorKind: "plate" });
  const agility = deriveCharacter(c).characteristics.AGY.total;
  for (const gear of [[light], [plate], [light, plate]]) {
    expect(deriveCharacter({ ...c, gear }).characteristics.AGY.total).toBe(
      agility - 4,
    );
  }
  expect(
    deriveCharacter({ ...c, gear: [{ ...light, stowed: true }] })
      .characteristics.AGY.total,
  ).toBe(agility);
});

it.each([
  ["druid_pazura", "ability:dzikosc:forma_niedzwiedzia", 3],
  ["druid_szponu", "ability:dzikosc:forma_wrony", 3],
  ["druid_ksiezyca", "ability:rownowaga:ksiezycowy_ogien", 0],
] as const)(
  "grants the starting ability of %s and counts only forms",
  (option, ability, bonus) => {
    const c = createDefaultCharacter();
    c.classId = "class:druid";
    c.pathId = "classPath:druid:nauki_cenariusa";
    c.experience.level = 3;
    c.pathOptionIds = [`pathOption:druid:nauki_cenariusa:1:${option}`];
    const inputs = inputsFromCharacter(c);
    const base = derive({ ...inputs, level: 2 }).characteristics.SPT.total;
    const sheet = derive(inputs);
    expect(sheet.abilities[ability]).toBeDefined();
    expect(sheet.characteristics.SPT.total).toBe(base + bonus);
  },
);

it("counts a granted and bought form once, including a different learned animal form", () => {
  const c = createDefaultCharacter();
  c.classId = "class:druid";
  c.pathId = "classPath:druid:nauki_cenariusa";
  c.experience.level = 3;
  c.pathOptionIds = ["pathOption:druid:nauki_cenariusa:1:druid_pazura"];
  const inputs = inputsFromCharacter(c);
  const base = derive(inputs).characteristics.SPT.total;
  inputs.boughtAbilityIds = [
    "ability:dzikosc:forma_niedzwiedzia",
    "ability:dzikosc:forma_kota",
    "ability:ksiega_moczarow:forma_zaby",
    "ability:dzikosc:wejscie_w_cienie",
    "ability:harmonia_zywiolow:duch_wilka",
  ];
  expect(derive(inputs).characteristics.SPT.total).toBe(base + 6);
});

it("the worgen's own form counts for Bliskość Natury, and only true forms do", () => {
  const c = createDefaultCharacter();
  c.classId = "class:druid";
  c.pathId = "classPath:druid:nauki_cenariusa";
  c.experience.level = 3;
  const spirit = (level: number) =>
    derive({ ...inputsFromCharacter(c), level }).characteristics.SPT.total;
  const bonus = () => spirit(3) - spirit(2);
  expect(bonus()).toBe(0);
  c.raceId = "race:krolestwo_gilneas";
  c.originId = "origin:krolestwo_gilneas:worgeni";
  expect(bonus()).toBe(3);
  expect(
    HANDBOOK_ENTRIES.filter((e) => isForm(e.id)).map((e) => e.name),
  ).toEqual([
    "Forma Wilka",
    "Forma Kota",
    "Forma Niedźwiedzia",
    "Forma Wrony",
    "Forma Jelenia",
    "Forma Morsa",
    "Forma Żaby",
    "Forma Krokoliszka",
  ]);
});

it("base CHA with its development funds the extra pact pool, never the bonus from INT", () => {
  const c = createDefaultCharacter();
  c.classId = "class:czarnoksieznik";
  c.pathId = "classPath:czarnoksieznik:prawnik_z_piekla_rodem";
  c.experience.level = 7;
  const id = "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:7:zlotousty";
  const sourceId = "pathLevel:czarnoksieznik:prawnik_z_piekla_rodem:7";
  c.pathOptionIds = [id];
  c.characteristics.CHA.base = 24;
  c.characteristics.CHA.development = 15;
  c.characteristics.INT.base = 30;
  const before = deriveCharacter(c);
  expect(before.characteristics.CHA.total).toBeGreaterThan(40);
  expect(before.abilityPointPools.some((p) => p.sourceId === sourceId)).toBe(
    false,
  );
  const inputs = inputsFromCharacter(c);
  for (const development of [20, 60]) {
    inputs.characteristics.CHA.development = development;
    expect(
      derive(inputs).abilityPointPools.filter((p) => p.sourceId === sourceId),
    ).toEqual([
      { sourceId, amount: 3, schoolIds: ["abilitySchool:ksiega_paktow"] },
    ]);
  }
});

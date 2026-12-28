import { createGear } from "@/domain/character/gear";
import { moveGear } from "@/domain/character/mutations/equipment";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { statBreakdowns } from "@/lib/statBreakdowns";
import { createDefaultCharacter } from "@/types/character";
/** Equipment conditions must survive a save and change both the live total and its explanation. */
import { choiceKey } from "@wrpg/handbook";
import { expect, it } from "vitest";
import { deriveCharacter } from "./characterDerived";

const shield = createGear({
  type: "shield",
  name: "Pawęż",
  blockChance: 15,
  inUse: true,
});
function gladiator() {
  const c = createDefaultCharacter();
  c.classId = "class:wojownik";
  c.pathId = "classPath:wojownik:gladiator";
  c.experience.level = 7;
  c.pathOptionIds = ["pathOption:wojownik:gladiator:7:specjalizacja_tarcze"];
  return c;
}

it("Gladiator gets one armour bonus and a separate chance for each held shield", () => {
  const c = gladiator();
  const base = deriveCharacter(c).armorBonus.total;
  const owner = characterFromSave(
    toSave({
      ...c,
      gear: [shield, { ...shield, id: "other", blockChance: 10 }],
    }),
  );
  const derived = deriveCharacter(owner);
  expect(derived.armorBonus.total).toBe(base + 1);
  const blocks = statBreakdowns(owner, derived).blocks;
  expect(blocks.map((b) => b.breakdown.result)).toEqual(["20", "15"]);
  expect(blocks[0]?.breakdown.terms).toContainEqual(
    expect.objectContaining({
      label: "Ścieżka: Gladiator (poziom 7)",
      value: 5,
    }),
  );
  const packed = moveGear(owner, [shield.id, "other"], "horse");
  expect(deriveCharacter(packed).armorBonus.total).toBe(base);
  expect(
    deriveCharacter(moveGear(packed, [shield.id], null)).armorBonus.total,
  ).toBe(base);
});

it("v13 shields stay packed until chosen and keep the written block chance", async () => {
  const c = gladiator();
  c.gear = [
    createGear({ type: "shield", name: "Pawęż", notes: "15% na Blok" }),
  ];
  const old = { ...toSave(c), schemaVersion: 13 };
  const loaded = await parseStoredCharacterAsync({ character: old });
  if (!loaded) throw Error("failed migration");
  expect(statBreakdowns(loaded, deriveCharacter(loaded)).blocks).toEqual([]);
  const held = {
    ...loaded,
    gear: loaded.gear.map((item) => ({ ...item, inUse: true })),
  };
  expect(
    statBreakdowns(held, deriveCharacter(held)).blocks[0]?.breakdown.result,
  ).toBe("20");
});

it("the spellbreaker's block scales with INT only while holding a shield", () => {
  const c = createDefaultCharacter();
  c.classId = "class:paladyn";
  c.pathId = "classPath:paladyn:lamacz_zaklec";
  c.experience.level = 9;
  c.pathOptionIds = ["pathOption:paladyn:lamacz_zaklec:9:tarcza_swiatla"];
  c.characteristics.INT.base = 35;
  expect(deriveCharacter(c).derivedStats.blockChance.bonus.total).toBe(0);
  const d = deriveCharacter({ ...c, gear: [shield] });
  expect(d.derivedStats.blockChance.bonus.total).toBe(
    1 + Math.floor(d.characteristics.INT.total / 15),
  );
});

it("Mogu counts used magic gear, including worn armour, but not a whole stack or a mount's bags", () => {
  const c = createDefaultCharacter();
  c.raceId = "race:mogu";
  const base = deriveCharacter(c);
  const mage = {
    ...c,
    gear: [
      { ...shield, magical: true, count: 3 },
      createGear({ type: "armor", name: "Hełm", magical: true }),
      { ...shield, id: "packed", carriedBy: "horse" },
    ],
  };
  const d = deriveCharacter(mage);
  expect(d.characteristics.SPT.total).toBe(base.characteristics.SPT.total + 2);
  expect(d.resistanceBonus.total).toBe(base.resistanceBonus.total + 1);
  expect(
    deriveCharacter({
      ...mage,
      gear: [...mage.gear, createGear({ type: "armor", name: "Buty" })],
    }).resistanceBonus.total,
  ).toBe(base.resistanceBonus.total);
});

it("the hammer and staff affect parry only in hand, without matching names", () => {
  const c = createDefaultCharacter();
  c.classId = "class:wojownik";
  c.pathId = "classPath:wojownik:kowal_wojenny";
  c.experience.level = 3;
  c.pathOptionIds = ["pathOption:wojownik:kowal_wojenny:3:mlot_kowala"];
  const weapon = createGear({
    type: "melee",
    name: "Kostur",
    weaponKind: "hammer",
  });
  const d = deriveCharacter({ ...c, gear: [{ ...weapon, inUse: true }] });
  const base = deriveCharacter({ ...c, gear: [weapon] });
  expect(d.skills["skill:parada"]?.chanceBonus.total).toBe(
    (base.skills["skill:parada"]?.chanceBonus.total ?? 0) + 3,
  );
  expect(d.derivedStats.meleeHit.bonus.total).toBe(5);
  expect(d.improvisedHit.total).toBe(base.improvisedHit.total);
  expect(base.derivedStats.meleeHit.bonus.total).toBe(0);
});

it("the same passive bought from two books counts once", () => {
  const parry = (...books: string[]) => {
    const c = createDefaultCharacter();
    c.gear = [
      {
        ...createGear({ type: "melee", name: "Kij", weaponKind: "staff" }),
        inUse: true,
      },
    ];
    c.abilities.abilities = books.map((book) => ({
      abilityId: `ability:${book}:podstawy_korzystania_z_rozdzek_i_kosturow`,
      bought: true,
    }));
    return deriveCharacter(c).skills["skill:parada"]?.chanceBonus.total ?? 0;
  };
  expect(parry("dyscyplina")).toBe(parry() + 5);
  expect(parry("dyscyplina", "cierpienie", "ksiega_mocy_tajemnych")).toBe(
    parry() + 5,
  );
});

it("Goła Doskonałość scales every characteristic and switches off when the torso is covered", () => {
  const c = createDefaultCharacter();
  c.classId = "class:mnich";
  c.pathId = "classPath:mnich:droga_ostrza";
  c.experience.level = 11;
  c.pathOptionIds = ["pathOption:mnich:droga_ostrza:11:gola_doskonalosc"];
  const uncovered = deriveCharacter(c);
  const covered = deriveCharacter({
    ...c,
    gear: [createGear({ name: "Kaftan", type: "armor", slot: "Tułów" })],
  });
  expect(uncovered.armorBonus.total).toBe(covered.armorBonus.total + 1);
  for (const key of [
    "WS",
    "BS",
    "INT",
    "SPT",
    "STA",
    "CHA",
    "STR",
    "PER",
    "AGY",
  ] as const)
    expect(uncovered.characteristics[key].total).toBe(
      covered.characteristics[key].total + 4,
    );
});

it("averages only an exact pair held with the Shieldbearer's passive", () => {
  const character = createDefaultCharacter();
  character.classId = "class:paladyn";
  character.pathId = "classPath:paladyn:tarczownik";
  const key = choiceKey(
    "pathOption:paladyn:tarczownik:1:droga_wyrozumialosci",
    "narzedzie",
  );
  character.grantChoices[key] = "dwie_tarcze";
  character.gear = [
    createGear({ type: "shield", name: "Pawęż", blockChance: 15, inUse: true }),
    createGear({
      type: "shield",
      name: "Puklerz",
      blockChance: 20,
      inUse: true,
    }),
  ];
  const blocks = (owner: typeof character) =>
    statBreakdowns(owner, deriveCharacter(owner)).blocks.map(
      (b) => b.breakdown.result,
    );
  expect(blocks(character)).toEqual(["22,5"]);
  expect(blocks({ ...character, gear: character.gear.slice(0, 1) })).toEqual([
    "15",
  ]);
  expect(blocks({ ...character, gear: [...character.gear, shield] })).toEqual([
    "15",
    "20",
    "15",
  ]);
  expect(
    blocks({ ...character, grantChoices: { [key]: "wielka_tarcza_opieki" } }),
  ).toEqual(["15", "20"]);
});

it("Barbarzyńca raises both ordinary and improvised basic attacks", () => {
  const c = gladiator();
  c.pathId = "classPath:wojownik:wojownik_zywiolow";
  c.pathOptionIds = ["pathOption:wojownik:wojownik_zywiolow:7:barbarzynca"];
  const armor = createGear({ type: "armor", name: "Kaftan" });
  const base = deriveCharacter({ ...c, gear: [armor] });
  expect(base.missingGear[c.pathOptionIds[0]!]).toBe("armorKind");
  const d = deriveCharacter({
    ...c,
    gear: [{ ...armor, armorKind: "leather" }],
  });
  expect(d.missingGear).toEqual({});
  expect(d.derivedStats.meleeHit.bonus.total).toBe(
    base.derivedStats.meleeHit.bonus.total + 5,
  );
  expect(d.improvisedHit.total).toBe(base.improvisedHit.total + 5);
});

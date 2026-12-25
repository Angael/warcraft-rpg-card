/** The player's bonuses added to the many ways a stat block writes its numbers. */
import {
  addCompanion,
  duplicateCompanion,
  removeCompanion,
  saveCompanionBonus,
} from "@/domain/character/mutations";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { createDefaultCharacter } from "@/types/character";
import type { Companion, CompanionBonus } from "@/types/companions";
import { describe, expect, it } from "vitest";
import {
  applyCompanionBonuses,
  describeCompanionBonus,
  readBonusAmount,
} from "./companionBonuses";
import { companionView, createCompanionBlock } from "./companionStats";
import { CATALOG_CREATURES } from "./creatureCatalog";

const bonus = (change: Partial<CompanionBonus>): CompanionBonus => ({
  id: "b",
  name: "Premia",
  active: true,
  scope: { kind: "summon" },
  changes: {},
  text: "",
  ...change,
});
const pet: Companion = {
  id: "pet",
  kind: "summon",
  creatureId: "creature:ofensywny_przywolany",
  name: "Zgryz",
  health: 3,
  active: true,
  note: "",
};

const attack = (text: string, changes: CompanionBonus["changes"]) =>
  applyCompanionBonuses(
    { ...createCompanionBlock(), stats: { attack: text } },
    [bonus({ changes })],
  ).block.stats.attack;

describe("adding to a stat block", () => {
  it.each([
    ["1d6+2 [fizyczne], 45%", "1d6+3 [fizyczne], 50%"],
    ["1d6 [fizyczne] 40%", "1d6+1 [fizyczne] 45%"],
    ["1d10+1d4+4 [Magia Tajemna] 60%", "1d10+1d4+5 [Magia Tajemna] 65%"],
    ["1d10+1/10 CHA, 50+2/5 CHA%", "1d10+1+1/10 CHA, 50+2/5 CHA + 5%"],
    ["2d4-1+1/15 CHA [fizyczne], 75%", "2d4+1/15 CHA [fizyczne], 80%"],
    ["1d6+1/20 SPT, SPT + MBB - 10%", "1d6+1+1/20 SPT, SPT + MBB - 10 + 5%"],
    ["1d6+2 [fizyczne] (WS+10 %)", "1d6+3 [fizyczne] (WS+10 + 5 %)"],
    ["1d6+1 obrażeń (28%)", "1d6+2 obrażeń (33%)"],
    ["Zależne od broni", "Zależne od broni, szansa +5%, obrażenia +1"],
  ])("attack %s", (before, after) => {
    expect(attack(before, { attackDamage: "+1", attackChance: "+5" })).toBe(
      after,
    );
  });

  it("adds dice and takes away", () => {
    expect(attack("1d6+2, 45%", { attackDamage: "+1d4" })).toBe(
      "1d6+1d4+2, 45%",
    );
    expect(
      attack("1d6+2, 5%", { attackDamage: "-3", attackChance: "-10" }),
    ).toBe("1d6-1, 0%");
  });

  it("keeps certain and missing values, and sums bonuses", () => {
    const { block, boosts } = applyCompanionBonuses(
      {
        ...createCompanionBlock(),
        stats: {
          health: "55 [bardzo duża]",
          dodge: "20 + 1/2 CHA",
          courage: "pewne",
          capacity: "7 j.",
        },
        characteristics: { STR: "35" },
      },
      [
        bonus({
          changes: { health: "+4", dodge: "+5", courage: "+5", STR: "-10" },
        }),
        bonus({ changes: { health: "+6", capacity: "+2", parry: "+5" } }),
      ],
    );
    expect(block.stats).toEqual({
      health: "65 [bardzo duża]",
      dodge: "20 + 1/2 CHA + 5",
      courage: "pewne",
      capacity: "9 j.",
    });
    expect(block.characteristics.STR).toBe("25");
    expect(boosts.health?.parts).toHaveLength(2);
    expect(boosts.parry).toBeUndefined();
  });

  it("reads the damage and chance of almost every handbook attack", () => {
    const unread = CATALOG_CREATURES.filter(({ block }) =>
      /, (?:obrażenia|szansa) \+/.test(
        block.stats.attack
          ? (attack(block.stats.attack, {
              attackDamage: "+1",
              attackChance: "+5",
            }) ?? "")
          : "",
      ),
    ).map(({ block }) => block.stats.attack);
    expect([...new Set(unread)].sort()).toEqual([
      "1d6+1/20 SPT",
      "1d8+3 [fizyczne], szansa odpowiadająca typowi wierzchowca +5",
      "Zależne od używanej broni [fizyczne], 40%",
    ]);
  });
});

it("adds to the armour a mount wears", () => {
  const { armor, boosts } = companionView(
    {
      ...pet,
      kind: "mount",
      creatureId: "creature:wierzchowiec_bojowy_duzy",
      armorId: "item:zbroja_lekka",
    },
    [bonus({ scope: { kind: "mount" }, changes: { armor: "+1" } })],
  );
  expect(Number(armor)).toBe(Number(boosts.armor?.base) + 1);
  expect(Number(boosts.armor?.base)).toBeGreaterThan(1);
});

it("reads what the player typed", () => {
  expect(readBonusAmount("dodge", " 5 % ")).toBe("+5");
  expect(readBonusAmount("dodge", "−5")).toBe("-5");
  expect(readBonusAmount("dodge", "1d4")).toBeUndefined();
  expect(readBonusAmount("attackDamage", "1d4 + 1")).toBe("+1d4+1");
  expect(readBonusAmount("attackDamage", "dużo")).toBeUndefined();
  expect(
    describeCompanionBonus({
      changes: { dodge: "-5", attackChance: "+5" },
      text: "+1 Odporności na Magię",
    }),
  ).toBe("szansa ataku +5, Unik −5, +1 Odporności na Magię");
});

it("concerns one companion or a whole kind, survives a save and leaves with its owner", () => {
  let owner = addCompanion(createDefaultCharacter(), pet);
  owner = saveCompanionBonus(
    owner,
    bonus({ id: "all", changes: { armor: "+1" } }),
  );
  owner = saveCompanionBonus(
    owner,
    bonus({
      id: "own",
      scope: { companionId: "pet" },
      changes: { parry: "+5" },
    }),
  );
  owner = duplicateCompanion(owner, "pet");
  expect(characterFromSave(toSave(owner)).companionBonuses).toEqual(
    owner.companionBonuses,
  );

  const [first, copy] = owner.companions;
  for (const companion of [first!, copy!]) {
    const { boosts } = companionView(companion, owner.companionBonuses);
    expect(Object.keys(boosts).sort()).toEqual(["armor", "parry"]);
  }
  expect(copy).toMatchObject({ health: null });
  expect(
    companionView({ ...pet, kind: "mount", id: "x" }, owner.companionBonuses)
      .boosts,
  ).toEqual({});

  owner = saveCompanionBonus(owner, {
    ...owner.companionBonuses[0]!,
    active: false,
  });
  expect(
    companionView(pet, owner.companionBonuses).boosts.armor,
  ).toBeUndefined();
  expect(
    removeCompanion(owner, "pet").companionBonuses.map(({ scope }) => scope),
  ).toEqual([{ kind: "summon" }, { companionId: copy!.id }]);
});

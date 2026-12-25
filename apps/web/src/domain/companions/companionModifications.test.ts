/** The player's modifications put on the many ways a stat block writes its numbers. */
import { updateCompanion } from "@/domain/character/mutations";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { createDefaultCharacter } from "@/types/character";
import type {
  Companion,
  CompanionBlock,
  CompanionModifications,
} from "@/types/companions";
import { describe, expect, it } from "vitest";
import {
  describeModifications,
  modifyBlock,
  readChange,
} from "./companionModifications";
import {
  companionHealth,
  companionView,
  createCompanionBlock,
} from "./companionStats";
import { CATALOG_CREATURES } from "./creatureCatalog";

type Changes = CompanionModifications["changes"];
const pet: Companion = {
  id: "pet",
  kind: "summon",
  creatureId: "creature:ofensywny_przywolany",
  name: "Zgryz",
  health: 3,
  active: true,
  note: "",
};

const modified = (block: Partial<CompanionBlock>, changes: Changes) =>
  modifyBlock({ ...createCompanionBlock(), ...block }, { changes, text: "" });
const attack = (text: string, changes: Changes) =>
  modified({ stats: { attack: text } }, changes).block.stats.attack;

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
    ["Zależne od broni", "Zależne od broni, obrażenia +1, szansa +5%"],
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

  it("keeps certain and missing values", () => {
    const { block, boosts } = modified(
      {
        stats: {
          health: "55 [bardzo duża]",
          dodge: "20 + 1/2 CHA",
          courage: "pewne",
          capacity: "7 j.",
        },
        characteristics: { STR: "35" },
      },
      {
        health: "+10",
        dodge: "+5",
        courage: "+5",
        STR: "-10",
        capacity: "+2",
        parry: "+5",
      },
    );
    expect(block.stats).toEqual({
      health: "65 [bardzo duża]",
      dodge: "20 + 1/2 CHA + 5",
      courage: "pewne",
      capacity: "9 j.",
    });
    expect(block.characteristics.STR).toBe("25");
    expect(boosts.parry).toBeUndefined();
  });

  it("sets a value, also one the creature did not have", () => {
    const { block, boosts } = modified(
      {
        stats: {
          health: "20 + 1/2 CHA [duża]",
          courage: "pewne",
          capacity: "7 j.",
        },
      },
      { health: "35", courage: "50", capacity: "9", parry: "40", STR: "60" },
    );
    expect(block.stats).toEqual({
      health: "35 [duża]",
      courage: "50",
      capacity: "9 j.",
      parry: "40",
    });
    expect(block.characteristics.STR).toBe("60");
    expect(boosts.health).toEqual({
      base: "20 + 1/2 CHA [duża]",
      set: "35",
      parts: [],
    });
  });

  it.each([
    ["1d6+2 [fizyczne], 45%", "2d6+1 [fizyczne], 60%"],
    ["1d10+1/10 CHA, 50+2/5 CHA%", "2d6+1, 60%"],
    ["", "2d6+1, 60%"],
    ["Zależne od broni", "Zależne od broni, obrażenia 2d6+1, 60%"],
  ])("sets the attack %s", (before, after) => {
    expect(attack(before, { attackDamage: "2d6+1", attackChance: "60" })).toBe(
      after,
    );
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

it("modifies the armour a mount wears", () => {
  const mount: Companion = {
    ...pet,
    kind: "mount",
    creatureId: "creature:wierzchowiec_bojowy_duzy",
    armorId: "item:zbroja_lekka",
  };
  const armor = (change?: string) =>
    companionView({
      ...mount,
      ...(change && {
        modifications: { changes: { armor: change }, text: "" },
      }),
    }).block.stats.armor;
  expect([armor(), armor("+1"), armor("7")]).toEqual(["3", "4", "7"]);
});

it("reads what the player typed", () => {
  expect(readChange("dodge", " 5 % ")).toBe("5");
  expect(readChange("dodge", "+ 5")).toBe("+5");
  expect(readChange("dodge", "−5")).toBe("-5");
  expect(readChange("dodge", "1d4")).toBeUndefined();
  expect(readChange("attackDamage", "1d4 + 1")).toBe("1d4+1");
  expect(readChange("attackDamage", "+1d4")).toBe("+1d4");
  expect(readChange("attackDamage", "dużo")).toBeUndefined();
  expect(
    describeModifications({
      changes: { dodge: "-5", attackChance: "+5", health: "35" },
      text: "+1 Odporności na Magię",
    }),
  ).toEqual([
    "Szansa ataku +5",
    "Maks. Życie 35",
    "Unik −5",
    "+1 Odporności na Magię",
  ]);
});

it("survives a save and caps the current Życie", () => {
  const owner = updateCompanion(
    { ...createDefaultCharacter(), companions: [pet] },
    "pet",
    { health: 9, modifications: { changes: { health: "6" }, text: "" } },
  );
  const [saved] = characterFromSave(toSave(owner)).companions;
  expect(saved).toEqual(owner.companions[0]);
  expect(companionHealth(saved!, companionView(saved!), null)).toEqual({
    current: 6,
    max: 6,
  });
});

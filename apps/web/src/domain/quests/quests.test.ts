import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { FIELD_EXPERIENCE_ID } from "@/domain/alchemy/handbookAlchemy";
/** Quests on a real character: what counts, when they are done, and that only a done one gives its reward. */
import { walkCharacter } from "@/domain/character/grantPicks";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { type Character, createDefaultCharacter } from "@/types/character";
import { expect, it } from "vitest";
import {
  COUNTED_QUEST_IDS,
  cleanQuestRecords,
  questState,
  setQuestCount,
  setQuestDone,
} from "./quests";

const POTIONS = "pathOption:mag:alchemik:1:kunsztowne_mikstury";
const OVERDOSE = "pathOption:mag:alchemik:4:magiczne_przedawkowanie";
const book = (slug: string) => `ability:ksiega_zaklinania:${slug}`;

const mage = (
  path: string,
  level: number,
  change: Partial<Character> = {},
): Character => {
  const character = createDefaultCharacter();
  return {
    ...character,
    raceId: "race:ludzie",
    classId: "class:mag",
    pathId: `classPath:mag:${path}`,
    experience: { ...character.experience, level },
    ...change,
  };
};
const buy = (character: Character, ...ids: string[]): Character => ({
  ...character,
  abilities: {
    ...character.abilities,
    abilities: ids.map((abilityId) => ({ abilityId, bought: true })),
  },
});
const questOf = (character: Character, id: string) =>
  deriveCharacter(character).quests[id];
const int = (character: Character) =>
  deriveCharacter(character).characteristics.INT.total;

it("counts only what the quest's own text asks for", () => {
  const sheet = deriveCharacter(createDefaultCharacter());
  for (const id of COUNTED_QUEST_IDS) {
    const task = handbookAbility(id)?.quest?.task ?? "";
    expect(task, id).not.toBe("");
    const { steps } = questState(id, { level: 1 }, sheet);
    for (const { label, target } of steps)
      if (label !== "Wykupione zdolności" && label !== "Poziom")
        expect(task.match(/\d+/g), id).toContain(String(target));
  }
});

it("a counter completes the quest and its reward; going back takes both away", () => {
  const start = mage("alchemik", 1);
  expect(questOf(start, POTIONS)).toMatchObject({
    done: false,
    completesItself: true,
    steps: [{ value: 0, target: 20, byHand: true }],
  });
  const almost = setQuestCount(start, POTIONS, 0, 19);
  expect(int(almost)).toBe(int(start));
  const done = setQuestCount(almost, POTIONS, 0, 25);
  expect(questOf(done, POTIONS)).toMatchObject({
    done: true,
    steps: [{ value: 20 }],
  });
  expect(int(done)).toBe(int(start) + 4);
  expect(int(setQuestCount(done, POTIONS, 0, 19))).toBe(int(start));
});

it("the player's own mark wins over the count, until the count moves past it", () => {
  const start = mage("alchemik", 1);
  const early = setQuestDone(start, POTIONS, true);
  expect(questOf(early, POTIONS)?.done).toBe(true);
  // Counting on under the target does not take the mark back.
  expect(questOf(setQuestCount(early, POTIONS, 0, 5), POTIONS)?.done).toBe(
    true,
  );
  const refused = setQuestDone(
    setQuestCount(start, POTIONS, 0, 20),
    POTIONS,
    false,
  );
  expect(questOf(refused, POTIONS)?.done).toBe(false);
});

it("a done quest asks for its reward's choice, and keeps the pick while undone", () => {
  const start = mage("alchemik", 4, { pathOptionIds: [OVERDOSE] });
  const key = `${OVERDOSE}/a`;
  expect(
    walkCharacter(start).choices.map((choice) => choice.key),
  ).not.toContain(key);
  const done = setQuestDone(start, OVERDOSE, true);
  expect(questOf(done, OVERDOSE)?.rewardWaits).toBe(true);
  expect(walkCharacter(done).choices.map((choice) => choice.key)).toContain(
    key,
  );
  const picked = { ...done, grantChoices: { [key]: "INT" } };
  expect(int(picked)).toBe(int(start) + 2);
  expect(questOf(picked, OVERDOSE)?.rewardWaits).toBeUndefined();
  expect(
    deriveCharacter(picked).abilities["ability:zniszczenie:zaczerpniecie_zycia"]
      ?.mechanics?.cost,
  ).toContainEqual({ resource: "health", amount: 2 });
  const undone = setQuestDone(picked, OVERDOSE, false);
  expect(int(undone)).toBe(int(start));
  expect(deriveCharacter(undone).unresolvedChoices).toEqual([]);
});

it("the sheet completes a quest by itself, without counting equipment", () => {
  const arcymag = "pathOption:mag:mag_dalaranu:21:arcymag";
  const character = mage("mag_dalaranu", 21);
  const lacking = (stat: "INT" | "CHA") =>
    40 - deriveCharacter(character).characteristics[stat].total;
  const ready: Character = {
    ...character,
    characteristics: {
      ...character.characteristics,
      INT: { ...character.characteristics.INT, development: lacking("INT") },
      CHA: {
        ...character.characteristics.CHA,
        development: lacking("CHA") - 1,
      },
    },
    modifiers: [
      {
        id: "ring",
        target: { kind: "characteristic", stat: "CHA" },
        amount: 5,
        source: "equipment",
        label: "Pierścień",
        temporary: false,
        freeFromGm: true,
      },
    ],
  };
  expect(questOf(ready, arcymag)?.steps.map(({ value }) => value)).toEqual([
    40, 39,
  ]);
  expect(deriveCharacter(ready).schoolCircles).toEqual({});
  ready.characteristics.CHA.development += 1;
  const done = { ...ready };
  expect(questOf(done, arcymag)?.done).toBe(true);
  expect(deriveCharacter(done).schoolCircles).toHaveProperty([
    "abilitySchool:ksiega_ognia",
  ]);
});

it("the four Zaklinacz quests share one counter, and completing one can complete another", () => {
  const ids = ["zaklinacz_adept", "zaklinacz_ekspert", "zaklinacz_legenda"].map(
    book,
  );
  const start = buy(mage("mag_dalaranu", 14), ...ids);
  const done = (character: Character) =>
    ids.map((id) => questOf(character, id)?.done);
  const energy = (character: Character) =>
    deriveCharacter(character).resources.energy?.max ?? 0;
  const five = setQuestCount(start, ids[1]!, 0, 5);
  expect(done(five)).toEqual([true, true, false]);
  expect(energy(five)).toBe(energy(start) + 2);
  expect(questOf(five, ids[2]!)?.steps[0]).toMatchObject({ value: 5, max: 10 });
  const ten = setQuestCount(five, ids[0]!, 0, 12);
  expect(done(ten)).toEqual([true, true, false]); // needs level 15 too
  expect(
    done({ ...ten, experience: { ...ten.experience, level: 15 } }),
  ).toEqual([true, true, true]);
  // Marked done by hand, then the count passes it and goes back under: the mark goes with it.
  const marked = setQuestCount(
    setQuestDone(start, ids[0]!, true),
    ids[1]!,
    0,
    1,
  );
  expect(done(marked)[0]).toBe(true);
  expect(done(setQuestCount(five, ids[1]!, 0, 2))).toEqual([
    false,
    false,
    false,
  ]);
});

it("the Herbalizm counter alone completes the Zielarz quests of „Doświadczenie Polowe”", () => {
  const quest = (tier: string) =>
    `ability:ksiega_tajemnic_alchemicznych:zielarz_${tier}`;
  const owned = buy(mage("alchemik", 1), FIELD_EXPERIENCE_ID);
  const per = (character: Character) =>
    deriveCharacter(character).characteristics.PER.total;
  const at = (points: number) =>
    setQuestCount(owned, quest("adept"), 0, points);
  expect(questOf(at(9), quest("adept"))).toMatchObject({
    done: false,
    countOnly: true,
    steps: [{ value: 9, target: 10, byHand: true }],
  });
  expect(per(at(10))).toBe(per(at(9)) + 3);
  // One counter for all four, and the last one also asks for level 15.
  expect(questOf(at(80), quest("mistrz"))?.done).toBe(true);
  expect(questOf(at(80), quest("legenda"))?.done).toBe(false);
  const veteran = {
    ...at(80),
    experience: { ...owned.experience, level: 15 },
  };
  expect(questOf(veteran, quest("legenda"))?.done).toBe(true);
  expect(setQuestDone(owned, quest("adept"), true)).toBe(owned);
  // Without the ability that sets the quests, the points are only points.
  const other = {
    ...mage("alchemik", 1),
    alchemy: { ...owned.alchemy, herbalismPrepSpentTotal: 80 },
  };
  expect(deriveCharacter(other).quests[quest("adept")]).toBeUndefined();
});

it("the save keeps counters and marks, and drops anything malformed", () => {
  const counted = setQuestCount(mage("alchemik", 4), POTIONS, 0, 7);
  const save = toSave(setQuestDone(counted, OVERDOSE, true));
  expect(save.quests).toEqual({
    [POTIONS]: { counts: [7] },
    [OVERDOSE]: { done: true },
  });
  expect(characterFromSave(save).quests).toEqual(save.quests);
  expect(toSave(mage("alchemik", 4))).not.toHaveProperty("quests");
  expect(
    cleanQuestRecords({ a: { counts: ["x", -2, 3.7] }, b: 1, c: {} }),
  ).toEqual({ a: { counts: [0, 0, 3] } });
  expect(cleanQuestRecords("nope")).toEqual({});
});

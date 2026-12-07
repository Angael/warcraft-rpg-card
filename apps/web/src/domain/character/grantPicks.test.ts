/** Grant choices with conditions: when they show, what a re-save keeps and how open ones are counted. */
import { pickSlotsOf } from "@/components/tabs/classTab/grantSummary";
import { type Character, createDefaultCharacter } from "@/types/character";
import type { Grant } from "@wrpg/handbook";
import { beforeEach, expect, it, vi } from "vitest";
import { creationChoicesOf, defaultClassChoices } from "./creationOptions";
import {
  editableStartingChoices,
  openDecisions,
  setPathLevelPicks,
  setStartingChoice,
  setTalentPick,
  walkCharacter,
} from "./grantPicks";

const { grants } = vi.hoisted(() => ({
  grants: {} as Record<string, Grant[]>,
}));

vi.mock("@wrpg/handbook", async (importOriginal) => {
  const handbook = await importOriginal<typeof import("@wrpg/handbook")>();
  return {
    ...handbook,
    HANDBOOK_GRANTS: { ...handbook.HANDBOOK_GRANTS, grants },
  };
});

const race = "race:ludzie";
const raceAbility = "ability:ludzie:determinacja";
const classId = "class:wojownik";
const pathLevel = "pathLevel:wojownik:gladiator:4";
const option = "pathOption:wojownik:gladiator:4:specjalizacja_topory";
const otherOption = "pathOption:wojownik:gladiator:4:specjalizacja_miecze";
const talent = "talent:wojownik:10:specjalizacja_orez";
const nested = "ability:test:nested";

const stat = (id: string, when?: Grant["when"]): Grant => ({
  kind: "characteristicChoice",
  id,
  amount: 2,
  when,
});
const ab = (id: string, when?: Grant["when"], a: Grant[] = []): Grant => ({
  kind: "choice",
  id,
  when,
  options: [
    { id: "a", grants: a as never },
    { id: "b", grants: [] },
  ],
});

const at = (level: number, override: Partial<Character> = {}): Character => {
  const character = createDefaultCharacter();
  return {
    ...character,
    raceId: race,
    classId,
    pathId: "classPath:wojownik:gladiator",
    experience: { ...character.experience, level },
    ...override,
  };
};
const slotKeys = (character: Character, entryId: string) =>
  pickSlotsOf(walkCharacter(character), entryId).map(({ key }) => key);

beforeEach(() => {
  for (const key of Object.keys(grants)) delete grants[key];
});

it("hides a slot below its level and shows it from that level", () => {
  grants[option] = [stat("now"), ab("later", { level: 10 })];
  const picked = { pathOptionIds: [option] };
  expect(slotKeys(at(9, picked), option)).toEqual([`${option}/now`]);
  expect(slotKeys(at(10, picked), option)).toEqual([
    `${option}/now`,
    `${option}/later`,
  ]);
});

it("shows a dependent slot and an ability's slot for the pick made in the draft", () => {
  grants[option] = [
    ab("first", undefined, [{ kind: "ability", abilityId: nested }]),
    stat("second", { pick: { key: `${option}/first`, option: "a" } }),
  ];
  grants[nested] = [ab("inner")];
  const draft = (pick: string) =>
    setPathLevelPicks(at(4), pathLevel, [option], {
      [`${option}/first`]: pick,
    });
  expect(slotKeys(draft("a"), option)).toEqual([
    `${option}/first`,
    `${nested}/inner`,
    `${option}/second`,
  ]);
  expect(slotKeys(draft("b"), option)).toEqual([`${option}/first`]);
});

it("keeps an inactive pick on a re-save and drops it with its path option", () => {
  grants[option] = [
    stat("now"),
    ab("later", { level: 10 }, [{ kind: "ability", abilityId: nested }]),
  ];
  grants[nested] = [ab("inner")];
  const later = { [`${option}/later`]: "a", [`${nested}/inner`]: "b" };
  const character = at(5, {
    pathOptionIds: [option],
    grantChoices: { [`${option}/now`]: "STR", ...later },
  });
  const saved = setPathLevelPicks(character, pathLevel, [option], {
    [`${option}/now`]: "AGY",
  });
  expect(saved.grantChoices).toEqual({ [`${option}/now`]: "AGY", ...later });
  for (const next of [[], [otherOption]])
    expect(setPathLevelPicks(saved, pathLevel, next).grantChoices).toEqual({});
});

it("keeps an inactive talent pick on a re-save and drops it with the talent", () => {
  grants[talent] = [ab("later", { level: 20 })];
  const grantChoices = { [`${talent}/later`]: "a" };
  const character = at(10, { talentIds: [talent], grantChoices });
  expect(setTalentPick(character, 10, talent).grantChoices).toEqual(
    grantChoices,
  );
  expect(setTalentPick(character, 10, null).grantChoices).toEqual({});
});

it("asks at creation only for choices open at level 1", () => {
  grants[race] = [{ kind: "ability", abilityId: raceAbility }];
  grants[raceAbility] = [ab("later", { level: 10 })];
  grants[classId] = [
    ab("start"),
    ab("later", { level: 10 }),
    ab("after_later", { pick: { key: `${classId}/later`, option: "a" } }),
  ];
  expect(creationChoicesOf(race)).toEqual([]);
  expect(
    creationChoicesOf(classId, { [`${classId}/later`]: "a" }).map(
      ({ key }) => key,
    ),
  ).toEqual([`${classId}/start`]);
  expect(defaultClassChoices(classId)).toEqual({ [`${classId}/start`]: "a" });
});

it("lets the sheet change later race and class picks but not creation picks", () => {
  grants[race] = [{ kind: "ability", abilityId: raceAbility }];
  grants[raceAbility] = [ab("later", { level: 8 })];
  grants[classId] = [ab("start")];
  const start = `${classId}/start`;
  const later = `${raceAbility}/later`;
  const editable = (character: Character) =>
    editableStartingChoices(character).map(({ key }) => key);
  let character = at(8, { grantChoices: { [start]: "a" } });
  expect(editable(at(7, { grantChoices: { [start]: "a" } }))).toEqual([]);
  expect(editable(character)).toEqual([later]);
  character = setStartingChoice(character, later, "a");
  character = setStartingChoice(character, later, "b");
  character = setStartingChoice(character, later, "unknown");
  character = setStartingChoice(character, start, "b");
  expect(character.grantChoices).toEqual({ [start]: "a", [later]: "b" });
  expect(editable(character)).toEqual([later]);
});

it("counts every open decision once", () => {
  grants[race] = [{ kind: "ability", abilityId: raceAbility }];
  grants[raceAbility] = [ab("later", { level: 10 })];
  grants[option] = [
    stat("now"),
    ab("later", { level: 10 }),
    ab("much_later", { level: 20 }),
    { kind: "ability", abilityId: nested },
  ];
  grants[talent] = [{ kind: "ability", abilityId: nested }, ab("talent_pick")];
  // Reached through the path option and the talent.
  grants[nested] = [ab("shared")];
  const without = openDecisions(at(10));
  const taken = at(10, { pathOptionIds: [option], talentIds: [talent] });
  const open = openDecisions(taken);
  // The option and the talent settle one level each (Gladiator 4 asks for one) and bring their picks.
  expect(without.starting).toBe(1);
  expect(open).toEqual({
    path: without.path - 1 + 3,
    talent: without.talent - 1 + 1,
    starting: 1,
  });
  expect(
    openDecisions({
      ...taken,
      grantChoices: {
        [`${raceAbility}/later`]: "a",
        [`${option}/now`]: "STR",
        [`${option}/later`]: "a",
        [`${nested}/shared`]: "a",
        [`${talent}/talent_pick`]: "b",
      },
    }),
  ).toEqual({
    path: without.path - 1,
    talent: without.talent - 1,
    starting: 0,
  });
});

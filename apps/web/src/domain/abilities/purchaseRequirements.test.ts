/**
 * Verifies purchase warnings from catalog notes and derived sheet values.
 */
import { derive } from "@/domain/engine/derive";
import { inputsFromCharacter } from "@/domain/engine/inputs";
import { createDefaultCharacter } from "@/types/character";
import type { RequirementRule } from "@wrpg/handbook";
import { expect, it } from "vitest";
import { type HandbookAbility, handbookAbility } from "./handbookAbilities";
import {
  type PurchaseRequirementContext,
  unmetRequirements,
} from "./purchaseRequirements";

const agonia = "ability:cierpienie:agonia";
const path = "pathOption:czarnoksieznik:sluzebnik_legionu:16:potega_archimonda";
const talent = "talent:lotr:5:czesty_konsument";
const school = "abilitySchool:cien";
const context = (): PurchaseRequirementContext => {
  const inputs = inputsFromCharacter(createDefaultCharacter());
  return {
    level: 10,
    derived: derive({
      ...inputs,
      level: 10,
      classId: "class:kaplan",
      boughtAbilityIds: [agonia],
      boughtSkillLevels: { "skill:mistycyzm": [1, 2] },
    }),
    boughtPuBySchool: { [school]: 5 },
    pickedEntryIds: new Set([path, talent]),
  };
};
const catalogAbility = (id: string) => {
  const ability = handbookAbility(id);
  if (!ability) throw new Error(`Missing fixture ${id}`);
  return ability;
};
const abilityWith = (rules: RequirementRule[] | null): HandbookAbility => ({
  ...catalogAbility("ability:cierpienie:niestabilne_cierpienie"),
  requirements: ["test note"],
  requirementRules: [rules],
});

it("checks total characteristics, including their sum, and current skill rank", () => {
  const ctx = context();
  const { STR, STA } = ctx.derived.characteristics;
  STR.total = 30;
  STA.total = 35;
  expect(ctx.derived.skills["skill:mistycyzm"].rank).toBe(2);

  const met: RequirementRule[] = [
    { kind: "stat", stats: ["STR"], min: 30 },
    { kind: "stat", stats: ["STR", "STA"], min: 65 },
    { kind: "skill", skillId: "skill:mistycyzm", rank: 2 },
  ];
  expect(unmetRequirements(abilityWith(met), ctx)).toEqual([]);
  for (const rule of met) {
    const unmet =
      rule.kind === "stat"
        ? { ...rule, min: rule.min + 1 }
        : rule.kind === "skill"
          ? { ...rule, rank: rule.rank + 1 }
          : rule;
    const rules = [...met, unmet];
    expect(unmetRequirements(abilityWith(rules), ctx)).toEqual([
      { text: "test note", rules },
    ]);
  }
});

it("checks ownership, picked entries and exclusions while ignoring self references", () => {
  const ctx = context();
  const self = abilityWith(null).id;
  const owns: RequirementRule = {
    kind: "owns",
    entryIds: [self, agonia, path, talent],
  };
  const excludes: RequirementRule = {
    kind: "excludes",
    entryIds: [self, "ability:ogien:ogniokol"],
  };
  expect(unmetRequirements(abilityWith([owns, excludes]), ctx)).toEqual([]);
  for (const id of [agonia, path, talent]) {
    const rules: RequirementRule[] = [
      { kind: "excludes", entryIds: [self, id] },
    ];
    expect(unmetRequirements(abilityWith(rules), ctx)).toEqual([
      { text: "test note", rules },
    ]);
  }
  expect(
    unmetRequirements(abilityWith([owns]), {
      ...ctx,
      pickedEntryIds: undefined,
    }),
  ).toEqual([{ text: "test note", rules: [owns] }]);
  const ownedSelf = {
    ...abilityWith([{ kind: "excludes", entryIds: [agonia] }]),
    id: agonia,
  };
  expect(unmetRequirements(ownedSelf, ctx)).toEqual([]);
});

it("checks class books, lost books, unlocked books and PU spent in a book", () => {
  const ctx = context();
  const foreign = "abilitySchool:ksiega_technologii";
  const classAccess: RequirementRule = {
    kind: "schoolAccess",
    schoolId: school,
  };
  const foreignAccess: RequirementRule = {
    kind: "schoolAccess",
    schoolId: foreign,
  };
  const pu: RequirementRule = {
    kind: "puInSchool",
    schoolId: school,
    amount: 5,
  };
  expect(unmetRequirements(abilityWith([classAccess, pu]), ctx)).toEqual([]);
  expect(unmetRequirements(abilityWith([foreignAccess]), ctx)).toEqual([
    { text: "test note", rules: [foreignAccess] },
  ]);
  ctx.derived.lostSchools[school] = ["test:loss"];
  ctx.derived.unlockedSchools[foreign] = ["test:unlock"];
  expect(unmetRequirements(abilityWith([foreignAccess]), ctx)).toEqual([]);
  expect(unmetRequirements(abilityWith([classAccess]), ctx)).toEqual([
    { text: "test note", rules: [classAccess] },
  ]);
  expect(
    unmetRequirements(abilityWith([pu]), { ...ctx, boughtPuBySchool: {} }),
  ).toEqual([{ text: "test note", rules: [pu] }]);
});

it("reports level notes once and skips prose-only notes", () => {
  const ctx = context();
  const rules: RequirementRule[] = [{ kind: "level", min: 11 }];
  const ability = { ...abilityWith(rules), minLevel: 11 };
  expect(unmetRequirements(ability, ctx)).toEqual([
    { text: "test note", rules },
  ]);
  expect(unmetRequirements(ability, { ...ctx, level: 11 })).toEqual([]);

  const proseOnly = abilityWith(null);
  expect(unmetRequirements(proseOnly, ctx)).toEqual([]);
  expect(unmetRequirements({ ...proseOnly, minLevel: 11 }, ctx)).toEqual([
    { text: "poziom 11", rules },
  ]);
});

it("reads rules from the catalog through the ability text index", () => {
  const ability = catalogAbility("ability:cierpienie:niestabilne_cierpienie");
  const ctx = context();
  expect(unmetRequirements(ability, ctx)).toEqual([]);
  ctx.derived.abilities = {};
  expect(unmetRequirements(ability, ctx)).toEqual([
    {
      text: "zdolność „Agonia”",
      rules: [{ kind: "owns", entryIds: [agonia] }],
    },
  ]);
});

it.each([
  ["ability:swiatlo_kaplana:prawdziwe_wskrzeszenie", ["owns", "stat", "level"]],
  ["ability:ochrona:wieksza_modlitwa_obroncy", ["owns", "skill"]],
  ["ability:ksiega_harpunnika:mistrzowski_rzut", ["owns", "stat"]],
  ["ability:demonologia:mistrzostwo_przywolania_pomniejszego_demona", ["owns"]],
] as const)("checks the prerequisites for %s", (id, kinds) => {
  const rules = unmetRequirements(handbookAbility(id)!, context()).flatMap(
    (note) => note.rules,
  );
  expect(rules.map((rule) => rule.kind)).toEqual(
    expect.arrayContaining([...kinds]),
  );
});

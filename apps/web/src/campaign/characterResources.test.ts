import {
  CUSTOM_ICONS,
  RESOURCE_VISUALS,
} from "@/components/shared/resourceVisuals";
import { createCompanionBlock } from "@/domain/companions/companionStats";
import {
  parseStoredCharacterAsync,
  toPersistedCharacter,
} from "@/domain/save/persist";
import { bothPools } from "@/test/bothPools";
import {
  type RenewalFacts,
  fightEndValues,
  savedRenewalFacts,
  turnStartStep,
} from "@wrpg/campaign";
import { expect, it } from "vitest";
import dalinarSave from "../domain/save/__fixtures__/v4-saves/dalinar.json";
import saliSave from "../domain/save/__fixtures__/v4-saves/sali.json";
/** Checks the resource values shared by the sheet and campaign API against saved characters. */
import zhaaraSave from "../domain/save/__fixtures__/v4-saves/zhaara.json";
import { combatResources } from "./characterResources";
import { sheetRenewalOf } from "./renewal/ownRenewal";
import { appliedResourceValues, withResourceValues } from "./resourceValues";

const load = async (character: object) => {
  const parsed = await parseStoredCharacterAsync({ character, meta: {} });
  if (!parsed) throw new Error("Fixture does not parse");
  return parsed;
};

it("edits the current value of every resource and leaves its maximum", async () => {
  const sali = await load(saliSave);
  const resources = combatResources(sali);
  expect(resources.map(({ key }) => key)).toEqual([
    "health",
    "energy",
    "stamina",
    "custom:napiecie",
  ]);
  for (const { key, max } of resources) {
    const edited = withResourceValues(sali, { [key]: 1 });
    expect(
      combatResources(edited).find((resource) => resource.key === key),
    ).toMatchObject({ current: 1, max });
  }
});

it("looks like the bars on the sheet", async () => {
  const extra = combatResources(await load(dalinarSave)).find(
    ({ key }) => key === "triumph",
  );
  expect(extra).toMatchObject({ label: "Triumf", ...RESOURCE_VISUALS.triumph });
});

it.each([
  ["Dalinar", dalinarSave, "rage"],
  ["Sali", saliSave, "energy"],
  ["Zhaara", zhaaraSave, "energy"],
] as const)("renews %s once up to the sheet maximum", async (_, save, pool) => {
  const character = await load(save);
  const max = combatResources(character).find((r) => r.key === pool)?.max;
  if (!max) throw new Error("Missing pool maximum");
  const factsOf = (current: number) => {
    const edited = withResourceValues(character, { [pool]: current });
    const envelope = toPersistedCharacter(edited);
    const other = pool === "rage" ? "energy" : "rage";
    expect(envelope.character.resources[pool]).toBe(current);
    expect(envelope.character.resources).not.toHaveProperty(other);
    const saved = savedRenewalFacts(envelope.character, envelope);
    // The API, which has only the save, counts with the same facts as the sheet that explains the sum.
    expect(saved).toEqual(sheetRenewalOf(edited).facts);
    return saved as RenewalFacts;
  };
  expect(turnStartStep({}, factsOf(max - 1), 1).values).toMatchObject({
    [pool]: max,
  });
  const full = factsOf(max);
  expect(turnStartStep({}, full, 1).values[pool]).toBeUndefined();
  expect(fightEndValues(full)).toEqual(pool === "rage" ? { rage: 0 } : {});
});

it.each([
  ["a warrior", "pathOption:wojownik:rycerz:1:swiety_wojownik", 1],
  ["a rogue with Temperament", "ability:ksiega_pojedynkow:temperament", 0],
  ["a rogue with Zasoby Mórz", "ability:ksiega_harpunnika:zasoby_morz", 1],
] as const)("renews both pools of %s", (_, entryId, rageGain) => {
  const character = bothPools(entryId);
  const keys = combatResources(character).map(({ key }) => key);
  expect(keys.slice(1, 3)).toEqual(["energy", "rage"]);
  const edited = withResourceValues(character, { energy: 1, rage: 2 });
  const envelope = toPersistedCharacter(edited);
  const saved = savedRenewalFacts(envelope.character, envelope) as RenewalFacts;
  expect(saved).toEqual(sheetRenewalOf(edited).facts);
  expect(turnStartStep({}, saved, 1).values).toEqual({
    energy: 2,
    ...(rageGain ? { rage: 2 + rageGain } : {}),
  });
});

it("keeps a custom pool's own icon and color even when named after a built-in pool", async () => {
  const hero = await load(saliSave);
  hero.resources.custom = [
    { id: "a", name: "Gniew", current: 1, max: 4, icon: "leaf", color: "teal" },
  ];
  expect(
    combatResources(hero).find(({ key }) => key === "custom:a"),
  ).toMatchObject({
    icon: CUSTOM_ICONS.leaf[0],
    color: "var(--tone-resource-teal)",
  });
});

it("edits a companion's Życie up to its maximum, where it is full again", async () => {
  const sali = await load(saliSave);
  sali.companions = [
    {
      id: "wolf",
      kind: "summon",
      name: "Zgryz",
      health: 2,
      active: true,
      note: "",
      block: { ...createCompanionBlock(), stats: { health: "12" } },
    },
  ];
  const edited = (value: number) => {
    const next = withResourceValues(sali, { "companion:wolf": value });
    return [
      next.companions[0]?.health,
      appliedResourceValues(next, { "companion:wolf": value }),
    ];
  };
  expect(edited(7)).toEqual([7, { "companion:wolf": 7 }]);
  expect(edited(99)).toEqual([null, { "companion:wolf": 12 }]);
});

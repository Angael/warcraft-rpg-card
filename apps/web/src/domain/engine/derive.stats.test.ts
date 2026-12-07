import { inputsFromV1Character } from "@/domain/save/v1/engineInputs";
import { parseV1Character } from "@/domain/save/v1/persistence";
/**
 * Engine tests for the numeric grant kinds (#35 grants rebuilt from choices:
 * characteristics and resources): each kind read from the handbook, a choice
 * grant (Zandalari Loa), the legacy floor for old saves, and hand edits.
 */
import type { EngineModifier } from "@/types/modifiers";
import { describe, expect, it } from "vitest";
import dalinar from "../character/__fixtures__/v1-saves/dalinar.json";
import { LEGACY_GRANT_SOURCE, derive } from "./derive";
import { collectHandbookGrants } from "./handbookGrants";
import type { EngineInputs } from "./inputs";

const dalinarInputs = (): EngineInputs => {
  const character = parseV1Character(dalinar);
  if (!character) throw new Error("fixture failed to load");
  return inputsFromV1Character(character).inputs;
};

const stats = (entryId: string, picks: Record<string, string> = {}) =>
  collectHandbookGrants([{ sourceId: "src", entryId }], picks, 20).stats;
const one = (amount: number) => [{ sourceId: "src", amount }];

const LOA = "ability:plemiona_trolli_trolle_zandalari:kraina_bogow";
const LOA_KEY = `${LOA}/loa`;

describe("handbook numeric grants, one per kind", () => {
  it("characteristic (race)", () => {
    expect(stats("race:ludzie").characteristics.STA).toEqual(one(2));
  });
  it("characteristicChoice takes the stored pick", () => {
    const entry = "pathOption:wojownik:gladiator:11:opt_1";
    expect(stats(entry, { [`${entry}/a`]: "PER" }).characteristics.PER).toEqual(
      one(2),
    );
    const pending = collectHandbookGrants(
      [{ sourceId: "src", entryId: entry }],
      {},
      11,
    );
    expect(pending.pendingChoices).toContain(`${entry}/a`);
    expect(pending.stats.characteristics).toEqual({});
  });
  it("resourceMax (health, stamina, preparation, class resource)", () => {
    const training = stats("talent:lotr:5:treningi_sprawnosciowe");
    expect(training.resourceMax.health).toEqual(one(2));
    expect(training.resourceMax.stamina).toEqual(one(1));
    expect(
      stats("pathOption:mag:technomag:1:podreczny_warsztat").resourceMax
        .preparationPoints,
    ).toEqual(one(1));
    expect(
      stats("talent:wojownik:5:krzykacz").resourceMax.classResource,
    ).toEqual(one(1));
  });
  it("speed, points, armor", () => {
    expect(stats("talent:kaplan:15:pospiech_ku_dobremu").speed).toEqual(one(3));
    expect(
      stats("pathOption:paladyn:tarczownik:6:opt_2").points.generalPu,
    ).toEqual(one(1));
    expect(
      stats("talent:lowca_demonow:5:demoniczna_wytrzymalosc").armor,
    ).toEqual(one(1));
  });
});

// The Loa ability is reached through its race (handbook parentage).
const loaStats = (loa: string) =>
  collectHandbookGrants(
    [{ sourceId: "src", entryId: "race:trolle_zandalari" }],
    {
      [LOA_KEY]: loa,
    },
    1,
  ).stats;

// Child-ability grants keep the ability as their source in the breakdown.
const fromLoa = (amount: number) => [{ sourceId: LOA, amount }];

describe("Zandalari Loa choice grants", () => {
  it("Gonk gives movement +1/+1/+2", () => {
    expect(loaStats("gonk").movement).toEqual({
      movement: fromLoa(1),
      charge: fromLoa(1),
      run: fromLoa(2),
    });
  });
  it("Rezan gives +1 destiny point, Torga and Akunda restricted PU", () => {
    expect(loaStats("rezan").destinyPoints).toEqual(fromLoa(1));
    const base = dalinarInputs();
    const torga = derive({
      ...base,
      raceId: "race:trolle_zandalari",
      originId: undefined,
      grantChoices: { ...base.grantChoices, [LOA_KEY]: "torga" },
    });
    expect(torga.abilityPointPools).toEqual([
      { sourceId: LOA, amount: 3, activeOnly: true },
    ]);
    expect(loaStats("akunda").points).toEqual({
      freeBasicPu: fromLoa(2),
      battleSkillPu: fromLoa(2),
      advancedSkillPu: fromLoa(2),
    });
  });
  it("derive adds Gonk's movement and Rezan's destiny to the sheet values", () => {
    const base = dalinarInputs();
    const plain = derive({
      ...base,
      raceId: "race:trolle_zandalari",
      originId: undefined,
    });
    const gonk = derive({
      ...base,
      raceId: "race:trolle_zandalari",
      originId: undefined,
      grantChoices: { ...base.grantChoices, [LOA_KEY]: "gonk" },
    });
    expect(gonk.movement.movement).toBe(plain.movement.movement + 1);
    expect(gonk.movement.run).toBe(plain.movement.run + 2);
    const rezan = derive({
      ...base,
      raceId: "race:trolle_zandalari",
      originId: undefined,
      grantChoices: { ...base.grantChoices, [LOA_KEY]: "rezan" },
    });
    expect(rezan.resources.destinyPoints.max).toBe(
      plain.resources.destinyPoints.max + 1,
    );
  });
});

describe("derive: characteristics and resources from choices", () => {
  it("gives race, origin and class stats per source, with the class pick", () => {
    const { characteristics } = derive(dalinarInputs());
    expect(characteristics.STA.grants.parts).toEqual(
      expect.arrayContaining([
        { sourceId: "race:ludzie", amount: 2 },
        { sourceId: "class:wojownik", amount: 2 },
      ]),
    );
  });

  it("lists kept v1 grants (legacy-grant modifiers) on top of the handbook", () => {
    const inputs = dalinarInputs();
    const legacy = (
      id: string,
      target: EngineModifier["target"],
      amount: number,
    ): EngineModifier => ({
      id: `v1:legacy-grant:${id}`,
      target,
      amount,
      source: LEGACY_GRANT_SOURCE,
      label: "Dawny grant",
      temporary: false,
      freeFromGm: true,
    });
    const derived = derive({
      ...inputs,
      modifiers: [
        legacy(
          "characteristic:STR",
          { kind: "characteristic", stat: "STR" },
          3,
        ),
        legacy(
          "resourceMax:health",
          { kind: "resourceMax", resource: "health" },
          5,
        ),
        legacy("points:generalPu", { kind: "points", pool: "generalPu" }, 2),
      ],
    });
    expect(derived.characteristics.STR.equipment.total).toBe(3);
    expect(derived.points.generalPu.parts).toContainEqual({
      sourceId: "modifier:v1:legacy-grant:points:generalPu",
      amount: 2,
    });
    expect(derived.legacyGrants).toMatchObject({
      "characteristic:STR": 3,
      "resourceMax:health": 5,
      "points:generalPu": 2,
    });
  });

  it("adds hand edits on top (destiny, armor)", () => {
    const inputs = dalinarInputs();
    const derived = derive({
      ...inputs,
      modifiers: [
        ...inputs.modifiers,
        {
          id: "v1:hand-edit:destinyPoints",
          target: { kind: "resourceMax", resource: "destinyPoints" },
          amount: 1,
          source: "v1:hand-edit",
          label: "Ręczna zmiana",
          temporary: false,
          freeFromGm: false,
        },
        {
          id: "v1:hand-edit:armor",
          target: { kind: "armor" },
          amount: 2,
          source: "v1:hand-edit",
          label: "Ręczna zmiana",
          temporary: false,
          freeFromGm: false,
        },
      ],
    });
    expect(derived.resources.destinyPoints.max).toBe(4);
    expect(derived.armorBonus.parts).toContainEqual({
      sourceId: "modifier:v1:hand-edit:armor",
      amount: 2,
    });
  });

  it("reads a v1 destiny max above base and grants as a hand edit", () => {
    const character = parseV1Character(dalinar);
    if (!character) throw new Error("fixture failed to load");
    character.resources.maxDestinyPoints = 5;
    const { inputs } = inputsFromV1Character(character);
    expect(derive(inputs).resources.destinyPoints.max).toBe(5);
  });
});

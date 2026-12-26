/** Effects that are always on reach the abilities and pools they change: real handbook entries, numbers from its text. */
import { combatResources } from "@/campaign/characterResources";
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import { hasHealth, restedHealth, vitalPool } from "@/domain/character/vital";
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { type Character, createDefaultCharacter } from "@/types/character";
import type { Characteristic } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { changedFormula } from "./abilityFormula";
import { deriveCharacter } from "./characterDerived";
import { restingPools } from "./pools";

const BALANCE = "ability:rownowaga:";
const STARS = "pathOption:druid:adept_astromancji:";

const druid = ({
  abilities = [],
  options = [],
  talents = [],
  stats = {},
  level = 21,
  classId = "class:druid",
}: {
  abilities?: string[];
  options?: string[];
  talents?: string[];
  stats?: Partial<Record<Characteristic, number>>;
  level?: number;
  classId?: Character["classId"];
}): Character => {
  const base = createDefaultCharacter();
  const characteristics = { ...base.characteristics };
  for (const [stat, value] of Object.entries(stats))
    characteristics[stat as Characteristic] = {
      ...characteristics[stat as Characteristic],
      base: value,
    };
  const path = options.length ? "classPath:druid:adept_astromancji" : "";
  return {
    ...base,
    classId,
    pathId: path,
    classPathId: path,
    pathOptionIds: options,
    talentIds: talents,
    experience: { ...base.experience, level },
    characteristics,
    isCreated: true,
    abilities: {
      ...base.abilities,
      abilities: abilities.map((abilityId) => ({ abilityId, bought: true })),
    },
  };
};
const card = (character: Character, id: string) =>
  buildAbilityItems(
    character.abilities.abilities,
    deriveCharacter(character),
  ).find(({ ability }) => ability.abilityId === id)?.derived;
const value = (character: Character, id: string, label: string) =>
  card(character, id)?.stats.find((stat) => stat.label === label);

describe("abilities changed by what the character owns", () => {
  const FIRE = `${BALANCE}ksiezycowy_ogien`;

  it("Niebieski Gniew adds its die to the printed damage, and its words to the card", () => {
    const damage = value(
      druid({ abilities: [FIRE, `${BALANCE}niebieski_gniew`] }),
      FIRE,
      "Obrażenia",
    );
    expect(value(druid({ abilities: [FIRE] }), FIRE, "Obrażenia")).toBe(
      undefined,
    );
    expect(damage?.value).toMatch(/^2d6/);
    expect(damage?.changed?.was).toMatch(/^1d6/);
    expect(damage?.changed?.sources).toEqual(["Zdolność: Niebieski Gniew"]);
    const notes = card(
      druid({ abilities: [FIRE, `${BALANCE}niebieski_gniew`] }),
      FIRE,
    )?.modifications.map(({ note }) => note);
    expect(notes?.join()).toContain("w ciągu jednej tury");
  });

  it("quotes a list item whole and without its dash", () => {
    const notes = card(
      druid({
        abilities: [FIRE],
        options: [`${STARS}1:materia_miedzygwiezdna`],
      }),
      FIRE,
    )?.modifications.map(({ note }) => note);
    expect(notes).toContain(
      "Kolejny „Księżycowy Ogień”, „Słoneczny Blask” lub atak podstawowy zada obrażenia prawdziwe – 2 GP",
    );
  });

  it("Światło poranka makes the pillar cheaper", () => {
    const pillar = `${BALANCE}filar_sloneczny`;
    const cost = value(
      druid({ abilities: [pillar], options: [`${STARS}3:swiatlo_poranka`] }),
      pillar,
      "Koszt",
    );
    expect(cost?.value).toBe("4 Energii");
    expect(cost?.changed?.was).toBe("5 Energii");
  });

  it("Gwiazda północna grows the range with PER", () => {
    const reach = (PER: number) =>
      deriveCharacter(
        druid({
          abilities: [FIRE],
          options: [`${STARS}12:gwiazda_polnocna`],
          stats: { PER },
        }),
      ).abilities[FIRE]?.mechanics?.range?.base ?? 0;
    expect(reach(39) - reach(9)).toBe(3);
  });

  it("Moce niebios gives INT for bought active abilities of the druid's books only", () => {
    const int = (abilities: string[]) =>
      deriveCharacter(druid({ abilities, options: [`${STARS}1:moce_niebios`] }))
        .characteristics.INT.total;
    const none = int([]);
    expect(int([FIRE])).toBe(none + 1);
    expect(int([FIRE, `${BALANCE}niebieski_gniew`])).toBe(none + 1);
    expect(int([FIRE, "ability:ksiega_mocy_tajemnych:blysk"])).toBe(none + 1);
  });

  it("says that Krąg III has closed after its talent is gone", () => {
    const wrath = `${BALANCE}niebieski_gniew`;
    const opened = ["talent:druid:10:straznik_rownowagi"];
    expect(card(druid({ abilities: [wrath] }), wrath)?.closedCircle).toBe(
      "Krąg III",
    );
    expect(
      card(druid({ abilities: [wrath], talents: opened }), wrath)?.closedCircle,
    ).toBeUndefined();
    // Another class's book was the player's own choice.
    expect(
      card(druid({ abilities: [wrath], classId: "class:mag" }), wrath)
        ?.closedCircle,
    ).toBeUndefined();
  });
});

describe("a printed formula", () => {
  it.each([
    ["1d6+1/20 SPT [Natura]", "addValue", "1d6", "2d6+1/20 SPT [Natura]"],
    ["1d8+1 [Mrok]", "addValue", "1", "1d8+1+1 [Mrok]"],
    ["1d6 [Światło]", "setValue", "1d8+1/20 SPT", "1d8+1/20 SPT [Światło]"],
    ["1d6 lub 1d8", "addValue", "1", undefined],
    ["zależne od broni", "addValue", "1", undefined],
  ] as const)("%s %s %s", (printed, op, formula, result) => {
    expect(changedFormula(printed, op, formula)).toBe(result);
  });
});

describe("a character without Życie", () => {
  const ASCENDED = "ability:ksiega_kosmosu:wywyzszenie_konstelara";
  // 29 and 39 with what Ludzie and Druid add.
  const stats = { STA: 25, SPT: 37 };
  const living = characterFromSave(toSave(druid({ stats })));
  const hurt = {
    ...living,
    resources: { ...living.resources, health: { current: 7, max: 30 } },
  };
  const constellar = characterFromSave(
    toSave({
      ...druid({ abilities: [ASCENDED], stats }),
      resources: hurt.resources,
    }),
  );

  it("has Energia by the ability's own formula and no Życie anywhere", () => {
    // 5.8 + 7.8 + 21 x 68 / 20 + 12 (średni)
    expect(deriveCharacter(constellar).resources.energy?.max).toBe(97);
    expect(hasHealth(constellar.resources)).toBe(false);
    expect(vitalPool(constellar.resources)).toBe(constellar.resources.energy);
    expect(combatResources(constellar)[0]?.key).toBe("energy");
    expect(combatResources(living)[0]?.key).toBe("health");
  });

  it("keeps the Życie it had until it has it again", () => {
    expect(restedHealth(constellar.resources).current).toBe(7);
    const back = characterFromSave(
      toSave({ ...constellar, abilities: living.abilities }),
    );
    expect(back.resources.health.current).toBe(7);
  });
});

it("a pool gathered in a fight is empty at rest", () => {
  const pool = { id: "a", name: "Gwiezdny Pył", current: 4, max: 9 };
  expect(
    restingPools({ custom: [{ ...pool, startsEmpty: true }, pool] }).custom.map(
      ({ current }) => current,
    ),
  ).toEqual([0, 9]);
});

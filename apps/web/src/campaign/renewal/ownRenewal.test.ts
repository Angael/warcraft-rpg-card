import { renewalIdsOf } from "@/domain/save/ownedEntries";
/** What the sheet says about renewal: owned rules by path, variant and choice, and pools without a place. */
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { type Character, createDefaultCharacter } from "@/types/character";
import { RENEWAL_RULES, turnLines } from "@wrpg/campaign";
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import {
  ENERGY_BESIDE_RAGE,
  RAGE_BESIDE_ENERGY,
  RENEWAL_QUESTIONS,
  offeredEffects,
  renewalName,
  renewalQuote,
  sheetRenewalOf,
} from "./ownRenewal";

const buy = (abilityId: string) => ({
  abilityId,
  bought: true,
  grantedBySourceIds: [],
});
const character = (
  patch: Partial<Character>,
  abilities: string[] = [],
): Character => {
  const defaults = createDefaultCharacter();
  const base = {
    ...defaults,
    resources: { ...defaults.resources, energyName: "Energia" },
  };
  return characterFromSave(
    toSave({
      ...base,
      isCreated: true,
      ...patch,
      abilities: { ...base.abilities, abilities: abilities.map(buy) },
    }),
  );
};
const level = (value: number) => ({
  ...createDefaultCharacter().experience,
  level: value,
});

describe("sheetRenewalOf", () => {
  it("gives Rycerz Śmierci the Moc Runiczna pool with the handbook's maximum", () => {
    const knight = (...more: string[]) =>
      sheetRenewalOf(
        character({ classId: "class:paladyn" }, [
          "ability:czarna_ksiega_smierci:moc_runiczna",
          ...more,
        ]),
      );
    const { facts, names, missingPools } = knight();
    expect(facts.pools).toEqual({ energy: "energy", runic: "other" });
    expect(facts.limits?.other).toBe(6);
    expect(names.other).toBe("Moc Runiczna");
    expect(missingPools).toEqual([]);
    expect(
      knight("ability:czarna_ksiega_smierci:runy_smierci").facts.limits?.other,
    ).toBe(10);
  });

  it("names the picked variant of a counted rule", () => {
    const id =
      "pathOption:szaman:kultysta_mlota_zmierzchu:22:zywiolowe_wywyzszenie";
    const cultist = (option: string) =>
      renewalIdsOf(
        character({
          classId: "class:szaman",
          pathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          experience: level(22),
          pathOptionIds: [id],
          grantChoices: { [`${id}/zywiol`]: option },
        }),
      );
    expect(cultist("woda")).toContain(`${id}#woda`);
    expect(cultist("ogien")).not.toContain(`${id}#woda`);
  });

  it("points out a second pool that has no place on the sheet", () => {
    const resources = {
      ...createDefaultCharacter().resources,
      energyName: "Energia",
    };
    const rogue = (other = resources.other) =>
      sheetRenewalOf(
        character(
          { classId: "class:lotr", resources: { ...resources, other } },
          [RAGE_BESIDE_ENERGY[0]],
        ),
      );
    expect(rogue().missingPools).toEqual(["Gniew"]);
    const kept = rogue({ name: "Gniew", current: 1, max: 6 });
    expect(kept.missingPools).toEqual([]);
    expect(turnLines("start", {}, kept.facts)).toHaveLength(2);
  });
});

describe("texts", () => {
  const ids = new Set([...HANDBOOK_ENTRIES].map(({ id }) => id));

  it("ask something for every rule that asks", () => {
    expect(Object.keys(RENEWAL_QUESTIONS)).toEqual(
      RENEWAL_RULES.filter(({ use }) => use === "ask").map(({ id }) => id),
    );
  });

  it("quote the handbook for every rule the player switches or answers", () => {
    const silent = RENEWAL_RULES.filter(
      ({ use, id }) => use !== "auto" && !renewalQuote(id),
    );
    expect(silent.map(({ id }) => id)).toEqual([]);
  });

  it("ask so that a yes is what the handbook wants", () => {
    const id = "ability:pandareni:wielki_apetyt";
    expect(renewalQuote(id)).toContain("jeśli nie jesteś głodny");
    expect(RENEWAL_QUESTIONS[id]?.yes).toBe("Tak, najedzona");
  });

  it("give every offered effect its own name", () => {
    const names = RENEWAL_RULES.filter(({ anyone }) => anyone).map(({ id }) =>
      renewalName(id),
    );
    expect(new Set(names).size).toBe(names.length);
  });

  it("know the entries that bring a second pool", () => {
    expect(
      [...ENERGY_BESIDE_RAGE, ...RAGE_BESIDE_ENERGY].filter(
        (id) => !ids.has(id),
      ),
    ).toEqual([]);
  });

  it("offer others' effects to everybody and own ones only to the owner", () => {
    const { own, shared } = offeredEffects(
      sheetRenewalOf(character({}, ["ability:cien:siec_mysli"])).facts,
    );
    expect(own.map(({ id }) => id)).toEqual(["ability:cien:siec_mysli"]);
    expect(shared.every(({ anyone }) => anyone)).toBe(true);
  });
});

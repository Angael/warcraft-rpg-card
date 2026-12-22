import { renewalIdsOf } from "@/domain/save/ownedEntries";
/** What the sheet says about renewal: owned rules by path and choice, and what the questions ask. */
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { type Character, createDefaultCharacter } from "@/types/character";
import { RENEWAL_RULES } from "@wrpg/campaign";
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { RENEWAL_QUESTIONS, sheetRenewalOf } from "./ownRenewal";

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
    const { facts, names } = knight();
    expect(facts.pools).toEqual({ energy: "energy", runic: "other" });
    expect(facts.limits?.other).toBe(6);
    expect(names.other).toBe("Moc Runiczna");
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
});

describe("questions", () => {
  it("are worded for every rule that asks, under the handbook's name", () => {
    expect(Object.keys(RENEWAL_QUESTIONS)).toEqual(
      RENEWAL_RULES.filter(({ use }) => use !== "auto").map(({ id }) => id),
    );
    const ids = new Set([...HANDBOOK_ENTRIES].map(({ id }) => id));
    expect(
      RENEWAL_RULES.filter(({ id }) => !ids.has(id.split("#")[0] as string)),
    ).toEqual([]);
  });

  // The answer that pays is typed in RENEWAL_RULES; the handbook's sentence decides which one it is.
  it.each([
    ["ability:pandareni:wielki_apetyt", "jeśli nie jesteś głodny"],
    ["talent:czarnoksieznik:5:potega_samotnosci", "nie kontrolujesz żadnego"],
    ["ability:cien:forma_cienia", "wstrzymuje regenerację Energii na początku"],
    ["ability:mistrzostwo_cieni:mroczne_serce", "rozpoczyna turę w Ukryciu"],
    ["pathOption:lotr:blazen:1:jazda_na_monocyklu", "na koniec każdej tury"],
    [
      "pathOption:lowca:wybraniec_dzikich_ostepow:6:blogoslawienstwo_bogini",
      "na początku każdej tury regenerujesz dodatkowy 1",
    ],
  ])("%s asks about what the handbook says", (id, sentence) => {
    const entry = [...HANDBOOK_ENTRIES].find((e) => e.id === id);
    expect(JSON.stringify(entry)).toContain(sentence);
  });
});

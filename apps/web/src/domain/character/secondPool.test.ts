/** Who owns both Energia and Gniew, with the handbook's maxima, and how saved and hand-typed values find their place. */
import { SECOND_POOL_RULES } from "@/domain/engine/secondPool";
import { parseStoredCharacterAsync } from "@/domain/save/persist";
import {
  SAVE_V7_VERSION,
  characterFromSave,
  toSave,
} from "@/domain/save/saveV2";
import { bothPools } from "@/test/bothPools";
import type { Character } from "@/types/character";
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { setResourceMaxBonus } from "./mutations";

const KNIGHT = "pathOption:wojownik:rycerz:1:swiety_wojownik";
const DUELIST = "ability:ksiega_pojedynkow:temperament";

// Level 10, STA, SPT and INT 30.
describe("the second pool by the rules", () => {
  it.each([
    [KNIGHT, "Energia", 7],
    ["pathOption:wojownik:wojownik_zywiolow:1:moc_zywiolow", "Energia", 7],
    ["pathOption:wojownik:zwojownik:1:kompetencje_na_pismie", "Energia", 10],
    ["pathOption:wojownik:technologiczna_piechota:1:zasilanie", "Energia", 10],
    ["pathOption:wojownik:karczemny_awanturnik:1:pijak", "Energia", 10],
    [DUELIST, "Gniew", 6],
    ["ability:ksiega_harpunnika:zasoby_morz", "Gniew", 12],
    ["pathOption:mnich:droga_ostrza:1:mistrzostwo_oreza", "Gniew", 6],
  ])("%s gives %s up to %i", (entryId, name, max) => {
    const { energyName, secondPool } = bothPools(entryId).resources;
    expect(secondPool).toEqual({
      name,
      max,
      current: name === "Gniew" ? 0 : max,
    });
    expect(energyName).toBe(name === "Gniew" ? "Energia" : "Gniew");
  });

  it.each([
    "pathOption:lowca:lowca_glow:1:zacieklosc",
    "pathOption:lowca:jazda_partyzancka:1:bliskozasiegowiec",
  ])("%s gives as much Gniew as Energia", (entryId) => {
    const { energy, energyName, secondPool } = bothPools(entryId).resources;
    expect(energyName).toBe("Energia");
    expect(secondPool).toEqual({ name: "Gniew", current: 0, max: energy.max });
  });

  it.each([
    ["ability:furbolgi:dar_ursola", "race:furbolgi", 8],
    ["ability:koboldy:swiecunia", "race:koboldy", 8],
    ["ability:zarodnikowce:magia_zarodnikow", "race:zarodnikowce", 7],
  ])("%s gives Energia only to a warrior", (entryId, race, max) => {
    const warrior = bothPools(entryId, undefined, race);
    expect(warrior.resources.secondPool).toMatchObject({
      name: "Energia",
      max,
    });
    const mage = characterFromSave({
      ...toSave(warrior),
      classId: "class:mag",
    });
    expect(mage.resources.secondPool).toBeUndefined();
  });

  it("quotes every maximum from its entry", () => {
    const texts = new Map<string, string>(
      [...HANDBOOK_ENTRIES].map(({ id, text }) => [id, text ?? ""]),
    );
    for (const { entryId, formula } of SECOND_POOL_RULES)
      expect(texts.get(entryId), entryId).toContain(formula);
  });

  it("adds points of Energia to Energia, and a GM's bonus to the pool it names", () => {
    const brawler = bothPools(
      "pathOption:wojownik:karczemny_awanturnik:1:pijak",
      (character) => ({
        ...character,
        experience: { ...character.experience, level: 13 },
        pathOptionIds: [
          ...character.pathOptionIds,
          "pathOption:wojownik:karczemny_awanturnik:13:opt_2",
        ],
      }),
    );
    expect(brawler.resources.secondPool?.max).toBe(12);
    const raised = characterFromSave(
      toSave(
        setResourceMaxBonus(
          setResourceMaxBonus(brawler, "secondPool", 3),
          "energy",
          1,
        ),
      ),
    );
    expect(raised.resources.secondPool?.max).toBe(15);
    expect(raised.resources.energy.max).toBe(brawler.resources.energy.max + 1);
  });
});

describe("values from older saves", () => {
  const inSlot =
    (name: string, current: number, main?: Partial<Character["resources"]>) =>
    (character: Character): Character => ({
      ...character,
      resources: {
        ...character.resources,
        ...main,
        other: { name, current, max: 9 },
      },
    });

  it("moves a pool typed by hand into its place and frees the slot for Triumf", async () => {
    const save = toSave(bothPools(KNIGHT));
    const { secondPool: _none, ...resources } = save.resources;
    const loaded = await parseStoredCharacterAsync({
      character: {
        ...save,
        schemaVersion: SAVE_V7_VERSION,
        resources: {
          ...resources,
          energy: 4,
          other: { name: "Punkty Energii", current: 3, max: 9 },
        },
      },
    });
    expect(loaded?.resources).toMatchObject({
      energy: { current: 4 },
      energyName: "Gniew",
      secondPool: { name: "Energia", current: 3, max: 7 },
      other: { name: "Triumf", max: 5 },
    });
  });

  it("puts swapped pools in the right order with both values", () => {
    const { resources } = bothPools(
      KNIGHT,
      inSlot("Gniew", 2, {
        energyName: "Energia",
        energy: { current: 5, max: 0 },
      }),
    );
    expect(resources).toMatchObject({
      energyName: "Gniew",
      energy: { current: 2 },
      secondPool: { name: "Energia", current: 5 },
      // The warrior's own Triumf takes the freed slot.
      other: { name: "Triumf", current: 0 },
    });
  });

  it("keeps a custom resource and the saved value through a round trip", () => {
    const duelist = bothPools(DUELIST, inSlot("Ładunki", 4));
    expect(duelist.resources.other).toEqual({
      name: "Ładunki",
      current: 4,
      max: 9,
    });
    const save = toSave(duelist);
    save.resources.secondPool = 5;
    const again = toSave(characterFromSave(save));
    expect(again).toEqual(save);
  });

  it("leaves a character with one pool as it was", () => {
    const character = bothPools(
      "ability:orez:triumf",
      inSlot("Energia", 4, { energyName: "Mana" }),
    );
    expect(character.resources.secondPool).toBeUndefined();
    expect(character.resources).toMatchObject({
      energyName: "Mana",
      other: { name: "Energia", current: 4, max: 9 },
    });
    expect(toSave(character).resources).not.toHaveProperty("secondPool");
  });
});

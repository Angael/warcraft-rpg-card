/** Who has Energia, Gniew or both, with the handbook's maxima, and how a save keeps them. */
import { characterFromSave, toSave } from "@/domain/save/saveV2";
import { bothPools } from "@/test/bothPools";
import { describe, expect, it } from "vitest";
import { setResourceMaxBonus } from "../character/mutations";

const KNIGHT = "pathOption:wojownik:rycerz:1:swiety_wojownik";
const DUELIST = "ability:ksiega_pojedynkow:temperament";

// Level 10, STA, SPT and INT 30.
describe("who has Energia and Gniew at once", () => {
  it.each([
    [KNIGHT, "energy", 7],
    ["pathOption:wojownik:wojownik_zywiolow:1:moc_zywiolow", "energy", 7],
    ["pathOption:wojownik:zwojownik:1:kompetencje_na_pismie", "energy", 10],
    ["pathOption:wojownik:technologiczna_piechota:1:zasilanie", "energy", 10],
    ["pathOption:wojownik:karczemny_awanturnik:1:pijak", "energy", 10],
    [DUELIST, "rage", 6],
    ["ability:ksiega_harpunnika:zasoby_morz", "rage", 12],
    ["pathOption:mnich:droga_ostrza:1:mistrzostwo_oreza", "rage", 6],
  ] as const)("%s gives %s up to %i", (entryId, pool, max) => {
    const { energy, rage } = bothPools(entryId).resources;
    expect(pool === "rage" ? rage?.max : energy?.max).toBe(max);
    expect(energy?.max).toBeGreaterThan(0);
    expect(rage).toEqual({ current: 0, max: rage?.max });
  });

  it.each([
    "pathOption:lowca:lowca_glow:1:zacieklosc",
    "pathOption:lowca:jazda_partyzancka:1:bliskozasiegowiec",
  ])("%s gives as much Gniew as Energia", (entryId) => {
    const { energy, rage } = bothPools(entryId).resources;
    expect(rage).toEqual({ current: 0, max: energy?.max });
  });

  it.each([
    ["ability:furbolgi:dar_ursola", "race:furbolgi", 8],
    ["ability:koboldy:swiecunia", "race:koboldy", 8],
    // 5 + 1/5 poziomu, less 1 for Zgrzybiały Osobnik, which comes with it.
    ["ability:zarodnikowce:magia_zarodnikow", "race:zarodnikowce", 6],
  ])("%s gives Energia only to a warrior", (entryId, race, max) => {
    const warrior = bothPools(entryId, undefined, race);
    expect(warrior.resources.energy?.max).toBe(max);
    expect(warrior.resources.rage).toBeDefined();
    const { rage: _rage, ...resources } = toSave(warrior).resources;
    const mage = characterFromSave({
      ...toSave(warrior),
      resources,
      classId: "class:mag",
    });
    // The class's own Energia: 10 + SPT/5 + level/5 and the like, not the race's.
    expect(mage.resources.energy?.max).toBeGreaterThan(max);
    expect(mage.resources.rage).toBeUndefined();
  });

  it("counts one maximum when several entries give Gniew: the entry's own number first", () => {
    const monk = bothPools(
      "pathOption:mnich:droga_ostrza:1:mistrzostwo_oreza",
      (character) => ({
        ...character,
        abilities: {
          ...character.abilities,
          abilities: [
            {
              abilityId: "ability:ksiega_harpunnika:zasoby_morz",
              bought: true,
            },
          ],
        },
      }),
    );
    expect(monk.resources.rage?.max).toBe(6);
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
    expect(brawler.resources.energy?.max).toBe(12);
    const raised = characterFromSave(
      toSave(
        setResourceMaxBonus(
          setResourceMaxBonus(brawler, "energy", 3),
          "rage",
          1,
        ),
      ),
    );
    expect(raised.resources.energy?.max).toBe(15);
    expect(raised.resources.rage?.max).toBe(
      (brawler.resources.rage?.max ?? 0) + 1,
    );
  });
});

it("keeps the current value beside custom resources through a save", () => {
  const duelist = bothPools(DUELIST, (character) => ({
    ...character,
    resources: {
      ...character.resources,
      custom: [
        { id: "a", name: "Ładunki", current: 4, max: 9 },
        { id: "b", name: "Honor", current: 2, max: 7 },
      ],
    },
  }));
  const save = toSave(duelist);
  save.resources.rage = 5;
  const loaded = characterFromSave(save);
  expect(loaded.resources).toMatchObject({
    rage: { current: 5, max: 6 },
    custom: [
      { id: "a", name: "Ładunki", current: 4, max: 9 },
      { id: "b", name: "Honor", current: 2, max: 7 },
      { id: "determinacja" },
    ],
  });
  expect(toSave(loaded)).toEqual(save);
});

it("gives a warrior Gniew instead of Energia, and any other class only Energia", () => {
  const { resources } = bothPools("ability:orez:triumf");
  expect(resources.rage).toBeDefined();
  expect(resources).not.toHaveProperty("energy");
  const save = toSave(bothPools(DUELIST));
  const plain = characterFromSave({ ...save, abilities: [] }).resources;
  expect(plain.energy).toBeDefined();
  expect(plain).not.toHaveProperty("rage");
});

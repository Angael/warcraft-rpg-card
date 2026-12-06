/** Records the derived creation sheet and starting PU across the v1 runtime removal. */
import { deriveFromV1 } from "@/domain/engine/fromV1";
import {
  CHARACTER_STORAGE_KEY,
  loadCharacterFromStorage,
} from "@/domain/save/persist";
import type { Character } from "@/types/character";
import { expect, it } from "vitest";
import dalinar from "./__fixtures__/v1-saves/dalinar.json";
import sali from "./__fixtures__/v1-saves/sali.json";
import zhaara from "./__fixtures__/v1-saves/zhaara.json";
import {
  createCharacterFromWizardInput,
  createInitialBaseCharacteristics,
} from "./creation";
const humanGladiator = {
  selectedRace: "race:ludzie",
  originId: "origin:ludzie:krolestwo_stormwind",
  selectedClass: "class:wojownik",
  selectedPath: "classPath:wojownik:gladiator",
  selectedPathDefinitionPathId: "classPath:wojownik:gladiator",
  chosenStat: "STA",
} as const;

const zandalariGladiator = {
  ...humanGladiator,
  selectedRace: "race:trolle_zandalari",
  originId: "",
  zandalariLoa: "gonk",
} as const;

const sethrakRogue = {
  selectedRace: "race:sethrakowie",
  originId: "",
  selectedClass: "class:lotr",
  selectedPath: "",
  selectedPathDefinitionPathId: "",
  chosenStat: "",
} as const;

const create = (
  pick: typeof humanGladiator | typeof zandalariGladiator | typeof sethrakRogue,
) =>
  createCharacterFromWizardInput({
    ...pick,
    characterName: "Bohater",
    baseCharacteristics: createInitialBaseCharacteristics(true),
    chosenAbilityId: "",
    advancedChoiceIdx: 0,
  });

const sheet = (character: Character) => {
  const { characteristics, skills, abilities } = deriveFromV1(character);
  return {
    characteristics: Object.fromEntries(
      Object.entries(characteristics).map(([id, stat]) => [id, stat.total]),
    ),
    skills: Object.fromEntries(
      Object.entries(skills)
        .filter(([, skill]) => skill.rank > 0)
        .map(([id, skill]) => [id, skill.rank]),
    ),
    abilities: Object.keys(abilities).sort(),
  };
};

it("keeps the derived Human Gladiator creation sheet", () => {
  expect(sheet(create(humanGladiator))).toMatchInlineSnapshot(`
    {
      "abilities": [
        "ability:furia:gniew",
        "ability:ludzie:determinacja",
        "ability:ludzie:wzajemna_nienawisc",
        "ability:ludzie_krolestwo_stormwind:za_przymierze",
        "ability:orez:heroiczny_cios",
        "ability:orez:triumf",
      ],
      "characteristics": {
        "AGY": 18,
        "BS": 16,
        "CHA": 27,
        "INT": 20,
        "PER": 22,
        "SPT": 22,
        "STA": 24,
        "STR": 20,
        "WS": 16,
      },
      "skills": {
        "atletyka": 2,
        "mbb": 2,
        "parada": 1,
        "sztuki-walki": 1,
        "wytrzymalosc": 1,
        "zastraszanie": 1,
        "zbieranie-informacji": 1,
      },
    }
  `);
});

it("keeps the derived Zandalari creation sheet with Gonk", () => {
  expect(sheet(create(zandalariGladiator))).toMatchInlineSnapshot(`
    {
      "abilities": [
        "ability:furia:gniew",
        "ability:orez:heroiczny_cios",
        "ability:orez:triumf",
        "ability:plemiona_trolli_trolle_zandalari:kraina_bogow",
        "ability:plemiona_trolli_trolle_zandalari:trollowa_regeneracja",
      ],
      "characteristics": {
        "AGY": 20,
        "BS": 16,
        "CHA": 24,
        "INT": 20,
        "PER": 22,
        "SPT": 25,
        "STA": 22,
        "STR": 20,
        "WS": 16,
      },
      "skills": {
        "atletyka": 2,
        "mbb": 2,
        "mistycyzm": 1,
        "parada": 1,
        "sztuka-przetrwania": 1,
        "sztuki-walki": 1,
        "wytrzymalosc": 1,
        "zastraszanie": 1,
      },
    }
  `);
});

it("preserves starting duplicate refunds for real v1 saves and new creations", () => {
  const load = (fixture: unknown) =>
    loadCharacterFromStorage({
      getItem: (key) =>
        key === CHARACTER_STORAGE_KEY ? JSON.stringify(fixture) : null,
    });
  const characters = {
    dalinar: load(dalinar),
    sali: load(sali),
    zhaara: load(zhaara),
    humanGladiator: create(humanGladiator),
    zandalariGladiator: create(zandalariGladiator),
    sethrakRogue: create(sethrakRogue),
  };
  expect(
    Object.fromEntries(
      Object.entries(characters).map(([id, character]) => [
        id,
        deriveFromV1(character).startingDuplicateRefunds,
      ]),
    ),
  ).toMatchInlineSnapshot(`
    {
      "dalinar": {
        "basic": 0,
        "general": 1,
      },
      "humanGladiator": {
        "basic": 0,
        "general": 0,
      },
      "sali": {
        "basic": 0,
        "general": 1,
      },
      "sethrakRogue": {
        "basic": 0,
        "general": 1,
      },
      "zandalariGladiator": {
        "basic": 0,
        "general": 0,
      },
      "zhaara": {
        "basic": 0,
        "general": 0,
      },
    }
  `);
});

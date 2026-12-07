/** Records the derived creation sheet and starting PU across the v1 runtime removal. */
import { deriveCharacter } from "@/domain/engine/characterDerived";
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
  type CreateCharacterFromWizardInput,
  createCharacterFromWizardInput,
} from "./creation";
import { defaultClassChoices } from "./creationOptions";
import { ZANDALARI_LOA_CHOICE_KEY } from "./zandalariLoaIds";
type CreationPick = Pick<
  CreateCharacterFromWizardInput,
  "raceId" | "originId" | "classId" | "pathId" | "grantChoices"
>;

const humanGladiator: CreationPick = {
  raceId: "race:ludzie",
  originId: "origin:ludzie:krolestwo_stormwind",
  classId: "class:wojownik",
  pathId: "classPath:wojownik:gladiator",
  grantChoices: { "class:wojownik/characteristic": "sta" },
};

const zandalariGladiator: CreationPick = {
  ...humanGladiator,
  raceId: "race:trolle_zandalari",
  originId: "",
  grantChoices: {
    ...humanGladiator.grantChoices,
    [ZANDALARI_LOA_CHOICE_KEY]: "gonk",
  },
};

const sethrakRogue: CreationPick = {
  raceId: "race:sethrakowie",
  originId: "",
  classId: "class:lotr",
  pathId: "",
  grantChoices: defaultClassChoices("class:lotr"),
};

const create = (pick: CreationPick) =>
  createCharacterFromWizardInput({
    ...pick,
    characterName: "Bohater",
    baseCharacteristics: {
      WS: 14,
      BS: 16,
      STR: 18,
      AGY: 18,
      STA: 20,
      INT: 20,
      SPT: 22,
      PER: 22,
      CHA: 24,
    },
    size: "Średni",
  });

const sheet = (character: Character) => {
  const { characteristics, skills, abilities } = deriveCharacter(character);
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
        "skill:atletyka": 2,
        "skill:mistrzostwo_broni_bialej": 2,
        "skill:parada": 1,
        "skill:sztuki_walki": 1,
        "skill:wytrzymalosc": 1,
        "skill:zastraszanie_przesluchiwanie": 1,
        "skill:zbieranie_informacji": 1,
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
        "skill:atletyka": 2,
        "skill:mistrzostwo_broni_bialej": 2,
        "skill:mistycyzm": 1,
        "skill:parada": 1,
        "skill:sztuka_przetrwania": 1,
        "skill:sztuki_walki": 1,
        "skill:wytrzymalosc": 1,
        "skill:zastraszanie_przesluchiwanie": 1,
      },
    }
  `);
});

it("preserves starting duplicate refunds for real v1 saves and new creations", async () => {
  const load = (fixture: unknown) =>
    loadCharacterFromStorage({
      getItem: (key) =>
        key === CHARACTER_STORAGE_KEY ? JSON.stringify(fixture) : null,
    });
  const characters = {
    dalinar: await load(dalinar),
    sali: await load(sali),
    zhaara: await load(zhaara),
    humanGladiator: create(humanGladiator),
    zandalariGladiator: create(zandalariGladiator),
    sethrakRogue: create(sethrakRogue),
  };
  expect(
    Object.fromEntries(
      Object.entries(characters).map(([id, character]) => [
        id,
        deriveCharacter(character).startingDuplicateRefunds,
      ]),
    ),
  ).toMatchInlineSnapshot(`
    {
      "dalinar": {
        "basic": 0,
        "general": 0,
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

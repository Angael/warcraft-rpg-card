/**
 * Why: keeps the playtest of the same name true: Nara's build, its numbers from the source text and the known issues.
 * A failing "known: …" test means the app changed: check it in the app and correct the playtest file too.
 */
import { MANUAL_ENTRIES } from "@/components/abilities/manualEntries";
import { usesOf } from "@/domain/abilities/use/uses";
import { maxAlchemyPreparation } from "@/domain/character/mutations/alchemy";
import { describe, expect, it } from "vitest";
import {
  type PlayedBuild,
  cardOf,
  offerOf,
  played,
  sheetOf,
} from "../playtest";

const PATH = "pathOption:lotr:truciciel";
const TALENT = "talent:lotr";
const THREE = `${PATH}:16:2_do_trzech_wybranych_cech`;
const POISON = "ability:zabojstwo:trucizny_na_bronie";

const nara: PlayedBuild = {
  race: "origin:draenei:draenei_z_exodaru",
  path: "classPath:lotr:truciciel",
  creation: { "class:lotr/advanced_skill": "mistrzostwo_broni_bialej" },
  levels: {
    1: {
      buy: [
        "ability:zabojstwo:walka_oburacz",
        "ability:walka:sprint",
        "ability:mistrzostwo_cieni:gwiazdy_cieni",
        "ability:zabojstwo:wypatroszenie",
      ],
    },
    5: { talent: `${TALENT}:5:czesty_konsument` },
    9: { options: [`${PATH}:9:wytrzymale_trucizny`] },
    10: { talent: `${TALENT}:10:cichy_ale_zabojczy` },
    13: { options: [`${PATH}:13:lepsze_trucizny`] },
    15: { talent: `${TALENT}:15:szybka_trutka` },

    16: {
      options: [THREE],
      choices: {
        [`${THREE}/a`]: "AGY",
        [`${THREE}/b`]: "INT",
        [`${THREE}/c`]: "SPT",
      },
    },
    20: { talent: `${TALENT}:20:nadbieg` },
    21: { options: [`${PATH}:21:przygotowany_truciciel`] },
    25: { talent: `${TALENT}:25:mistrz_uderzenia` },
  },
};
const at = played(nara);

describe("numbers", () => {
  it.each([
    [
      1,
      {
        ...{ WS: 24, BS: 14, STR: 16, CHA: 18 },
        ...{ AGY: 27, STA: 23, INT: 22, SPT: 24, PER: 24 },
        // 5 PU, all spent on the four abilities.
        ...{
          health: 17,
          energy: 9,
          stamina: 6,
          movement: 3,
          pu: 0,
          basicPu: 5,
        },
      },
    ],
    [16, { AGY: 29, INT: 24, SPT: 26 }],
    [25, { health: 45, energy: 22 }],
  ])("level %i", (level, expected) => {
    expect(sheetOf(at(level))).toMatchObject(expected);
  });

  it("the alchemist's pool is 1 + 1/20 INT from level 4, doubled at 21", () => {
    expect([1, 4, 21].map((it) => maxAlchemyPreparation(at(it)))).toEqual([
      0, 2, 4,
    ]);
  });
});

describe("books and cards", () => {
  it("Cichy, ale zabójczy opens Krąg III of Zabójstwo and gives +5 to it only", () => {
    const vendetta = "ability:zabojstwo:vendetta";
    expect(offerOf(at(9), vendetta)?.state.kind).toBe("locked");
    expect(offerOf(at(10), vendetta)?.state.kind).toBe("open");
    const gutting = "ability:zabojstwo:wypatroszenie";
    expect(cardOf(at(9), gutting)?.chance).toBe("34");
    expect(cardOf(at(10), gutting)).toMatchObject({
      chance: "39",
      cost: "3 Energii",
      rows: { Obrażenia: "1d8 + 1 [fizyczne]" },
    });
  });

  it("a poison lasts an hour, and 10 hits with Wytrzymałe Trucizny", () => {
    const stay = (level: number) =>
      usesOf(at(level), POISON).find(({ stays }) => stays)?.stays;
    expect(stay(1)).toMatchObject({ minutes: 60, hits: 6 });
    expect(stay(9)).toMatchObject({ minutes: 60, hits: 10 });
  });
});

describe("known issues", () => {
  const [, poisoning] = usesOf(at(25), POISON);
  // `single`: another use starts the same counter again.
  it.fails("known: bron: each poisoned weapon has a counter of its own", () => {
    expect(poisoning.stays?.single).toBeUndefined();
  });
  it("known: meczenski: the card says that the player adds the Energia", () => {
    expect(MANUAL_ENTRIES["ability:draenei:meczenski_zywot"]).toBeDefined();
  });
});

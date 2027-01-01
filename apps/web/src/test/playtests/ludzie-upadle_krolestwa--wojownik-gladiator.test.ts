/**
 * Why: keeps the playtest of the same name true: Dalinar's build, its numbers from the source text and the known issues.
 * A failing "known: …" test means the app changed: check it in the app and correct the playtest file too.
 */
import { MANUAL_ENTRIES } from "@/components/abilities/manualEntries";
import { describe, expect, it } from "vitest";
import {
  type PlayedBuild,
  cardOf,
  holding,
  offerOf,
  played,
  sheetOf,
  using,
} from "../playtest";

const PATH = "pathOption:wojownik:gladiator";
const TALENT = "talent:wojownik";

const dalinar: PlayedBuild = {
  race: "origin:ludzie:upadle_krolestwa",
  path: "classPath:wojownik:gladiator",
  creation: { "class:wojownik/characteristic": "cha" },
  kit: { bron: "topor_tarcza", bron_miotana: "oszczepy" },
  levels: {
    1: { options: [`${PATH}:1:zawodowiec`] },
    4: { options: [`${PATH}:4:specjalizacja_topory`] },
    5: { talent: `${TALENT}:5:krzykacz` },
    7: { options: [`${PATH}:7:specjalizacja_tarcze`] },
    10: {
      talent: `${TALENT}:10:specjalizacja_orez`,
      buy: [
        "ability:orez:prawdziwa_szarza",
        "ability:orez:stan_bitewny",
        "ability:protekcja:podstawy_obrony",
        "ability:protekcja:blok_tarcza",
      ],
    },
    11: {
      options: [`${PATH}:11:opt_1`, `${PATH}:11:opt_3`],
      choices: { [`${PATH}:11:opt_1/a`]: "WS", [`${PATH}:11:opt_3/a`]: "STR" },
    },
    15: { talent: `${TALENT}:15:zapas_gniewu` },
    20: { talent: `${TALENT}:20:heroiczna_szarza` },
    22: { options: [`${PATH}:22:rozdzierajace_uderzenia`] },
    25: {
      talent: `${TALENT}:25:smiertelnie_spokojny`,
      buy: ["ability:orez:egzekucja"],
    },
  },
};
const at = played(dalinar);

describe("numbers", () => {
  it.each([
    [
      1,
      {
        ...{ WS: 26, STR: 28, STA: 24, SPT: 21, CHA: 22 },
        ...{ health: 16, rage: 8, stamina: 6, triumph: 2 },
        ...{ parry: 43, endurance: 32, dodge: 20, speed: 4, courage: 31 },
        ...{ movement: 3, charge: 5, run: 8, pu: 5, basicPu: 3 },
      },
    ],
    // Krzykacz: 4,4 - 2 + 0,5 + 1.
    [5, { triumph: 3 }],
    // Prawdziwa Szarża: 1/20 AGY + 1.
    [10, { health: 26, rage: 12, triumph: 4, chargeDamage: 2 }],
    [11, { WS: 28, STR: 33, health: 27 }],
    [16, { STR: 35, CHA: 24, triumph: 5 }],
    [20, { health: 37, rage: 16 }],
    [25, { health: 43, rage: 18, triumph: 6 }],
  ])("level %i", (level, expected) => {
    expect(sheetOf(at(level))).toMatchObject(expected);
  });

  it("counts the shield in use with Specjalizacja: Tarcze, Blok tarczą and Stan bitewny", () => {
    // 15 + 5, and 1,25 + 1 of armour.
    const shield = holding(at(10), "Tarcza");
    expect(sheetOf(shield)).toMatchObject({ blocks: [20], armor: 2 });
    const block = using(shield, "ability:protekcja:blok_tarcza");
    expect(sheetOf(block)).toMatchObject({ blocks: [30] });
    const stance = using(shield, "ability:orez:stan_bitewny");
    expect(sheetOf(stance)).toMatchObject({ blocks: [25], parry: 48 });
  });

  it("Bohaterski Wizerunek raises every characteristic by 2 + 1/5 of the level", () => {
    const { 5: _krzykacz, ...levels } = dalinar.levels;
    const hero = played({
      ...dalinar,
      levels: { ...levels, 5: { talent: `${TALENT}:5:bohaterski_wizerunek` } },
    })(5);
    expect(sheetOf(hero)).toMatchObject({ STA: 27, WS: 29, health: 22 });
  });
});

describe("books and cards", () => {
  it("opens Krąg III of Oręż at level 10 and no other class's book", () => {
    const egzekucja = "ability:orez:egzekucja";
    expect(offerOf(at(7), egzekucja)?.state.kind).toBe("locked");
    expect(offerOf(at(10), egzekucja)?.state.kind).toBe("open");
    expect(offerOf(at(10), "ability:protekcja:dewastacja")?.state.kind).toBe(
      "locked",
    );
    expect(offerOf(at(10), "ability:rownowaga:gniew")).toBeUndefined();
  });

  it("adds the talent's +5 to Oręż only", () => {
    expect(cardOf(at(7), "ability:orez:heroiczny_cios")).toMatchObject({
      chance: "56",
      cost: "3 Gniewu",
    });
    // WS 28 + MBB 20 + 10 + 5; Egzekucja has 15 instead of 10.
    expect(cardOf(at(11), "ability:orez:heroiczny_cios")?.chance).toBe("63");
    expect(cardOf(at(25), "ability:orez:egzekucja")?.chance).toBe("68");
  });

  it("counts Krzykacz in the value Triumf prints, as on its bar", () => {
    // 24/5 - 2 + 1/10 poziomu, and 1 more from level 5 on.
    for (const [level, value] of [
      [4, 2],
      [5, 3],
      [25, 6],
    ] as const) {
      expect(sheetOf(at(level)).triumph).toBe(value);
      expect(cardOf(at(level), "ability:orez:triumf")?.prose).toContain(
        `Jego wartość to ${value}.`,
      );
    }
  });

  it("gives both prices of Wielocios", () => {
    const build = { ...dalinar.levels[1], buy: ["ability:furia:wielocios"] };
    const character = played({ ...dalinar, levels: { 1: build } })(1);
    expect(cardOf(character, "ability:furia:wielocios")).toMatchObject({
      cost: "Warianty",
      rows: { "broń dwuręczna": "5 Gniewu", "broń jednoręczna": "3 Gniewu" },
    });
  });
});

describe("known issues", () => {
  const ten = at(10);
  const last = at(25);

  it.fails("known: rozdzierajace: the sheet counts the charges", () => {
    expect(sheetOf(last).charges).toHaveProperty("Rozdzierające Uderzenia");
  });
  it.fails("known: tarcza: the kit's shield blocks at once", () => {
    expect(sheetOf(ten).blocks).toEqual([20]);
  });
  const shouted = using(ten, "ability:protekcja:okrzyk_obronny");
  it.fails("known: stan: a shout raises the next reaction by 15", () => {
    expect(sheetOf(shouted).parry).toBe(58);
  });
  it.fails("known: determinacja: charges come without the player", () => {
    expect(MANUAL_ENTRIES["ability:ludzie:determinacja"]).toBeUndefined();
  });
  it("Determinacja has a bar of 7", () => {
    expect(sheetOf(ten).charges).toEqual({ Determinacja: 7 });
  });
  it.fails("known: silni_duchem: works by itself", () => {
    expect(
      MANUAL_ENTRIES["ability:ludzie_upadle_krolestwa:silni_duchem"],
    ).toBeUndefined();
  });
});

/**
 * Why: keeps the playtest of the same name true: Sira's build, its numbers from the source text and the known issues.
 * A failing "known: …" test means the app changed: check it in the app and correct the playtest file too.
 */
import { MANUAL_ENTRIES } from "@/components/abilities/manualEntries";
import { usesOf } from "@/domain/abilities/use/uses";
import { describe, expect, it } from "vitest";
import {
  type PlayedBuild,
  cardOf,
  offerOf,
  played,
  sheetOf,
  using,
} from "../playtest";

const PATH = "pathOption:druid:druid_kla";
const TALENT = "talent:druid";
const CAT = "ability:dzikosc:forma_kota";
const BEAR = "ability:dzikosc:forma_niedzwiedzia";
const REGENERATION = "ability:dzikosc:dzika_regeneracja";
const SAPLINGS = "ability:odnowienie:sadzonki";

const sira: PlayedBuild = {
  race: "race:sethrakowie",
  path: "classPath:druid:druid_kla",
  creation: {},
  levels: {
    1: {
      buy: [
        CAT,
        BEAR,
        "ability:dzikosc:forma_morsa",
        "ability:odnowienie:oplatujace_korzenie",
        "ability:rownowaga:sloneczny_blask",
        "ability:powietrze:rozwidlona_blyskawica",
      ],
    },
    4: { options: [`${PATH}:4:placzace_weze`] },
    5: { talent: `${TALENT}:5:naturalna_korelacja` },
    9: { options: [`${PATH}:9:dusiciel`] },
    10: {
      talent: `${TALENT}:10:druid_pazura`,
      buy: [
        "ability:dzikosc:dziki_ryk",
        "ability:dzikosc:mocarne_uderzenie",
        REGENERATION,
      ],
    },
    12: { options: [`${PATH}:12:zwinne_wicie`] },
    15: { talent: `${TALENT}:15:drzewiec` },
    17: { options: [`${PATH}:17:gruczoly_jadowe`] },
    20: { talent: `${TALENT}:20:zwierzeca_dusza` },
    22: { options: [`${PATH}:22:objecia_koszmaru`] },
    25: { talent: `${TALENT}:25:dzikie_odnowienie` },
  },
};
const at = played(sira);

describe("numbers", () => {
  it.each([
    [
      1,
      {
        ...{ AGY: 26, INT: 23, SPT: 27, STA: 24, PER: 22, WS: 20 },
        ...{ health: 16, energy: 9, stamina: 6, magic: 35, dodge: 33 },
        ...{ movement: 3, charge: 5, run: 9, pu: 0, basicPu: 3 },
      },
    ],
    // 4,8 + 30 + 10 and 5,4 + 13,5 + 4.
    [25, { health: 44, energy: 22, pu: 44, basicPu: 27 }],
  ])("level %i", (level, expected) => {
    expect(sheetOf(at(level))).toMatchObject(expected);
  });

  it("each snake form alone changes the sheet by its own numbers", () => {
    const cobra = { health: 19, armor: 0, dodge: 33 };
    expect(sheetOf(using(at(4), CAT))).toMatchObject({
      ...cobra,
      ...{ movement: 3, charge: 5, run: 10 },
    });
    const viper = { health: 21, armor: 2, dodge: 38 };
    expect(sheetOf(using(at(4), BEAR))).toMatchObject({
      ...viper,
      ...{ movement: 2, charge: 6, run: 10 },
    });
    // Zwinne wicie: +1/+1/+1 in a snake form only.
    expect(sheetOf(at(12))).toMatchObject({ movement: 3, charge: 5, run: 9 });
    expect(sheetOf(using(at(12), CAT))).toMatchObject({
      ...{ movement: 4, charge: 6, run: 11 },
    });
  });
});

describe("books and cards", () => {
  it("opens Krąg III of Dzikość with Druid Pazura", () => {
    const id = "ability:dzikosc:mocarne_uderzenie";
    expect(offerOf(at(9), id)?.state.kind).toBe("locked");
    expect(cardOf(at(10), id)).toMatchObject({
      chance: "25",
      cost: "5 Energii",
      cooldown: "raz na 4 tury",
    });
  });

  it("renames the forms and puts the snakes on the roots", () => {
    expect(cardOf(at(1), CAT)?.name).toBe("Forma Kobry");
    expect(cardOf(at(1), BEAR)?.name).toBe("Forma Żmiji");
    expect(
      cardOf(at(4), "ability:odnowienie:oplatujace_korzenie")?.notes.join(),
    ).toContain("nakładając Jad Węża");
  });
});

describe("known issues", () => {
  const last = at(25);
  const both = using(using(at(4), BEAR), CAT);
  const snakes = usesOf(
    played({
      ...sira,
      levels: {
        ...sira.levels,
        12: { options: [`${PATH}:12:weze_to_musza_byc_weze`] },
      },
    })(12),
    SAPLINGS,
  )[0]?.calls?.[0]?.creatures[0]?.block.stats;

  it.fails("known: regeneracja: Dzikie Odnowienie takes the cost away", () => {
    expect(usesOf(last, REGENERATION)[0]?.prices).toEqual([]);
  });
  it.fails("known: jad: the Kobra card gives 1d6 with Gruczoły Jadowe", () => {
    expect(cardOf(last, CAT)?.prose).toContain("1d6 prawdziwych obrażeń");
  });
  it("the called saplings have their Życie and Pancerz", () => {
    expect(snakes).toMatchObject({ health: "8", armor: "2" });
  });
  it.fails("known: weze: the called snakes move 4/7", () => {
    expect(snakes).toMatchObject({ move: "4", charge: "7" });
  });
  it.fails("known: formy: a new form ends the one before", () => {
    expect(sheetOf(both)).toMatchObject({ health: 19, armor: 0, dodge: 33 });
  });
  it("known: strzal: the card says that the player counts Strzał Kobry", () => {
    expect(MANUAL_ENTRIES[`${PATH}:1:wezowe_formy`]?.part).toBe("Strzał Kobry");
  });
});

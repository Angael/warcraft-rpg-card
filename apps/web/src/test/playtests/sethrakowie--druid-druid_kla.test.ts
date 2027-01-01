/**
 * Why: keeps the playtest of the same name true: Sira's build, its numbers from the source text and the known issues.
 * A failing "known: …" test means the app changed: check it in the app and correct the playtest file too.
 */
import { MANUAL_ENTRIES } from "@/components/abilities/manualEntries";
import { changedWords, reword } from "@/domain/abilities/changedText";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { applyUse, undoUse } from "@/domain/abilities/use/applyUse";
import { usesOf } from "@/domain/abilities/use/uses";
import { deriveCharacter } from "@/domain/engine/characterDerived";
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

describe("what talents and options change", () => {
  const NOW = { fight: 1, turn: 1, clock: 0, day: 1 };
  const last = at(25);
  const withSnakes = played({
    ...sira,
    levels: {
      ...sira.levels,
      12: { options: [`${PATH}:12:weze_to_musza_byc_weze`] },
    },
  })(12);

  it("a new form ends the one before, whatever the order", () => {
    const cobra = { health: 19, armor: 0, dodge: 33 };
    const viper = { health: 21, armor: 2, dodge: 38 };
    expect(sheetOf(using(using(at(4), BEAR), CAT))).toMatchObject({
      ...cobra,
      ...{ movement: 3, charge: 5, run: 10 },
    });
    expect(sheetOf(using(using(at(4), CAT), BEAR))).toMatchObject(viper);
    const walrus = using(using(at(4), BEAR), "ability:dzikosc:forma_morsa");
    expect(sheetOf(walrus)).toMatchObject({ health: 19, armor: 1 });
  });

  it("Dzikie Odnowienie: Regeneracja is free and lasts as long as the form", () => {
    expect(usesOf(at(20), REGENERATION)[0]).toMatchObject({
      prices: [{ resource: "energy", amount: 6 }],
      stays: { turns: 3 },
    });
    const [use] = usesOf(last, REGENERATION);
    expect(use).toMatchObject({ prices: [], isStance: true });
    expect(use?.stays?.turns).toBeFalsy();
    const card = cardOf(last, REGENERATION);
    expect(card?.cost).toBe("brak");
    expect(card?.prose).toContain("na początku każdej tury, do utraty");

    const healing = using(using(last, CAT), REGENERATION);
    expect(healing.activeStanceId).toBe(REGENERATION);
    // From one animal form to another it goes on; with the last one it ends.
    const viper = using(healing, BEAR);
    expect(viper.activeStanceId).toBe(REGENERATION);
    const [form] = usesOf(viper, BEAR);
    const left = applyUse(viper, form!, "ended", [], NOW);
    expect(left.character.activeStanceId).toBeUndefined();
    expect(undoUse(left.character, left.undo).activeStanceId).toBe(
      REGENERATION,
    );
  });

  it("Gruczoły Jadowe: 1d6 on both cards that print Jad Węża", () => {
    const poison = (dice: string) => `${dice} prawdziwych obrażeń`;
    const printed = (level: number) =>
      reword(
        handbookAbility(`${PATH}:1:wezowe_formy`)!.description,
        changedWords(deriveCharacter(at(level)), `${PATH}:1:wezowe_formy`),
      );
    expect(cardOf(at(15), CAT)?.prose).toContain(poison("1d4"));
    expect(printed(15)).toContain(poison("1d4"));
    for (const text of [cardOf(last, CAT)?.prose, printed(25)]) {
      expect(text).toContain(poison("1d6"));
      expect(text).not.toContain("1d4");
    }
  });

  it("Węże, to muszą być węże: three snakes come instead of saplings", () => {
    const [call] = usesOf(withSnakes, SAPLINGS)[0]?.calls ?? [];
    expect(call?.usual).toBe(3);
    expect(call?.creatures).toMatchObject([
      {
        name: "Wąż",
        block: {
          stats: { health: "8", armor: "2", move: "4", charge: "7" },
        },
      },
    ]);
    const { stats, abilities } = call!.creatures[0]!.block;
    expect(stats.run).toBeUndefined();
    expect(abilities[0]).toMatchObject({ name: "Jad Węża" });
    expect(cardOf(withSnakes, SAPLINGS)?.prose).toContain("3 śpiące Węże");
  });
});

describe("known issues", () => {
  it("known: strzal: the card says that the player counts Strzał Kobry", () => {
    expect(MANUAL_ENTRIES[`${PATH}:1:wezowe_formy`]?.part).toBe("Strzał Kobry");
  });
});

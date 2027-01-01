/**
 * Why: keeps the playtest of the same name true: Sali's build, its numbers from the source text and the known issues.
 * A failing "known: …" test means the app changed: check it in the app and correct the playtest file too.
 */
import { situationalStats } from "@/components/abilities/derivedAbilityView";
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

const PATH = "pathOption:druid:adept_astromancji";
const TALENT = "talent:druid";
const MOONFIRE = "ability:rownowaga:ksiezycowy_ogien";
const PILLAR = "ability:rownowaga:filar_sloneczny";

const sali: PlayedBuild = {
  race: "race:sethrakowie",
  path: "classPath:druid:adept_astromancji",
  creation: {},
  levels: {
    3: { options: [`${PATH}:3:duch_nieba`] },
    5: { talent: `${TALENT}:5:oczyszczajace_wody` },
    8: { options: [`${PATH}:8:migoczacy_na_horyzoncie`] },
    10: { talent: `${TALENT}:10:straznik_rownowagi` },
    11: {
      develop: { INT: 15, SPT: 10, STA: 5 },
      skills: { "skill:sztuka_magiczna": 3 },
      buy: [
        MOONFIRE,
        "ability:rownowaga:sloneczny_blask",
        "ability:rownowaga:niebieski_gniew",
        "ability:rownowaga:spadajace_gwiazdy",
        PILLAR,
        "ability:odnowienie:oplatujace_korzenie",
        "ability:odnowienie:dar_natury",
        "ability:odnowienie:omen_przejrzystosci",
        "ability:dzikosc:forma_wrony",
        "ability:ksiega_mocy_tajemnych:blysk",
        "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
      ],
    },
    15: {
      options: [`${PATH}:15:poszerzenie_firmamentu`],
      talent: `${TALENT}:15:oczy_ziemi`,
    },
    20: { talent: `${TALENT}:20:niebieskie_dziecko` },
    21: { options: [`${PATH}:21:objecia_kosmosu`] },
    25: { talent: `${TALENT}:25:konstelacja` },
  },
};
const at = played(sali);

describe("numbers", () => {
  it.each([
    [
      1,
      {
        ...{ AGY: 24, STA: 24, SPT: 29, PER: 22, magic: 36 },
        ...{ health: 16, energy: 10, stamina: 6 },
        // 5 + 1 for Unik given by both the race and the class.
        ...{ dodge: 32, focus: 24, courage: 35, pu: 6, basicPu: 3 },
        charges: { Napięcie: 10, "Gwiezdny Pył": 5 },
      },
    ],
    [
      11,
      {
        // INT: 18 + 15 + 8 bought active abilities (Moce niebios).
        ...{ INT: 41, SPT: 39, STA: 29, magic: 64 },
        ...{ health: 31, energy: 20, stamina: 7, pu: 1, basicPu: 13 },
      },
    ],
    [15, { health: 37, energy: 23 }],
    [20, { health: 44, energy: 27 }],
    // Wywyższenie Konstelara: no health, 5,8 + 7,8 + 21 × 68/20 + 12.
    [21, { health: 0, energy: 97 }],
  ])("level %i", (level, expected) => {
    expect(sheetOf(at(level))).toMatchObject(expected);
  });
});

describe("books and cards", () => {
  it("opens Krąg III of Równowaga with Strażnik Równowagi", () => {
    const id = "ability:rownowaga:niebieski_gniew";
    expect(offerOf(at(8), id)?.state.kind).toBe("locked");
    expect(offerOf(at(10), id)?.state.kind).toBe("open");
  });

  it("gives Astrologia without its requirements", () => {
    expect(cardOf(at(1), "ability:rownowaga:astrologia")).toBeDefined();
  });

  it("counts the talent, Niebieski Gniew and Gwiazda północna on the spells", () => {
    // 64 + 15 + 5; range 10 + 1/10 PER from level 12.
    expect(cardOf(at(11), MOONFIRE)).toMatchObject({
      chance: "84",
      cost: "1 Energii",
      rows: { Obrażenia: "2d6 + 2 [Magia Tajemna]" },
    });
    expect(cardOf(at(12), MOONFIRE)?.range).toBe("12 j.");
  });

  it("Światło poranka makes the pillar cheaper by 1", () => {
    const { levels } = sali;
    const morning = played({
      ...sali,
      levels: { ...levels, 3: { options: [`${PATH}:3:swiatlo_poranka`] } },
    })(11);
    expect(cardOf(at(11), PILLAR)?.cost).toBe("5 Energii");
    expect(cardOf(morning, PILLAR)?.cost).toBe("4 Energii");
  });
});

describe("known issues", () => {
  // Duch nieba doubles the +10 of the night.
  it("known: pora_dnia: the night is a number of its own beside the chance", () => {
    const character = at(11);
    expect(cardOf(character, MOONFIRE)?.chance).toBe("84");
    expect(
      situationalStats(deriveCharacter(character), MOONFIRE)?.szansa,
    ).toMatchObject([{ label: "W nocy pod gołym niebem", change: 20 }]);
  });
  const cast = using(at(11), PILLAR);
  it.fails("known: efekty: the sheet counts how long the silence lasts", () => {
    expect(cast.uses?.[PILLAR]?.on).toBeDefined();
  });
});

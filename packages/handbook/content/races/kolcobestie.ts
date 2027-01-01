import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:kolcobestie",
    kind: "race",
    name: "Kolcobestie",
    page: 47,
    images: [
      {
        src: "/wiki/images/race/kolcobestie.avif",
        page: 47,
        width: 573,
        height: 630,
      },
    ],
    text: "### Dzieci Agamaggana\n\nKolcobestie są rasą bardzo wytrwałą. Jako śmiertelni potomkowie Dzikiego Boga Agamaggana, Kolcobestie nieraz stawiały czoła Centaurom i Taurenom w walce o dominację nad Pustkowiami środkowego Kalimdoru.\n\nMimo braku siły czy szybkości odpowiedniej dla swoich oponentów, Kolcobestie nadrabiały to niezłamaną wolą przeżycia i łatwością dostosowania się do trudnych warunków środowiska. Kultura tego ludu jest surowa, nieraz uważana przez inne ludy za prymitywną, jednak Kolcobestie są dumne ze swojego dziedzictwa. Ich osiedla znajdują się pośród wielkich krzewów cierniowych, które [jak wierzą Kolcobestie] wyrosły z krwi ich Boga, by dawać jego dzieciom schronienie przed wszelkimi zagrożeniami.",
    fields: {
      Rozmiar: "średni [1,5-1,8 m]",
      Języki: "wspólny",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+4 STA, +3 SPT, -2 INT",
      Otrzymuje: "„Sztuka Przetrwania (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STA",
        amount: 4,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: -2,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_przetrwania",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:kolcobestie:przetrwanie_na_pustkowiach",
      },
      {
        kind: "ability",
        abilityId: "ability:kolcobestie:dar_agamaggana",
      },
      {
        kind: "ability",
        abilityId: "ability:kolcobestie:kolce",
      },
    ],
  },
  abilities: [
    {
      id: "ability:kolcobestie:przetrwanie_na_pustkowiach",
      kind: "ability",
      name: "Przetrwanie na Pustkowiach",
      page: 47,
      text: "gdy Kolcobestia otrzymuje umiejętność podstawową z rasy lub klasy, może wybrać by zamiast tego zrefundować jej koszt PU. PU z tych umiejętności mogą zostać wykorzystane do zakupienia jedynie innych umiejętności podstawowych. Dodatkowo, rasa ta otrzymuje +2 PU przeznaczone do wydania na umiejętności.",
      grants: [
        {
          kind: "points",
          pool: "generalPu",
          amount: 2,
        },
      ],
    },
    {
      id: "ability:kolcobestie:dar_agamaggana",
      kind: "ability",
      name: "Dar Agamaggana",
      page: 47,
      text: "zwiększa Odporność na Magię o 1. Kiedy istota ma poniżej 1/3 maksymalnego [[Życia|keyword:zycie]], jej szansa na sukces akcji ofensywnych rośnie o 5.",
      grants: [
        { kind: "derivedStat", stat: "resistance", amount: 1 },
        {
          kind: "derivedStat",
          stat: "meleeHit",
          amount: 5,
          when: { share: { of: "health", below: [1, 3] } },
        },
        {
          kind: "derivedStat",
          stat: "shotHit",
          amount: 5,
          when: { share: { of: "health", below: [1, 3] } },
        },
        {
          kind: "derivedStat",
          stat: "throwHit",
          amount: 5,
          when: { share: { of: "health", below: [1, 3] } },
        },
      ],
    },
    {
      id: "ability:kolcobestie:kolce",
      kind: "ability",
      name: "Kolce",
      page: 47,
      text: "Kolcobestia może poświęcić 0,5 tury, by wyprowadzić w cel zasięgu 6 j. specjalny strzał podstawowy jednym ze swoich kolców. Strzał zadaje przy trafieniu 1d6+1/20 STA obrażeń. Szansa na trafienie strzału to 60+poziom.\n\nKiedy jesteś trafiony akcją ofensywną, którą możesz „Uniknąć” lub „Parować”, możesz zamiast tego zużyć reakcję, by wystrzelić w istotę atakującą [o ile jest w zasięgu] jeden z Kolców. Akcja wroga i wystrzelenie kolca dzieją się równolegle i w razie trafień efekty obu tych akcji wchodzą w życie.",
    },
  ],
  origins: [],
};

export default data;

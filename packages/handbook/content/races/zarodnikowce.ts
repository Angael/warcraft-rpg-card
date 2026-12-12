import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:zarodnikowce",
    kind: "race",
    name: "Zarodnikowce",
    page: 50,
    images: [
      {
        src: "/wiki/images/race/zarodnikowce.avif",
        page: 50,
        width: 601,
        height: 743,
      },
    ],
    text: "### Potomkowie Botaana\n\nZarodnikowce to dość prymitywna i łagodna rasa, posługująca się niespotykanym językiem, wywodząca się z Draenoru. Po zniszczeniu wielkiego Botaana, powstało wiele ras świadomych istot zbudowanych z roślin i grzybów. Młode zarodnikowców wyłaniają się z worków zarodnikowych, których największe zgromadzenie znajduje się w Bagnach Zangarmarsh, w Dolinie Rodnej. Ich stolica, Sporeggar, jest nieustannie zagrożona ze strony innych, agresywniejszych potomków Botaana lub w ostatnich latach ze strony nag Illidana. Ich przyjazne usposobienie pozwoliło im zyskać regularną pomoc od awanturników, którzy zapuścili się w odległe regiony strzaskanego Draenoru. Aktualnie, Zarodnikowce oferują pomocne mikstury, grzyby i inne przedmioty w zamian za pomoc w obranianiu ich stolicy, jak i w jej rozbudowie.",
    fields: {
      Rozmiar: "mały [0,8-1,1 m]",
      Języki: "wspólny, sporespeak",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+3 SPT, +2 AGY, +2 CHA, -2 STR",
      Otrzymuje: "„Przekonywanie & Dyplomacja (1)”.",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "CHA",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STR",
        amount: -2,
      },
      {
        kind: "skillRank",
        skillId: "skill:przekonywanie_dyplomacja",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:zarodnikowce:magia_zarodnikow",
      },
      {
        kind: "ability",
        abilityId: "ability:zarodnikowce:znajomosc_botaniki",
      },
      {
        kind: "ability",
        abilityId: "ability:zarodnikowce:rozsianie_zarodnikow",
      },
    ],
  },
  abilities: [
    {
      id: "ability:zarodnikowce:magia_zarodnikow",
      kind: "ability",
      name: "Magia Zarodników",
      page: 50,
      text: "zyskujesz dostęp do Wielkiej Księgi Grzybów. Otrzymujesz zdolność „Zgrzybiały Osobnik” z tej księgi, nawet jeśli nie spełniasz warunków, jednak Awanse liczą się dopiero od poziomu 8mego postaci. Nie możesz wykupić zdolności „Grzyb z Wnętrza” tej księgi. Jeśli nie masz zasobu Energii, otrzymujesz go: wynosi 5+1/5 poziomu.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Bez zasobu Energii otrzymujesz 5+1/5 poziomu Energii.",
          },
          {
            need: "modifiesOther",
            note: "Awanse Zgrzybiałego Osobnika liczą się od poziomu 8. Nie możesz wykupić Grzyba z Wnętrza.",
          },
        ],
      },
      grants: [
        {
          kind: "schoolAccess",
          schoolId: "abilitySchool:wielka_ksiega_grzybow",
        },
        {
          kind: "ability",
          abilityId: "ability:wielka_ksiega_grzybow:zgrzybialy_osobnik",
        },
      ],
    },
    {
      id: "ability:zarodnikowce:znajomosc_botaniki",
      kind: "ability",
      name: "Znajomość botaniki",
      page: 50,
      text: "zyskujesz zdolność „Herbalizm” z Księgi Tajemnic Alchemicznych.",
      combat: {},
      grants: [
        {
          kind: "ability",
          abilityId: "ability:ksiega_tajemnic_alchemicznych:herbalizm",
        },
      ],
    },
    {
      id: "ability:zarodnikowce:rozsianie_zarodnikow",
      kind: "ability",
      name: "Rozsianie zarodników",
      page: 50,
      text: "za 0,5 tury, wyzwalasz falę usypiających zarodników. Wszystkie istoty w rozbłysku muszą wykonać test na „Uśpienie (0)”. Możesz użyć tego efektu raz na 10 tur, maksymalnie 3 razy dziennie.",
      combat: {
        pending: [
          {
            need: "usesPerDay",
            note: "Raz na 10 tur, maksymalnie 3 razy dziennie.",
          },
        ],
      },
      fields: {
        "Czas rzucania": "0,5 tury",
        Odnowienie: "raz na 10 tur, 3 razy dziennie",
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
  ],
  origins: [],
};

export default data;

import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:grummle",
    kind: "race",
    name: "Grummle",
    page: 44,
    images: [
      {
        src: "/wiki/images/race/grummle.avif",
        page: 44,
        width: 612,
        height: 505,
      },
    ],
    text: "### Górscy Handlarze\n\nGrummle to przyjazna rasa handlarzy, która krąży po ścieżkach wysokich gór. Nie posiadają swoich ziem czy polityki – są nomadycznym ludem, który skupia się na handlu. Służą oni również pomocą pokojowym ludom Pandarii, obierając rolę przewodników górskich lub tragarzy. Wspaniale odnajdują się w tym fachu, ponieważ są w stanie dźwigać na swoich barkach ciężary wielokrotnie cięższe od nich samych – najczęściej w formie wysokich plecaków i skrzyń związanych ze sobą zwanych „Grummloplecakami”. Ważnymi towarzyszami Grummli są włochate jaki, które pomagają im przenosić najcięższe ładunki.\n\nGrummle są niezwykle przesądne i wierzą w siłę tzw. „Farcików” – miejsc, drobnych przedmiotów, lub nawet konkretnych istot, które mają przynosić im szczęście. Większość Grummli ma wiele takich Farcików przy sobie. Mają one zwykle charakterystyczny zapach, które Grummle wyczuwają swoim czułym zmysłem węchu.",
    fields: {
      Rozmiar: "mały [0,7-1 m]",
      Języki: "wspólny, mogu",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+3 STA, +2 INT, +2 CHA, -2 AGY",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STA",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "CHA",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: -2,
      },
      {
        kind: "ability",
        abilityId: "ability:grummle:farcik",
      },
      {
        kind: "ability",
        abilityId: "ability:grummle:grummlo_plecak",
      },
      {
        kind: "ability",
        abilityId: "ability:grummle:nomadyczny_lud_gor",
      },
      {
        kind: "ability",
        abilityId: "ability:grummle:obladowani_handlarze",
      },
    ],
  },
  abilities: [
    {
      id: "ability:grummle:farcik",
      kind: "ability",
      name: "Farcik",
      page: 44,
      text: "Grummle ma przy sobie „Farciki” – są to bliskie jego sercu drobne przedmioty, które wedle przesądów, dają szczęście. Rozpoczynasz grę z 1 Farcikiem. Ważą one 0,05 j. Każdego dnia, masz 10% szans na znalezienie swoim węchem kolejnego, do maksymalnie 3. Podczas użycia Punktu Przeznaczenia, możesz rzucić 3 kośćmi i wybrać 1 z wyników – efektu można użyć raz za każdy posiadany przy sobie Farcik.",
      combat: {
        counters: [
          {
            id: "farciki",
            name: "Farciki",
            max: 3,
          },
        ],
        pending: [
          {
            need: "counter",
            note: "Zaczynasz z 1 Farcikiem; codziennie 10% szansy na znalezienie kolejnego.",
          },
          {
            need: "custom",
            note: "Na posiadany Farcik 1 użycie Punktu Przeznaczenia z wyborem 1 z 3 rzutów.",
          },
        ],
      },
    },
    {
      id: "ability:grummle:grummlo_plecak",
      kind: "ability",
      name: "Grummlo-plecak",
      page: 44,
      text: "obciążenie Grummla zwiększa się o 3+1/5 poziomu. Możesz skrócić akcję „Użycie Przedmiotu” o 0,5 tury, kosztem 1 Kondycji. Każdy posiadany Farcik zapewnia 1 użycie efektu dziennie.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Maksymalne Obciążenie zwiększa się o 3+1/5 poziomu.",
          },
          {
            need: "usesPerDay",
            note: "Każdy posiadany Farcik pozwala raz dziennie wydać 1 Kondycji, by skrócić Użycie Przedmiotu o 0,5 tury.",
          },
        ],
      },
      mechanicsCurated: { cost: [{ resource: "stamina", amount: 1 }] },
    },
    {
      id: "ability:grummle:nomadyczny_lud_gor",
      kind: "ability",
      name: "Nomadyczny lud gór",
      page: 44,
      text: "podczas rzucania na przeciwstawienie się trudnym warunkom klimatycznym, rzucasz 2 razy i wybierasz lepszy wynik.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Rzuć 2 razy i wybierz lepszy wynik.",
            when: [
              {
                kind: "judged",
                note: "Test przeciw trudnym warunkom klimatycznym.",
              },
            ],
          },
        ],
      },
    },
    {
      id: "ability:grummle:obladowani_handlarze",
      kind: "ability",
      name: "Obładowani Handlarze",
      page: 44,
      text: "otrzymuje „Targowanie (1)” i „Atletyka (1)”. Możesz przerzucić 2 rzuty na te umiejętności w ciągu dnia bez zużycia Punktu Przeznaczenia.",
      combat: {
        pending: [
          {
            need: "usesPerDay",
            note: "Do 2 przerzutów Targowania lub Atletyki na dzień bez Punktu Przeznaczenia.",
          },
        ],
      },
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:targowanie",
          rank: 1,
        },
        {
          kind: "skillRank",
          skillId: "skill:atletyka",
          rank: 1,
        },
      ],
    },
  ],
  origins: [],
};

export default data;

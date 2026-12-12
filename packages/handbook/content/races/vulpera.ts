import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:vulpera",
    kind: "race",
    name: "Vulpera",
    page: 49,
    images: [
      {
        src: "/wiki/images/race/vulpera.avif",
        page: 49,
        width: 595,
        height: 648,
      },
    ],
    text: "### Mieszkańcy Piasków\n\nVulpera zamieszkiwali piaski Vol’dun przez pokolenia. Znani jako lud handlarzy i podróżników, Vulpera opanowali sztukę przetrwania w niegościnnym klimacie do granic możliwości. Przez setki lat koegzystowały w pokoju wraz ze współzamieszkującymi krainę Sethrakami, jednak imperialistyczne zapędy ich nowych przywódców sprawiły, że postanowili zniewolić lud lisków i wykorzystywać ich jako swoich niewolników. Vulpery o pasywnej naturze i braku scentralizowanego państwa, nie były w stanie obronić się przed agresorami.",
    fields: {
      Rozmiar: "mały [0,8-1,1 m]",
      Języki: "wspólny, zandali",
      Przynależność: "Neutralne lub Horda",
      "Cechy rasowe": "+3 AGY, +2 PER",
      Otrzymuje: "„Targowanie (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "PER",
        amount: 2,
      },
      {
        kind: "skillRank",
        skillId: "skill:targowanie",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:vulpera_voldunai:lis_pustyni",
      },
      {
        kind: "ability",
        abilityId: "ability:vulpera_voldunai:wszystko_sie_upchnie",
      },
      {
        kind: "ability",
        abilityId: "ability:vulpera_voldunai:mistrzowie_przetrwania",
      },
    ],
  },
  abilities: [
    {
      id: "ability:vulpera_voldunai:lis_pustyni",
      kind: "ability",
      name: "Lis Pustyni",
      page: 49,
      text: "zwiększa zasięg ruchów o +1/+1/+3.",
      combat: {},
      grants: [
        {
          kind: "movement",
          movement: 1,
          charge: 1,
          run: 3,
        },
      ],
    },
    {
      id: "ability:vulpera_voldunai:wszystko_sie_upchnie",
      kind: "ability",
      name: "Wszystko się upchnie",
      page: 49,
      text: "zwiększa Maksymalne Obciążenie o 4 j. Może przystosować swojego wierzchowca, by zwiększyć jego Udźwig Sprzętu o 25%.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Możesz przystosować wierzchowca, zwiększając jego Udźwig Sprzętu o 25%.",
          },
        ],
        pending: [
          { need: "passive", note: "Maksymalne Obciążenie rośnie o 4 j." },
        ],
      },
    },
    {
      id: "ability:vulpera_voldunai:mistrzowie_przetrwania",
      kind: "ability",
      name: "Mistrzowie Przetrwania",
      page: 49,
      text: "rozpoczyna z umiejętnością „Sztuka Przetrwania (3)”. Rzuty na „Sztukę Przetrwania” mogą się odbywać przy korzystaniu ze Zręczności albo Percepcji (zamiast Żywotności) Jeśli istota poświęci na odpoczynek przynajmniej 10 minut, otrzymuje dodatkowe maksymalne punkty [[Życia|keyword:zycie]] o wartości 1 + 1/5 poziomu + 1/20 AGY [nie kumulują się]. Zanikają one po 3 godzinach bez odpoczynku.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Sztukę Przetrwania możesz testować na AGY albo PER zamiast STA.",
          },
        ],
        effect: {
          kind: "buff",
          bonuses: [],
          noManualExit: true,
          duration: { minutes: 180 },
        },
        pending: [
          {
            need: "buff",
            note: "Po co najmniej 10 minutach odpoczynku +1+1/5 poziomu+1/20 AGY do maksymalnego Życia, bez kumulacji.",
          },
        ],
      },
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:sztuka_przetrwania",
          rank: 3,
        },
      ],
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:vulpera:voldunai",
        kind: "origin",
        name: "Voldunai",
        page: 49,
        text: "Dzięki swojemu sprytowi, wiele lisków uciekło z zasadzek Sethraków. Połączyli oni siły z innymi frakcjami przeciwnymi Cesarzowi Sethraków, takimi jak wyznawcy Akundy, „Wierni” Sethrakowie, którzy byli prześladowani przez Cesarskich „Niewiernych”, jak również z banitami z Imperium Zandalari, którzy walczyli na pustyni o przetrwanie. Razem, stawiają opór przeważającym liczebnie wrogom i wspomagają się w walce o surowce.",
      },
      abilities: [],
    },
  ],
};

export default data;

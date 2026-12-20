import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:gobliny",
    kind: "race",
    name: "Gobliny",
    page: 32,
    images: [
      {
        src: "/wiki/images/race/gobliny.avif",
        page: 32,
        width: 598,
        height: 753,
      },
    ],
    text: "### Kult Pieniądza i Wybuchów\n\nMówi się, że Gobliny wyznają dwie religie – bezgraniczną miłość do bogactwa oraz irracjonalne zamiłowanie do eksperymentów. Technologia Goblinów jest wspaniała, jednak bardzo nieprzewidywalna (stąd też częste Boom!). Ich miłość do pieniędzy, technologii i materiałów wybuchowych czyni z nich niezwykle niebezpieczną rasę, zarówno dla wrogów, jak i dla sprzymierzeńców.",
    fields: {
      Rozmiar: "mały [0,7-1,0 m]",
      Języki: "wspólny, gobliński, orczy lub zandali",
      Przynależność: "Horda lub Neutralne",
      "Cechy rasowe": "+2 AGY, +3 INT",
      Otrzymuje: "„Targowanie (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: 3,
      },
      {
        kind: "skillRank",
        skillId: "skill:targowanie",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:gobliny:czas_to_pieniadz",
      },
      {
        kind: "ability",
        abilityId: "ability:gobliny:niewyparzona_geba",
      },
      {
        kind: "ability",
        abilityId: "ability:gobliny:inzynieria_goblinow",
      },
    ],
  },
  abilities: [
    {
      id: "ability:gobliny:czas_to_pieniadz",
      kind: "ability",
      name: "Czas to pieniądz",
      page: 32,
      text: "zwiększa Szybkość o 4. W pierwszej turze walki, zyskujesz dodatkowo 0,5 tury, a zadawane obrażenia rosną o 1. Nie zyskujesz tego bonusu w turze zaskoczenia. Efekt może aktywować się raz na godzinę.",
      combat: {
        pending: [
          {
            need: "buff",
            note: "W pierwszej turze działania efektu zyskujesz dodatkowo 0,5 tury.",
          },
        ],
        effect: {
          kind: "buff",
          bonuses: [{ kind: "damage", scope: { kind: "all" }, amount: 1 }],
          noManualExit: true,
          duration: { turns: 1 },
        },
        triggers: [
          {
            on: "fightStart",
            when: [
              {
                kind: "judged",
                note: "Raz na godzinę, z wyjątkiem tury zaskoczenia.",
              },
            ],
            startsEffect: true,
          },
        ],
      },
      grants: [
        {
          kind: "speed",
          amount: 4,
        },
      ],
    },
    {
      id: "ability:gobliny:niewyparzona_geba",
      kind: "ability",
      name: "Niewyparzona Gęba",
      page: 32,
      text: "co piąty poziom otrzymujesz 2 punkty Charyzmy (CHA) [poziomy: 5, 10, 15, 20, 25].",
      combat: {},
      grants: [
        {
          kind: "characteristic",
          stat: "CHA",
          amount: 2,
          when: {
            level: 5,
          },
        },
        {
          kind: "characteristic",
          stat: "CHA",
          amount: 2,
          when: {
            level: 10,
          },
        },
        {
          kind: "characteristic",
          stat: "CHA",
          amount: 2,
          when: {
            level: 15,
          },
        },
        {
          kind: "characteristic",
          stat: "CHA",
          amount: 2,
          when: {
            level: 20,
          },
        },
        {
          kind: "characteristic",
          stat: "CHA",
          amount: 2,
          when: {
            level: 25,
          },
        },
      ],
    },
    {
      id: "ability:gobliny:inzynieria_goblinow",
      kind: "ability",
      name: "Inżynieria Goblinów",
      page: 32,
      text: "zyskujesz dostęp do Księgi Technologii. Otrzymujesz za darmo zdolność „Majster” oraz 3 PU do wydania na projekty z tejże Księgi.",
      combat: {},
      grants: [
        {
          kind: "schoolAccess",
          schoolId: "abilitySchool:ksiega_technologii",
        },
        {
          kind: "ability",
          abilityId: "ability:ksiega_technologii:majster",
        },
        {
          kind: "abilityPoints",
          amount: 3,
          schoolIds: ["abilitySchool:ksiega_technologii"],
        },
      ],
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:gobliny:kartele_goblinow",
        kind: "origin",
        name: "Kartele Goblinów",
        page: 32,
        text: "Rasa niewielkich istot z Wyspy Kezan. Większość Goblinów utrzymuje neutralne stanowisko wobec konfliktów, jakie dzieją się na Azeroth. Społeczeństwo Goblinów jest podzielone między liczne kartele, które są zarządzane przez wyrachowanych osobników, znanych jako Książęta Handlowe. Najistotniejsze z karteli to Kartel Steamwheedle (największy i najbogatszy z karteli, który zarządza licznymi, neutralnymi miastami) oraz Bilgewater, który oficjalnie dołączył w szeregi Hordy.",
      },
      abilities: [],
    },
  ],
};

export default data;

import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:gnolle",
    kind: "race",
    name: "Gnolle",
    page: 48,
    images: [
      {
        src: "/wiki/images/race/gnolle.avif",
        page: 48,
        width: 598,
        height: 761,
      },
    ],
    text: "### Dzicy Łupieżcy\n\nGnolle są rasą dziką, brutalną i drapieżną. Ich plemiona skupiają się wokół najsilniejszych osobników i rządzone są twardą ręką. Gnolle prowadzą w większości koczownicy tryb życia – przemierzają obrzeża ziem ras osiadłych [i bardziej cywilizowanych], grabiąc je, plądrując i mordując pomniejsze grupy oporu. Kiedy przeciwnicy zbierają wobec nich większe siły, Gnolle najczęściej uciekają przez niedostępne dzicze. Czasami zdarza się, że jeden Gnoll, będzie tak silny i charyzmatyczny, że zjednoczy ze sobą wiele pomniejszych plemion. Gnoll taki zostaje obwołany „królem” i ma do swojej dyspozycji armię spragnionych walki grabieżców.",
    fields: {
      Rozmiar: "średni [1,4-1,7 m]",
      Języki: "wspólny",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+2 STR, +3 AGY",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STR",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 3,
      },
      {
        kind: "ability",
        abilityId: "ability:gnolle:drapieznosc",
      },
      {
        kind: "ability",
        abilityId: "ability:gnolle:taktyka_stadna",
      },
      {
        kind: "ability",
        abilityId: "ability:gnolle:lupiezca",
      },
    ],
  },
  abilities: [
    {
      id: "ability:gnolle:drapieznosc",
      kind: "ability",
      name: "Drapieżność",
      page: 48,
      text: "kiedy Gnoll zadaje obrażenia wrogowi [nie w czasie], zyskuje +3% szansy na trafienie krytyczne do końca kolejnej tury [nie kumuluje się]. Po zabiciu wroga, który składał się z ciała, możesz poświęcić 5 minut, by pozyskać z pozostałości określoną liczbę dziennych porcji jedzenia [cel mały: 1 porcja, średni: 2 porcje, duży: 4 porcje].",
      combat: {
        effect: {
          kind: "buff",
          duration: {
            turns: 2,
          },
          bonuses: [
            {
              kind: "critRange",
              scope: {
                kind: "all",
              },
              amount: 3,
            },
          ],
          noManualExit: true,
        },
        triggers: [
          {
            on: "hit",
            when: [
              {
                kind: "judged",
                note: "Gdy zadasz wrogowi obrażenia inne niż w czasie, zyskujesz +3% szansy na krytyk do końca kolejnej tury (bez kumulacji).",
              },
            ],
            startsEffect: true,
          },
        ],
      },
    },
    {
      id: "ability:gnolle:taktyka_stadna",
      kind: "ability",
      name: "Taktyka stadna",
      page: 48,
      text: "jeśli w promieniu 4 j., jest co najmniej 2 innych sojuszników [nie istoty przywołane], Gnoll zyskuje 1 Pancerza, a szansa na sukces akcji „Unik” zwiększa się o 4.",
      combat: {
        passive: [
          {
            kind: "stat",
            grant: {
              kind: "armor",
              amount: 1,
            },
            when: [
              {
                kind: "judged",
                note: "Co najmniej 2 innych sojuszników w promieniu 4 j., bez istot przywołanych.",
              },
            ],
          },
          {
            kind: "chance",
            scope: {
              kind: "reaction",
              skillIds: ["skill:unik"],
            },
            amount: 4,
            when: [
              {
                kind: "judged",
                note: "Co najmniej 2 innych sojuszników w promieniu 4 j., bez istot przywołanych.",
              },
            ],
          },
        ],
      },
    },
    {
      id: "ability:gnolle:lupiezca",
      kind: "ability",
      name: "Łupieżca",
      page: 48,
      text: "Rozpoczyna z umiejętnością „Przeszukiwanie (1)”. Kiedy wykonujesz rzut na Przeszukiwanie w celu znalezienia cennych przedmiotów w cudzej własności, rzucasz 1 dodatkową kością i wybierasz korzystniejszy wynik.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przy Przeszukiwaniu rzuć 1 dodatkową kością i wybierz korzystniejszy wynik.",
            when: [
              {
                kind: "judged",
                note: "Gdy szukasz cennych przedmiotów w cudzej własności.",
              },
            ],
          },
        ],
      },
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:przeszukiwanie",
          rank: 1,
        },
      ],
    },
  ],
  origins: [],
};

export default data;

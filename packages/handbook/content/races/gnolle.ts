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
    text: "### Dzicy Łupieżcy\n\nGnolle są rasą dziką, brutalną i drapieżną. Ich plemiona skupiają się wokół najsilniejszych osobników i rządzone są twardą ręką.\n\nGnolle prowadzą w większości koczownicy tryb życia – przemierzają obrzeża ziem ras osiadłych [i bardziej cywilizowanych], grabiąc je, plądrując i mordując pomniejsze grupy oporu. Kiedy przeciwnicy zbierają wobec nich większe siły, Gnolle najczęściej uciekają przez niedostępne dzicze.\n\nCzasami zdarza się, że jeden Gnoll, będzie tak silny i charyzmatyczny, że zjednoczy ze sobą wiele pomniejszych plemion. Gnoll taki zostaje obwołany „królem” i ma do swojej dyspozycji armię spragnionych walki grabieżców.",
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
      text: "kiedy Gnoll zadaje obrażenia wrogowi [nie w czasie], zyskuje +3% szansy na trafienie krytyczne do końca kolejnej tury [nie kumuluje się].\n\nPo zabiciu wroga, który składał się z ciała, możesz poświęcić 5 minut, by pozyskać z pozostałości określoną liczbę dziennych porcji jedzenia [cel mały: 1 porcja, średni: 2 porcje, duży: 4 porcje].",
    },
    {
      id: "ability:gnolle:taktyka_stadna",
      kind: "ability",
      name: "Taktyka stadna",
      grants: [
        { kind: "armor", amount: 1, when: { situation: "alliesNear" } },
        {
          kind: "skillChance",
          skillId: "skill:unik",
          amount: 4,
          when: { situation: "alliesNear" },
        },
      ],
      page: 48,
      text: "jeśli w promieniu 4 j., jest co najmniej 2 innych sojuszników [nie istoty przywołane], Gnoll zyskuje 1 Pancerza, a szansa na sukces akcji „Unik” zwiększa się o 4.",
    },
    {
      id: "ability:gnolle:lupiezca",
      kind: "ability",
      name: "Łupieżca",
      page: 48,
      text: "Rozpoczyna z umiejętnością „Przeszukiwanie (1)”. Kiedy wykonujesz rzut na Przeszukiwanie w celu znalezienia cennych przedmiotów w cudzej własności, rzucasz 1 dodatkową kością i wybierasz korzystniejszy wynik.",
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

import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:pandareni",
    kind: "race",
    name: "Pandareni",
    page: 34,
    images: [
      {
        src: "/wiki/images/race/pandareni.avif",
        page: 34,
        width: 595,
        height: 716,
      },
    ],
    text: "### Podróżnicy z Południa\n\nTajemniczy Pandareni stanowią bardzo nieuchwytną rasę, której członkowie rzadko opuszczają położony daleko na Południu ląd, zwany przez nich Pandarią. Pierwsze, co można zaobserwować u tych niedźwiedziopodobnych stworzeń, to miłość do natury, jedzenia oraz bardzo mocnych trunków. Większość Pandarenów jest bardzo związana z ziemią, na której się rodzą i dorastają. W nielicznych Pandarenach rodzi się jednak potrzeba przygody. Ci podróżnicy opuszczają swoje domy i płyną na północ, do innych krain, gdzie często służą pomocą i radą w zamian za trochę gorzałki i dobre historie.\n\n### Filozofia Pokoju Ducha\n\nWiększość Pandarenów wystrzega się przemocy, uznając ją za poddawanie się swoim prymitywnym instynktom. Istnieje jednak specjalny zakon Mnichów-wojowników, którzy do perfekcji opanowali zarówno kontrolę nad własnymi emocjami, jak i tajemnicze sztuki walki. Zwą się oni Shado-Pan i stanowią obrońców swojego ludu przed wszelkimi zagrożeniami, zarówno fizycznymi, jak i tymi natury duchowej.",
    fields: {
      Rozmiar: "średni [1,5-2,1 m]",
      Języki: "wspólny, pandareński",
      Przynależność: "Przymierze lub Neutralne lub Horda",
      "Cechy rasowe": "+2 AGY, +3 STA",
      Otrzymuje: "„Koncentracja (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: 3,
      },
      {
        kind: "skillRank",
        skillId: "skill:koncentracja",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:pandareni:dusza_podroznika",
      },
      {
        kind: "ability",
        abilityId: "ability:pandareni:trening_shado_pan",
      },
      {
        kind: "ability",
        abilityId: "ability:pandareni:wielki_apetyt",
      },
    ],
  },
  abilities: [
    {
      id: "ability:pandareni:dusza_podroznika",
      kind: "ability",
      name: "Dusza podróżnika",
      page: 34,
      text: "za każde 2 jednostki maksymalnego obciążenia zwiększa Ducha (SPT) o 1.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "+1 SPT za każde 2 jednostki maksymalnego Obciążenia.",
          },
        ],
      },
    },
    {
      id: "ability:pandareni:trening_shado_pan",
      kind: "ability",
      name: "Trening Shado-Pan",
      page: 34,
      text: "koszt wykupienia Rangi 3 umiejętności bitewnych jest mniejszy o 1 PU.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Koszt Rangi 3 umiejętności bitewnych jest niższy o 1 PU.",
          },
        ],
      },
    },
    {
      id: "ability:pandareni:wielki_apetyt",
      kind: "ability",
      name: "Wielki apetyt",
      page: 34,
      text: "jeśli nie jesteś głodny, w pierwszych 4 turach walki [w których brakuje ci Energii] regeneracja Energii zwiększa się o 1. Musisz spożywać 1,5x standardowych dziennych porcji prowiantu dziennie. Otrzymujesz dostęp do Księgi Kucharskiej.",
      combat: {
        passive: [
          {
            kind: "renewal",
            resource: "energy",
            amount: 1,
            when: [
              { kind: "inFight" },
              {
                kind: "judged",
                note: "Gdy nie jesteś głodny, w pierwszych 4 turach walki, w których brakuje ci Energii.",
              },
            ],
          },
        ],
      },
      grants: [
        { kind: "schoolAccess", schoolId: "abilitySchool:ksiega_kucharska" },
      ],
    },
  ],
  origins: [],
};

export default data;

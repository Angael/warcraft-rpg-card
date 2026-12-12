import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:arakkoa",
    kind: "race",
    name: "Arakkoa",
    page: 37,
    images: [
      {
        src: "/wiki/images/race/arakkoa.avif",
        page: 37,
        width: 1243,
        height: 595,
      },
    ],
    text: "### Dzieci Rakshar\n\nArakkoa to rasa inteligentnych i przenikliwych ptasich stworzeń. Dom swój mają na odległym Draenorze, który w ich języku nazywa się Rakshar („Słoneczny Kamień”). Niegdyś stworzyli w tym świecie potężne Imperium, które dominowało z wysokich iglic swoich miast i patrzyło z pogardą na inne rasy, takie jak Ogry czy Orkowie.\n\n### Klątwa i Rozłam\n\nSpołeczeństwo Arakkoa rozdarło się, kiedy na część z nich spadła niemożliwa do oczyszczenia klątwa Sethe. Dotknięci klątwą zostali okrzyknięci potwornościami. Rozpoczęły się prześladowania, a Przeklęci musieli ratować się ucieczką i schronieniem w cieniach.",
    fields: {
      "Cechy rasowe": "+3 INT, +2 SPT, -3 STA",
      Języki: "wspólny, krucza mowa, orczy lub draenei",
      Przynależność: "Neutralne",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "INT",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: -3,
      },
      {
        kind: "ability",
        abilityId: "ability:arakkoa:szybka_nauka",
      },
      {
        kind: "ability",
        abilityId: "ability:arakkoa:poliglota",
      },
    ],
  },
  abilities: [
    {
      id: "ability:arakkoa:szybka_nauka",
      kind: "ability",
      name: "Szybka nauka",
      page: 37,
      text: "przy awansie na poziomy: 2, 4, 6 i 8 otrzymujesz dodatkowy Punkt Umiejętności.",
      combat: {},
      grants: [
        {
          kind: "points",
          pool: "generalPu",
          amount: 1,
          when: {
            level: 2,
          },
        },
        {
          kind: "points",
          pool: "generalPu",
          amount: 1,
          when: {
            level: 4,
          },
        },
        {
          kind: "points",
          pool: "generalPu",
          amount: 1,
          when: {
            level: 6,
          },
        },
        {
          kind: "points",
          pool: "generalPu",
          amount: 1,
          when: {
            level: 8,
          },
        },
      ],
    },
    {
      id: "ability:arakkoa:poliglota",
      kind: "ability",
      name: "Poliglota",
      page: 37,
      text: "kiedy jesteś świadkiem rozmowy w języku, którego nie znasz, możesz wykonać rzut na INT+20. Jeśli go zdasz, rozumiesz ogólny przekaz konwersacji.",
      combat: {},
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:arakkoa:wysocy_arakkoa",
        kind: "origin",
        name: "Wysocy Arakkoa",
        page: 37,
        images: [
          {
            src: "/wiki/images/origin/arakkoa_wysocy_arakkoa.avif",
            page: 37,
            width: 592,
            height: 684,
          },
        ],
        text: "Miasta ze złota i kryształu, wzniesione na niedostępnych dla niższych ras iglicach Araku, były domem dla szlachetnych Arakkoa przez tysiąclecia. Władali potężną magią i magiczną technologią. Niestety ich majestatyczne miasta zostały zaatakowane i splądrowane przez opanowanych przez Demony Orków. Obecnie, szlachetni, nieskalani klątwą Arakkoa są niemałą rzadkością. Jednak w żyłach tych, którzy się ostali, wciąż płynie moc Słońca.",
        fields: {
          Rozmiar: "średni [1,7-2,4 m]",
          "Cechy rasowe": "+3 CHA",
          Otrzymuje: "„Spostrzegawczość (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "CHA",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:spostrzegawczosc",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:arakkoa_wysocy_arakkoa:dzieci_niebios",
          },
        ],
      },
      abilities: [
        {
          id: "ability:arakkoa_wysocy_arakkoa:dzieci_niebios",
          kind: "ability",
          name: "Dzieci Niebios",
          page: 37,
          text: "Arakkoa ma zdolność lotu. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji [m.in. bitewnych].",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "W locie nie wykonujesz skomplikowanych akcji, w tym bitewnych.",
              },
            ],
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:arakkoa:przeklety_arakkoa",
        kind: "origin",
        name: "Przeklęty Arakkoa",
        page: 37,
        text: "Większość pozostałych przy życiu Arakkoa znajduje się pod wpływem Klątwy Sethe. Przeklęta moc ciemności splamiła szlachetnych Arakkoa, deformują ich ciała. Niezdolni do lotu, zostali uznani za swoich zdrowych współbraci za niegodnych. Przeklęci nie mieli wyboru, musieli udać się na wygnanie do dolnego świata. Z dala od światła iglic, zaczęli czcić Anzu, bóstwo Cieni, które dawało im opiekę przed Słońcem. Obecnie Arakkoa tułają się po pozostałościach Draenoru. Wiele z nich szuka nowego celu w życiu.",
        fields: {
          Rozmiar: "średni [1,6 - 2,2 m]",
          "Cechy rasowe": "+3 SPT",
          Otrzymuje: "„Wyczucie Aury (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "SPT",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:wyczucie_aury",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:arakkoa_przeklety_arakkoa:zycie_w_cieniach",
          },
        ],
      },
      abilities: [
        {
          id: "ability:arakkoa_przeklety_arakkoa:zycie_w_cieniach",
          kind: "ability",
          name: "Życie w cieniach",
          page: 37,
          text: "Arakkoa rozpoczynają grę z umiejętnością „Ukrycie (2)”. Po wyjściu z Ukrycia, Arakkoa zyskuje 1 dodatkową akcję reakcji do początku swojej kolejnej tury.",
          combat: {
            passive: [
              {
                kind: "reactionsPerTurn",
                amount: 1,
                when: [
                  {
                    kind: "judged",
                    note: "Po wyjściu z Ukrycia, do początku kolejnej własnej tury.",
                  },
                ],
              },
            ],
          },
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:ukrycie",
              rank: 2,
            },
          ],
        },
      ],
    },
  ],
};

export default data;

import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:nagi",
    kind: "race",
    name: "Nagi",
    page: 41,
    images: [
      {
        src: "/wiki/images/origin/nagi_syrena.avif",
        page: 41,
        width: 561,
        height: 631,
      },
    ],
    text: "### Imperium Głębin\n\nTajemnicze Nagi to potężna rasa, której Imperium dominuje nad głębinami niemal wszystkich mórz i oceanów. Ci Mistrzowie we władaniu magią podporządkowali sobie wiele innych podwodnych ras, umacniając ciągle swoje wpływy. Wedle legend, są to potomkowie starożytnych Elfów Wysokiego Rodu, które zostały pochłonięte przed dziesięcioma tysiącami lat przez głębiny. Wszystkie Nagi czczą Królową Azsharę (jedną z najpotężniejszych użytkowniczek magii w historii) za swoją boginię, stawiając ku jej chwale świątynie i kaplice, które znaleźć można wzdłuż mórz i wybrzeży całego Azeroth.Tajemnicze Pakty Plotki o układach Nag z mrocznymi siłami krążą wśród ludności niemal całego świata. Żeglarze opowiadają o bluźnierczych rytuałach, których echa rzekomo odpijają się cicho wśród bezmiaru wód podczas długich rejsów. Plotki potwierdzają zapiski o udziale Nag w wielu dziwnych wydarzeniach w historii – począwszy od Inwazji Legionu, poprzez udział w próbie wywołania Godziny Zmierzchu.",
    fields: {
      Języki: "wspólny, nazja, darnassian",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+3 AGY",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 3,
      },
      {
        kind: "ability",
        abilityId: "ability:nagi:czarodziela",
      },
      {
        kind: "ability",
        abilityId: "ability:nagi:postrach_wod",
      },
    ],
  },
  abilities: [
    {
      id: "ability:nagi:czarodziela",
      kind: "ability",
      name: "Czarodzieła",
      page: 41,
      text: "istota otrzymuje dostęp do Czarodzieła. Na początku walki wybierz jedno z nich, a aktywuje się w jej trakcie.",
      combat: {
        pending: [
          {
            need: "custom",
            note: "Wybór Czarodzieła na początku walki; zależnie od wyboru efekt w turze 1, 2, 3, 4 albo 5 według tabeli Czarodzieł.",
          },
        ],
      },
    },
    {
      id: "ability:nagi:postrach_wod",
      kind: "ability",
      name: "Postrach Wód",
      page: 41,
      text: "Naga rozpoczyna grę z umiejętnością podstawową „Pływanie (4)”. Zwiększa zasięg ruchu w wodzie o +0/+1/+2. Postać może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
      combat: {
        passive: [
          {
            kind: "stat",
            grant: {
              kind: "movement",
              movement: 0,
              charge: 1,
              run: 2,
            },
            when: [
              {
                kind: "judged",
                note: "Podczas ruchu w wodzie.",
              },
            ],
          },
        ],
      },
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:plywanie",
          rank: 4,
        },
      ],
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:nagi:syrena",
        kind: "origin",
        name: "Syrena",
        page: 41,
        images: [
          {
            src: "/wiki/images/origin/nagi_syrena.avif",
            page: 41,
            width: 561,
            height: 631,
          },
        ],
        text: "Po przemianie w istoty wodne, wśród Nag zaszedł znaczny dymorfizm płciowy. Kobiety (znacznie delikatniejsze budową od mężczyzn) stanowią inteligencję społeczeństwa, która żyje dłużej i odpowiada za zarządzanie Imperium, jak również rozwój magii i innych sztuk. Zachowują one zarówno część elfickich cech wyglądu, jak również niesamowity potencjał tej rasy do władania magią.",
        fields: {
          Rozmiar: "średni [długość około 3,1-3,4 m]",
          "Cechy rasowe": "+4 INT, -2 STR",
          Otrzymuje: "„Wyczucie Aury (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "INT",
            amount: 4,
          },
          {
            kind: "characteristic",
            stat: "STR",
            amount: -2,
          },
          {
            kind: "skillRank",
            skillId: "skill:wyczucie_aury",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:nagi_syrena:wezowe_cialo",
          },
          {
            kind: "ability",
            abilityId: "ability:nagi_syrena:magia_w_zylach",
          },
          {
            kind: "ability",
            abilityId: "ability:nagi_syrena:blask_azshary",
          },
        ],
      },
      abilities: [
        {
          id: "ability:nagi_syrena:wezowe_cialo",
          kind: "ability",
          name: "Wężowe ciało",
          page: 41,
          text: "istota nie posiada nóg. Zyskuje efekty z suplementu istoty pełzającej.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Przy Spętaniu sprawdź odporność istoty pełzającej i wyjątki Mistrza Gry.",
              },
              {
                kind: "stat",
                grant: {
                  kind: "skillChance",
                  skillId: "skill:ukrycie",
                  amount: 10,
                },
                when: [
                  {
                    kind: "judged",
                    note: "Tylko testy Ukrycia w celu skradania się.",
                  },
                ],
              },
              {
                kind: "reminder",
                note: "Siła nałożonego na ciebie Spowolnienia zmniejsza się o 1 (X-1,Y).",
              },
            ],
            pending: [
              {
                need: "passive",
                note: "Suplement istoty pełzającej: napierśnik daje też Pancerz odpowiedniego elementu na nogi, -1 zasięgu skoku i -2 maksymalnego Obciążenia.",
              },
            ],
          },
        },
        {
          id: "ability:nagi_syrena:magia_w_zylach",
          kind: "ability",
          name: "Magia w Żyłach",
          page: 41,
          text: "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz [z klasy], zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
          combat: {},
          grants: [
            {
              kind: "skillRankIncrease",
              skillId: "skill:sztuka_magiczna",
              levels: 1,
            },
          ],
        },
        {
          id: "ability:nagi_syrena:blask_azshary",
          kind: "ability",
          name: "Blask Azshary",
          page: 41,
          text: "Charyzma postaci rośnie o 1+1/10 INT. Raz na minutę możesz przywrócić celowi w zasięgu do 5+1/10 INT j. Energię o wartości 1d4+1/20 CHA (akcja pewna typu „Inne” o czasie rzucania 0,5 tury).",
          combat: {
            pending: [
              {
                need: "passive",
                note: "Charyzma wzrasta o 1+1/10 INT.",
              },
            ],
          },
          fields: {
            Typ: "Inne",
            "Czas rzucania": "0,5 tury",
            Zasięg: "5+1/10 INT",
            Szansa: "pewne",
            Odnowienie: "raz na minutę",
          },
          mechanics: {
            range: {
              base: 5,
              scale: {
                characteristic: "INT",
                add: 1,
                per: 10,
              },
            },
            castTime: {
              turns: 0.5,
            },
            cooldown: {
              every: 1,
              unit: "minute",
            },
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:nagi:myrmidon",
        kind: "origin",
        name: "Myrmidon",
        page: 41,
        images: [
          {
            src: "/wiki/images/origin/nagi_myrmidon.avif",
            page: 41,
            width: 571,
            height: 649,
          },
        ],
        text: "Więksi i masywniejsi od kobiet, mężczyźni Nag są bardziej zbliżeni wyglądem do bestii niż do ich elfich przodków. Zawsze wierni swojej Królowej, Myrmidoni stanowią trzon armii Nazjatar, jak również nadzorują przyziemne sprawy społeczeństwa, takie jak zaopatrzenie, pozyskiwanie zasobów, jak i znaczną część rzemiosła.",
        fields: {
          Rozmiar: "średni [długość około 3,2-3,8 m]",
          "Cechy rasowe": "+4 STR, -2 INT",
          Otrzymuje: "„Parada (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STR",
            amount: 4,
          },
          {
            kind: "characteristic",
            stat: "INT",
            amount: -2,
          },
          {
            kind: "skillRank",
            skillId: "skill:parada",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:nagi_myrmidon:wezowe_cialo",
          },
          {
            kind: "ability",
            abilityId: "ability:nagi_myrmidon:sila_nazjatar",
          },
        ],
      },
      abilities: [
        {
          id: "ability:nagi_myrmidon:wezowe_cialo",
          kind: "ability",
          name: "Wężowe ciało",
          page: 41,
          text: "istota nie posiada nóg. Zyskuje efekty z suplementu istoty pełzającej.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Przy Spętaniu sprawdź odporność istoty pełzającej i wyjątki Mistrza Gry.",
              },
              {
                kind: "stat",
                grant: {
                  kind: "skillChance",
                  skillId: "skill:ukrycie",
                  amount: 10,
                },
                when: [
                  {
                    kind: "judged",
                    note: "Tylko testy Ukrycia w celu skradania się.",
                  },
                ],
              },
              {
                kind: "reminder",
                note: "Siła nałożonego na ciebie Spowolnienia zmniejsza się o 1 (X-1,Y).",
              },
            ],
            pending: [
              {
                need: "passive",
                note: "Suplement istoty pełzającej: napierśnik daje też Pancerz odpowiedniego elementu na nogi, -1 zasięgu skoku i -2 maksymalnego Obciążenia.",
              },
            ],
          },
        },
        {
          id: "ability:nagi_myrmidon:sila_nazjatar",
          kind: "ability",
          name: "Siła Nazjatar",
          page: 41,
          text: "wraz z biegiem lat Myrmidoni stają się potężniejsi. Na poziomach 5, 10, 15, 20 i 25 zyskują +1 STR i +1 STA, jak również rosną o 0,25 m długości. Na poziomie 10-tym wybierz jeden z poniższych efektów:\n- Czempion – zapewnia +2% szansy na trafienie krytyczne, kiedy postać posługuje się bronią dwuręczną do walki w zwarciu. Trafienie krytyczne zapewnia 1 bonusu do obrażeń kolejnemu atakowi podstawowemu;\n- Zwiadowca – zapewnia 2 PU na umiejętności podstawowe. Każdy poziom „Sztuki Przetrwania” zapewnia +1 BS, i +1 PER;\n- Naga Anomalia – postać zyskuje 1 wybraną Mutację, jak również +2 do wybranej Cechy. Na poziomie 20-tym istota staje się duża.",
          combat: {
            passive: [
              {
                kind: "critRange",
                scope: { kind: "all" },
                amount: 2,
                when: [
                  { kind: "weapon", weapon: "twoHanded" },
                  { kind: "weapon", weapon: "melee" },
                  { kind: "judged", note: "Czempion, wybrany na poziomie 10." },
                ],
              },
            ],
            pending: [
              {
                need: "passive",
                note: "Zwiadowca: +1 BS i +1 PER za każdy poziom Sztuki Przetrwania.",
              },
              {
                need: "passive",
                note: "Naga Anomalia: wybór 1 Mutacji i zmiana rozmiaru na duży na poziomie 20.",
              },
            ],
            effect: {
              kind: "buff",
              bonuses: [
                { kind: "damage", scope: { kind: "basicAttack" }, amount: 1 },
              ],
              noManualExit: true,
              consumedBy: { kind: "basicAttack" },
            },
            triggers: [
              {
                on: "crit",
                when: [
                  { kind: "judged", note: "Wybrano Czempiona na poziomie 10." },
                ],
                startsEffect: true,
              },
            ],
          },
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 1,
              when: {
                level: 5,
              },
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 1,
              when: {
                level: 5,
              },
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 1,
              when: {
                level: 10,
              },
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 1,
              when: {
                level: 10,
              },
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 1,
              when: {
                level: 15,
              },
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 1,
              when: {
                level: 15,
              },
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 1,
              when: {
                level: 20,
              },
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 1,
              when: {
                level: 20,
              },
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 1,
              when: {
                level: 25,
              },
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 1,
              when: {
                level: 25,
              },
            },
            {
              kind: "choice",
              id: "specjalizacja",
              options: [
                {
                  id: "czempion",
                  label: "Czempion",
                  grants: [],
                },
                {
                  id: "zwiadowca",
                  grants: [
                    {
                      kind: "points",
                      pool: "freeBasicPu",
                      amount: 2,
                    },
                  ],
                },
                {
                  id: "naga_anomalia",
                  label: "Naga Anomalia",
                  grants: [],
                },
              ],
              when: {
                level: 10,
              },
            },
            {
              kind: "characteristicChoice",
              id: "cecha_anomalii",
              amount: 2,
              when: {
                level: 10,
                pick: {
                  key: "ability:nagi_myrmidon:sila_nazjatar/specjalizacja",
                  option: "naga_anomalia",
                },
              },
            },
          ],
        },
      ],
    },
  ],
};

export default data;

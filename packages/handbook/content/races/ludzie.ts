import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:ludzie",
    kind: "race",
    name: "Ludzie",
    page: 21,
    images: [
      {
        src: "/wiki/images/race/ludzie.avif",
        page: 21,
        width: 584,
        height: 730,
      },
    ],
    text: "Ludzie są jedną z najmłodszych ras zamieszkujących Azeroth, jednak w niedługim czasie stali się też jedną z najbardziej liczebnych. Mimo krótszej długości życia niż większość innych ras, udało im się zbudować siedem potężnych państw (Stormwind, Lordaeron, Stromgard, Gilneas, Alterac, Kul’Tiras i Dalaran) i zdominować Wschodnie Królestwa. W ostatnich dziesięcioleciach wiele z tych królestw napotkał jednak koniec: czy to z winy straszliwych najeźdźców czy zdrady i intryg. Obecnie, jedynie Stormwind, Kul’Tiras i Dalaran zachowały część swojej dawnej potęgi.\n\n### Kościół Świętego Światła\nLudzie czczą Świętą Światłość – siłę dobra i szlachetności, która przepływa przez cały świat. Jej wyznawcy pragną stworzyć świat pełen honoru i sprawiedliwości. Kapłani są przewodnikami i wsparciem dla swoich społeczności. Legendy głoszą, że starożytna mądrość została przekazana Ludziom przez Tytana Tyra, najszlachetniejszego ze wszystkich bogów.",
    fields: {
      Rozmiar: "średni [1,6 - 1,9]",
      Języki: "wspólny, ludzki",
      Przynależność: "Przymierze",
      "Cechy rasowe": "+2 STA",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STA",
        amount: 2,
      },
      {
        kind: "ability",
        abilityId: "ability:ludzie:determinacja",
      },
      {
        kind: "ability",
        abilityId: "ability:ludzie:wzajemna_nienawisc",
      },
    ],
  },
  abilities: [
    {
      id: "ability:ludzie:determinacja",
      kind: "ability",
      name: "Determinacja",
      page: 21,
      text: "jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” [maksymalnie 7 ładunków]. Postać może zużyć (jako darmową akcję) wszystkie zebrane przez siebie ładunki, gdy ma nie zdać wybranego testu, by obniżyć wyrzucony wynik o 2 x liczba ładunków. Obniżenie wartości rzutu nie może wywołać krytycznego sukcesu.",
      combat: {
        counters: [
          {
            id: "determinacja",
            name: "Determinacja",
            max: 7,
          },
        ],
        triggers: [
          {
            on: "fail",
            gain: [
              {
                pool: {
                  counter: "determinacja",
                },
                amount: 1,
              },
            ],
          },
        ],
        pending: [
          {
            need: "counter",
            note: "Wydaj wszystkie ładunki jako darmową akcję, aby obniżyć wynik wybranego nieudanego testu o 2 za ładunek, bez uzyskania sukcesu krytycznego.",
          },
        ],
      },
    },
    {
      id: "ability:ludzie:wzajemna_nienawisc",
      kind: "ability",
      name: "Wzajemna nienawiść",
      page: 21,
      text: "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych przeciwko Orkom.",
      combat: {
        passive: [
          {
            kind: "chance",
            scope: {
              kind: "all",
            },
            amount: 5,
            when: [
              {
                kind: "judged",
                note: "Tylko akcje ofensywne przeciwko Orkom.",
              },
            ],
          },
        ],
      },
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:ludzie:krolestwo_stormwind",
        kind: "origin",
        name: "Królestwo Stormwind",
        page: 21,
        images: [
          {
            src: "/wiki/images/origin/ludzie_krolestwo_stormwind.avif",
            page: 21,
            width: 578,
            height: 475,
          },
        ],
        text: "Ludzie z Królestwa Stormwind stanowi trzon Przymierza. Jego rycerze, kapłani, paladyni i magowie walczyli we wszystkich trzech wojnach przeciwko Hordzie. Mimo wielu przeciwności losu i niepowodzeń, ludzie ci niosą przed sobą światło nadziei dla całego Azeroth.",
        fields: {
          "Cechy rasowe": "+3 CHA",
          Otrzymuje: "„Zbieranie informacji (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "CHA",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:zbieranie_informacji",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:ludzie_krolestwo_stormwind:za_przymierze",
          },
        ],
      },
      abilities: [
        {
          id: "ability:ludzie_krolestwo_stormwind:za_przymierze",
          kind: "ability",
          name: "Za Przymierze!",
          page: 21,
          text: "zwiększasz szansę na sukces kolejnej akcji swojej i sojuszników w ich najbliższej turze o 10 oraz wartość pierwszych zadanych przez nich i siebie obrażeń o 2. Można użyć raz na godzinę, jako akcji darmowej „Inne”.",
          combat: {
            effect: {
              kind: "buff",
              duration: { turns: 2 },
              bonuses: [
                { kind: "chance", scope: { kind: "all" }, amount: 10 },
                {
                  kind: "reminder",
                  note: "Działa na sojuszników: +10 do sukcesu kolejnej akcji w ich najbliższej turze, +2 do pierwszych obrażeń.",
                },
                {
                  kind: "reminder",
                  note: "+2 do pierwszych zadanych obrażeń, także gdy nie zada ich kolejna akcja.",
                },
              ],
              consumedBy: { kind: "all" },
              noManualExit: true,
              target: "ally",
            },
          },
          activation: "aktywna",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na godzinę",
          },
          mechanicsCurated: {
            cost: [],
          },
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:ludzie:krolestwo_kultiras",
        kind: "origin",
        name: "Królestwo Kul’Tiras",
        page: 21,
        text: "Przed tysiącem lat miasto-państwo Kul’Tiras zostało założone na wyspie na zachód od Wschodnich Królestw. Bezpieczne od wojen, Królestwo rozwijało się dzięki bogatym darom Oceanu i kwitnącemu handlowi. Dumny lud zamieszkujący Kul’Tiras może pochwalić się jedną z najpotężniejszych flotylli świata, jak i najszybszym rozwojem gospodarki spośród ludzkich nacji.",
        fields: {
          "Cechy rasowe": "+3 PER",
          Otrzymuje: "„Żegluga & Nawigacja (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "PER",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:zegluga_nawigacja",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:ludzie_krolestwo_kultiras:walka_w_sztormach",
          },
        ],
      },
      abilities: [
        {
          id: "ability:ludzie_krolestwo_kultiras:walka_w_sztormach",
          kind: "ability",
          name: "Walka w Sztormach",
          page: 21,
          text: "na początku tury masz 25% szansy na zignorowanie wybranego efektu [[spowolnienia|keyword:spowolnienie_x_y]], [[spętania|keyword:spetanie]], [[wyciszenia|keyword:wyciszenie_x]] i [[ogłuszenia|keyword:ogluszenie_x]] jakim jesteś objęty.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Na początku tury masz 25% szansy na zignorowanie wybranego Spowolnienia, Spętania, Wyciszenia lub Ogłuszenia, jakim jesteś objęty.",
                when: [
                  {
                    kind: "inFight",
                  },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:ludzie:upadle_krolestwa",
        kind: "origin",
        name: "Upadłe Królestwa",
        page: 21,
        text: "Lordaeron, Alterac, Stromgard – wielkie i potężne Królestwa Ludzi, które przez tysiąc lat dominowały na północy kontynentu. Wyniszczone przez inwazje Orków, Plagę Nieumarłych i intrygi polityczne, zniknęły z map Azeroth. Wielu zginęło, jednak Ci, którzy przeżyli walczą o przetrwanie. Niektórzy z nich ciągle marzą o odbudowie swoich domów i odrodzeniu Królestwa ich przodków.",
        fields: {
          "Cechy rasowe": "+3 SPT",
          Otrzymuje: "„Sztuka Przetrwania (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "SPT",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:sztuka_przetrwania",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:ludzie_upadle_krolestwa:silni_duchem",
          },
          {
            kind: "ability",
            abilityId: "ability:ludzie_upadle_krolestwa:zemsta",
          },
        ],
      },
      abilities: [
        {
          id: "ability:ludzie_upadle_krolestwa:silni_duchem",
          kind: "ability",
          name: "Silni Duchem",
          page: 21,
          text: "kiedy twoje [[Życie|keyword:zycie]] spadnie poniżej 1/3 wartości maksymalnej, otrzymujesz 1d6+2 Energii/ Gniewu, oraz +1 Odporności na Magię do końca walki. Może się aktywować raz na godzinę.",
          combat: {
            effect: {
              kind: "buff",
              bonuses: [
                {
                  kind: "stat",
                  grant: {
                    kind: "derivedStat",
                    stat: "magicResistance",
                    amount: 1,
                  },
                },
              ],
              noManualExit: true,
              duration: { fight: true },
            },
            triggers: [
              {
                on: "damageTaken",
                when: [
                  { kind: "healthBelowPercent", percent: 33.333333333333336 },
                  {
                    kind: "judged",
                    note: "Życie właśnie spadło poniżej 1/3 maksymalnej wartości, raz na godzinę.",
                  },
                ],
                startsEffect: true,
                gain: [
                  {
                    pool: { resource: "energy" },
                    amount: "1d6+2",
                    or: [{ resource: "rage" }],
                  },
                ],
              },
            ],
          },
        },
        {
          id: "ability:ludzie_upadle_krolestwa:zemsta",
          kind: "ability",
          name: "Zemsta",
          page: 21,
          text: "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych przeciwko Nieumarłym.",
          combat: {
            passive: [
              {
                kind: "chance",
                scope: {
                  kind: "all",
                },
                amount: 5,
                when: [
                  {
                    kind: "judged",
                    note: "Tylko akcje ofensywne przeciwko Nieumarłym.",
                  },
                ],
              },
            ],
          },
        },
      ],
    },
  ],
};

export default data;

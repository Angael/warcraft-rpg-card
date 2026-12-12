import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:smoczy_sluzebnicy",
    kind: "race",
    name: "Smoczy Służebnicy",
    page: 45,
    images: [
      {
        src: "/wiki/images/origin/smoczy_sluzebnicy_smocze_pomioty.avif",
        page: 45,
        width: 587,
        height: 605,
      },
    ],
    text: "### Tajemnicza Geneza\n\nPowstanie ras służebnych smoków jest owiane mrokami historii. Według niektórych teorii smoki kontrolowały ewolucję pomniejszych istot i nakierowały ją za pomocą magii ku powstaniu owych gatunków. Inne teorie twierdzą, że przedstawicielami tych ras stają się śmiertelni, którzy wiernie służyli Smoczym Bogom. Niektóre teorie głoszą nawet, że niezależnie od rasy każdy może zamienić się w smoczą hybrydę, jeśli przez długi czas przebywa blisko smoków. Odpowiedź na to pytanie znają pewnie tylko najstarsze Smoki i być może sami przedstawiciele tych ras.",
    fields: {
      "Cechy rasowe": "+2 STA",
      Języki: "wspólny, drakoniczny",
      Przynależność: "Neutralne",
      Otrzymuje: "„Atletyka (1)”.",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STA",
        amount: 2,
      },
      {
        kind: "skillRank",
        skillId: "skill:atletyka",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:smoczy_sluzebnicy:moc_aspektow",
      },
      {
        kind: "ability",
        abilityId: "ability:smoczy_sluzebnicy:dziedzictwo_porzadku",
      },
    ],
  },
  abilities: [
    {
      id: "ability:smoczy_sluzebnicy:moc_aspektow",
      kind: "ability",
      name: "Moc Aspektów",
      page: 45,
      text: "wybierz Smocze Stado z tabeli, a otrzymasz jego błogosławieństwo postaci. Otrzymujesz tożsame błogosławieństwa na poziomach 8-mym, 15-tym i 23-cim.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Za każde błogosławieństwo (na początku oraz na poziomach 8, 15 i 23): Brązowe Stado +4% współczynnika doświadczenia, Niebieskie Stado +2% szansy na trafienie krytyczne.",
          },
        ],
      },
      grants: [
        {
          kind: "choice",
          id: "stado",
          options: [
            {
              id: "czerwone",
              grants: [
                { kind: "characteristic", stat: "STA", amount: 1 },
                { kind: "characteristic", stat: "CHA", amount: 1 },
                {
                  kind: "characteristic",
                  stat: "STA",
                  amount: 1,
                  when: { level: 8 },
                },
                {
                  kind: "characteristic",
                  stat: "CHA",
                  amount: 1,
                  when: { level: 8 },
                },
                {
                  kind: "characteristic",
                  stat: "STA",
                  amount: 1,
                  when: { level: 15 },
                },
                {
                  kind: "characteristic",
                  stat: "CHA",
                  amount: 1,
                  when: { level: 15 },
                },
                {
                  kind: "characteristic",
                  stat: "STA",
                  amount: 1,
                  when: { level: 23 },
                },
                {
                  kind: "characteristic",
                  stat: "CHA",
                  amount: 1,
                  when: { level: 23 },
                },
              ],
            },
            {
              id: "zielone",
              grants: [
                { kind: "characteristic", stat: "SPT", amount: 2 },
                {
                  kind: "characteristic",
                  stat: "SPT",
                  amount: 2,
                  when: { level: 8 },
                },
                {
                  kind: "characteristic",
                  stat: "SPT",
                  amount: 2,
                  when: { level: 15 },
                },
                {
                  kind: "characteristic",
                  stat: "SPT",
                  amount: 2,
                  when: { level: 23 },
                },
              ],
            },
            {
              id: "brazowe",
              grants: [
                { kind: "characteristic", stat: "SPT", amount: 1 },
                {
                  kind: "characteristic",
                  stat: "SPT",
                  amount: 1,
                  when: { level: 8 },
                },
                {
                  kind: "characteristic",
                  stat: "SPT",
                  amount: 1,
                  when: { level: 15 },
                },
                {
                  kind: "characteristic",
                  stat: "SPT",
                  amount: 1,
                  when: { level: 23 },
                },
              ],
            },
            {
              id: "niebieskie",
              grants: [
                { kind: "characteristic", stat: "INT", amount: 1 },
                {
                  kind: "characteristic",
                  stat: "INT",
                  amount: 1,
                  when: { level: 8 },
                },
                {
                  kind: "characteristic",
                  stat: "INT",
                  amount: 1,
                  when: { level: 15 },
                },
                {
                  kind: "characteristic",
                  stat: "INT",
                  amount: 1,
                  when: { level: 23 },
                },
              ],
            },
            {
              id: "czarne",
              grants: [
                { kind: "characteristic", stat: "STA", amount: 2 },
                {
                  kind: "characteristic",
                  stat: "STA",
                  amount: 2,
                  when: { level: 8 },
                },
                {
                  kind: "characteristic",
                  stat: "STA",
                  amount: 2,
                  when: { level: 15 },
                },
                {
                  kind: "characteristic",
                  stat: "STA",
                  amount: 2,
                  when: { level: 23 },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "ability:smoczy_sluzebnicy:dziedzictwo_porzadku",
      kind: "ability",
      name: "Dziedzictwo Porządku",
      page: 45,
      text: "zwiększa szansę na sukces Koncentracji o 5. Kiedy postać ma otrzymać Szaleństwo pierwszy raz w ciągu dnia, redukuje jego ilość o 1d4.",
      combat: {
        pending: [
          {
            need: "trigger",
            note: "Pierwszy przyrost Szaleństwa w ciągu dnia zmniejsza się o 1d4.",
          },
        ],
      },
      grants: [
        { kind: "skillChance", skillId: "skill:koncentracja", amount: 5 },
      ],
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:smoczy_sluzebnicy:drakonidzi",
        kind: "origin",
        name: "Drakonidzi",
        page: 45,
        images: [
          {
            src: "/wiki/images/origin/smoczy_sluzebnicy_drakonidzi.avif",
            page: 45,
            width: 617,
            height: 493,
          },
        ],
        text: "Niewiele jest wiadomo o potężnych Drakonidach, jednak przeważnie stanowią oni najsilniejszych strażników smoczych legowisk. Rzadko opuszczają przybytki swoich mistrzów, a ich pojawienie się w zewnętrznym świecie może wskazywać na gniew skrzydlatych mistrzów.",
        fields: {
          Rozmiar: "duży [3,6-4,5 m]",
        },
        grants: [
          {
            kind: "ability",
            abilityId: "ability:smoczy_sluzebnicy_drakonidzi:smocze_luski",
          },
        ],
      },
      abilities: [
        {
          id: "ability:smoczy_sluzebnicy_drakonidzi:smocze_luski",
          kind: "ability",
          name: "Smocze Łuski",
          page: 45,
          text: "istota otrzymuje 15/+5 szansy na „Blok”. Istota posiada 15 szansy na „blok” nawet kiedy jest ogłuszona i nieprzytomna. Po udanym „bloku” kolejne obrażenia zadane przez istotę (ma być wykonany rzut) wzrastają o 2 (1 jeśli „grad” lub „obszarowe”).\n- +3 STR, +2 STA, -2 AGY, +10 Odwagi",
          combat: {
            pending: [
              {
                need: "passive",
                note: "15/+5 szansy na Blok, w tym 15 nawet przy ogłuszeniu i nieprzytomności.",
              },
            ],
            triggers: [
              { on: "manual", label: "Udany Blok", startsEffect: true },
            ],
            effect: {
              kind: "buff",
              consumedBy: { kind: "all" },
              bonuses: [
                {
                  kind: "damage",
                  scope: { kind: "all" },
                  amount: 2,
                  when: [
                    {
                      kind: "judged",
                      note: "Kolejne obrażenia z rzutem; grad lub obszarowe tylko +1.",
                    },
                  ],
                },
              ],
            },
          },
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: -2,
            },
            { kind: "derivedStat", stat: "courage", amount: 10 },
          ],
        },
      ],
    },
    {
      origin: {
        id: "origin:smoczy_sluzebnicy:dracthyr",
        kind: "origin",
        name: "Dracthyr",
        page: 45,
        images: [
          {
            src: "/wiki/images/origin/smoczy_sluzebnicy_dracthyr.avif",
            page: 45,
            width: 554,
            height: 603,
          },
        ],
        text: "Najmniej liczni ze wszystkich służebnych ras, mieli być stworzeni podobno przez jednego ze Smoczych Aspektów jako regularna armia smoków. Uznani za nieudany eksperyment zostali zamknięci na tysiąclecia i dopiero niedawno odzyskali wolność i poszukują miejsca na świecie.",
        fields: {
          Rozmiar: "średni [1,9-2,4 m]",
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
            abilityId: "ability:smoczy_sluzebnicy_dracthyr:smocze_skrzydla",
          },
        ],
      },
      abilities: [
        {
          id: "ability:smoczy_sluzebnicy_dracthyr:smocze_skrzydla",
          kind: "ability",
          name: "Smocze Skrzydła",
          page: 45,
          text: "istota ma zdolność lotu. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji [m.in. bitewnych]. Istota nie może zatrzymać się w powietrzu.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "W locie nie możesz się zatrzymać ani wykonywać skomplikowanych akcji, w tym bitewnych.",
              },
            ],
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:smoczy_sluzebnicy:smocze_pomioty",
        kind: "origin",
        name: "Smocze Pomioty",
        page: 45,
        images: [
          {
            src: "/wiki/images/origin/smoczy_sluzebnicy_smocze_pomioty.avif",
            page: 45,
            width: 587,
            height: 605,
          },
        ],
        text: "Smocze Pomioty to najczęstsi przedstawiciele Smoczych Służebników. Wierni czy to danemu Smoczemu Stadu czy to konkretnemu Smokowi, pełnią swoją służbę przez tysiąclecia. Są opiekunami przybytków i skarbów, stróżami jaj i piskląt, a nieraz nawet wysłannikami swoich mistrzów. Istoty te nie raz są bardzo uzdolnione magicznie i wydają się śmiertelnym równie mistyczne co ich mistrzowie.",
        fields: {
          Rozmiar: "duży [1,8-2,6 m]",
          "Cechy rasowe": "+3 SPT",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "SPT",
            amount: 3,
          },
          {
            kind: "ability",
            abilityId:
              "ability:smoczy_sluzebnicy_smocze_pomioty:drakoniczna_wiedza",
          },
          {
            kind: "ability",
            abilityId:
              "ability:smoczy_sluzebnicy_smocze_pomioty:istota_czteronozna",
          },
        ],
      },
      abilities: [
        {
          id: "ability:smoczy_sluzebnicy_smocze_pomioty:drakoniczna_wiedza",
          kind: "ability",
          name: "Drakoniczna Wiedza",
          page: 45,
          text: "kiedy postać ma wykonać test, może wybrać by wykonać rzut 2 razy i wybrać wynik. Efekt może nastąpić 3 razy dziennie.",
          combat: {
            pending: [
              {
                need: "usesPerDay",
                note: "3 razy dziennie możesz wykonać test 2 razy i wybrać wynik.",
              },
            ],
          },
        },
        {
          id: "ability:smoczy_sluzebnicy_smocze_pomioty:istota_czteronozna",
          kind: "ability",
          name: "Istota czteronożna",
          page: 45,
          text: "istota wykorzystuje do przemieszczania się czterech kończyn dolnych. Zyskuje efekty z suplementu istoty czworonożnej.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Na schodach prędkość ruchu jest o połowę mniejsza (zaokrąglaj w górę). Przy wspinaczce modyfikator Atletyki ustala Mistrz Gry.",
              },
            ],
            pending: [
              {
                need: "passive",
                note: "Suplement istoty czworonożnej daje +3 do maksymalnego Obciążenia i +2 Kondycji.",
              },
            ],
          },
        },
      ],
    },
  ],
};

export default data;

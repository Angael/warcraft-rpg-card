import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:majster:inzynieria_saperska",
    kind: "classPath",
    name: "Inżynieria Saperska",
    page: 181,
    images: [
      {
        src: "/wiki/images/classPath/majster_inzynieria_saperska.avif",
        page: 181,
        width: 569,
        height: 629,
      },
      {
        src: "/wiki/images/classPath/majster_inzynieria_saperska_02.avif",
        page: 181,
        width: 530,
        height: 663,
      },
      {
        src: "/wiki/images/classPath/majster_inzynieria_saperska_03.avif",
        page: 181,
        width: 617,
        height: 352,
      },
    ],
    text: "",
    classId: "class:majster",
  },
  levels: [
    {
      level: {
        id: "pathLevel:majster:inzynieria_saperska:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 181,
        text: "",
        classPathId: "classPath:majster:inzynieria_saperska",
        level: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_saperska:1:miny_i_pulapki",
          kind: "pathOption",
          name: "Miny i Pułapki",
          page: 181,
          text: 'otrzymujesz dostęp do Księgi Przetrwania Łowcy. Otrzymujesz za darmo zdolności "Ognista Pułapka" i "Zamrażająca Pułapka" z tej księgi. Pułapki z tej księgi liczą się jako materiały wybuchowe. Otrzymujesz "Projekt: Mina Pełzająca" z Księgi Technologii. Tracisz dostęp do Księgi Wsparcia.',
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:przetrwanie",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:wsparcie",
            },
            {
              kind: "ability",
              abilityId: "ability:przetrwanie:ognista_pulapka",
            },
            {
              kind: "ability",
              abilityId: "ability:przetrwanie:zamrazajaca_pulapka",
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_saperska:1:saper",
          kind: "pathOption",
          name: "Saper",
          page: 181,
          text: 'otrzymujesz zdolność "Wyczucie Zagrożenia". Wykonujesz rzuty na wykrycie pułapek będąc w zasięgu 10 j. od nich. Możesz dezaktywować pułapkę w zasięgu 1,5 j. Sukces akcji generuje 1 Złomu. Niepowodzenie powoduje aktywację pułapki na Tobie.',
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 1,
          fields: {
            Typ: "inne",
            "Czas rzucania": "0,5 tury",
            Szansa: "Majsterkowanie + 5",
          },
          mechanics: {
            castTime: {
              turns: 0.5,
            },
          },
          grants: [
            {
              kind: "ability",
              abilityId: "ability:przetrwanie:wyczucie_zagrozenia",
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_saperska:1:opt_3",
          kind: "pathOption",
          name: "+3 AGY, +2 STR",
          page: 181,
          text: "+3 AGY, +2 STR",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_saperska:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 181,
        text: "",
        classPathId: "classPath:majster:inzynieria_saperska",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_saperska:3:roznorodny_arsenal",
          kind: "pathOption",
          name: "Różnorodny arsenał",
          page: 181,
          text: 'otrzymujesz zdolność "Wyposażenie Partyzanckie”. Użycie materiału wybuchowego wydłuża działanie bonusu do 2 tur.',
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 3,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:przetrwanie:wyposazenie_partyzanckie",
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_saperska:3:plan_b",
          kind: "pathOption",
          name: "Plan B",
          page: 181,
          text: 'po wykonaniu 4 nieskutecznych akcji "Blok", kolejna zdolność "Naprawa Metalu" lub "Odzyskanie Sił" zostaje skrócona o 0,5 tury.',
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 3,
        },
        {
          id: "pathOption:majster:inzynieria_saperska:3:sabotazysta",
          kind: "pathOption",
          name: "Sabotażysta",
          page: 181,
          text: 'jeśli jesteś celem akcji ofensywnej, możesz wywołać u rzucającego test na "[[Ogłuszenie (0)|keyword:ogluszenie_x]]". Jeśli cel nie zda testu, akcja ofensywna nie zachodzi i natychmiast doznaje Ogłuszenia. Użycie wobec Konstruktu nie zużywa [[Punktu Przygotowania|keyword:punkty_przygotowania]].',
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 3,
          fields: {
            Typ: "reakcja",
            Szansa: '"Majsterkowanie"',
            Koszt: "1 Złomu, 1 Punkt Przygotowania",
            Zasięg: "5 j.",
          },
          mechanics: {
            cost: [
              {
                resource: "scrap",
                amount: 1,
              },
              {
                resource: "preparation",
                amount: 1,
              },
            ],
            range: {
              base: 5,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_saperska:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 181,
        text: "",
        classPathId: "classPath:majster:inzynieria_saperska",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_saperska:7:dalekie_miotanie",
          kind: "pathOption",
          name: "Dalekie miotanie",
          page: 181,
          text: "zasięg rzutu (bronią oraz materiałami wybuchowymi) zwiększa się o 1 j. Celowanie zwiększa zasięg rzutu o dodatkowo 1 j.",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 7,
        },
        {
          id: "pathOption:majster:inzynieria_saperska:7:repozycjonowanie",
          kind: "pathOption",
          name: "Repozycjonowanie",
          page: 181,
          text: 'po położeniu pułapki lub "Mechanizmu: Stacji", możesz odskoczyć na 1+1/20 AGY j.',
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 7,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_saperska:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 181,
        text: "",
        classPathId: "classPath:majster:inzynieria_saperska",
        level: 12,
        choose: 3,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_saperska:12:opt_1",
          kind: "pathOption",
          name: "+15 do Odwagi, +5 do „Spostrzegawczości”",
          page: 181,
          text: "+15 do Odwagi, +5 do „Spostrzegawczości”",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 12,
          grants: [
            {
              kind: "skillChance",
              skillId: "skill:spostrzegawczosc",
              amount: 5,
            },
            { kind: "derivedStat", stat: "courage", amount: 15 },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_saperska:12:opt_2",
          kind: "pathOption",
          name: "+10 do „Majsterkowania”",
          page: 181,
          text: "+10 do „Majsterkowania”",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 12,
          grants: [
            {
              kind: "skillChance",
              skillId: "skill:majsterkowanie",
              amount: 10,
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_saperska:12:opt_3",
          kind: "pathOption",
          name: "+3 do wybranej cechy",
          page: 181,
          text: "+3 do wybranej cechy",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 12,
          grants: [
            {
              kind: "characteristicChoice",
              id: "a",
              amount: 3,
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_saperska:12:opt_4",
          kind: "pathOption",
          name: "+2% do szansy na trafienie krytyczne",
          page: 181,
          text: "+2% do szansy na trafienie krytyczne",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 12,
          grants: [{ kind: "derivedStat", stat: "criticalChance", amount: 2 }],
        },
        {
          id: "pathOption:majster:inzynieria_saperska:12:opt_5",
          kind: "pathOption",
          name: "+2 Życia, +1 Energii",
          page: 181,
          text: "+2 Życia, +1 Energii",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 12,
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 2,
            },
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 1,
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_saperska:12:opt_6",
          kind: "pathOption",
          name: "+1 Punkt Przygotowania",
          page: 181,
          text: "+1 [[Punkt Przygotowania|keyword:punkty_przygotowania]]",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 12,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_saperska:12:bonus_z_celowania_zwieksza_sie_z_10_do_15",
          kind: "pathOption",
          name: "Bonus z „Celowania” zwiększa się z +10 do +15",
          page: 181,
          text: "Bonus z „Celowania” zwiększa się z +10 do +15",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_saperska:15",
        kind: "pathLevel",
        name: "Poziom 15",
        page: 181,
        text: "",
        classPathId: "classPath:majster:inzynieria_saperska",
        level: 15,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_saperska:15:technika_partyzancka",
          kind: "pathOption",
          name: "Technika partyzancka",
          page: 181,
          text: "otrzymujesz talent „Mistrz Przetrwania z drzewka Łowcy i 3 PU do wydania w obrębie Księgi Przetrwania Łowcy. Nie wybierasz talentu na poziomie 15, 20 i 25.",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 15,
          grants: [
            {
              kind: "talentLoss",
              levels: [15, 20, 25],
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: ["abilitySchool:przetrwanie"],
            },
          ],
        },
        {
          id: "pathOption:majster:inzynieria_saperska:15:snajper",
          kind: "pathOption",
          name: "Snajper",
          page: 181,
          text: "otrzymujesz dostęp do księgi Strzelectwa Łowcy i 2 PU do wydania w obrębie tej księgi.",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 15,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:strzelectwo",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:strzelectwo"],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:inzynieria_saperska:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 181,
        text: "",
        classPathId: "classPath:majster:inzynieria_saperska",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:inzynieria_saperska:21:dekonstrukcja",
          kind: "pathOption",
          name: "Dekonstrukcja",
          page: 181,
          text: "po zadaniu obrażeń krytycznych Konstruktowi, zmniejszasz jego Pancerz i zwiększasz swój o 1 do końca twojej następnej tury. Jeśli Konstrukt w zasięgu 10 j. zostaje dezaktywowany, otrzymujesz 1 Złomu.",
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 21,
        },
        {
          id: "pathOption:majster:inzynieria_saperska:21:techniczna_precyzja",
          kind: "pathOption",
          name: "Techniczna precyzja",
          page: 181,
          text: 'użycie "Celowania" staje się akcją darmową możliwą do użycia raz na turę. "Celowanie" może zwiększyć szansę na sukces najbliższego ataku podstawowego, zamiast strzału podstawowego.',
          classPathId: "classPath:majster:inzynieria_saperska",
          level: 21,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

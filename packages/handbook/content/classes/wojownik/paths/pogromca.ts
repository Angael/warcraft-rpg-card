import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:wojownik:pogromca",
    kind: "classPath",
    name: "Pogromca",
    page: 61,
    images: [
      {
        src: "/wiki/images/classPath/wojownik_pogromca.avif",
        page: 61,
        width: 500,
        height: 592,
      },
      {
        src: "/wiki/images/classPath/wojownik_pogromca_02.avif",
        page: 61,
        width: 569,
        height: 617,
      },
    ],
    text: "",
    classId: "class:wojownik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:wojownik:pogromca:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 61,
        text: "",
        classPathId: "classPath:wojownik:pogromca",
        level: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:pogromca:1:harpun",
          kind: "pathOption",
          name: "Harpun",
          page: 61,
          text: "rozpoczynasz grę ze „Szczęśliwym Harpunem”, który możesz trzymać w swojej drugiej dłoni. Harpun na wyposażeniu zwiększa twoją szansę na „Paradę” o 3+1/5 poziomu. Jest to jednoręczna broń do walki w zwarciu. Obrażenia harpuna to 1d6+1/20 STR.\n\nHarpun zapewnia dodatkowo STR i STA o wartości 1+1/5 Poziomu i na potrzeby bonusów liczy się jako przedmiot magiczny.",
          classPathId: "classPath:wojownik:pogromca",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 1,
              when: { gear: "pathOption:wojownik:pogromca:1:harpun" },
              per: { of: "level", every: 5 },
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 1,
              when: { gear: "pathOption:wojownik:pogromca:1:harpun" },
              per: { of: "level", every: 5 },
            },
            {
              kind: "skillChance",
              skillId: "skill:parada",
              amount: 3,
              when: { gear: "pathOption:wojownik:pogromca:1:harpun" },
              per: { of: "level", every: 5 },
            },
          ],
        },
        {
          id: "pathOption:wojownik:pogromca:1:techniki_pogromcy",
          kind: "pathOption",
          name: "Techniki Pogromcy",
          page: 61,
          text: "Pogromca zyskuje dostęp do Księgi Harpunnika. Otrzymuje zdolności „Rzut Harpunem” i „Zasoby Mórz”, jak również 2+1/5 poziomu PU do wydania na zdolności z tej księgi.",
          classPathId: "classPath:wojownik:pogromca",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_harpunnika:rzut_harpunem",
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_harpunnika:zasoby_morz",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_harpunnika",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              per: { of: "level", every: 5 },
              schoolIds: ["abilitySchool:ksiega_harpunnika"],
            },
          ],
        },
        {
          id: "pathOption:wojownik:pogromca:1:wilk_morski",
          kind: "pathOption",
          name: "Wilk Morski",
          page: 61,
          text: "Pogromca zyskuje umiejętności „Pływanie (1)” i „Żegluga & Nawigacja (1)”. Traci dostęp do [[pancerzy|keyword:pancerz]] lekkich i płytowych, ale w zamian zyskuje 1 dodatkową reakcję na turę.",
          classPathId: "classPath:wojownik:pogromca",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:plywanie",
              rank: 1,
            },
            {
              kind: "skillRank",
              skillId: "skill:zegluga_nawigacja",
              rank: 1,
            },
          ],
        },
        {
          id: "pathOption:wojownik:pogromca:1:opt_4",
          kind: "pathOption",
          name: "+2 STR, +2 PER",
          page: 61,
          text: "+2 STR, +2 PER",
          classPathId: "classPath:wojownik:pogromca",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:pogromca:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 61,
        text: "",
        classPathId: "classPath:wojownik:pogromca",
        level: 14,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:pogromca:14:okrzyk_pogromcy",
          kind: "pathOption",
          name: "Okrzyk Pogromcy",
          page: 61,
          text: "kiedy zadajesz ostateczny cios wrogowi (traci przytomność bądź umiera), regenerujesz 1 punkt Triumfu. Postać otrzymuje +5 CHA.",
          classPathId: "classPath:wojownik:pogromca",
          level: 14,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 5,
            },
          ],
        },
        {
          id: "pathOption:wojownik:pogromca:14:cel_gniewu",
          kind: "pathOption",
          name: "Cel Gniewu",
          page: 61,
          text: "jeśli na początku tury Pogromcy w zasięgu do 5 j. od niego znajduje się istota duża, Pogromca generuje 1 punkt Gniewu. Bonus ten rośnie do 2 punktów Gniewu, jeśli jest to istota bardzo duża lub większa.",
          classPathId: "classPath:wojownik:pogromca",
          level: 14,
        },
        {
          id: "pathOption:wojownik:pogromca:14:bez_litosci",
          kind: "pathOption",
          name: "Bez litości!",
          page: 61,
          text: "jeśli posiadasz przy sobie jednoręczną broń zasięgową, po próbie wyprowadzenia [[ataku podstawowego|keyword:atak_podstawowy]] o wartości 11, 22, 33, 44, 55, 66, 77, 88 lub 99, możesz jako akcja darmowa podjąć ją, wykonać 1 darmowy [[strzał podstawowy|keyword:strzal_podstawowy]], a następnie odłożyć. Zapewnia MBS (1, 2, 3).",
          fields: {
            "Czas rzucania": "darmowe",
          },
          classPathId: "classPath:wojownik:pogromca",
          level: 14,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:mistrzostwo_broni_strzeleckiej",
              rank: 3,
            },
          ],
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:pogromca:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 61,
        text: "",
        classPathId: "classPath:wojownik:pogromca",
        level: 3,
      },
      options: [
        {
          id: "pathOption:wojownik:pogromca:3:pogromca_krakenow",
          kind: "pathOption",
          name: "Pogromca Krakenów",
          grants: [
            {
              kind: "derivedStat",
              stat: "meleeHit",
              amount: 5,
              when: { situation: "againstLarge" },
            },
            {
              kind: "derivedStat",
              stat: "shotHit",
              amount: 5,
              when: { situation: "againstLarge" },
            },
            {
              kind: "derivedStat",
              stat: "throwHit",
              amount: 5,
              when: { situation: "againstLarge" },
            },
          ],
          page: 61,
          text: "szansa na akcje ofensywne przeciwko celom dużym lub większym jest zwiększona o 5. Zadajesz dodakowe 2 obrażeń celom bardzo dużym lub większym.",
          classPathId: "classPath:wojownik:pogromca",
          level: 3,
        },
        {
          id: "pathOption:wojownik:pogromca:3:opt_2",
          kind: "pathOption",
          name: "+2 Kondycji",
          page: 61,
          text: "+2 [[Kondycji|keyword:kondycja]]",
          classPathId: "classPath:wojownik:pogromca",
          level: 3,
          grants: [
            {
              kind: "resourceMax",
              resource: "stamina",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:pogromca:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 61,
        text: "",
        classPathId: "classPath:wojownik:pogromca",
        level: 17,
      },
      options: [
        {
          id: "pathOption:wojownik:pogromca:17:zatwardzialy_mysliwy",
          kind: "pathOption",
          name: "Zatwardziały Myśliwy",
          page: 61,
          text: "po wykonaniu [[ataku podstawowego|keyword:atak_podstawowy]] (sukces na rzut, niezależnie od reakcji celu), szansa na sukces twojej „Wytrzymałości” rośnie o 7 do początku twojej kolejnej tury [efekt ten nie kumuluje się].",
          classPathId: "classPath:wojownik:pogromca",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:pogromca:10",
        kind: "pathLevel",
        name: "Poziom 10",
        page: 61,
        text: "",
        classPathId: "classPath:wojownik:pogromca",
        level: 10,
      },
      options: [
        {
          id: "pathOption:wojownik:pogromca:10:upor_pogromcy_specjalizacja_protekcja",
          kind: "pathOption",
          name: "Upór Pogromcy [„Specjalizacja: Protekcja”]",
          page: 61,
          text: "zwiększa [[Odporność na Magię|keyword:odpornosc_na_magie]] o 2. Zwiększa [[Kondycję|keyword:kondycja]] o 3.",
          classPathId: "classPath:wojownik:pogromca",
          level: 10,
          grants: [
            { kind: "derivedStat", stat: "resistance", amount: 2 },
            { kind: "resourceMax", resource: "stamina", amount: 3 },
          ],
        },
        {
          id: "pathOption:wojownik:pogromca:10:furia_mysliwego_specjalizacja_furia",
          kind: "pathOption",
          name: "Furia Myśliwego [„Specjalizacja: Furia”]",
          page: 61,
          text: "zwiększa obrażenia Harpuna do 1d10+1/15 STR. Kiedy zadajesz ostateczny cios wrogowi (traci przytomność bądź umiera), zyskujesz 1 [[akcję reakcji|keyword:reakcja]] do początku kolejnej tury. Efekt może wystąpić raz za danego wroga na dzień.",
          classPathId: "classPath:wojownik:pogromca",
          level: 10,
        },
        {
          id: "pathOption:wojownik:pogromca:10:orez_pogromcy_specjalizacja_orez",
          kind: "pathOption",
          name: "Oręż Pogromcy [„Specjalizacja: Oręż”]",
          page: 61,
          text: "Harpun staje się przystosowany do trzymania jako broń dwuręczna. Jego obrażenia stają się równe 1d12+1/8 STR. Harpun zapewnia od teraz również 2+1/5 poziomu Percepcji (PER) i Zręczności (AGY), oraz 1 Siły (STR) i Żywotności (STA).",
          classPathId: "classPath:wojownik:pogromca",
          level: 10,
          grants: [
            {
              kind: "characteristic",
              stat: "PER",
              amount: 2,
              when: { gear: "pathOption:wojownik:pogromca:1:harpun" },
              per: { of: "level", every: 5 },
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 2,
              when: { gear: "pathOption:wojownik:pogromca:1:harpun" },
              per: { of: "level", every: 5 },
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 1,
              when: { gear: "pathOption:wojownik:pogromca:1:harpun" },
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 1,
              when: { gear: "pathOption:wojownik:pogromca:1:harpun" },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:pogromca:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 61,
        text: "",
        classPathId: "classPath:wojownik:pogromca",
        level: 21,
      },
      options: [
        {
          id: "pathOption:wojownik:pogromca:21:harpun_przeznaczenia",
          kind: "pathOption",
          name: "Harpun Przeznaczenia",
          grants: [
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 3,
              when: {
                active: "pathOption:wojownik:pogromca:21:harpun_przeznaczenia",
                gear: "noShield",
              },
            },
            {
              kind: "derivedStat",
              stat: "blockChance",
              amount: 3,
              when: {
                active: "pathOption:wojownik:pogromca:21:harpun_przeznaczenia",
                gear: "shield",
              },
            },
          ],
          page: 61,
          text: "możesz użyć swojego [[Punktu Przeznaczenia|keyword:punkty_przeznaczenia]], by wzmocnić się do końca walki (maksymalnie do 3 minut). Szansa za sukces [[ataku podstawowego|keyword:atak_podstawowy]] wyprowadzanego „Szczęśliwym Harpunem” wzrasta o 5, a twoja Inicjatywa w tej walce rośnie o 4. Dodatkowo, twoja szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] rośnie o 3% (jeśli nie korzystasz z tarczy) lub szansa na blok rośnie o 3% (jeśli korzystasz z tarczy).\n\nDecyzja podejmowana jest na początku walki (w momencie rzutu na inicjatywę lub zaraz po otrzymaniu wartości tego rzutu).",
          classPathId: "classPath:wojownik:pogromca",
          level: 21,
        },
        {
          id: "pathOption:wojownik:pogromca:21:opt_2",
          kind: "pathOption",
          name: "+1 Punkt Przeznaczenia",
          page: 61,
          text: "+1 [[Punkt Przeznaczenia|keyword:punkty_przeznaczenia]]",
          classPathId: "classPath:wojownik:pogromca",
          level: 21,
          grants: [
            {
              kind: "destinyPoints",
              amount: 1,
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

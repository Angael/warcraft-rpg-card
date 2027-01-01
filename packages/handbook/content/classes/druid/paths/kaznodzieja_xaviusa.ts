import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:druid:kaznodzieja_xaviusa",
    kind: "classPath",
    name: "Kaznodzieja Xaviusa",
    page: 136,
    images: [
      {
        src: "/wiki/images/classPath/druid_kaznodzieja_xaviusa.avif",
        page: 136,
        width: 565,
        height: 629,
      },
      {
        src: "/wiki/images/classPath/druid_kaznodzieja_xaviusa_02.avif",
        page: 136,
        width: 573,
        height: 609,
      },
    ],
    text: "",
    classId: "class:druid",
  },
  levels: [
    {
      level: {
        id: "pathLevel:druid:kaznodzieja_xaviusa:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 136,
        text: "",
        classPathId: "classPath:druid:kaznodzieja_xaviusa",
        level: 1,
      },
      options: [
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:1:znamie_sargerasa",
          kind: "pathOption",
          name: "Znamię Sargerasa",
          page: 136,
          text: "tracisz dostęp do zdolności z Księgi Równowagi Druida. Zdolności leczące z Księgi Odnowienia zamiast uzdrawiać, zadają obrażenia, a użycia niebitewne zdolności z tej księgi przynoszą odwrotny skutek. Za każdym razem gdy użyjesz [[Punktu Przeznaczenia|keyword:punkty_przeznaczenia]], otrzymujesz 1 Szaleństwa.\n\nOtrzymujesz dostęp do księgi Demonologii Czarnoksiężnika. Otrzymujesz 2 PU do wydania na zdolności z tej księgi.",
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 1,
          grants: [
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:rownowaga",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:demonologia",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:demonologia"],
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:odnowienie",
              note: "Zdolności leczące z Księgi Odnowienia zamiast uzdrawiać, zadają obrażenia, a użycia niebitewne zdolności z tej księgi przynoszą odwrotny skutek.",
            },
          ],
        },
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:1:chaotyczne_duchy_natury",
          kind: "pathOption",
          name: "Chaotyczne Duchy Natury",
          page: 136,
          text: "za każdym razem gdy masz przyzwać Żałosnego Impa, możesz wybrać, by przyzwać Grella.",
          summons: [{ text: "Grella", creatures: ["creature:grell"] }],
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 1,
        },
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:1:4_int",
          kind: "pathOption",
          name: "+4 INT",
          page: 136,
          text: "+4 INT",
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:kaznodzieja_xaviusa:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 136,
        text: "",
        classPathId: "classPath:druid:kaznodzieja_xaviusa",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:4:nieczysty_dotyk",
          kind: "pathOption",
          name: "Nieczysty dotyk",
          page: 136,
          text: "otrzymujesz zdolność „Dotyk Natury”. Możesz objąć wrogów twoimi efektami [[Oczyszczenia|keyword:oczyszczenie]], by usunąć pozytywne efekty zamiast negatywnych.",
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 4,
        },
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:4:demoniczne_pazury",
          kind: "pathOption",
          name: "Demoniczne pazury",
          page: 136,
          text: "po skutecznym ataku podstawowym [po reakcjach celu] możesz zwiększyć obrażenia tego ataku o 1d4 i wygenerować tyle samo Szaleństwa.",
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 4,
        },
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:4:szalone_slugusy",
          kind: "pathOption",
          name: "Szalone Sługusy",
          page: 136,
          text: "zwiększa Życie twoich istot przywołanych o 1+1/33 Szaleństwa.",
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:kaznodzieja_xaviusa:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 136,
        text: "",
        classPathId: "classPath:druid:kaznodzieja_xaviusa",
        level: 7,
      },
      options: [
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:7:klatwa_satyra",
          kind: "pathOption",
          name: "Klątwa Satyra",
          page: 136,
          text: "twoje nauki u Xaviusa bądź jego naśladownictwo, wykrzywiają twój wizerunek według wizji Sargerasa. Zmieniasz się w Satyra – tracisz zdolność rasową [według tabeli, pozostajesz jednak żywy i stajesz się Demonem].\n\nZyskujesz +2 Kondycji, +10 do „Zastraszania & Przesłuchiwania” i 1 [[Punkt Przeznaczenia|keyword:punkty_przeznaczenia]]. Twoje ataki bez broni liczą się jako broń jednoręczna zadająca 1d6 + 1/20 AGY + 1/50 Szaleństwa.\n\nMożesz przeprowadzić 6 godzinny rytuał na unieruchomionej, przytomnej istocie rozumnej, który zmieni ją w Satyra i zapewni efekty „Klątwy Satyra”.",
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 7,
          grants: [
            {
              kind: "resourceMax",
              resource: "stamina",
              amount: 2,
            },
            {
              kind: "destinyPoints",
              amount: 1,
            },
            {
              kind: "skillChance",
              skillId: "skill:zastraszanie_przesluchiwanie",
              amount: 10,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:kaznodzieja_xaviusa:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 136,
        text: "",
        classPathId: "classPath:druid:kaznodzieja_xaviusa",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:11:sluga_legionu",
          kind: "pathOption",
          name: "Sługa Legionu",
          page: 136,
          text: "otrzymujesz dostęp do zdolności z pozostałych ksiąg Czarnoksiężnika i 3 PU do wydania w ich obrębie. Twoja Inteligencja (INT) wzrasta o 5.",
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 11,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 5,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:zniszczenie",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:cierpienie",
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: [
                "abilitySchool:zniszczenie",
                "abilitySchool:cierpienie",
              ],
            },
          ],
        },
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:11:sluga_pustki",
          kind: "pathOption",
          name: "Sługa Pustki",
          page: 136,
          text: "otrzymujesz dostęp do Księgi Cienia kapłana i 3 PU do wydania w jej obrębie. Twoja Charyzma (CHA) wzrasta o 5.",
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 11,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 5,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:cien",
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: ["abilitySchool:cien"],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:kaznodzieja_xaviusa:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 136,
        text: "",
        classPathId: "classPath:druid:kaznodzieja_xaviusa",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:16:demoniczny_rozsiew",
          kind: "pathOption",
          name: "Demoniczny rozsiew",
          page: 136,
          text: "twoje Sadzonki i Drzewce na potrzeby bonusów liczą się jako Demony. Każdy przywołany Grell zwiększa szansę na obudzenie Sadzonek o 5%. Każda obudzona Sadzonka zwiększe szansę na trafienie Grelli o 3%.",
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 16,
        },
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:16:nienaturalny_rozrost",
          kind: "pathOption",
          name: "Nienaturalny rozrost",
          page: 136,
          text: "zwiększa obrażenia „Gwałtownego Wzrostu” do 1d10+1/10 SPT. Przy każdym kolejnym użyciu „Gwałtownego Wzrostu” możesz wybrać czy objąć cel wybranym efektem Ewolucji, czy zadać mu dodatkowo 1+1/50 Szaleństwa obrażeń.",
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 16,
        },
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:16:samotny_drapieznik",
          kind: "pathOption",
          name: "Samotny drapieżnik",
          page: 136,
          text: "otrzymujesz talent „Potęga Samotności” Czarnoksiężnika.",
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:druid:kaznodzieja_xaviusa:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 136,
        text: "",
        classPathId: "classPath:druid:kaznodzieja_xaviusa",
        level: 22,
      },
      options: [
        {
          id: "pathOption:druid:kaznodzieja_xaviusa:22:szczyt_zla",
          kind: "pathOption",
          name: "Szczyt zła",
          page: 136,
          text: "podnosi Próg Obłędu o 25. Na początku dnia możesz zmniejszyć swoją Energię lub Kondycję do końca dnia i za każdy zmniejszony punkt zmniejszyć Szaleństwo o 1. Otrzymujesz poniższy efekt w zależności od wybranego bonusu na poziomie 11-tym:\n- „Sługa Legionu” – otrzymujesz talenty Czarnoksiężnika: „Inwazja”, „Demoniczne Wyniesienie”, „Demoniczne Opętanie” oraz zdolność „Mroczny Portal”.\n- „Sługa Pustki” – otrzymujesz 2 wybrane efekty Ewolucji. „Macki Pustki” mogą przeskoczyć do 10 tur po ich użyciu [mimo zakończenia działania [[spętania|keyword:spetanie]] i [[spowolnienia|keyword:spowolnienie_x_y]]]. Po przeskoku Macki, możesz przywołać Cienistego Stwora [jeśli go nie kontrolujesz] lub Żałosnego Impa.",
          summons: [
            {
              text: "Cienistego Stwora",
              creatures: ["creature:cienisty_stwor"],
            },
            { text: "Żałosnego Impa", creatures: ["creature:zalosny_imp"] },
          ],
          classPathId: "classPath:druid:kaznodzieja_xaviusa",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

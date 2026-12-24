import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lowca:szalony_naukowiec",
    kind: "classPath",
    name: "Szalony Naukowiec",
    page: 84,
    images: [
      {
        src: "/wiki/images/classPath/lowca_szalony_naukowiec.avif",
        page: 84,
        width: 605,
        height: 461,
      },
      {
        src: "/wiki/images/classPath/lowca_szalony_naukowiec_02.avif",
        page: 84,
        width: 576,
        height: 461,
      },
      {
        src: "/wiki/images/classPath/lowca_szalony_naukowiec_03.avif",
        page: 84,
        width: 602,
        height: 611,
      },
    ],
    text: "",
    classId: "class:lowca",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lowca:szalony_naukowiec:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 84,
        text: "",
        classPathId: "classPath:lowca:szalony_naukowiec",
        level: 1,
      },
      options: [
        {
          id: "pathOption:lowca:szalony_naukowiec:1:naukowiec",
          kind: "pathOption",
          name: "Naukowiec",
          page: 84,
          text: "Łowca traci dostęp do pancerzy lekkich. Zyskujesz dostęp do Księgi Technologii oraz 3 PU do wydania na projekty tejże księgi.",
          classPathId: "classPath:lowca:szalony_naukowiec",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_technologii",
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: ["abilitySchool:ksiega_technologii"],
            },
          ],
        },
        {
          id: "pathOption:lowca:szalony_naukowiec:1:nieoczekiwane_modyfikacje",
          kind: "pathOption",
          name: "Nieoczekiwane modyfikacje",
          page: 84,
          text: "jeśli posiadasz przynajmniej 30 Inteligencji, możesz opracować „Przełomowe Ulepszenie”. Opracowanie go wymaga poświęcenia czterokrotnie 1 Punktu Przygotowania i 1 godziny czasu. Po wykonaniu tego wymagania, wykonujesz rzut 1d20 na to, jakie Ulepszenie opracowała postać i odczytujesz go z tabeli (jeśli już je posiadasz, rzucasz ponownie).\n\nMożesz opracować ilość Ulepszeń równą 1/20 INT + 1/2 poziomu. Twój Towarzysz może być wzmocniony ilością Ulepszeń równą 2+1/5 poziomu.",
          classPathId: "classPath:lowca:szalony_naukowiec",
          level: 1,
        },
        {
          id: "pathOption:lowca:szalony_naukowiec:1:opt_3",
          kind: "pathOption",
          name: "Otrzymujesz umiejętność „Wiedza o Świecie (1)”.",
          page: 84,
          text: "Otrzymujesz umiejętność „Wiedza o Świecie (1)”.",
          classPathId: "classPath:lowca:szalony_naukowiec",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:wiedza_o_swiecie",
              rank: 1,
            },
          ],
        },
        {
          id: "pathOption:lowca:szalony_naukowiec:1:opt_4",
          kind: "pathOption",
          name: "+4 INT",
          page: 84,
          text: "+4 INT",
          classPathId: "classPath:lowca:szalony_naukowiec",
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
        id: "pathLevel:lowca:szalony_naukowiec:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 84,
        text: "",
        classPathId: "classPath:lowca:szalony_naukowiec",
        level: 3,
      },
      options: [
        {
          id: "pathOption:lowca:szalony_naukowiec:3:technologiczne_bronie",
          kind: "pathOption",
          name: "Technologiczne Bronie",
          page: 84,
          text: "możesz zmodyfikować posiadaną przez Ciebie broń, by jej przeliczniki obrażeń liczone były z INT, zamiast bazowej cechy. Koszt to 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], 30 minut czasu i części mechanicznych warte 10 srebra. Tylko Szalony Naukowiec może korzystać z tej broni.",
          classPathId: "classPath:lowca:szalony_naukowiec",
          level: 3,
        },
        {
          id: "pathOption:lowca:szalony_naukowiec:3:opt_2",
          kind: "pathOption",
          name: "+1 Punkt Przygotowania",
          page: 84,
          text: "+1 [[Punkt Przygotowania|keyword:punkty_przygotowania]]",
          classPathId: "classPath:lowca:szalony_naukowiec",
          level: 3,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:szalony_naukowiec:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 84,
        text: "",
        classPathId: "classPath:lowca:szalony_naukowiec",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:szalony_naukowiec:8:miotacz_spreju",
          kind: "pathOption",
          name: "Miotacz Spreju",
          page: 84,
          text: "możesz zmodyfikować dwuręczną broń palną. Możesz użyć jej w sposób alternatywny, by zadała obrażenia natychmiastowe w stożku.\n\nSzansa na sukces tej akcji jest równa BS+MBS+10. Zajmuje ona 1 turę [akcja typu „Strzał”]. Załadowanie specjalnego specyfiku do broni [wystarczającego na 1/10 INT użyć] wymaga użycia 1 Punktu Przygotowania, składników o koszcie 5 srebra i 10 minut czasu.",
          classPathId: "classPath:lowca:szalony_naukowiec",
          level: 8,
        },
        {
          id: "pathOption:lowca:szalony_naukowiec:8:tasak_oscylacyjny",
          kind: "pathOption",
          name: "Tasak oscylacyjny",
          page: 84,
          text: "możesz zmodyfikować swoją broń do walki wręcz, by przechodziła przez wrogą [[ochronę|keyword:ochrona_x]].\n\nMożesz aktywować swoją broń (akcja darmowa), by zapewnić (w tej i 2 kolejnych turach) ignorowanie 2 [[Pancerza|keyword:pancerz]] celu przez wyprowadzane w nią akcje typu „Atak”. Po użyciu modyfikację trzeba naładować i naprawić, co wymaga użycia 1 Punktu Przygotowania, składników o koszcie 3 srebra i 10 minut czasu.",
          classPathId: "classPath:lowca:szalony_naukowiec",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:szalony_naukowiec:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 84,
        text: "",
        classPathId: "classPath:lowca:szalony_naukowiec",
        level: 14,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:szalony_naukowiec:14:eksperymenty_biologiczne",
          kind: "pathOption",
          name: "Eksperymenty biologiczne",
          page: 84,
          text: "poznajesz wszystkie Ulepszenia typu Mutagen. Za każde znane Ci już Ulepszenie tego typu uzyskujesz 1 PU.\n\nDodatkowo, możesz opracować specjalne mutageny, które będą działać na istoty humanoidalne. Za 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] i składniki warte 20 srebra, możesz przeprowadzić na chętnej lub unieruchomionej istocie rozumnej 20 minutową procedurę, która zapewni wybraną (przez Łowcę) mutację z tabeli (rzut na INT+20, jeśli nie zdasz: mutacja losowa zamiast wyboru).",
          classPathId: "classPath:lowca:szalony_naukowiec",
          level: 14,
        },
        {
          id: "pathOption:lowca:szalony_naukowiec:14:innowacyjne_wzmocnienia",
          kind: "pathOption",
          name: "Innowacyjne Wzmocnienia",
          page: 84,
          text: "zyskujesz dostęp do części Wzmocnień. Poznajesz 3 Wzmocnienia. Możesz mieć wzmocnione na raz 4 przedmioty. Możesz znać Wzmocnienia wymagające maksymalnie 7-mego poziomu. Zwiększa szansę na sukces ataków i strzałów podst. Łowcy o +5.",
          classPathId: "classPath:lowca:szalony_naukowiec",
          level: 14,
        },
        {
          id: "pathOption:lowca:szalony_naukowiec:14:mechanika_doskonala",
          kind: "pathOption",
          name: "Mechanika doskonała",
          page: 84,
          text: "jeśli przynajmniej 4 z „Przełomowych Ulepszeń” na twoim Towarzyszu są możliwe do zdjęcia, Towarzysz zyskuje +1 [[Pancerza|keyword:pancerz]], +1 obrażeń ataku i [[strzału|keyword:strzal]] podst., a jego maksymalne [[Życie|keyword:zycie]] rośnie o +3.",
          classPathId: "classPath:lowca:szalony_naukowiec",
          level: 14,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:szalony_naukowiec:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 84,
        text: "",
        classPathId: "classPath:lowca:szalony_naukowiec",
        level: 21,
      },
      options: [
        {
          id: "pathOption:lowca:szalony_naukowiec:21:wynalazca_doskonaly",
          kind: "pathOption",
          name: "Wynalazca Doskonały",
          page: 84,
          text: "zwiększa limit znanych „Przełomowych Ulepszeń” o 1, jak również liczbę dostępnych do zastosowania Ulepszeń o 1.",
          classPathId: "classPath:lowca:szalony_naukowiec",
          level: 21,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

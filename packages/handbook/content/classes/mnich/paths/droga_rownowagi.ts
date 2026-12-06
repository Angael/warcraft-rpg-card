import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mnich:droga_rownowagi",
    kind: "classPath",
    name: "Droga Równowagi",
    page: 119,
    images: [
      {
        src: "/wiki/images/classPath/mnich_droga_rownowagi.avif",
        page: 119,
        width: 579,
        height: 454,
      },
      {
        src: "/wiki/images/classPath/mnich_droga_rownowagi_02.avif",
        page: 119,
        width: 532,
        height: 540,
      },
    ],
    text: "",
    classId: "class:mnich",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mnich:droga_rownowagi:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 119,
        text: "",
        classPathId: "classPath:mnich:droga_rownowagi",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_rownowagi:1:pustelnik",
          kind: "pathOption",
          name: "Pustelnik",
          page: 119,
          text: "Otrzymujesz umiejętność „[[Sztuka Przetrwania|skill:sztuka_przetrwania]] (1)”. Podnosi Żywotność (STA) o 5.",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:sztuka_przetrwania",
              rank: 1,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 5,
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_rownowagi:1:pielgrzym",
          kind: "pathOption",
          name: "Pielgrzym",
          page: 119,
          text: "Otrzymujesz umiejętność „Wiedza o Świecie (1)”. Podnosi Zręczność (AGY) o 5.",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:wiedza_o_swiecie",
              rank: 1,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 5,
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_rownowagi:1:zakonnik",
          kind: "pathOption",
          name: "Zakonnik",
          page: 119,
          text: "Otrzymujesz umiejętność „Koncentracja (1)”. Podnosi Ducha (SPT) o 5.",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:koncentracja",
              rank: 1,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_rownowagi:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 119,
        text: "",
        classPathId: "classPath:mnich:droga_rownowagi",
        level: 3,
      },
      options: [
        {
          id: "pathOption:mnich:droga_rownowagi:3:rownowaga",
          kind: "pathOption",
          name: "Równowaga",
          page: 119,
          text: "możesz przywrócić sobie trochę brakującej siły. Jeśli twoja Energia jest poniżej połowy, możesz przywrócić sobie 1d4+1 Energii i zyskać +10% szansy na kolejną akcję ofensywną. Jeśli twoje Życie jest poniżej połowy, możesz przywrócić sobie 1d4+1 Życia i otrzymać +10% szansy na kolejną reakcję. Można użyć efektu 1+1/5 poziomu razy na godzinę.",
          fields: {
            Odnowienie: "1+1/5 poziomu razy na godzinę",
          },
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 3,
        },
        {
          id: "pathOption:mnich:droga_rownowagi:3:opt_2",
          kind: "pathOption",
          name: "+2 STA, +2 SPT",
          page: 119,
          text: "+2 STA, +2 SPT",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 3,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_rownowagi:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 119,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_rownowagi",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_rownowagi:7:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 119,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 7,
        },
        {
          id: "pathOption:mnich:droga_rownowagi:7:ksiegi_blyskawic",
          kind: "pathOption",
          name: "Księgi Błyskawic",
          page: 119,
          text: "otrzymujesz dostęp do 1. i 2. Kręgu zdolności księgi Powietrza Szamana. Za darmo otrzymujesz 2 zdolności z jej 1. Kręgu.",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 7,
        },
        {
          id: "pathOption:mnich:droga_rownowagi:7:mistrzostwo_we_wladaniu_bronia_dwureczna",
          kind: "pathOption",
          name: "Mistrzostwo we władaniu bronią dwuręczną",
          page: 119,
          text: "kiedy używasz broni dwuręcznej do walki w zwarciu, twoja szansa na sukces Ataku Podstawowego i Szarży rośnie o 5. Dodatkowo, nadal możesz używasz zdolności, które wymagają posiadania przynajmniej 1 wolnej ręki.",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 7,
        },
        {
          id: "pathOption:mnich:droga_rownowagi:7:dobrze_wywazony_kij",
          kind: "pathOption",
          name: "Dobrze wyważony kij",
          page: 119,
          text: "zwiększa obrażenia ataku dwuręcznego kosturem do 1d10. Możesz (jako akcja darmowa) wydać 1 Energii, by zwiększyć obrażenia ataku podstawowego lub szarży przy użyciu kostura o 1d4 [przed rzutem na obrażenia, po potwierdzeniu trafienia celu]. Kostur zwiększa od teraz twoje UM o +10 [zamiast +5].",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "1 Energii",
          },
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 7,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 1,
              },
            ],
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_rownowagi:10",
        kind: "pathLevel",
        name: "Poziom 10",
        page: 119,
        text: "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego].",
        classPathId: "classPath:mnich:droga_rownowagi",
        level: 10,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_rownowagi:10:opt_1",
          kind: "pathOption",
          name: "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego].",
          page: 119,
          text: "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego].",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 10,
        },
        {
          id: "pathOption:mnich:droga_rownowagi:10:wiatr_wiatr_jak_podloga",
          kind: "pathOption",
          name: "Wiatr [„Wiatr jak podłoga”]",
          page: 119,
          text: "otrzymujesz „blok” o wartości 15% przeciwko strzałom i pociskom. Raz na 10 tur możesz wywołać porywisty wiatr, który odepchnie widoczną istotę [duża lub mniejsza] o 1 j. w wybranym kierunku. Jest to darmowa akcja pewna.",
          fields: {
            "Czas rzucania": "darmowe",
            Szansa: "pewne",
            Odnowienie: "raz na 10 tur",
          },
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 10,
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 10,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:mnich:droga_rownowagi:10:woda_medycyna_poludnia",
          kind: "pathOption",
          name: "Woda [„Medycyna Południa”]",
          page: 119,
          text: "zyskujesz zdolność oczyszczenia wybranego celu w zasięgu 12 j. z wszystkich negatywnych efektów. Jest to akcja darmowa, którą możesz wykonać 3 razy na godzinę. Szansa na sukces akcji wynosi 91%. Dodatkowo zwiększa zasięg wszystkich innych zdolności zasięgowych Mnicha o 2.",
          fields: {
            "Czas rzucania": "darmowe",
            Zasięg: "12 j.",
            Szansa: "91%",
            Odnowienie: "3 razy na godzinę",
          },
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 10,
          mechanics: {
            range: {
              base: 12,
            },
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:mnich:droga_rownowagi:10:ziemia_zawodowy_alkoholik",
          kind: "pathOption",
          name: "Ziemia [„Zawodowy alkoholik”]",
          page: 119,
          text: "otrzymujesz dostęp do pancerzy lekkich. Ilekroć wykonujesz akcję „Szarża”, możesz wskoczyć na swój antałek i uderzyć razem z nim we wroga. Akcja ta kosztuje 1 Energii i 1 dodatkowy punkt Kondycji, zwiększa zasięg Szarży o 3, sprawia, że Szarża zadaje obrażenia dodatkowo zwiększone o 1/20 STA, przy trafieniu wywołuje u wroga test na Ogłuszenie (0), jak również staje się o 20 trudniejsza do skontrowania akcjami reakcji.",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 10,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_rownowagi:15",
        kind: "pathLevel",
        name: "Poziom 15",
        page: 119,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_rownowagi",
        level: 15,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_rownowagi:15:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 119,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 15,
        },
        {
          id: "pathOption:mnich:droga_rownowagi:15:strefa_zakazana",
          kind: "pathOption",
          name: "„Strefa Zakazana”",
          page: 119,
          text: "tworzy na obszarze rozbłysku strefę, której nie mogą przekroczyć wrogowie. Wrogowie aktualnie znajdujący się w strefie zostają poza nią odepchnięci. Strefa utrzymuje się przez 3 tury. Można użyć z sukcesem raz na godzinę.",
          fields: {
            Koszt: "3 Energii",
            "Czas rzucania": "darmowa",
            Szansa: "UM + 15",
            Odnowienie: "raz na godzinę [z sukcesem]",
          },
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 15,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
            ],
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:mnich:droga_rownowagi:15:strefa_bez_wyjscia",
          kind: "pathOption",
          name: "„Strefa bez wyjścia”",
          page: 119,
          text: "tworzy w promieniu 4,5 jednostki od Mnicha strefę, której wrogowie nie mogą opuścić. Strefa utrzymuje się przez 3 tury lub do momentu, kiedy sam Mnich ją opuści. Nowi wrogowie mogą wejść do strefy. Można użyć z sukcesem raz na godzinę.",
          fields: {
            Koszt: "3 Energii",
            "Czas rzucania": "darmowa",
            Szansa: "UM + 10",
            Odnowienie: "raz na godzinę [z sukcesem]",
          },
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 15,
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
            ],
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_rownowagi:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 119,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_rownowagi",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_rownowagi:21:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 119,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 21,
        },
        {
          id: "pathOption:mnich:droga_rownowagi:21:zelazny_umysl",
          kind: "pathOption",
          name: "Żelazny Umysł",
          page: 119,
          text: "kiedy masz wykonać test na Koncentrację lub Wytrzymałość [własny lub darmowy], rzucasz 2 razy i wybierasz korzystniejszy wynik.",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 21,
        },
        {
          id: "pathOption:mnich:droga_rownowagi:21:energiczny_pacyfista",
          kind: "pathOption",
          name: "Energiczny Pacyfista",
          page: 119,
          text: "jeśli w ciągu 2 ostatnich tur nie wykonałeś ataku podstawowego, szarży, uderzenia lub strzału podstawowego, na koniec tury regenerujesz dodatkowo 1 punkt Energii.",
          classPathId: "classPath:mnich:droga_rownowagi",
          level: 21,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

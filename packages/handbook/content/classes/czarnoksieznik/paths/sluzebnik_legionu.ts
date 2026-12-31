import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:czarnoksieznik:sluzebnik_legionu",
    kind: "classPath",
    name: "Służebnik Legionu",
    page: 153,
    images: [
      {
        src: "/wiki/images/classPath/czarnoksieznik_sluzebnik_legionu.avif",
        page: 153,
        width: 607,
        height: 410,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_sluzebnik_legionu_02.avif",
        page: 153,
        width: 570,
        height: 406,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_sluzebnik_legionu_03.avif",
        page: 153,
        width: 1161,
        height: 391,
      },
    ],
    text: "",
    classId: "class:czarnoksieznik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:czarnoksieznik:sluzebnik_legionu:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 153,
        text: "",
        classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
        level: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:sluzebnik_legionu:1:dary_otchlani",
          kind: "pathOption",
          name: "Dary Otchłani",
          page: 153,
          text: "podnosi Inteligencję (INT) o 4, jak również Maksymalne Życie o 2. Postać rozpoczyna ze zdolnościami „Inkantacja do Chaosu”, „Zaczerpnięcie Życia” i „Kamień Życia”.",
          classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 4,
            },
            {
              kind: "resourceMax",
              resource: "health",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:sluzebnik_legionu:5",
        kind: "pathLevel",
        name: "Poziom 5",
        page: 153,
        text: "",
        classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
        level: 5,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:sluzebnik_legionu:5:uklad_z_legionem",
          kind: "pathOption",
          name: "Układ z Legionem",
          page: 153,
          text: "Demony nie znikają automatycznie po utracie przez Czarnoksiężnika przytomności. Twoje Impy zyskują 3% szansy na trafienie krytyczne, a Pomniejsze Demony 10% / +5%. Jeśli nie kontrolujesz żadnego Demona, wszystkie obrażenia jakie zadajesz [nie własne] rosną o 1d4.",
          classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
          level: 5,
        },
        {
          id: "pathOption:czarnoksieznik:sluzebnik_legionu:5:rytual_ofiarny",
          kind: "pathOption",
          name: "Rytuał Ofiarny",
          page: 153,
          text: "możesz złożyć Legionowi w ofierze rozumną istotę żywą. Istota musi być przytomna w czasie rytuału. Przeprowadzenie rytuału kosztuje 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] i wymaga 15 minut, na końcu których [po uprzednich modłach i inkantacjach] zabijasz cel. W zamian otrzymujesz efekt:\n\n„Dar Legionu” – zwiększa wszystkie Cechy Czarnoksiężnika o +5 na kolejną dobę.",
          classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
          level: 5,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:sluzebnik_legionu:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 153,
        text: "",
        classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
        level: 11,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:sluzebnik_legionu:11:wsparcie_legionu",
          kind: "pathOption",
          name: "Wsparcie Legionu",
          page: 153,
          text: "kiedy Czarnoksiężnik traci przytomność, koło niego pojawia się też 1 Pomniejszy Demon, który będzie próbował bronić Czarnoksiężnika. Począwszy od poziomu 16-tego, pojawiają się również 3 Impy. Demony utrzymują się 5 tur. Efekt może wystąpić maksymalnie raz na dzień.",
          summons: [
            {
              text: "1 Pomniejszy Demon",
              creatures: [
                "creature:szef_impow",
                "creature:sukkub",
                "creature:straznik_gniewu",
                "creature:straznik_spaczenia",
                "creature:ogar_spaczenia",
                "creature:wedrowiec_pustki",
              ],
            },
            { text: "3 Impy", creatures: ["creature:zalosny_imp"], count: 3 },
          ],
          classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
          level: 11,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:sluzebnik_legionu:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 153,
        text: "Droga się rozgałęzia. Wybierz jedną z poniższych „podścieżek”:",
        classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:sluzebnik_legionu:16:potega_archimonda",
          kind: "pathOption",
          name: "Potęga Archimonda",
          page: 153,
          text: "Wszechogarniająca Moc – zwiększasz obrażenia zadawane przez wybrany cel o 1/20 INT [Czarnoksiężnika] na okres 3 tur. Po upływie czasu, cel otrzymuje 1d6+2 [[prawdziwych|keyword:prawdziwe]] obrażeń. Można użyć raz na godzinę jako darmowej akcji.\n\n+3 INT, +3 STA",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
          level: 16,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
            },
          ],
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
        {
          id: "pathOption:czarnoksieznik:sluzebnik_legionu:16:przewrotnosc_kil_jaedena",
          kind: "pathOption",
          name: "Przewrotność Kil’jaedena",
          page: 153,
          text: "Mroczne Knowania – możesz dokonać przerzutu jednego ze swoich rzutów za koszt 1d6+1 [[Szaleństwa|keyword:szalenstwo]]. Efekt można użyć 2 razy na dzień. Jeśli nie możesz już otrzymać Szaleństwa, otrzymujesz tę samą wartość obrażeń [[prawdziwych|keyword:prawdziwe]].\n\nMetoda w Szaleństwie – twoje Szaleństwo nie może przekroczyć 99 punktów. Za każde 33 punktów Szaleństwa zyskujesz 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] i +2 Energii.\n\n+2 INT, +4 CHA",
          fields: {
            Odnowienie: "2 razy na dzień",
          },
          classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
          level: 16,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 4,
            },
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 0,
              per: { of: "madness", every: 33 },
            },
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 0,
              per: { of: "madness", every: 33, times: 2 },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:sluzebnik_legionu:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 153,
        text: "",
        classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
        level: 21,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:sluzebnik_legionu:21:drzyj_przed_mym_legionem",
          kind: "pathOption",
          name: "Drżyj przed mym Legionem!",
          page: 153,
          text: "jeśli na koniec tury władasz 6 demonami lub więcej, wszyscy wrogowie w promieniu 10 j. muszą wykonać test na [[Strach (10)|keyword:strach_x]]. Jeśli zawiodą, szansa na sukces wszystkich ich akcji zmniejszy się o 20 na 3 tury. Efekt nie kumuluje się.",
          classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
          level: 21,
          requirements: [
            "podścieżka „[[Potęga Archimonda|pathOption:czarnoksieznik:sluzebnik_legionu:16:potega_archimonda]]”",
          ],
          requirementRules: [
            [
              {
                kind: "owns",
                entryIds: [
                  "pathOption:czarnoksieznik:sluzebnik_legionu:16:potega_archimonda",
                ],
              },
            ],
          ],
        },
        {
          id: "pathOption:czarnoksieznik:sluzebnik_legionu:21:opt_2",
          kind: "pathOption",
          name: "+1 Odporności na Magię",
          grants: [{ kind: "derivedStat", stat: "resistance", amount: 1 }],
          page: 153,
          text: "+1 Odporności na Magię",
          classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
          level: 21,
          requirements: [
            "podścieżka „[[Potęga Archimonda|pathOption:czarnoksieznik:sluzebnik_legionu:16:potega_archimonda]]”",
          ],
          requirementRules: [
            [
              {
                kind: "owns",
                entryIds: [
                  "pathOption:czarnoksieznik:sluzebnik_legionu:16:potega_archimonda",
                ],
              },
            ],
          ],
        },
        {
          id: "pathOption:czarnoksieznik:sluzebnik_legionu:21:mroczny_mistrz",
          kind: "pathOption",
          name: "Mroczny Mistrz",
          text: "zyskujesz dostęp do wszystkich zdolności 3. Kręgu Czarnoksiężnika. Dodatkowo otrzymujesz 3 PU.",
          page: 153,
          level: 21,
          requirements: [
            "podścieżka „[[Przewrotność Kil’jaedena|pathOption:czarnoksieznik:sluzebnik_legionu:16:przewrotnosc_kil_jaedena]]”",
          ],
          classPathId: "classPath:czarnoksieznik:sluzebnik_legionu",
          grants: [
            {
              kind: "points",
              pool: "generalPu",
              amount: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:zniszczenie",
              circle: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:demonologia",
              circle: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:cierpienie",
              circle: 3,
            },
          ],
          requirementRules: [
            [
              {
                kind: "owns",
                entryIds: [
                  "pathOption:czarnoksieznik:sluzebnik_legionu:16:przewrotnosc_kil_jaedena",
                ],
              },
            ],
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

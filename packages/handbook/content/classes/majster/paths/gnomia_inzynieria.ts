import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:majster:gnomia_inzynieria",
    kind: "classPath",
    name: "Gnomia Inżynieria",
    page: 173,
    images: [
      {
        src: "/wiki/images/classPath/majster_gnomia_inzynieria.avif",
        page: 173,
        width: 603,
        height: 354,
      },
      {
        src: "/wiki/images/classPath/majster_gnomia_inzynieria_02.avif",
        page: 173,
        width: 553,
        height: 663,
      },
    ],
    text: "",
    classId: "class:majster",
  },
  levels: [
    {
      level: {
        id: "pathLevel:majster:gnomia_inzynieria:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 173,
        text: "",
        classPathId: "classPath:majster:gnomia_inzynieria",
        level: 1,
      },
      options: [
        {
          id: "pathOption:majster:gnomia_inzynieria:1:optymalizacja_i_bezpieczenstwo",
          kind: "pathOption",
          name: "Optymalizacja i Bezpieczeństwo",
          page: 173,
          text: "rzuty w zakresie 92-95 nie kończą się zawsze pewną porażką. Rzuty granatami w zakresie 96-100 nie kończą się ich wybuchem w ręku, a zamiast tego dezaktywacją granatu i jego utratą.",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 1,
        },
        {
          id: "pathOption:majster:gnomia_inzynieria:1:dopracowana_technologia",
          kind: "pathOption",
          name: "Dopracowana technologia",
          page: 173,
          text: "postać otrzymuje bonus do „Majsterkowania” o wartości +1/5 INT.",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 1,
          grants: [
            {
              kind: "skillChance",
              skillId: "skill:majsterkowanie",
              amount: 0,
              per: { of: "INT", every: 5 },
            },
          ],
        },
        {
          id: "pathOption:majster:gnomia_inzynieria:1:opt_3",
          kind: "pathOption",
          name: "+3 INT, +1 Punkt Przygotowania",
          page: 173,
          text: "+3 INT, +1 [[Punkt Przygotowania|keyword:punkty_przygotowania]]",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 3,
            },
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
        id: "pathLevel:majster:gnomia_inzynieria:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 173,
        text: "",
        classPathId: "classPath:majster:gnomia_inzynieria",
        level: 4,
      },
      options: [
        {
          id: "pathOption:majster:gnomia_inzynieria:4:perfekcjonizm",
          kind: "pathOption",
          name: "Perfekcjonizm",
          page: 173,
          text: "ilekroć postać wykonuje rzut na sukces i osiąga przynajmniej 5 stopni sukcesu, zyskuje ładunek „Perfekcjonizmu” [można posiadać maksymalnie 1/10 INT ładunków].\n\nKiedy postać nie zdaje rzutu na sukces, może poświęcić wszystkie zebrane przez siebie ładunki, by zapewnić sobie bonus do szans tego rzutu o wartości 3 x liczba ładunków, potencjalnie zmieniając porażkę na sukces. Na początku każdego dnia postać traci połowę posiadanych ładunków „Perfekcjonizmu”.",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 4,
        },
        {
          id: "pathOption:majster:gnomia_inzynieria:4:opt_2",
          kind: "pathOption",
          name: "+2 PU do wykorzystania na projekty z Księgi Technologii",
          page: 173,
          text: "+2 PU do wykorzystania na projekty z Księgi Technologii",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 4,
          grants: [
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:ksiega_technologii"],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:gnomia_inzynieria:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 173,
        text: "",
        classPathId: "classPath:majster:gnomia_inzynieria",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:gnomia_inzynieria:9:doskonala_naprawa",
          kind: "pathOption",
          name: "Doskonała Naprawa",
          page: 173,
          text: "kiedy postać używa zdolności „Naprawa Metalu” może poświęcić dodatkowe 2 punkty Energii i 1 ładunek „Perfekcjonizmu”, by zapewnić celowi na czas trwania bonus +5 do szans na sukces akcji, jak również +2% szansy na trafienie krytyczne.",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 9,
        },
        {
          id: "pathOption:majster:gnomia_inzynieria:9:perfekcyjna_symetria",
          kind: "pathOption",
          name: "Perfekcyjna Symetria",
          page: 173,
          text: "ilekroć postać wykonując rzut na sukces osiagnie wartość: 11, 22, 33, 44, 55, 66, 77, 88 lub 99, zyskuje ona +1 ładunek „Perfekcjonizmu” (niezależnie od osiagnięcia sukcesu lub porażki na tym teście).",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 9,
        },
        {
          id: "pathOption:majster:gnomia_inzynieria:9:wewnetrzna_optymalizacja",
          kind: "pathOption",
          name: "Wewnętrzna Optymalizacja",
          page: 173,
          text: "dzięki mechanicznym wszczepom postać otrzymuje bonus o wartości +2 do wybranej Cechy, jak również bonus o wartości +1 do dwóch innych wybranych Cech.",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:gnomia_inzynieria:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 173,
        text: "",
        classPathId: "classPath:majster:gnomia_inzynieria",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:gnomia_inzynieria:13:wzorowe_pozycjonowanie",
          kind: "pathOption",
          name: "Wzorowe pozycjonowanie",
          page: 173,
          text: "[„Specjalizacja: Rozbiórka”] – po wykonaniu strzału podstawowego w zakresie krytycznego postać może wykonać akcję „Ruch” jako akcję darmową.",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 13,
        },
        {
          id: "pathOption:majster:gnomia_inzynieria:13:dedykowany_medyk",
          kind: "pathOption",
          name: "Dedykowany Medyk",
          page: 173,
          text: "[„Specjalizacja: Wsparcie”] – zwiększa wartość leczenia „Mechanizm: Stacja Uzdrawiająca” o +1, a szansa na aktywację efektu leczenia wzrasta o +5%.",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 13,
        },
        {
          id: "pathOption:majster:gnomia_inzynieria:13:doskonala_zbroja",
          kind: "pathOption",
          name: "Doskonała Zbroja",
          page: 173,
          text: "[„Specjalizacja: Fortyfikacja”] – Mechanizm wytworzony zdolnością „Projekt: Mech-Plecak” zapewnia użytkownikowi dodatkowo +1 punkt Pancerza. [[Osłona|keyword:oslona]] zapewniana przez „Awanse” tej zdolności jest silniejsza o +5 punktów.",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:gnomia_inzynieria:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 173,
        text: "",
        classPathId: "classPath:majster:gnomia_inzynieria",
        level: 17,
      },
      options: [
        {
          id: "pathOption:majster:gnomia_inzynieria:17:gadzet_na_kazda_okazje",
          kind: "pathOption",
          name: "Gadżet na każdą okazję",
          page: 173,
          text: "raz na turę, kiedy postać jest celem akcji ofensywnej typu „pocisk”, „strzał” lub „atak”, może wykonać darmową reakcję o koszcie 1 punktu Energii i 1 j. Złomu, a o szansie na sukces równą „Majsterkowaniu” z karą -20. Jeśli zda, nie otrzymuje obrażeń od akcji ofensywnej.",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:gnomia_inzynieria:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 173,
        text: "",
        classPathId: "classPath:majster:gnomia_inzynieria",
        level: 21,
      },
      options: [
        {
          id: "pathOption:majster:gnomia_inzynieria:21:mistrz_technologii",
          kind: "pathOption",
          name: "Mistrz Technologii",
          page: 173,
          text: "",
          classPathId: "classPath:majster:gnomia_inzynieria",
          level: 21,
          activation: "zadanie",
          quest: {
            task: "Posiadaj 40 punktów Inteligencji i Zręczności (nie licząc ekwipunku).",
            reward:
              "Zyskujesz dostęp do zdolności Kręgu 3-ciego ze wszystkich Ksiąg Majstra, jak również 8 PU do wykorzystania na zdolności z Ksiąg Majstra. Postać nie otrzymuje dodatkowych bonusów poziomu 13-tego z tej Ścieżki.",
          },
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:inzynieria_ogolna",
              circle: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:rozbiorka",
              circle: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:wsparcie",
              circle: 3,
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:fortyfikacja",
              circle: 3,
            },
            {
              kind: "abilityPoints",
              amount: 8,
              schoolIds: [
                "abilitySchool:inzynieria_ogolna",
                "abilitySchool:rozbiorka",
                "abilitySchool:wsparcie",
                "abilitySchool:fortyfikacja",
              ],
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

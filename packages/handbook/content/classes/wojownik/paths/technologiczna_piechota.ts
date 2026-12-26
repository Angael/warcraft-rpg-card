import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:wojownik:technologiczna_piechota",
    kind: "classPath",
    name: "Technologiczna Piechota",
    page: 70,
    images: [
      {
        src: "/wiki/images/classPath/wojownik_technologiczna_piechota.avif",
        page: 70,
        width: 555,
        height: 578,
      },
      {
        src: "/wiki/images/classPath/wojownik_technologiczna_piechota_02.avif",
        page: 70,
        width: 571,
        height: 679,
      },
    ],
    text: "",
    classId: "class:wojownik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:wojownik:technologiczna_piechota:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 70,
        text: "",
        classPathId: "classPath:wojownik:technologiczna_piechota",
        level: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:technologiczna_piechota:1:podstawy_technologii",
          kind: "pathOption",
          name: "Podstawy Technologii",
          page: 70,
          text: "otrzymujesz dostęp do Księgi Inżynierii Ogólnej i Księgi Fortyfikacji majstra. Zyskujesz zdolność „Złom” oraz 2 PU do wydania na zawartość tych ksiąg.",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:inzynieria_ogolna:zlom",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:inzynieria_ogolna",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:fortyfikacja",
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:inzynieria_ogolna",
                "abilitySchool:fortyfikacja",
              ],
            },
          ],
        },
        {
          id: "pathOption:wojownik:technologiczna_piechota:1:technologiczne_bronie",
          kind: "pathOption",
          name: "Technologiczne Bronie",
          page: 70,
          text: "możesz zmodyfikować posiadaną przez Ciebie broń, by jej przeliczniki obrażeń liczone były z INT, zamiast bazowej cechy. Koszt to 1 Punkt Przygotowania, 30 minut czasu i części mechaniczne warte 10 srebra. Tylko Technologiczna Piechota może korzystać z tej broni.",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 1,
        },
        {
          id: "pathOption:wojownik:technologiczna_piechota:1:zasilanie",
          kind: "pathOption",
          name: "Zasilanie",
          page: 70,
          text: "obok Gniewu, zyskujesz również zasoby [[Energii|keyword:energia]]. Twoja Energia jest równa 5+1/5 poziomu+1/10 INT.",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 1,
          grants: [
            {
              kind: "pool",
              resource: "energy",
              formula: "5+1/5 poziomu+1/10 INT",
            },
          ],
        },
        {
          id: "pathOption:wojownik:technologiczna_piechota:1:opt_4",
          kind: "pathOption",
          name: "+4 INT, +2 CHA",
          page: 70,
          text: "+4 INT, +2 CHA",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 4,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:technologiczna_piechota:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 70,
        text: "",
        classPathId: "classPath:wojownik:technologiczna_piechota",
        level: 14,
      },
      options: [
        {
          id: "pathOption:wojownik:technologiczna_piechota:14:mech_pancerz",
          kind: "pathOption",
          name: "Mech-pancerz",
          page: 70,
          text: "możesz skonstruować [[pancerz|keyword:pancerz]] do którego jesteś w stanie wsiadać, dalej mogąc korzystać z przedmiotów i zdolności. Pancerz posiada INT [[Życia|keyword:zycie]] i 4 Pancerza i będzie przyjmował za Ciebie obrażenia. Dopóki jesteś w pancerzu, wszystkie przeliczniki z Siły (STR) zmienione są na Inteligencję (INT).\n\nJeśli Życie Pancerza osiągnie 0 lub niżej, tracisz zdolność podejmowania akcji, poza wyjściem z Pancerza. Wejście i wyjście z Pancerza zajmuje 1 turę. Jeśli Pancerz otrzyma obrażenia, które sprawią, że jego Życie spadnie do przeciwności jego maksymalnego Życia, wybucha, zostając całkowicie zniszczony i zadając 2d12+4 [[obrażeń prawdziwych|keyword:prawdziwe]] natychmiastowych w zasięgu 3 j.\n\nKoszt budowy to 10 żelaza, części o wartości 6 złota, oraz 2 Punkty Przygotowania. Konstrukcja Pancerza zajmuje 6h. Naprawa wymaga 1 Złomu i 10 minut czasu za każde brakujące 10 Życia Pancerza.",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 14,
        },
        {
          id: "pathOption:wojownik:technologiczna_piechota:14:opt_2",
          kind: "pathOption",
          name: "+1 poziom umiejętności podst. „Majsterkowanie”",
          page: 70,
          text: "+1 poziom umiejętności podst. „Majsterkowanie”",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 14,
          grants: [
            {
              kind: "skillRankIncrease",
              skillId: "skill:majsterkowanie",
              levels: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:technologiczna_piechota:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 70,
        text: "",
        classPathId: "classPath:wojownik:technologiczna_piechota",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:technologiczna_piechota:4:megafon",
          kind: "pathOption",
          name: "Megafon",
          page: 70,
          text: "zwiększa zasięg [[okrzyków|keyword:okrzyk]] o 1/10 INT j. Raz na dzień, możesz jako pewna akcja darmowa zużyć 2 Złomu i wygenerować 1+1/20 INT Triumfu.",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "2 Złomu",
            Szansa: "pewne",
            Odnowienie: "raz na dzień",
          },
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 4,
          mechanics: {
            cost: [
              {
                resource: "scrap",
                amount: 2,
              },
            ],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
        {
          id: "pathOption:wojownik:technologiczna_piechota:4:obuwie_odrzutowe",
          kind: "pathOption",
          name: "Obuwie Odrzutowe",
          page: 70,
          text: "otrzymujesz „Projekt: Rakietowe Buty” z Księgi Technologii. Nosząc Rakietowe Buty, możesz raz na godzinę wykonać darmową akcję „Ruch”.",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 4,
          refs: ["recipe:rakietowe_buty"],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:technologiczna_piechota:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 70,
        text: "",
        classPathId: "classPath:wojownik:technologiczna_piechota",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:technologiczna_piechota:17:zamykana_kabina",
          kind: "pathOption",
          name: "Zamykana Kabina",
          page: 70,
          text: "przebywając w Mech-[[Pancerzu|keyword:pancerz]], jesteś chroniony od warunków atmosferycznych i posiadasz zapas tlenu na 24h.",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 17,
        },
        {
          id: "pathOption:wojownik:technologiczna_piechota:17:wspomaganie",
          kind: "pathOption",
          name: "Wspomaganie",
          page: 70,
          text: "przebywając w Mech-[[Pancerzu|keyword:pancerz]], Obciążenie zwiększa się o 4 j. Jeśli korzystasz z „Projektu: Rakietowe Buty” w Mech-Pancerzu, pierwsze 5 minut lotu dziennie nie zużywa paliwa.",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 17,
          refs: ["recipe:rakietowe_buty"],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:technologiczna_piechota:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 70,
        text: "",
        classPathId: "classPath:wojownik:technologiczna_piechota",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:technologiczna_piechota:8:pole_magnetyczne",
          kind: "pathOption",
          name: "Pole Magnetyczne",
          page: 70,
          text: "zdolność „Pole Prowokujące” nie pozwala istotom z wbudowanymi elementami metalowymi lub w [[pancerzu|keyword:pancerz]] lekkim/płytowym oddalić się od wojownika dalej niż 3+1/20 INT j. w najbliższej turze [nawet jeśli nie zostały objęte Prowokacją]. Jeśli to wojownik wyjdzie z zasięgu, efekt znika.",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 8,
        },
        {
          id: "pathOption:wojownik:technologiczna_piechota:8:przyciagniecie_magnetyczne",
          kind: "pathOption",
          name: "Przyciągnięcie Magnetyczne",
          page: 70,
          text: "możesz przyciągnąć do siebie istotę z wbudowanymi elementami metalowymi lub w [[pancerzu|keyword:pancerz]] lekkim/płytowym w zasięgu 4+1/10 INT. Wykonujesz przeciwstawny test „Majsterkowanie” +10, przeciw „Wytrzymałości” celu – cel zostaje przyciągnięty o 1 j. za każde 2 stopnie przewagi w teście.",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 8,
          fields: {
            Typ: "„inne”’",
            "Czas rzucania": "0,5 tury",
            Koszt: "2 Energii",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
            castTime: {
              turns: 0.5,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:technologiczna_piechota:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 70,
        text: "",
        classPathId: "classPath:wojownik:technologiczna_piechota",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:technologiczna_piechota:21:magnetyczny_chwyt",
          kind: "pathOption",
          name: "Magnetyczny chwyt",
          page: 70,
          text: "ignorujesz efekt rzutu 96-97 na akcji „atak”. Otrzymujesz bonus +10 do akcji „Rozbrojenie”. Możesz przyciągać do swojej ręki i podnosić metalowe przedmioty w odległości 3 j.",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 21,
        },
        {
          id: "pathOption:wojownik:technologiczna_piechota:21:magnetyczna_tarcza",
          kind: "pathOption",
          name: "Magnetyczna tarcza",
          page: 70,
          text: "możesz użyć „Bloku” wobec akcji wykonanych w cele przyległe do Ciebie. [max. 2 razy na kolejkę inicjatywy]",
          classPathId: "classPath:wojownik:technologiczna_piechota",
          level: 21,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

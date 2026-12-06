import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mnich:droga_duszy",
    kind: "classPath",
    name: "Droga Duszy",
    page: 117,
    images: [
      {
        src: "/wiki/images/classPath/mnich_droga_duszy.avif",
        page: 117,
        width: 592,
        height: 614,
      },
      {
        src: "/wiki/images/classPath/mnich_droga_duszy_02.avif",
        page: 117,
        width: 516,
        height: 537,
      },
    ],
    text: "",
    classId: "class:mnich",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mnich:droga_duszy:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 117,
        text: "",
        classPathId: "classPath:mnich:droga_duszy",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_duszy:1:duchowa_manifestacja",
          kind: "pathOption",
          name: "Duchowa Manifestacja",
          page: 117,
          text: "zyskujesz możliwość przyzwania do walki swojej formy astralnej. Ty i twoja Manifestacja macie łącznie 1 turę do rozdysponowania na wykonywane akcje. Możecie wykonywać akcje tego samego typu. Manifestacja jest przedłużeniem twojej duszy. W tabeli znajdują się zasady działania Manifestacji i typy Manifestacji dostępne do wyboru (wybór rodzaju jest dokonywany raz i do końca życia Mnicha nie ulegnie ona zmianie). Przywołanie Manifestacji jest akcją darmową, bez Kosztu Energii, o szansie na sukces równiej 91% i zasięgu 3 j., której można użyć raz na turę. Odwołanie raz przywołanej manifestacji zajmuje 0,5 tury, lecz jest akcją o pewnym sukcesie.",
          fields: {
            Typ: "przywołanie",
            "Czas rzucania": "darmowe",
            Koszt: "brak",
            Zasięg: "3 j.",
            Szansa: "91%",
            Odnowienie: "raz na turę",
          },
          classPathId: "classPath:mnich:droga_duszy",
          level: 1,
          mechanics: {
            cost: [],
            range: {
              base: 3,
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:mnich:droga_duszy:1:ograniczony_cielesny_potencjal",
          kind: "pathOption",
          name: "Ograniczony Cielesny Potencjał",
          page: 117,
          text: "przy awansie na nowy poziom, Mnich otrzymuje tylko 1,5 Punktu Umiejętności.",
          classPathId: "classPath:mnich:droga_duszy",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_duszy:5",
        kind: "pathLevel",
        name: "Poziom 5",
        page: 117,
        text: "",
        classPathId: "classPath:mnich:droga_duszy",
        level: 5,
      },
      options: [
        {
          id: "pathOption:mnich:droga_duszy:5:opt_1",
          kind: "pathOption",
          name: "+2 PU",
          page: 117,
          text: "+2 PU",
          classPathId: "classPath:mnich:droga_duszy",
          level: 5,
          grants: [
            {
              kind: "points",
              pool: "generalPu",
              amount: 2,
            },
          ],
        },
        {
          id: "pathOption:mnich:droga_duszy:5:opt_2",
          kind: "pathOption",
          name: "+3 SPT lub +3 STA",
          page: 117,
          text: "+3 SPT lub +3 STA",
          classPathId: "classPath:mnich:droga_duszy",
          level: 5,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "spt",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 3,
                    },
                  ],
                },
                {
                  id: "sta",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 3,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_duszy:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 117,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_duszy",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_duszy:8:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 117,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_duszy",
          level: 8,
        },
        {
          id: "pathOption:mnich:droga_duszy:8:energia_ruchu",
          kind: "pathOption",
          name: "Energia Ruchu",
          page: 117,
          text: "akcja „Bieg” i „Szarża” (Manifestacji, jak i twoja) refunduje 1d4 Energii. Twoja maksymalna Energia zwiększa się o zasięg twojego „Ruchu”.",
          classPathId: "classPath:mnich:droga_duszy",
          level: 8,
        },
        {
          id: "pathOption:mnich:droga_duszy:8:mobilnosc",
          kind: "pathOption",
          name: "Mobilność",
          page: 117,
          text: "akcja „Bieg” twojej Manifestacji zajmuje teraz tylko 0,5 tury. Jeśli w czasie tego ruchu Manifestacja przebiegnie na polu przyległym do twojego, możesz wykonać darmową akcję „Ruch”. Może się aktywować maksymalnie raz na turę.",
          classPathId: "classPath:mnich:droga_duszy",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_duszy:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 117,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:mnich:droga_duszy",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mnich:droga_duszy:11:opt_1",
          kind: "pathOption",
          name: "Wybierz 1 z poniższych:",
          page: 117,
          text: "Wybierz 1 z poniższych:",
          classPathId: "classPath:mnich:droga_duszy",
          level: 11,
        },
        {
          id: "pathOption:mnich:droga_duszy:11:uwolnienie_mocy",
          kind: "pathOption",
          name: "Uwolnienie Mocy",
          page: 117,
          text: "po turze przywołania swojej Manifestacji, możesz zyskać nadliczbową turę (w jej trakcie akcje może wykonywać jedynie Manifestacja). Możesz zdecydować czy chcesz ją wykonać od razu po swojej poprzedniej turze, czy na koniec kolejki. Efekt można użyć raz na godzinę.",
          fields: {
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:mnich:droga_duszy",
          level: 11,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "pathOption:mnich:droga_duszy:11:kooperacja",
          kind: "pathOption",
          name: "Kooperacja",
          page: 117,
          text: "jeśli ty i Manifestacja znajdujecie się w odległości do 3 j., szansa na sukces wszystkich waszych akcji rośnie o 5. Jeśli zarówno Mnich, jak i Manifestacja zranili w turze ten sam cel, na koniec tury cel ten otrzymuje 1d4+1 [[prawdziwych|keyword:prawdziwe]] obrażeń natychmiastowych.",
          classPathId: "classPath:mnich:droga_duszy",
          level: 11,
        },
        {
          id: "pathOption:mnich:droga_duszy:11:emanujaca_energia",
          kind: "pathOption",
          name: "Emanująca Energia",
          page: 117,
          text: "wyzwalasz ze swojej Manifestacji rozbłysk Energii. Wszyscy sojusznicy wokół niej odzyskują 1d4+2 Energii. Jest to akcja darmowa, którą możesz wykonać raz na 4 tury. Szansa na sukces tej akcji jest pewna.",
          fields: {
            "Czas rzucania": "darmowe",
            Szansa: "pewne",
            Odnowienie: "raz na 4 tury",
          },
          classPathId: "classPath:mnich:droga_duszy",
          level: 11,
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_duszy:15",
        kind: "pathLevel",
        name: "Poziom 15",
        page: 117,
        text: "",
        classPathId: "classPath:mnich:droga_duszy",
        level: 15,
      },
      options: [
        {
          id: "pathOption:mnich:droga_duszy:15:ogien_zaporowy",
          kind: "pathOption",
          name: "Ogień zaporowy",
          page: 117,
          text: "jeśli twoja Manifestacja znajduje się obok Ciebie lub na trajektorii pocisku/strzału skierowanego w Ciebie, możesz poświęcić 0,5 tury z twojej najbliższej tury, by móc wyprowadzić przeciwstawny atak przy pomocy Manifestacji. Wybierasz atak lub zdolność ofensywną Manifestacji, po czym rzucasz na sukces akcji, a następnie na jej obrażenia. Musi być to akcja, którą da się wykonać w 0,5 tury. Odejmujesz obrażenia ciosu od obrażeń wyprowadzonego w Ciebie ciosu. Nie można wyprowadzić przeciwko atakom obszarowym. Można użyć po niepowodzeniu akcji „Unik”.",
          classPathId: "classPath:mnich:droga_duszy",
          level: 15,
        },
        {
          id: "pathOption:mnich:droga_duszy:15:wykluczenie_slabosci",
          kind: "pathOption",
          name: "Wykluczenie Słabości",
          page: 117,
          text: "jeśli zarówno Mnich, jak i Manifestacja zostaną objęci działaniem tej samej zdolności obszarowej, Manifestacja nie otrzyma obrażeń od tej zdolności.",
          classPathId: "classPath:mnich:droga_duszy",
          level: 15,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mnich:droga_duszy:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 117,
        text: "",
        classPathId: "classPath:mnich:droga_duszy",
        level: 22,
      },
      options: [
        {
          id: "pathOption:mnich:droga_duszy:22:perfekcja",
          kind: "pathOption",
          name: "Perfekcja",
          page: 117,
          text: "w każdej turze otrzymujesz dodatkowo 0,5 tury.",
          classPathId: "classPath:mnich:droga_duszy",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

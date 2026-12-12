import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_dominacji",
    kind: "abilitySchool",
    name: "Księga Dominacji",
    page: 481,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_dominacji.avif",
        page: 481,
        width: 514,
        height: 424,
      },
    ],
    text: "",
  },
  abilities: [
    {
      id: "ability:ksiega_dominacji:mentalne_wyzwolenie",
      kind: "ability",
      name: "Mentalne Wyzwolenie",
      page: 481,
      text: "Usuwa 1 wybrany negatywny efekt ze sprzymierzonego celu. Jeśli był objęty efektem mentalnym (np. Strach, Prowokacja, Wyciszenie, inne do oceny Mistrza Gry), cel odzyskuje 1d4 Życia i Energii.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, oczyszczenie",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Zasięg: "10",
        Szansa: "UM+10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:natarcie_umyslu",
      kind: "ability",
      name: "Natarcie Umysłu",
      page: 481,
      text: 'Gdy cel w zasięgu rzuca test na "Koncentrację", możesz zmniejszyć szansę na ten rzut o 10. Jeśli nie zda rzutu, otrzymuje dodatkowe obrażenia prawdziwe.',
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "reakcja, natychmiastowe, prawdziwe",
        Obrażenia: "1d4+1/20 SPT",
        Koszt: "2 Energii",
        Zasięg: "10+1/10 INT",
        Szansa: "UM+10",
      },
      mechanicsCurated: {
        castTime: {
          free: true,
        },
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 10,
          },
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:wsparcie_mentalne",
      kind: "ability",
      name: "Wsparcie Mentalne",
      page: 481,
      text: "Moc wchodzenia istotom do głowy może być użyta nie tylko do mieszania w umysłach wrogów, ale też by wzmacniać morale sojuszników. Cel otrzymuje +10 do wszystkich akcji i 1 Odporności na Magię do końca swojej kolejnej tury, jak również zyskuje Osłonę.",
      combat: {
        effect: {
          kind: "buff",
          target: "ally",
          duration: { turns: 2 },
          bonuses: [
            { kind: "chance", scope: { kind: "all" }, amount: 10 },
            {
              kind: "reminder",
              note: "Cel zyskuje 1 Odporności na Magię i Osłonę 1d4+1/20 INT.",
            },
          ],
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie, [[osłona|keyword:oslona]]",
        "Wartość osłony": "1d4+1/20 INT",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Zasięg: "10",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:zamglenie_umyslu",
      kind: "ability",
      name: "Zamglenie umysłu",
      page: 481,
      text: 'Umysł celu staje się ociężały, nie pozwalając mu na korzystanie w pełni ze zmysłów. Cel musi zdać darmowy test na "Koncentrację". Jeśli nie zda, przez 2 kolejne tury jego rzuty, które bazują na Inteligencji (w tym potencjalnie na Umiejętności Magiczne) wykonywane są 2 razy i wybierany jest gorszy wynik. Dodatkowo, każdorazowo jeśli chce spostrzec (a więc też obrać na cel) cokolwiek w odległości ponad 6j., musi zdać darmowy test na "Spostrzegawczość".',
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, klątwa (2)",
        "Czas rzucania": "1 tura",
        Koszt: "5 Energii",
        Zasięg: "10",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:krytyk_wewnetrzny",
      kind: "ability",
      name: "Krytyk Wewnętrzny",
      page: 482,
      text: "Wyrzucenie wartości w zakresie trafienia krytycznego na sukces zdolności którą obierasz siebie na cel, umożliwia użycie dowolnej zdolności ofensywnej o czasie rzucania 0,5 tury natychmiast po wykonaniu pierwotnej zdolności, z podwojonym kosztem Energii [jako akcja darmowa].",
      combat: {
        pending: [
          {
            need: "trigger",
            note: "Po krytyku zdolności użytej na sobie możesz użyć ofensywnej zdolności o czasie 0,5 tury jako darmowej akcji za podwójną Energię.",
          },
        ],
      },
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_dominacji:kryzys_egzystencjalny",
      kind: "ability",
      name: "Kryzys Egzystencjalny",
      page: 482,
      text: "Trafienia krytyczne oddziałują na zdolności zadające obrażenia typu „Cień”. Nie podnoszą jednak obrażeń, a zmniejszają szanse akcji celu o 10 w jego kolejnej turze. [nie kumuluje się].",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Krytyk zdolności z obrażeniami od Cienia daje celowi −10 do szansy akcji w kolejnej turze zamiast zwiększenia obrażeń; efekt się nie kumuluje.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_dominacji:nadciagajaca_zaglada",
      kind: "ability",
      name: "Nadciągająca Zagłada",
      page: 482,
      text: "Zsyłasz na wybraną istotę katastroficzne, przytłaczające wizje. Na początku swojej tury, otrzymuje 1+1/20 INT obrażeń [[prawdziwych|keyword:prawdziwe]]. Ilość obrażeń zwiększa się o 1 z każdą kolejną instancją.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, obrażenia w czasie (4)",
        Obrażenia: "1+1/20 INT",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Zasięg: "8+1/20 INT",
        Szansa: "UM+5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:okropne_urojenie",
      kind: "ability",
      name: "Okropne Urojenie",
      page: 482,
      text: 'Zsyłasz na cel nadnaturalne urojenia - może zdawać mu się, że ma rój robaków pod skórą, czy że gałki oczne wypływają mu z oczodołów. Cel musi zdać darmowy test na "Koncentrację". Jeśli nie zda, otrzymuje obrażenia przebijające i 2 Szaleństwa.',
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        Obrażenia: "1d8+1/10 SPT [Cień]",
        "Czas rzucania": "1 tura",
        Zasięg: "10",
        Szansa: "pewne",
        Koszt: "3 Energii",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:psychiczny_atak",
      kind: "ability",
      name: "Psychiczny Atak",
      page: 482,
      text: "Atakujesz cel czystą siłą twojego umysłu. Jednocześnie możesz objąć zdolnością do 1/10 INT celów w zasięgu, z dodatkowym kosztem Energii.",
      combat: {
        pending: [
          {
            need: "scaledCost",
            note: "2 Energii za każdy cel, do 1/10 INT celów.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d8+1/10 SPT",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii (za każdy cel)",
        Zasięg: "7+1/10 INT",
        Szansa: "UM+5",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
      },
      mechanics: {
        range: {
          base: 7,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:smierc_ego",
      kind: "ability",
      name: "Śmierć Ego",
      page: 482,
      text: 'Wywołujesz u celu rozmycie siebie, w obliczach wielkości otaczającego świata. Wywołujesz u celu Średni test na Szaleństwo. Jeśli zda ten test, staje się odporny na Strach, Ogłuszenie, Prowokację i Wyciszenie, zwiększa zadawane obrażenia o 1 i zasięg ruchów o +1/+1/+2 na 2 kolejne tury. Pierwsze użycie na celu daje mu jednorazowo 1 maksymalnej Energii/Gniewu i 20 Doświadczenia. Jeśli cel nie zda testu, otrzymuje efekt "Strachu".',
      combat: {
        effect: {
          kind: "buff",
          target: "any",
          duration: { turns: 3 },
          bonuses: [
            {
              kind: "damage",
              scope: { kind: "all" },
              amount: 1,
              when: [
                {
                  kind: "judged",
                  note: "Po zdanym Średnim teście na Szaleństwo.",
                },
              ],
            },
            {
              kind: "stat",
              grant: { kind: "movement", movement: 1, charge: 1, run: 2 },
              when: [
                {
                  kind: "judged",
                  note: "Po zdanym Średnim teście na Szaleństwo.",
                },
              ],
            },
            {
              kind: "reminder",
              note: "Odporność na Strach, Ogłuszenie, Prowokację i Wyciszenie.",
              when: [
                {
                  kind: "judged",
                  note: "Po zdanym Średnim teście na Szaleństwo.",
                },
              ],
            },
            {
              kind: "reminder",
              note: "Pierwsze użycie na celu daje +1 maksymalnej Energii/Gniewu i 20 Doświadczenia.",
            },
          ],
        },
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, wzmocnienie",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii",
        Zasięg: "10",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:halucynacja",
      kind: "ability",
      name: "Halucynacja",
      page: 483,
      text: "Możesz wywołać halucynację u celu. Zobaczy, poczuje lub usłyszy pojedynczą rzecz, którą wymyślisz. Zdolność może zostać użyta z sukcesem, jednak nie gwarantuje to, że istota uwierzy w halucynację - zaklęcie to działa dużo skuteczniej na prostaczków (brana jest pod uwagę różnica INT rzucającego i celu, jak również poziom celu).",
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "1 tura",
        Koszt: "4 Energii",
        Zasięg: "10+1/10 INT",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:manipulacja_podswiadomoscia",
      kind: "ability",
      name: "Manipulacja Podświadomością",
      page: 483,
      text: 'Możesz wybrać co cel zrobi za 0,5 tury w następnej turze. Aby się oprzeć, cel musi zdać darmowy test na "Koncentrację". Istnieje odpowiedni modyfikator, w zależności od celu wybranej przez Ciebie akcji. Można użyć raz na 10 tur na cel.\n- Akcja szkodzi wrogowi celu manipulacji – cel zyskuje karę do rzutu na „Koncentrację” o wartości -20\n- Akcja jest neutralna dla celu manipulacji – cel zyskuje karę do rzutu na „Koncentrację” o wartości -10\n- Akcja szkodzi celowi manipulacji lub jego sojusznikom – brak dodatkowego modyfikatora\n\nZdolności można użyć niebitewnie, by podsunąć komuś myśl do rozważenia, będzie mu się wydawała jego myślą. Jeśli istota uznałaby myśl za zupełnie do niej nie pasującą, może zdawać się sceptyczna, lub aktywnie próbować wykryć ślady magiczne (o ile ma do tego zdolność), jak również zyskuje bonus +10 na rzut przeciw każdemu kolejnemu użyciu "Manipulacji Podświadomością" wykonanego na niej na najbliższe 24 godziny.',
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Odnowienie jest osobne dla każdego celu: raz na 10 tur na cel.",
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "1 tura",
        Koszt: "4 Energii",
        Zasięg: "8+1/10 INT",
        Szansa: "UM-5",
        Odnowienie: "raz na 10 tur na cel",
      },
      puCost: 2,
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:psychoza",
      kind: "ability",
      name: "Psychoza",
      page: 483,
      text: 'Wywołujesz szał i zamieszanie, zaburzając postrzeganie rzeczywistości. Cel musi zdać darmowy test na "Koncentrację". Jeśli nie zda, otrzymuje bonus +2 do zadawanych obrażeń do końca swojej kolejnej tury, ale wybiera cele swoich akcji losowo [rzut 1d(ilość możliwych celów akcji)].',
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "natychmiastowe, wzmocnienie",
        "Czas rzucania": "1 tura",
        Koszt: "4 Energii",
        Zasięg: "10",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:fala_apatii",
      kind: "ability",
      name: "Fala Apatii",
      page: 484,
      text: 'Posyłasz na umysły wrogów niechęć i spadek motywacji. Cele muszą zdać darmowy test na "Koncentrację". Jeśli nie zdadzą, stają się odporni na wszystkie pozytywne efekty (jednocześnie zdejmując efekty ewentualnych efektów aktualnie posiadanych) oraz zadają obrażenia zmniejszone o 1.',
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "natychmiastowe, obszarowe (3), klątwa",
        "Czas rzucania": "0,5 tury",
        Koszt: "5 Energii",
        Zasięg: "10+1/20 INT",
        Szansa: "UM-5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:lancuchy_woli",
      kind: "ability",
      name: "Łańcuchy Woli",
      page: 484,
      text: "Pętasz przeciwnika łańcuchami przesyconymi nieczystą magią dominacji. Wróg zostaje Spętany na 2 swoje najbliższe tury. Przebicie łańcuchów jest wyjątkowo trudne – Spętanie przerywane jest dopiero po otrzymaniu 5 instancji obrażeń, zamiast 1. Podczas trwania spętania, szansa na „Koncentrację” i „Wytrzymałość” celu spadają o 10. Można użyć raz na godzinę.",
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "pocisk, spętanie, większa klątwa",
        "Czas rzucania": "0,5 tury",
        Koszt: "5 Energii",
        Zasięg: "6+1/10 INT",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 1,
          unit: "hour",
        },
      },
    },
    {
      id: "ability:ksiega_dominacji:umysl_szalenca",
      kind: "ability",
      name: "Umysł Szaleńca",
      page: 484,
      text: "Pasywna: Na początku każdego dnia generujesz 1d4 Szaleństwa. Za każdym razem gdy generujesz Szaleństwo, generujesz go 1 więcej. Aktywna: Możesz przekazać wybranej istocie 1d4+1 twojego Szaleństwa, zadając mu jednocześnie obrażenia przebijające o tej wartości. Można użyć raz na cel na dzień.",
      combat: {
        counters: [{ id: "szalenstwo", name: "Szaleństwo" }],
        pending: [
          {
            need: "renewal",
            note: "Na początku dnia +1d4 Szaleństwa, a przy każdej generacji o 1 więcej.",
          },
          {
            need: "counter",
            note: "Aktywna część przenosi 1d4+1 własnego Szaleństwa na cel.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Użycie na danym celu najwyżej raz dziennie.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna/aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii",
        Zasięg: "5+1/10 INT",
        Szansa: "UM + 10",
        Odnowienie: "raz na dzień na cel",
      },
      puCost: 1,
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 5,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          free: true,
        },
      },
    },
  ],
};

export default data;

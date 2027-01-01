import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:wsparcie",
    kind: "abilitySchool",
    name: "Wsparcie",
    page: 391,
    parentId: "class:majster",
    text: "",
    classId: "class:majster",
  },
  abilities: [
    {
      id: "ability:wsparcie:defibrylacja",
      kind: "ability",
      name: "Defibrylacja",
      page: 391,
      text: "Postać wywołuje wyładowanie energii elektrycznej, które przywraca do sił wybrany cel. Leczenie wobec nieprzytomnego celu zwiększone jest do 200%. Każde kolejne użycie zdolności wobec tego samego celu w ciągu godziny ma wartość leczenia zmniejszoną o -2.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Wartość leczenia": "1d6+1/15 INT",
        "Czas rzucania": "0,5 tury",
        Zasięg: "1,5 j.",
        Koszt: "3 Energii",
        Szansa: "Majsterkowanie + 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 1.5,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:wsparcie:bariera_energii",
      kind: "ability",
      name: "Bariera Energii",
      page: 391,
      text: "Chronisz sojusznika osłoną technologicznej energii. Każde kolejne użycie zdolności ma koszt Energii, jak i wartość Osłony zwiększone o +1 (efekt resetuje się w ciągu 1 minuty poza walką).\n\nOsłona utrzymuje się do 1+1/20 INT tur. Można użyć w tej samej turze obok innej zdolności z Księgi Ochrony. Można użyć nie częściej niż raz na turę.\n\n### Awanse (4)\n\nzdolności można użyć jako akcji darmowej, jednak jej szansa na sukces zmniejszona jest wtedy do +10 (zamiast +30), a koszt Energii zwiększony o dodatkowe +1.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, osłona",
        "Wartość leczenia": "1d4+1/10 INT",
        "Czas rzucania": "0,5 tury",
        Zasięg: "4+1/10 INT",
        Koszt: "1 Energii",
        Szansa: "Majsterkowanie + 30",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 4,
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
          unit: "turn",
        },
      },
    },
    {
      id: "ability:wsparcie:procedury_leczenia_bojowego",
      kind: "ability",
      name: "Procedury leczenia bojowego",
      page: 391,
      text: "Dzięki swojemu analitycznemu umysłowi i dostępowi do najlepszego sprzętu postać wykonuje w niezrównanym tempie procedury lecznicze na celu w zwarciu (można użyć na sobie). Wartość uzdrowienia zapewniana przez zdolność wzrasta o +1 za każdy nadliczbowy stopień sukcesu rzutu.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Wartość leczenia": "1d8+1",
        "Czas rzucania": "1 tura",
        Zasięg: "1,5 j.",
        Koszt: "1 Energii",
        Szansa: "Pierwsza Pomoc & Medycyna + 20",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 1.5,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:wsparcie:mechanizm_stacja_uzdrawiajaca",
      kind: "ability",
      name: "Mechanizm: Stacja uzdrawiająca",
      page: 391,
      text: "Postać rozstawia maszynę, która jest w stanie przywracać punkty Życia danemu celowi. Mechanizm na 20 punktów Życia, 4 punkty Pancerza i ma rozmiar „średni”.\n\nPo upływie czasu działania Mechanizmu kończy się zasilanie efektu leczącego (mechanizm przestaje działać), jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki mechanizm nie został zniszczony, Majster odzyskuje 1 punkt Złomu.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "0,5 tury",
        Zasięg: "3 j.",
        Koszt: "2 Energii, 1 Złom",
        Szansa: "Majsterkowanie + 15",
        "Czas działania": "5 tur",
        Efekt:
          "Na koniec tury Majstra, Mechanizm może przywrócić (wybranemu) rannemu celowi 1d6+2+1/20 INT punkty Życia.",
        "Szansa na uzdrowienie": "67%",
        "Zasięg uzdrowienia": "6+1/20 INT",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "scrap",
            amount: 1,
          },
        ],
        range: {
          base: 3,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:wsparcie:oslona_awaryjna",
      kind: "ability",
      name: "Osłona awaryjna",
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:wsparcie:bariera_energii",
          ops: [{ op: "addValue", value: "healing", formula: "1" }],
          when: { advances: 4 },
        },
      ],
      page: 392,
      text: "Postać może użyć zdolności „Bariera Energii” jako darmowej reakcji, bez kosztu Energii. Efekt tej zdolności pasywnej można aktywować nie częściej niż raz na 10 minut. Takie użycie zdolności liczy się względem określenia wartości osłony (obecnej i przyszłych), jak również kosztu kolejnych użyć.\n\n### Awanse (4)\n\nwartość osłony zapieniana przez „Barierę Energii” wzrasta o +1.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:wsparcie:stacja_mobilnego_leczenia_nie_mozna_wykupic_jesli_wykupiono_stacja_intensywnej_terapi",
      kind: "ability",
      name: "Stacja mobilnego leczenia",
      page: 392,
      text: "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by mechanizm zyskał możliwości przemieszczania się.\n\nRaz w ciągu tury Majster może jako akcja darmowa nakazać Stacji uzdrawiającej przemieszczenie się o 3+1/20 INT jednostek – ruch ten może wywoływać potencjalne ataki okazji. Tak wzmocniona Stacja zyskuje również możliwość wykonywania reakcji „Unik” z szansą równą 30%. Stacja może wykonać maksymalnie dwie takie reakcje na turę.",
      circle: 2,
      activation: "pasywna",
      requirements: [
        "zdolność „Mechanizm: Stacja uzdrawiająca”",
        "nie można wykupić, jeśli wykupiono „Stacja intensywnej terapii”",
      ],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:wsparcie:mechanizm_stacja_uzdrawiajaca"],
          },
        ],
        [
          {
            kind: "excludes",
            entryIds: [
              "ability:wsparcie:stacja_intensywnej_terapii_nie_mozna_wykupic_jesli_wykupiono_stacja_mobilnego_leczeni",
            ],
          },
        ],
      ],
    },
    {
      id: "ability:wsparcie:stacja_intensywnej_terapii_nie_mozna_wykupic_jesli_wykupiono_stacja_mobilnego_leczeni",
      kind: "ability",
      name: "Stacja intensywnej terapii",
      page: 392,
      text: "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by potencjał uzdrowienia mechanizmu zwiększył się.\n\nKiedy stacja uzdrawia cel, który został uzdrowiony przez Stację uzdrawiającą w ciągu poprzedniej tury, wartość leczenia stacji dla tego celu jest zwiększona o +1 na okres 1 minuty (zwiększenie wartości następuje przed wykonaniem rzutu na wartość uzdrowienia). Efekt może kumulować się maksymalnie do wartości +1/10 INT.",
      circle: 2,
      activation: "pasywna",
      requirements: [
        "zdolność „Mechanizm: Stacja uzdrawiająca”",
        "nie można wykupić, jeśli wykupiono „Stacja mobilnego leczenia”",
      ],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:wsparcie:mechanizm_stacja_uzdrawiajaca"],
          },
        ],
        [
          {
            kind: "excludes",
            entryIds: [
              "ability:wsparcie:stacja_mobilnego_leczenia_nie_mozna_wykupic_jesli_wykupiono_stacja_intensywnej_terapi",
            ],
          },
        ],
      ],
    },
    {
      id: "ability:wsparcie:pocisk_oslepiajacy",
      kind: "ability",
      name: "Pocisk Oślepiający",
      page: 392,
      text: "Postać używa jednego ze swoich urządzeń, by wystrzelić we wroga w zasięgu pocisk generujący [[rozbłysk|keyword:rozblysk]] światła. Trafiona postać (wykonano rzut na obrażenia) musi wykonać darmowy rzut na Koncentrację z karą -20.\n\nJeśli cel nie zda tego rzutu, zostaje oślepiony – do końca swojej najbliższej tury, ilekroć cel wykonuje akcję typu „atak”, „strzał” lub „pocisk”, wykonuje on rzut 2-krotnie i wybiera gorszy wynik. Jeśli cel nie zdał testu na Koncentrację w zakresie 96-100, efekt oślepienia jest wydłużony o dodatkową turę.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "pocisk, przebijające",
        Obrażenia: "2d4+1/20 INT [Ogień]",
        "Czas rzucania": "1 tura",
        Zasięg: "10+1/20 INT",
        Koszt: "3 Energii",
        Szansa: "Majsterkowanie + 10",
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
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:wsparcie:doczepy_rakietowe",
      kind: "ability",
      name: "Doczepy rakietowe",
      page: 392,
      text: 'Zwiększasz zasięg ruchów wybranego celu w zasięgu o +1/+2/+3 na 2 tury. Cel może jako darmowa reakcja, wykonać natychmiastowo akcję "Ruch". Jeśli cel nosi Projekt: Rakietowe Buty, koszt Złomu wynosi 0, a zasięg użycia wynosi 20 j.',
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        Koszt: "2 Energii, 1 Złomu",
        "Czas rzucania": "0,5 tury",
        Zasięg: "5 j.",
        Szansa: "Majsterkowanie+5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "scrap",
            amount: 1,
          },
        ],
        range: {
          base: 5,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:wsparcie:mechanizm_stacja_leczenia_obszarowego",
      kind: "ability",
      name: "Mechanizm: Stacja leczenia obszarowego",
      page: 393,
      text: "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by mechanizm zyskał możliwości użycia alternatywnego efektu leczenia:",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: [
        "nie można wykupić, jeśli wykupiono „Mechanizm: Stacja profilaktyki obrażeń”",
        "zdolność „Mechanizm: Stacja uzdrawiająca”",
      ],
      fields: {
        Efekt:
          "Na koniec tury Majstra, Mechanizm może przywrócić wszystkim rannym sojusznikom w zasięgu 1d4+2+1/20 INT punktów Życia.",
        "Szansa na uzdrowienie": "67%",
        "Zasięg uzdrowienia": "2+1/20 INT",
      },
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: [
              "ability:wsparcie:mechanizm_stacja_profilaktyki_obrazen",
            ],
          },
        ],
        [
          {
            kind: "owns",
            entryIds: ["ability:wsparcie:mechanizm_stacja_uzdrawiajaca"],
          },
        ],
      ],
    },
    {
      id: "ability:wsparcie:mechanizm_stacja_profilaktyki_obrazen",
      kind: "ability",
      name: "Mechanizm: Stacja profilaktyki obrażeń",
      page: 393,
      text: "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by mechanizm nakładał na cel swojego uzdrowienia osłonę o wartości 3+1/20 INT lub zwiększa wartość obecnej osłony o +1/20 INT. Osłona resetuje się po upływie 2 tur lub utrzymuje się do końca trwania efektu, który wywołał osłonę (w przypadku zwiększenia wartości osłony z innego źródła).\n\nDodatkowo, na koniec każdej tury Majstra, Stacja uzdrawiająca otrzymuje osłonę o wartości 6+1/20 INT, która utrzymuje się do końca kolejnej tury.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: [
        "nie można wykupić, jeśli wykupiono „Mechanizm: Stacja leczenia obszarowego”",
        "zdolność „Mechanizm: Stacja uzdrawiająca”",
      ],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: [
              "ability:wsparcie:mechanizm_stacja_leczenia_obszarowego",
            ],
          },
        ],
        [
          {
            kind: "owns",
            entryIds: ["ability:wsparcie:mechanizm_stacja_uzdrawiajaca"],
          },
        ],
      ],
    },
    {
      id: "ability:wsparcie:wyzsze_napiecia",
      kind: "ability",
      name: "Wyższe napięcia",
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:wsparcie:defibrylacja",
          ops: [{ op: "setValue", value: "healing", formula: "1d8+1/15 INT" }],
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:wsparcie:defibrylacja",
          ops: [{ op: "setValue", value: "healing", formula: "1d8+1/10 INT" }],
          when: { advances: 6 },
        },
      ],
      page: 393,
      text: "Zwiększa wartość uzdrowienia „Defibrylacji” do 1d8+1/15 INT.\n\n### Awanse (3)\n\nkiedy postać używa zdolności „Defibrylacja” (zdaje test na szansę zdolności), może ona podjąć decyzję by dopłacić 1 punkt Energii, by zwiększyć wartość uzdrowienia o 1d4.\n\n### Awanse (6)\n\nzwiększa wartość uzdrowienia „Defibrylacji” do 1d8+1/10 INT.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["zdolność „Defibrylacja”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:wsparcie:defibrylacja"],
          },
        ],
      ],
    },
    {
      id: "ability:wsparcie:analiza_postepowania_leczniczego",
      kind: "ability",
      name: "Analiza postępowania leczniczego",
      page: 393,
      text: "Za każdym razem, gdy postać używa z sukcesem zdolności „Defibrylacja” lub „Procedury leczenia bojowego”, aktywuje efekt „Mechanizmu: Stacja uzdrawiająca” lub wykonuje rzut na [[uzdrowienie|ability:swiatlo_kaplana:uzdrowienie]] wywołany miksturą, zyskuje ładunek „Analizy Leczenia”.\n\nPostać może posiadać maksymalnie ilość ładunków równą 1/5 INT. Postać traci 1 ładunek za każde 10 minut spędzone poza walką.\n\nPostać może zużyć jako akcja darmowa 3 ładunki, by skrócić czas użycia kolejnej zdolności leczącej z tej Księgi o 0,5 tury, jak również zwiększyć szansę na jej sukces o +10 (zarówno skrócenie czasu użycia, jak i bonus do szans mogą się kumulować).",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:wsparcie:oslepiajace_flary",
      kind: "ability",
      name: "Oślepiające Flary",
      page: 393,
      text: "Uzdrawianie siebie i sojuszników przez Majstra zapewnia ładowanie mechanizmów generujących flary. Kiedy postać uzdrowi w ciągu walki 25 punktów Życia, zyskuje 1 ładunek „Flar”.\n\nKiedy postać używa zdolności „Pocisk Oślepiający”, może zużyć posiadane przez siebie ładunki „Flar” (dowolną wybraną ilość), by za każdy z nich móc wystrzelić pocisk w 1 dodatkowy cel za każdy zużyty ładunek.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:wsparcie:perfekcyjne_zarzadzanie_czasem_i_srodkami_leczniczymi",
      kind: "ability",
      name: "Perfekcyjne zarządzanie czasem i środkami leczniczymi",
      page: 393,
      text: "Pasywna: zwiększa maksymalną Energię postaci o +1/5 INT. Kiedy postać uzdrowi cel zdolnością „Procedury leczenia bojowego”, regeneruje 1 punkt Energii za każde 2 nadliczbowe stopnie sukcesu osiągnięte przy użyciu tej zdolności.\n\nAktywna: postać przygotowuje się, by udzielić celowi szybkiej pomocy medycznej. Kiedy postać znajduje się w odległości nie większej niż 2+1/20 AGY od sojusznika, którego poziom życia jest mniejszy lub równy 50% wartości maksymalnej, może użyć tej zdolności by móc wykonać darmową akcję „Ruch” na wolne pole przyległe do celu.\n\nJeśli Majster nie uzdrowi sojusznika do którego się przemieścił do końca trwania swojej następnej tury, traci on dodatkowo 3 punkty Kondycji (jeśli postać nie ma już dostatecznej ilości Kondycji, otrzymuje 5 punktów obrażeń [[prawdziwych|keyword:prawdziwe]] za nadliczbowy punkt Kondycji).",
      circle: 3,
      activation: "pasywna/aktywna",
      puCost: 2,
      fields: {
        Typ: "translokacja",
        "Czas rzucania": "darmowe",
        "Zasięg ruchu": "2+1/20 AGY j.",
        Koszt: "2 Kondycji",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "stamina",
            amount: 2,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:wsparcie:protokol_szokowego_uzdrowienia",
      kind: "ability",
      name: "Protokół Szokowego Uzdrowienia",
      page: 394,
      text: "Postać wywołuje na znaczącym obszarze wokół siebie [[rozbłysk|keyword:rozblysk]] energii elektrycznej, która przywraca siły sojusznikom w zasięgu, jak również rani wrogów w zasięgu, zadając im obrażenia [[prawdziwe|keyword:prawdziwe]]. Leczenie wobec nieprzytomnego celu zwiększone do 200%. Można użyć nie częściej niż raz na 3 tury.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "natychmiastowe, przebijające",
        "Wartość leczenia": "2d6-2+1/15 INT",
        Obrażenia: "1d6+1/20 INT [Błyskawica]",
        "Czas rzucania": "0,5 tury",
        Zasięg: "4+1/15 INT",
        Koszt: "7 Energii",
        Szansa: "Majsterkowanie + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 7,
          },
        ],
        range: {
          base: 4,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 15,
          },
        },
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 3,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:wsparcie:awaryjny_defibrylator",
      kind: "ability",
      name: "Awaryjny Defibrylator",
      page: 394,
      text: 'Możesz zamontować na sojuszniku Awaryjny Defibrylator o wadze 0,5 j., który w momencie utraty przytomności lub życia aktywuje się, obejmując go zdolnością "[[Defibrylacja|ability:wsparcie:defibrylacja]]".\n\nPozostanie na dodatniej Puli Życia pozwala utrzymać się na nogach - cel nie zostaje Powalony i odzyskuje przytomność. Po użyciu, Awaryjny Defibrylator wyładowuje się - można naładować go, używając na nim zdolności "Defibrylacja" lub „Protokół Szokowego Uzdrowienia”. Jeśli Defibrylator nie zostanie użyty lud doładowany, rozładuje się automatycznie po 6+1/10 INT godzinach od założenia lub ostatniego naładowania.',
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "inne",
        Koszt: "4 Energii, 2 Złomu, 1 Punkt Przygotowania",
        "Czas rzucania": "1 tura",
        Szansa: "Majsterkowanie",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
          {
            resource: "scrap",
            amount: 2,
          },
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:wsparcie:elektrostymulacja",
      kind: "ability",
      name: "Elektrostymulacja",
      page: 394,
      text: "Wzmacniasz działanie wybranego „Projektu: Moduł Eureka”, zwiększając możliwości mentalne sojusznika. Wybrana przez Ciebie istota nosząca Moduł Eureka otrzymuje bonus +10 do rzutów na Koncentrację, a wszystkie rzuty wykonane przez postać bazujące na Inteligencji (w tym potencjalnie na Umiejętności Magiczne) wykonywane są 2 razy i wybierany jest korzystniejszy wynik.\n\nEfekt trwa przez 2 tury celu.\n\nW momencie skończenia czasu działania zdolności cel musi wykonać test na Inteligencję – jeśli nie zda jego umysł staje się przeciążony i nie może zostać wybrany jako cel użycia tej zdolności przez 6 godzin.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: ["„Projekt: Moduł Eureka”"],
      fields: {
        Typ: "wzmocnienie",
        Koszt: "3 Energii",
        "Czas rzucania": "0,5 tury",
        "Czas trwania": "2 tury (celu)",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [null],
    },
  ],
};

export default data;

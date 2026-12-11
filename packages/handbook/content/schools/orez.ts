import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:orez",
    kind: "abilitySchool",
    name: "Oręż",
    page: 255,
    classId: "class:wojownik",
    text: "",
  },
  abilities: [
    {
      id: "ability:orez:heroiczny_cios",
      kind: "ability",
      name: "Heroiczny cios",
      page: 255,
      text: "Wyprowadza potężny cios. Akcję możesz powtarzać dowolną ilość razy w turze, dopóki masz wymagany zapas Gniewu, ale niepowodzenie tej akcji pochłania taką samą ilość Gniewu co sukces.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "uderzenie",
        Obrażenia: "1d8+1/20 STR",
        "Czas rzucania": "darmowe",
        Koszt: "3 Gniewu",
        Szansa: "WS + MBB + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 3,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:orez:heroiczny_rzut",
      kind: "ability",
      name: "Heroiczny rzut",
      page: 255,
      text: "Wykonujesz rzut przy użyciu jednej z broni z ekwipunku. Musisz być w stanie używać tej broni w jednej ręce. Podniesienie rzuconej broni zajmuje 0,5 tury. Możesz wykonać maksymalnie 1 rzut na turę.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "strzał",
        Obrażenia: "obrażenia broni [bazowe] + 1/20 STR +1/20 PER",
        "Czas rzucania": "darmowe",
        Koszt: "1 Punkt Przygotowania",
        Zasięg: "6+1/10 STR",
        Szansa: "60+poziom %",
      },
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "STR",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:orez:heroiczny_skok",
      kind: "ability",
      name: "Heroiczny Skok",
      page: 255,
      text: "Postać skacze wysoko, po czym spada na ziemię w innym miejscu, zadając wszystkim celom na sąsiednich polach obrażenia (można uniknąć).",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "translokacja",
        Obrażenia: "1d6+1/20 STR",
        Zasięg: "5+1/10 STR",
        "Czas rzucania": "1 Tura",
        Koszt: "2 Gniewu",
        Szansa: "umiejętność „Atletyka” + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 2,
          },
        ],
        range: {
          base: 5,
          scale: {
            characteristic: "STR",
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
      id: "ability:orez:kontratak",
      kind: "ability",
      name: "Kontratak",
      page: 255,
      text: "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:orez:lamacz_mieczy",
      kind: "ability",
      name: "Łamacz Mieczy",
      page: 255,
      text: "Zwiększa szansę na sukces akcji „Rozbrojenie” o 10. Od teraz zajmuje 0,5 tury zamiast całej tury.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:orez:okrzyk_bitewny",
      kind: "ability",
      name: "Okrzyk bitewny",
      page: 255,
      text: "Zwiększasz szansę na sukces pierwszej akcji twojej [w obecnej turze] i twoich sojuszników [w ich kolejnej turze] o 10.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, okrzyk",
        "Czas rzucania": "darmowe",
        Koszt: "1 Triumfu",
        Zasięg: "3+1/20 CHA",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "triumph",
            amount: 1,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:orez:prawdziwa_szarza",
      kind: "ability",
      name: "Prawdziwa Szarża",
      page: 255,
      text: "Szarża zadaje obrażenia zwiększone o 1. Udany atak podstawowy z szarży generuje dodatkowo 1 punkt Gniewu.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:orez:triumf",
      kind: "ability",
      name: "Triumf",
      page: 255,
      text: "Wojownik zyskuje dostęp do specjalnego zasobu – Triumfu. Jego wartość to 1/5 CHA - 2 + 1/10 poziomu. Generujesz 1 punkt „Triumfu” za każde 30 minut poza walką. Triumf jest wykorzystywany do rzucania okrzyków bojowych. Okrzyki wojownika są akcjami darmowymi, ale możliwym jest użycie maksymalnie 1 okrzyku na turę.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:orez:zwycieski_zryw",
      kind: "ability",
      name: "Zwycięski Zryw",
      page: 255,
      text: "Po pokonaniu przeciwnika, twój kolejny atak podstawowy przywraca Ci 1d4 punktów Życia (jeśli wykonany był rzut na jego obrażenia). Jeśli atak ten chybi, efekt jest tracony.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:orez:egzekucja",
      kind: "ability",
      name: "Egzekucja",
      page: 256,
      text: "Podstępny cios, który wykorzystuje słabość wroga. Zadaje 200% obrażeń wobec wrogów poniżej 1/3 maksymalnej wartości swojego Życia. Można użyć raz na turę. Można użyć tylko przy pomocy broni dwuręcznej do walki w zwarciu.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "uderzenie",
        Obrażenia: "1d6+1/20 STR",
        "Czas rzucania": "darmowe",
        Koszt: "4 Gniewu",
        Szansa: "WS + MBB + 15",
      },
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 4,
          },
        ],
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
      id: "ability:orez:mistrz_pojedynkow",
      kind: "ability",
      name: "Mistrz pojedynków",
      page: 256,
      text: "Jeśli korzystasz z broni dwuręcznej, szansa na obrażenia krytyczne twoich ataków rośnie o 4. Kiedy walczysz z jednym przeciwnikiem [brak dodatkowych wrogów w promieniu do 5 j.], twoja szansa na sukces zdolności z ksiąg wojownika oraz ataku podstawowego wzrasta o 10.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:orez:nagla_smierc",
      kind: "ability",
      name: "Nagła Śmierć",
      page: 256,
      text: "Trafienie krytyczne twojego ataku podstawowego sprawia, że możesz wykonać w ten sam cel zdolność „Egzekucja” bez kosztu Gniewu. Egzekucja ta zada 200% obrażeń niezależnie od zdrowia celu (efekt może aktywować się maksymalnie raz na turę).",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:orez:pokonanie",
      kind: "ability",
      name: "Pokonanie",
      page: 256,
      text: "Wojownik skupia się na wyszukiwaniu słabiej chronionych punktów w obronie przeciwników, które mógłby obrać za cel w razie niweczenia jego ataków na witalne pozycje. W razie zniweczenia przez wroga twoich ataków podstawowych i uderzeń, zadają one i tak 50% standardowych obrażeń. Efekt utrzymuje się 2 tury (licząc od kolejnej tury Wojownika, do końca ostatniej tury).",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "4 Gniewu",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 4,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:orez:stan_bitewny",
      kind: "ability",
      name: "Stan bitewny",
      page: 256,
      text: "Zwiększa szansę na sukces akcji reakcji o 5. Zwiększa szanse na sukces ataku podstawowego oraz zdolności typu „uderzenie” o 5.",
      combat: {
        effect: {
          kind: "stance",
          bonuses: [
            { kind: "chance", scope: { kind: "reaction" }, amount: 5 },
            { kind: "chance", scope: { kind: "basicAttack" }, amount: 5 },
            {
              kind: "chance",
              scope: { kind: "abilityType", type: "uderzenie" },
              amount: 5,
            },
          ],
        },
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "stan",
        "Czas rzucania": "1 Tura",
        Koszt: "brak",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:orez:ulepszony_stan_bitewny",
      kind: "ability",
      name: "Ulepszony Stan Bitewny",
      page: 256,
      text: "Zwiększa obrażenia ataku podstawowego bronią trzymaną dwuręcznie o 1d4-1. Kiedy jesteś w Stanie Bitewnym, trafienie krytyczne działa na „Heroiczny Cios”, a ataki podstawowe i „Heroiczne Ciosy” w zakresie równym lub mniejszym niż połowa wartości trafienia krytycznego (zaokrąglone w dół) zadają 200% obrażeń (zamiast 150%).",
      combat: {
        passive: [
          {
            kind: "damage",
            scope: { kind: "basicAttack", weapon: "twoHanded" },
            amount: "1d4-1",
          },
          {
            kind: "critMultiplier",
            scope: { kind: "basicAttack" },
            percent: 200,
            when: [
              { kind: "effectActive", entryId: "ability:orez:stan_bitewny" },
              {
                kind: "judged",
                note: "w zakresie równym lub mniejszym niż połowa wartości trafienia krytycznego (zaokrąglone w dół)",
              },
            ],
          },
          {
            kind: "reminder",
            note: "W Stanie Bitewnym trafienie krytyczne działa na „Heroiczny Cios”. „Heroiczne Ciosy” w zakresie do połowy wartości trafienia krytycznego (zaokrąglonej w dół) zadają 200% obrażeń (zamiast 150%).",
            when: [
              { kind: "effectActive", entryId: "ability:orez:stan_bitewny" },
            ],
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:orez:wykorzystanie_slabosci",
      kind: "ability",
      name: "Wykorzystanie Słabości",
      page: 256,
      text: "Zadajesz obrażenia zwiększone o 1/20 WS (1+1/20 WS w przypadku używania jednej broni dwuręcznej) przeciwko rannym celom.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:orez:zabojczy_cios",
      kind: "ability",
      name: "Zabójczy Cios",
      page: 256,
      text: "Ostateczny cios, który jest w stanie się przebić przez nawet najtwardszy pancerz. Twój kolejny atak podstawowy całkowicie pominie pancerz przeciwnika (zada obrażenia [[prawdziwe|keyword:prawdziwe]]) oraz zada podwójne obrażenia osłonom. Zadanie przeciwnikowi obrażeń za pomocą zdolności „Heroiczny Cios” zmniejsza koszt użycia następnego „Zabójczego Ciosu” o 1 punkt Gniewu.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "wzmocnienie ataku",
        Czas: "0,5 tury",
        Koszt: "8 Gniewu",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        castTime: {
          turns: 0.5,
        },
      },
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 8,
          },
        ],
      },
    },
    {
      id: "ability:orez:masywne_ciecie",
      kind: "ability",
      name: "Masywne Cięcie",
      page: 257,
      text: "Usuwa karę do szansy na trafienie oraz trafienie krytyczne „Rozpłatania”, oraz zmniejsza koszt użycia dla broni dwuręcznej do 3 Gniewu.",
      circle: 3,
      activation: "pasywna",
      puCost: 0,
      requirements: ["poziom 15, zdolność „Rozpłatanie”"],
      minLevel: 15,
      requirementRules: [
        [
          {
            kind: "level",
            min: 15,
          },
          {
            kind: "owns",
            entryIds: ["ability:furia:rozplatanie"],
          },
        ],
      ],
    },
    {
      id: "ability:orez:wir_ostrzy",
      kind: "ability",
      name: "Wir Ostrzy",
      page: 257,
      text: "Postać obraca się wraz ze swoją bronią, stając się śmiercionośnym wirem. Wir Ostrzy generuje 1 punkt Gniewu za każdego trafionego wroga (maksymalnie 3 na turę). Na początku każdej tury wykonujesz rzut na podtrzymanie (maksymalnie 2x), lecz jeśli go nie zdajesz, tracisz jedynie 0,5 tury. Zdolności można użyć raz na 5 tur.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "uderzenie, rozbłysk, podtrzymywane (2)",
        Obrażenia: "obrażenia broni+1/5 STR",
        "Czas rzucania": "1 tura",
        Koszt: "4 Gniewu (za każdą turę)",
        Szansa: "WS + MBB (wstęp i za każdą turę podtrzymania)",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "rage",
            amount: 4,
          },
        ],
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
        cooldown: {
          every: 5,
          unit: "turn",
        },
      },
    },
  ],
};

export default data;

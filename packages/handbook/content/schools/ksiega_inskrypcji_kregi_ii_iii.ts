import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_inskrypcji_kregi_ii_iii",
    kind: "abilitySchool",
    name: "Księga Inskrypcji — Kręgi II–III",
    page: 430,
    text: "",
    circleNotes: {
      "3": "Dostęp do zdolności z tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne po osiągnięciu poziomu 10-tego.",
    },
  },
  abilities: [
    {
      id: "ability:ksiega_inskrypcji:zwoj_zapisania_wiekszego_zaklecia",
      kind: "ability",
      name: "Zwój zapisania większego zaklęcia",
      page: 430,
      text: 'Umożliwia zapisanie na zwoju zdolności Kręgu II (typu Wzmocnienie, Pocisk, Natychmiastowe, Translokacja). Każdy może użyć zdolności za połowę jej kosztu energii. Sukces zdolności równy jest (Umiejętności Magicznych osoby używającej zwoju -10). Rzucenie zaklęcia ze zwoju zajmuje 0,5 tury + czas rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      circle: 2,
      activation: "aktywna",
      puCost: 2,
      requirements: ["Zwój zapisania pomniejszego zaklęcia"],
      combat: {
        pending: [
          {
            need: "scaledCost",
            note: "Zwój Kręgu II kosztuje połowę Energii zapisanego zaklęcia, czas użycia to jego czas +0,5 tury.",
          },
        ],
      },
      fields: {
        Składniki: "arkusz, 3x pył magiczny",
      },
      mechanicsCurated: {
        cost: [],
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: [
              "ability:ksiega_inskrypcji:zwoj_zapisania_pomniejszego_zaklecia",
            ],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_inskrypcji:zwoj_zapisania_ulepszenia",
      kind: "ability",
      name: "Zwój zapisania ulepszenia",
      page: 430,
      text: "Umożliwia naniesienie ulepszenia z Zaklinania na zwój. Jeśli ulepszenie powoduje wygenerowanie losowych statystyk, odkryją się one na zwoju. Przeniesienie ulepszenia ze zwoju na fragment ekwipunku zajmuje 30 minut i jest akcją pewną. Ulepszenie można przenieść jedynie na przedmiot zwykły lub magiczny.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Składniki: "arkusz, 2 pyłu magicznego",
      },
      mechanicsCurated: {
        cost: [],
        castTime: {
          minutes: 30,
        },
      },
    },
    {
      id: "ability:ksiega_inskrypcji:zwoj_oslony_magicznej",
      kind: "ability",
      name: "Zwój osłony magicznej",
      page: 430,
      text: "Po użyciu zwój zaczyna unosić się w pobliżu posiadacza, tworząc Osłonę. Zwój działa przez 10 tur lub do wyczerpania wartości [[osłony|keyword:oslona]]. Każdą osobę może chronić jednocześnie tylko 1 zwój osłony magicznej.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 10 },
          bonuses: [],
          noManualExit: true,
        },
        pending: [
          {
            need: "buff",
            note: "Osłona 2d6+3 wygasa po wyczerpaniu, maks. 1 zwój na osobę.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "Użycie Przedmiotu",
        "Wartość osłony": "2d6+3",
        "Czas rzucania": "1 tura",
        Składniki: "Arkusz, 2x pył magiczny",
      },
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_inskrypcji:zwoj_zapisania_najwyzszego_zaklecia",
      kind: "ability",
      name: "Zwój zapisania najwyższego zaklęcia",
      page: 430,
      text: 'Umożliwia zapisanie na zwoju zdolności Kręgu III (typu Wzmocnienie, Pocisk, Natychmiastowe, Translokacja). Każdy może użyć zdolności za połowę jej kosztu energii (nie mniej niż 1). Sukces zdolności równy jest (Umiejętności Magicznych osoby używającej zwoju – 20). Rzucenie zaklęcia ze zwoju zajmuje 1 turę + czas rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: ["zdolność „Zwój zapisania większego zaklęcia”"],
      combat: {
        pending: [
          {
            need: "scaledCost",
            note: "Zwój Kręgu III kosztuje połowę Energii zapisanego zaklęcia, min. 1; czas użycia to jego czas +1 tura.",
          },
        ],
      },
      fields: {
        Składniki: "arkusz, kryształ magiczny, 1 pył magiczny",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: [
              "ability:ksiega_inskrypcji:zwoj_zapisania_wiekszego_zaklecia",
            ],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_inskrypcji:zwoj_ochrony_lokacji",
      kind: "ability",
      name: "Zwój ochrony lokacji",
      page: 430,
      text: 'Zwój można zakląć dowolnym zaklęciem pierwszego kręgu, typu natychmiastowe lub pocisk. Zaklęty zwój ochrony lokacji można przyłożyć do płaskiej powierzchni i aktywować. Jest to pewna akcja typu "inne" zajmująca 2 tury. Po aktywacji zwój zamienia się w Aktywny zaklęty zwój.',
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Składniki: "Arkusz, 1x kryształ magiczny, 2x pył magiczny",
      },
      mechanicsCurated: {
        cost: [],
        castTime: {
          turns: 2,
        },
      },
    },
    {
      id: "ability:ksiega_inskrypcji:zwoj_teleportacji",
      kind: "ability",
      name: "Zwój teleportacji",
      page: 430,
      text: "Sporządzony zwój pozwala przeprowadzić uproszczoną wersję umiejętności otwierania portalu, poprawne aktywowanie zwoju wymaga Sztuki magicznej (1). Użycie trwa 60 sekund po których aktywuje się umiejętność „Portal” z Księgi Mocy Tajemnych maga. Aby aktywować portal drugiego lub wyższego stopnia, zwój musi zostać dodatkowo doładowany materiałami magicznymi, zgodnymi z opisem zaklęcia. Otwarty portal zawsze posiada 20 energii.",
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Składniki: "Arkusz, 3x pył magiczny",
      },
      mechanicsCurated: {
        cost: [],
        castTime: {
          minutes: 1,
        },
      },
    },
    {
      id: "ability:ksiega_inskrypcji:tajemnica_dalaranu",
      kind: "ability",
      name: "Tajemnica Dalaranu",
      page: 430,
      text: "",
      circle: 3,
      activation: "zadanie",
      puCost: 0,
      quest: {
        task: "Stwórz 10 Zwojów Teleportacji o zasięgu globalnym.",
        reward:
          "Możesz tworzyć zwoje teleportacji na zasadach zdolności „Wrota Międzywymiarowe” z Księgi Mocy Tajemnych maga. Portale otwarte za pomocą twoich zwojów teleportacji posiadają od teraz 30 energii.",
      },
      requirements: ["zdolność „Zwój teleportacji”, poziom >=20"],
      combat: {},
      minLevel: 20,
      refs: ["ability:ksiega_inskrypcji:zwoj_teleportacji"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_inskrypcji:zwoj_teleportacji"],
          },
          {
            kind: "level",
            min: 20,
          },
        ],
      ],
    },
  ],
};

export default data;

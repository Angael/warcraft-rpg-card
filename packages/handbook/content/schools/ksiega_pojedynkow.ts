import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_pojedynkow",
    kind: "abilitySchool",
    name: "Księga Pojedynków",
    page: 476,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_pojedynkow.avif",
        page: 476,
        width: 337,
        height: 351,
      },
    ],
    text: "",
  },
  abilities: [
    {
      id: "ability:ksiega_pojedynkow:natarcie",
      kind: "ability",
      name: "Natarcie",
      page: 476,
      text: "Zwadźca doskakuje do przodu, wykonując atak w jednego z przeciwników.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "uderzenie, translokacja",
        Obrażenia: "równe obrażeniom ataku podstawowego",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Zasięg: "2+1/20 AGY",
        Szansa: "WS + MBB",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 2,
          scale: {
            characteristic: "AGY",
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
      id: "ability:ksiega_pojedynkow:samodyscyplina",
      kind: "ability",
      name: "Samodyscyplina",
      page: 476,
      text: "Zwadźca koncentruje się na swojej sile przeżycia, aby odzyskać część sił witalnych.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        Leczenie: "1d4+1/20 STA",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii, 2 Gniewu",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "rage",
            amount: 2,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_pojedynkow:temperament",
      kind: "ability",
      name: "Temperament",
      page: 476,
      text: "Postać zyskuje dodatkowy zasób – Gniew. Zwadźca generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataku podstawowego. Maksymalna ilość Gniewu to 6. Poza walką Gniew zawsze wynosi 0.",
      circle: 1,
      activation: "pasywna",
      grants: [
        {
          kind: "pool",
          resource: "rage",
          formula: "6",
        },
      ],
    },
    {
      id: "ability:ksiega_pojedynkow:walecznosc",
      kind: "ability",
      name: "Waleczność",
      page: 476,
      text: "Zwadźca wykorzystuje swoją determinację, by wyprowadzić szybki atak we wroga.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "uderzenie",
        Obrażenia: "1d8+1/20 AGY",
        "Czas rzucania": "darmowy",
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
      id: "ability:ksiega_pojedynkow:walka_oburacz",
      kind: "ability",
      name: "Walka oburącz",
      page: 476,
      text: "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać atak podstawowy bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_pojedynkow:wytracenie_z_rownowagi",
      kind: "ability",
      name: "Wytrącenie z równowagi",
      page: 476,
      text: "Wzmacniasz twój kolejny atak podstawowy. Jeśli trafi cel (wykonano rzut na obrażenia), jego szansa na trafienie Łotra będzie obniżona o 10.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii, 1 Gniewu",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "rage",
            amount: 1,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_pojedynkow:bron_na_kazda_okazje",
      kind: "ability",
      name: "Broń na każdą okazję",
      page: 477,
      text: "Liczne przygody nauczyły Cię, że różne bronie są dobre na różne okazje. Waga każdej broni znajdującej się na twoim wyposażeniu jest przez ciebie odczuwana jako jedynie połowa wartości realnej. Wymiana broni staje się akcją darmową, którą wykonać możesz maksymalnie raz na turę.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: [
        "umiejętności podstawowe „Atletyka (3)”, „Kuglarstwo (3)”",
      ],
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:atletyka",
            rank: 3,
          },
          {
            kind: "skill",
            skillId: "skill:kuglarstwo",
            rank: 3,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_pojedynkow:cios_w_gardlo",
      kind: "ability",
      name: "Cios w gardło",
      page: 477,
      text: "Twój kolejny atak podstawowy wyciszy trafiony cel, a w przypadku trafienia krytycznego dodatkowo nałoży on efekt Ogłuszenie (0). Po sukcesie tej zdolności nie może być ona użyta na celu ponownie przez 4 tury.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku, Wyciszenie (1), Ogłuszenie (0)",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii/Gniewu",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_pojedynkow:ekspercka_walka_oburacz",
      kind: "ability",
      name: "Ekspercka Walka Oburącz",
      page: 477,
      text: "Kiedy postać korzystająca z dwóch broni jednoręcznych do walki wręcz ma wyprowadzić Kontratak, może dopłacić dodatkowo 1 Kondycji i Gniewu, by móc również wykonać atak podstawowy bronią trzymaną w drugiej ręce.\n\nTen dodatkowy atak jest objęty wszystkimi modyfikatorami standardowymi dla zdolności „Kontratak”. Efekt można aktywować nie częściej niż raz na turę.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["zdolności „Walka oburącz”, „Kontratak”"],
      requirementRules: [null],
    },
    {
      id: "ability:ksiega_pojedynkow:pozycja_bojowa",
      kind: "ability",
      name: "Pozycja Bojowa",
      page: 477,
      text: "Ataki podstawowe Łotra generują 1 punkt Gniewu więcej.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "stan",
        "Czas rzucania": "1 tura",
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
      id: "ability:ksiega_pojedynkow:pozycja_obronna",
      kind: "ability",
      name: "Pozycja Obronna",
      page: 477,
      text: "Otrzymujesz dodatkową akcję reakcji na turę.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "stan",
        "Czas rzucania": "1 tura",
        Koszt: "brak",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
      grants: [
        {
          kind: "derivedStat",
          stat: "reactions",
          amount: 1,
          when: { activeStance: "ability:ksiega_pojedynkow:pozycja_obronna" },
        },
      ],
    },
    {
      id: "ability:ksiega_pojedynkow:rytm_walki",
      kind: "ability",
      name: "Rytm Walki",
      grants: [
        {
          kind: "derivedStat",
          stat: "meleeHit",
          amount: 5,
          when: { active: "ability:ksiega_pojedynkow:rytm_walki" },
        },
        {
          kind: "derivedStat",
          stat: "criticalChance",
          amount: 3,
          when: { active: "ability:ksiega_pojedynkow:rytm_walki" },
        },
      ],
      page: 477,
      text: "Zwadźca wczuwa się w rytm walki, zdobywając na okres 3 tur [wliczając turę rzucania] bonusy: +5 szansy na trafienie ataku podstawowego, +3% szansy na trafienie krytyczne.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        "Czas trwania": "3 tury",
        Koszt: "4 Energii i 4 Gniewu",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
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
      id: "ability:ksiega_pojedynkow:w_slaby_punkt",
      kind: "ability",
      name: "W słaby punkt",
      page: 477,
      text: "Łotr wyprowadza atak, aby zaatakować punkt witalny. Uderzenie to może zadać obrażenia krytyczne, które liczą się dla niego jako 200%. Przy zadaniu obrażeń, generuje 1 punkt Gniewu, a 2 punkty przy trafieniu krytycznym.",
      circle: 2,
      activation: "aktywna",
      requirements: ["umiejętność podstawowa „Pierwsza pomoc & Medycyna (2)”"],
      fields: {
        Typ: "uderzenie",
        Obrażenia: "1d12 + 1/15 AGY",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Gniewu",
        Szansa: "WS + MBB + 5",
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:pierwsza_pomoc_medycyna",
            rank: 2,
          },
        ],
      ],
      mechanics: {
        cost: [
          {
            resource: "rage",
            amount: 3,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_pojedynkow:finta",
      kind: "ability",
      name: "Finta",
      page: 478,
      text: "Postać może wybrać, by nie wyprowadzać dodatkowego ataku z „Walki Oburącz” lub „Szybkiego Ataku”, by zyskać do początku kolejnej tury bonus +1 do Pancerza, zapewnić sobie Ochronę (10), jak również zwiększyć szansę na sukces ataków okazji i ataków ze zdolności „Kontratak” o +5.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["zdolność „Walka Oburącz” lub „Szybki Atak”"],
      requirementRules: [null],
    },
    {
      id: "ability:ksiega_pojedynkow:zamaszyste_uderzenie",
      kind: "ability",
      name: "Zamaszyste Uderzenie",
      page: 478,
      text: "Zwadźca wyprowadza szeroki cios w przeciwnika i 2 wybranych wrogów, którzy znajdują się w zwarciu zarówno z celem, jak i samym Łotrem. Wykonuje osobny rzut na trafienie dla każdego z celów.\n\nCel, który otrzyma obrażenia od tej zdolności, będzie doświadczał kary o wartości -15 do szansy na sukces ataków podstawowych i zdolności typu „uderzenie” wyprowadzanych w Zwadźcę.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "uderzenie",
        Obrażenia: "obrażenia ataku podstawowego",
        "Czas rzucania": "1 tura",
        Koszt: "3 Energii",
        Szansa: "WS + MBB + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
    },
  ],
};

export default data;

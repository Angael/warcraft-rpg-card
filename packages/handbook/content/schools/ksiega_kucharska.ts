import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_kucharska",
    kind: "abilitySchool",
    name: "Księga Kucharska",
    page: 432,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_kucharska.avif",
        page: 431,
        width: 529,
        height: 486,
      },
    ],
    text: "KRĄG I",
  },
  abilities: [
    {
      id: "ability:ksiega_kucharska:konserwacja",
      kind: "ability",
      name: "Konserwacja",
      page: 434,
      text: "Możesz poświęcić 30 minut by zakonserwować odpowiednie danie, które normalnie uległoby zepsuciu, by zachować jego świeżość bezterminowo.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Składniki: "1x przygotowane danie z typem „Konserwowanie”",
        Efekty:
          "Sprawiasz, że 1 wybrane danie o typie „Konserwowanie” staje się zdatne do spożycia bezterminowo.",
      },
      mechanicsCurated: {
        cost: [],
        castTime: {
          minutes: 30,
        },
      },
    },
    {
      id: "ability:ksiega_kucharska:podstawy_kuchni",
      kind: "ability",
      name: "Podstawy Kuchni",
      page: 432,
      text: "Umożliwia korzystanie z przepisów z tabeli Przepisów Podstawowych.",
      combat: {},
      circle: 1,
      activation: "pasywna",
      puCost: 1,
    },
  ],
};

export default data;

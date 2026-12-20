import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_zaklinania",
    kind: "abilitySchool",
    name: "Księga Zaklinania",
    page: 457,
    text: "- Zaklęcie przedmiotu wymaga 0,5 godziny pracy. Szansa na sukces tej akcji jest pewna.\n- Zaklęcie danego kręgu powoduje, że przedmiot zaczyna liczyć się jako przedmiot konkretnej rzadkości\n\n(o ile nie posiada większej): Kręgu I – przedmiot magiczny, Kręgu II – artefakt, Kręgu III – relikt.\n- Niektóre zaklęcia ograniczone są do konkretnego rodzaju przedmiotu, wskazanego w nazwie. Jeśli w\n\nnazwie Zaklęcia nie pojawia się nazwa konkretnego ekwipunku, można użyć go na dowolnym elemencie ekwipunku.\n- Jeden element ekwipunku może dzierżyć na sobie tylko 1 rodzaj wzmocnienia z „Księgi Zaklinania” oraz jego ulepszenia w kolejnych kręgach (bonusy wówczas kumulują się). Rzucenie innego rodzaju zaklęcia na ten sam fragment ekwipunku powoduje zniszczenie poprzedniego wzmocnienia bez rekompensaty składników potrzebnych do jego rzucenia. Wyjątkiem są Nad-zaklęcia, które nie powodują usunięcia poprzedniego wzmocnienia.\n- Kiedy zaklęcie ma zwiększyć statystykę, nie może zwiększyć WS czy BS (chyba, że w opisie zaznaczono inaczej).\n- Jeśli zaklęcie zwiększa losową statystykę, wykonujesz rzut 1d9 (z WS i BS, gdzie 1 to WS a 9 to CHA; według kolejności na karcie postaci) lub 1d7 (bez WS i BS, gdzie 1 to STR a 7 to CHA).",
    circleNotes: {
      "3": "Dostęp do zdolności z tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne po osiągnięciu poziomu 15-tego.",
    },
    pageEnd: 458,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_zaklinania.avif",
        page: 457,
        width: 464,
        height: 486,
      },
    ],
  },
  abilities: [
    {
      id: "ability:ksiega_zaklinania:magia_plynaca_przez_palce",
      kind: "ability",
      name: "Magia płynąca przez palce",
      page: 457,
      text: "Zaklinacz ma do czynienia z wieloma komponentami oraz magią z przeróżnych źródeł o zmiennej mocy. Samo nauczenie się korzystania z takich zasobów sprawia, że umysł i umiejętności manipulacji magią Zaklinacza rosną wraz z doświadczeniem w swoim fachu.",
      activation: "zadanie",
      circle: 1,
      requirements: ["umiejętność podstawowa: „Mistycyzm (2)”"],
      combat: {},
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:mistycyzm",
            rank: 2,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_zaklinania:zaklinacz_adept",
      kind: "ability",
      name: "Zaklinacz: Adept",
      page: 457,
      text: "",
      activation: "zadanie",
      circle: 1,
      quest: {
        task: "Wydaj 3 PU na zdolności z księgi Zaklinania.",
        reward: "+2 Maksymalnej Energii",
      },
      combat: {},
      grants: [{ kind: "resourceMax", resource: "energy", amount: 2 }],
    },
    {
      id: "ability:ksiega_zaklinania:zaklinacz_ekspert",
      kind: "ability",
      name: "Zaklinacz: Ekspert",
      page: 457,
      text: "",
      activation: "zadanie",
      circle: 1,
      quest: {
        task: "Wydaj 5 PU na zdolności z księgi Zaklinania.",
        reward: "+5 do szansy na „Koncentrację”, +5 do szansy na „Mistycyzm”",
      },
      combat: {},
      grants: [
        { kind: "skillChance", skillId: "skill:koncentracja", amount: 5 },
        { kind: "skillChance", skillId: "skill:mistycyzm", amount: 5 },
      ],
    },
    {
      id: "ability:ksiega_zaklinania:zaklinacz_mistrz",
      kind: "ability",
      name: "Zaklinacz: Mistrz",
      page: 457,
      text: "",
      activation: "zadanie",
      circle: 1,
      quest: {
        task: "Wydaj 8 PU na zdolności z księgi Zaklinania.",
        reward: "Wybierz jedno: +5 INT lub +5 SPT",
      },
      combat: {},
      grants: [
        {
          kind: "choice",
          id: "cecha",
          options: [
            {
              id: "int",
              grants: [{ kind: "characteristic", stat: "INT", amount: 5 }],
            },
            {
              id: "spt",
              grants: [{ kind: "characteristic", stat: "SPT", amount: 5 }],
            },
          ],
        },
      ],
    },
    {
      id: "ability:ksiega_zaklinania:zaklinacz_legenda",
      kind: "ability",
      name: "Zaklinacz: Legenda",
      page: 457,
      text: "",
      activation: "zadanie",
      circle: 1,
      requirements: ["Poziom 15"],
      minLevel: 15,
      quest: {
        task: "Wydaj 10 PU na zdolności z księgi Zaklinania.",
        reward:
          "Przy rzucie na „Mistycyzm” rzucasz dwukrotnie i wybierasz lepszy wynik. +1 Odporności na Magię",
      },
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przy rzucie na Mistycyzm rzucasz dwukrotnie i wybierasz lepszy wynik.",
          },
        ],
        pending: [{ need: "passive", note: "+1 Odporności na Magię." }],
      },
      requirementRules: [
        [
          {
            kind: "level",
            min: 15,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_zaklinania:odczarowanie",
      kind: "ability",
      name: "Odczarowanie",
      page: 458,
      text: "Umożliwia niszczenie przedmiotów przenikniętych Energią magiczną. W wyniku odczarowania powstaje: z Przedmiotu magicznego – 1d4 Magicznego Pyłu; z Artefaktu – 1d4 Magicznych Kryształów; z Relikwii – 1 Serce Magii, 1d4 Magicznych Kryształów. Odczarowanie 1 przedmiotu zajmuje 0,5 godziny.",
      combat: {},
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:ksiega_zaklinania:istota_wszechrzeczy",
      kind: "ability",
      name: "Istota Wszechrzeczy",
      page: 459,
      text: "",
      activation: "zadanie",
      circle: 3,
      puCost: 2,
      quest: {
        task: "zniszcz artefakt i posiądź Serce Magii",
        reward:
          "możesz wybierać, jaką statystykę nadadzą przedmiotowi twoje zaklęcia Zaklinania, które zapewniają bonus do losowej statystyki. Otrzymujesz dodatkowo na stałe +3 SPT lub +3 INT.",
      },
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przy zaklinaniu możesz wybrać statystykę zamiast ją losować.",
          },
        ],
      },
      grants: [
        {
          kind: "choice",
          id: "cecha",
          options: [
            {
              id: "spt",
              grants: [{ kind: "characteristic", stat: "SPT", amount: 3 }],
            },
            {
              id: "int",
              grants: [{ kind: "characteristic", stat: "INT", amount: 3 }],
            },
          ],
        },
      ],
    },
    {
      id: "ability:ksiega_zaklinania:mistrzostwo_magicznego_fachu",
      kind: "ability",
      name: "Mistrzostwo magicznego fachu",
      page: 459,
      text: "",
      activation: "zadanie",
      circle: 3,
      puCost: 1,
      quest: {
        task: "Zaklnij 5 przedmiotów oraz odczaruj 5 przedmiotów.",
        reward:
          "Twoje eksperckie, magiczne ręce umieją efektywniej wykorzystać zasoby. Masz szansę na zużycie 1 Magicznego Pyłu/Magicznego kryształu mniej przy zaklinaniu, oraz na otrzymanie 1 więcej przy odczarowywaniu. Szansa wynosi INT+10 %.",
      },
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Masz INT+10% szansy na zużycie o 1 Pył Magiczny lub Kryształ Magiczny mniej przy zaklinaniu lub uzyskanie o 1 więcej przy odczarowywaniu.",
          },
        ],
      },
    },
  ],
};

export default data;

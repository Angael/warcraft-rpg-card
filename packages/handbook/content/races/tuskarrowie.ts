import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:tuskarrowie",
    kind: "race",
    name: "Tuskarrowie",
    page: 34,
    images: [
      {
        src: "/wiki/images/race/tuskarrowie.avif",
        page: 34,
        width: 592,
        height: 682,
      },
    ],
    text: "### Lud Morza\n\nW swoim ojczystym języku znani jako Kalu’ak, Tuskarrowie są rasą pokojowo nastawionych humanoidów. Ich rodzime ziemie mieszczą się na południowych brzegach Northrendu, jednak Tuskarrscy podróżnicy przeprawili się przez niemal wszystkie morza Azeroth.\n\n### Mistrzowie Łowów\n\nNa oceanach nie ma zwierzyny, której Tuskarr nie jest w stanie upolować. Walenie, kałamarnice, a nawet tajemnicze Lewiatany – nic nie jest poza ich zasięgiem.\n\n### Plemiona, Kły i Latawce\n\nSpołeczność Tuskarrów dzieli się na plemiona. Mężowie tego ludu okazują przynależność do konkretnego z nich poprzez znaki wyryte na swoich majestatycznych kłach. Ci mieszkańcy północy wytworzyli swój własny system wierzeń i magii, który łączy w sobie elementy nauk Szamańskich z kultem Duchów i Bóstw Natury. W kontakcie z siłami przyrody zdają się im pomagać unikalne latawce, które oznaczone mistycznymi malowidłami, powiewają nad przybrzeżnymi wioskami.",
    fields: {
      Rozmiar: "średni [1,6-2,0 m]",
      Języki: "wspólny, tuskarr",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+3 SPT, +5 STA, -3 AGY",
      Otrzymuje: "„Pływanie (1)” oraz „Żegluga & Nawigacja (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: 5,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: -3,
      },
      {
        kind: "skillRank",
        skillId: "skill:plywanie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:zegluga_nawigacja",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:tuskarrowie:przetrwanie_w_chlodzie",
      },
      {
        kind: "ability",
        abilityId: "ability:tuskarrowie:lowy_w_sniezycy",
      },
      {
        kind: "ability",
        abilityId: "ability:tuskarrowie:znamienici_wielorybnicy",
      },
    ],
  },
  abilities: [
    {
      id: "ability:tuskarrowie:przetrwanie_w_chlodzie",
      kind: "ability",
      name: "Przetrwanie w Chłodzie",
      page: 34,
      text: "co piąty poziom otrzymuje 2 żywotności (STA) [poziomy: 5, 10, 15, 20, 25].",
      combat: {},
      grants: [
        {
          kind: "characteristic",
          stat: "STA",
          amount: 2,
          when: {
            level: 5,
          },
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 2,
          when: {
            level: 10,
          },
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 2,
          when: {
            level: 15,
          },
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 2,
          when: {
            level: 20,
          },
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 2,
          when: {
            level: 25,
          },
        },
      ],
    },
    {
      id: "ability:tuskarrowie:lowy_w_sniezycy",
      kind: "ability",
      name: "Łowy w Śnieżycy",
      page: 34,
      text: "jeśli wróg znajduje się w odległości do 4 j., szansa na trafienie strzałem podstawowym lub rzucenie w niego zaklęcia (poza obszarowymi) zwiększa się o 5, jak również ich obrażenia rosną o 1.",
      combat: {
        passive: [
          {
            kind: "chance",
            scope: { kind: "basicShot" },
            amount: 5,
            when: [{ kind: "judged", note: "Wróg w odległości do 4 j." }],
          },
          {
            kind: "damage",
            scope: { kind: "basicShot" },
            amount: 1,
            when: [{ kind: "judged", note: "Wróg w odległości do 4 j." }],
          },
          {
            kind: "chance",
            scope: { kind: "abilities" },
            amount: 5,
            when: [
              {
                kind: "judged",
                note: "Zaklęcie nieobszarowe przeciwko wrogowi w odległości do 4 j.",
              },
            ],
          },
          {
            kind: "damage",
            scope: { kind: "abilities" },
            amount: 1,
            when: [
              {
                kind: "judged",
                note: "Zaklęcie nieobszarowe przeciwko wrogowi w odległości do 4 j.",
              },
            ],
          },
        ],
      },
    },
    {
      id: "ability:tuskarrowie:znamienici_wielorybnicy",
      kind: "ability",
      name: "Znamienici Wielorybnicy",
      page: 34,
      text: "pierwszy atak podstawowy w turze zadaje obrażenia zwiększone o 2, jeśli jest wymierzony w cel duży lub większy.",
      combat: {
        passive: [
          {
            kind: "damage",
            scope: { kind: "basicAttack" },
            amount: 2,
            when: [
              {
                kind: "judged",
                note: "Pierwszy atak podstawowy w turze, przeciwko celowi dużemu lub większemu.",
              },
            ],
          },
        ],
      },
    },
  ],
  origins: [],
};

export default data;

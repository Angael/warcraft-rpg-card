import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:tortollanie",
    kind: "race",
    name: "Tortollanie",
    page: 35,
    images: [
      {
        src: "/wiki/images/race/tortollanie.avif",
        page: 35,
        width: 552,
        height: 723,
      },
    ],
    text: "### Geneza\n\nTortollanie to rasa żółwiowych istot, które rozwinęły się w przepełnionych pierwotną mocą wodach Zandalaru. Część ich populacji pozostała na wyspie, wchodząc w dobre relację z trollami. Inni udali się wodami we wszystkie strony świata. Niektórzy dotarli do wybrzeży Kul Tiras, a nawet do Krateru Ungoro, gdzie również wytworzyli swoje społeczności. Tortollanie są rasą długowieczną, bez użycia magii osiągają wiek nawet 700 lat. Żyjąc, pragną uczynić świat lepszym poprzez przekazywanie opowieści i historii, a także promując wśród innych ras ideę edukacji najmłodszych.\n\n### Zwoje Wiedzy i Mocy\n\nStarożytni Tortollanie są w ciągłej pogoni za nową wiedzą. Podróżują po świecie, spisują historie na swoich zwojach i zdobywają magiczne artefakty. W dziedzinie Inskrypcji osiągnęli najwyższy poziom – ich dzieła są porównywalne z wytworami najwybitniejszych magów Azeroth.",
    fields: {
      Rozmiar: "średni [1,6-2,0 m]",
      Języki: "wspólny, tortollański, zandali, ludzki lub taur-ahe",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+5 STA, +3 SPT, -3 AGY",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STA",
        amount: 5,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: -3,
      },
      {
        kind: "ability",
        abilityId: "ability:tortollanie:pancerna_skorupa",
      },
      {
        kind: "ability",
        abilityId: "ability:tortollanie:mistrzowie_zwojow",
      },
      {
        kind: "ability",
        abilityId: "ability:tortollanie:zolw_dotarl_do_wody",
      },
    ],
  },
  abilities: [
    {
      id: "ability:tortollanie:pancerna_skorupa",
      kind: "ability",
      name: "Pancerna Skorupa",
      page: 35,
      text: "otrzymanie obrażeń (z rąk wroga) daje ładunek „Utwardzenia”. Po zebraniu 6 ładunków, możesz je zużyć, by zwiększyć swój [[Pancerz|keyword:pancerz]] o 1 do początku swojej następnej tury. Ładunki resetują się po 10-minutowym okresie bez walki.",
      combat: {
        counters: [{ id: "utwardzenie", name: "Utwardzenie" }],
        triggers: [
          {
            on: "damageTaken",
            when: [
              {
                kind: "judged",
                note: "Zyskaj 1 ładunek Utwardzenia, jeśli obrażenia zadał wróg.",
              },
            ],
            gain: [{ pool: { counter: "utwardzenie" }, amount: 1 }],
          },
          {
            on: "manual",
            label: "Zużyj 6 Utwardzenia",
            when: [
              {
                kind: "poolAtLeast",
                pool: { counter: "utwardzenie" },
                amount: 6,
              },
            ],
            gain: [{ pool: { counter: "utwardzenie" }, amount: -6 }],
            startsEffect: true,
          },
        ],
        effect: {
          kind: "buff",
          bonuses: [{ kind: "stat", grant: { kind: "armor", amount: 1 } }],
          noManualExit: true,
          triggers: [{ on: "turnStart", endsEffect: true }],
        },
        passive: [
          {
            kind: "reminder",
            note: "Ładunki Utwardzenia zerują się po 10 minutach bez walki.",
          },
        ],
      },
    },
    {
      id: "ability:tortollanie:mistrzowie_zwojow",
      kind: "ability",
      name: "Mistrzowie zwojów",
      page: 35,
      text: "Tortollanin zyskuje dostęp do unikatowej Księgi Inskrypcji. Może wybrać za darmo 2 zwoje 1 Kręgu.",
      combat: {
        pending: [
          { need: "passive", note: "Wybór 2 darmowych zwojów Kręgu I." },
        ],
      },
      grants: [
        {
          kind: "schoolAccess",
          schoolId: "abilitySchool:ksiega_inskrypcji_krag_i",
        },
        {
          kind: "schoolAccess",
          schoolId: "abilitySchool:ksiega_inskrypcji_kregi_ii_iii",
        },
      ],
    },
    {
      id: "ability:tortollanie:zolw_dotarl_do_wody",
      kind: "ability",
      name: "Żółw dotarł do wody!",
      page: 35,
      text: "Tortollanie mogą oddychać pod wodą. Czują się w niej jak w domu. Otrzymują umiejętność „Pływanie (2)”.",
      combat: {},
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:plywanie",
          rank: 2,
        },
      ],
    },
  ],
  origins: [],
};

export default data;

import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:mogu",
    kind: "race",
    name: "Mogu",
    page: 39,
    images: [
      {
        src: "/wiki/images/race/mogu.avif",
        page: 39,
        width: 602,
        height: 632,
      },
    ],
    text: "### Wojownicy i Władcy\n\nLud Mogu pochodzi od kamiennych konstruktów stworzonych przez Tytanów, by strzec Azeroth przed zagrożeniami. Z biegiem tysiącleci kamienne ciała przemieniły się w mięso i kości, nieśmiertelność minęła, a pamięć o stwórcach przepadła. W Mogu pozostała jednak potrzeba do walki – stali się ludem wojowników, którzy walczyli z początku między sobą, a potem, po zjednoczeniu przez Króla Grzmotu, ruszyli do podboju Świata. Z początku Mogu przejęli większą część południa planety, jednak z biegiem stuleci ich Imperium podupadało, aż w końcu musieli zadowolić się stałą domeną w środkowej część Pandarii.\n\n### Mistrzowie Niewolników\n\nGospodarka Mogu opierała się na zniewalaniu podbitych ludów. Za pomocą tysięcy niewolników, inżynierowie Mogu stworzyli wielkie konstrukcje: mury, pałace, fortece. Ich rozmach równał się z włościami Nocnych Elfów czy Krasnoludów. Ostatecznie jednak, ich niewielkie już Imperium upadło niemal całkowicie pod naporem buntów tychże niewolników.",
    fields: {
      Rozmiar: "duży [2,9-3,5 m]",
      Języki: "wspólny, mogu, zandali",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+2 STR, +2 INT, +3 STA, -2 AGY",
      Otrzymuje: "„Mistycyzm (1)” i „Atletyka (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STR",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: -2,
      },
      {
        kind: "skillRank",
        skillId: "skill:mistycyzm",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:atletyka",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:mogu:dziedzictwo_tytanow",
      },
      {
        kind: "ability",
        abilityId: "ability:mogu:potega_krola_grzmotu",
      },
    ],
  },
  abilities: [
    {
      id: "ability:mogu:dziedzictwo_tytanow",
      kind: "ability",
      name: "Dziedzictwo Tytanów",
      page: 39,
      text: "za każdy przedmiot magiczny, z którego w danej chwili korzysta Mogu, jego Duch (SPT) wzrasta o 1. Dodatkowo, otrzymuje bonus o wartości 1 Odporności na Magię, jeśli cały jego ekwipunek składa się z przedmiotów magicznych.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "+1 SPT za każdy używany przedmiot magiczny oraz +1 Odporności na Magię, jeśli cały ekwipunek jest magiczny.",
          },
        ],
      },
    },
    {
      id: "ability:mogu:potega_krola_grzmotu",
      kind: "ability",
      name: "Potęga Króla Grzmotu",
      page: 39,
      text: "za każdym razem, kiedy zadajesz wrogowi obrażenia [nie obrażenia w czasie], zyskujesz 1 ładunek „Grzmotu”. Po zebraniu 5 ładunków, możesz przywrócić sobie 1d4 Energii i sprawić, by kolejny trafiony atak podstawowy, strzał podstawowy lub pocisk użyty w tej turze zadały obrażenia zwiększone o 1/15 SPT. Ładunki resetują się każdego dnia.",
      combat: {
        counters: [{ id: "grzmot", name: "Grzmot", resetOn: "dayStart" }],
        triggers: [
          {
            on: "hit",
            gain: [{ pool: { counter: "grzmot" }, amount: 1 }],
            when: [
              {
                kind: "judged",
                note: "Zyskaj 1 ładunek Grzmotu za obrażenia zadane wrogowi, z wyłączeniem obrażeń w czasie.",
              },
            ],
          },
        ],
        effect: {
          kind: "buff",
          duration: { turns: 1 },
          bonuses: [
            {
              kind: "damage",
              scope: { kind: "basicAttack" },
              amount: "1/15 SPT",
            },
            {
              kind: "damage",
              scope: { kind: "basicShot" },
              amount: "1/15 SPT",
            },
            {
              kind: "damage",
              scope: { kind: "abilityType", type: "pocisk" },
              amount: "1/15 SPT",
            },
          ],
          noManualExit: true,
          triggers: [
            { on: "hit", scope: { kind: "basicAttack" }, endsEffect: true },
            { on: "hit", scope: { kind: "basicShot" }, endsEffect: true },
            {
              on: "hit",
              scope: { kind: "abilityType", type: "pocisk" },
              endsEffect: true,
            },
          ],
        },
        pending: [
          {
            need: "counter",
            note: "Użycie wymaga zebrania 5 ładunków Grzmotu.",
          },
          { need: "trigger", note: "Przy użyciu odzyskujesz 1d4 Energii." },
        ],
      },
    },
  ],
  origins: [],
};

export default data;

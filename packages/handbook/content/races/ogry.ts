import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:ogry",
    kind: "race",
    name: "Ogry",
    page: 30,
    images: [
      {
        src: "/wiki/images/origin/ogry_ogry_wojownicy.avif",
        page: 30,
        width: 600,
        height: 548,
      },
    ],
    text: "### Imperium Gorian\n\nOgry pochodzą ze świata o nazwie Draenor. Jeśli wierzyć starożytnym legendom Orków, Ogry stworzyły tam kiedyś podobno działające sprawnie Imperium. Państwo miało mieć zapędy ekspansywne i parać się handlem i wyzyskiem niewolników. Nawet jeśli owo straszliwe państwo kiedyś istniało, na szczęście przepadło w odmętach historii.\n\n### Przybycie na Azeroth\n\nPrymitywne Ogry zostały podporządkowane przez powstającą Orkową Hordę. Plugawa armia wyruszyła przez Mroczny Portal i zaatakowała Azeroth. Orkowie przegrali wojnę, a Ogry rozeszły się po odludnych miejscach. Obecnie Ogry można spotkać w niemal każdym zakątku Draenoru i Azeroth. Niektóre klany na powrót dołączyły w szeregi Hordy.",
    fields: {
      Rozmiar: "duży [2,5-4,0 m]",
      Języki: "wspólny, ogrzy, orczy lub gobliński",
      Przynależność: "Horda lub Neutralne",
      "Cechy rasowe": "+2 STR, +2 STA, -2 AGY",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STR",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: -2,
      },
      {
        kind: "ability",
        abilityId: "ability:ogry:maczuga_od_kolyski",
      },
    ],
  },
  abilities: [
    {
      id: "ability:ogry:maczuga_od_kolyski",
      kind: "ability",
      name: "Maczuga od kołyski",
      page: 30,
      text: "rozpoczyna z umiejętnością zaawansowaną „Mistrzostwo Broni Białej (1)”. Jeśli już posiadasz [z klasy], zamiast tego „MBB (2)”. Jeśli również posiadasz, zyskujesz umiejętność „MBB (3)”.",
      combat: {},
      grants: [
        {
          kind: "skillRankIncrease",
          skillId: "skill:mistrzostwo_broni_bialej",
          levels: 1,
        },
      ],
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:ogry:ogrzy_magowie",
        kind: "origin",
        name: "Ogrzy Magowie",
        page: 30,
        images: [
          {
            src: "/wiki/images/origin/ogry_ogrzy_magowie.avif",
            page: 30,
            width: 606,
            height: 494,
          },
        ],
        text: "Nieliczne Ogry rodzą się z dodatkową głową. Są one inteligentniejsze od swoich pobratymców i posiadają predyspozycje do użytkowania magii. Często zajmują funkcje liderów Ogrzych społeczności lub ich doradców. Ich koordynacja ruchowa jednak jest ograniczona, gdyż obie głowy mają osobne osobowości i różne pomysły.\n\n- +1 Odporności na Magię",
        fields: {
          "Cechy rasowe": "+3 INT, +3 STA, -3 AGY",
          Otrzymuje: "„Koncentracja (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "INT",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "STA",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "AGY",
            amount: -3,
          },
          {
            kind: "skillRank",
            skillId: "skill:koncentracja",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:ogry_ogrzy_magowie:glowa_do_magii",
          },
        ],
      },
      abilities: [
        {
          id: "ability:ogry_ogrzy_magowie:glowa_do_magii",
          kind: "ability",
          name: "Głowa do Magii",
          page: 30,
          text: "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz [z klasy], zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
          combat: {},
          grants: [
            {
              kind: "skillRankIncrease",
              skillId: "skill:sztuka_magiczna",
              levels: 1,
            },
          ],
        },
      ],
    },
    {
      origin: {
        id: "origin:ogry:mok_nathal",
        kind: "origin",
        name: "Mok’nathal",
        page: 30,
        images: [
          {
            src: "/wiki/images/origin/ogry_mok_nathal.avif",
            page: 30,
            width: 568,
            height: 600,
          },
        ],
        text: "Mok’nathal to klan pół-ogrów, pół-orków. Członkowie klanu są potężni jak Ogry, lecz posiadają inteligencję Orka. PółOgry są rzadkością na Azeroth, większość z nich żyje w Draenorze. Bycie Mok’nathal to nie tylko pochodzenie, to filozofia życia opierająca się na dumie i wytrwałości.",
        fields: {
          "Cechy rasowe": "+3 AGY",
          Otrzymuje: "„Ukrycie (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "AGY",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:ukrycie",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:ogry_mok_nathal:szal_bitewny",
          },
        ],
      },
      abilities: [
        {
          id: "ability:ogry_mok_nathal:szal_bitewny",
          kind: "ability",
          name: "Szał bitewny",
          page: 30,
          text: "otrzymanie obrażeń zwiększa szansę na trafienie krytyczne do końca twojej najbliższej tury o 5% (może się kumulować do 3 ładunków).",
          combat: {
            counters: [
              { id: "szal", name: "Szał bitewny", max: 3, resetOn: "fightEnd" },
            ],
            triggers: [
              {
                on: "damageTaken",
                gain: [{ pool: { counter: "szal" }, amount: 1 }],
              },
              {
                on: "turnEnd",
                gain: [{ pool: { counter: "szal" }, amount: -3 }],
              },
            ],
            passive: [
              {
                kind: "critRange",
                scope: { kind: "all" },
                amount: 5,
                when: [
                  { kind: "poolAtLeast", pool: { counter: "szal" }, amount: 1 },
                ],
              },
              {
                kind: "critRange",
                scope: { kind: "all" },
                amount: 5,
                when: [
                  { kind: "poolAtLeast", pool: { counter: "szal" }, amount: 2 },
                ],
              },
              {
                kind: "critRange",
                scope: { kind: "all" },
                amount: 5,
                when: [
                  { kind: "poolAtLeast", pool: { counter: "szal" }, amount: 3 },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:ogry:ogry_wojownicy",
        kind: "origin",
        name: "Ogry Wojownicy",
        page: 30,
        images: [
          {
            src: "/wiki/images/origin/ogry_ogry_wojownicy.avif",
            page: 30,
            width: 600,
            height: 548,
          },
        ],
        text: "Ogry to prawdopodobnie jedna z najsilniejszych ras. Ogry są silne… bardzo silne. W czasach wojen bywały stosowane jako żywe machiny oblężnicze – przedzierały się przez formacje wrogów i prowizoryczne fortyfikacje. Ci, którzy decydują się stanąć z Ogrem do walki twarzą w twarz, prawdopodobnie nie są od Ogra dużo mądrzejsi.",
        fields: {
          "Cechy rasowe": "+3 STR, +3 STA, -3 INT",
          Otrzymuje: "„Wytrzymałość (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STR",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "STA",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "INT",
            amount: -3,
          },
          {
            kind: "skillRank",
            skillId: "skill:wytrzymalosc",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:ogry_ogry_wojownicy:chodzace_miesnie",
          },
          {
            kind: "ability",
            abilityId: "ability:ogry_ogry_wojownicy:potezne_grzmotniecie",
          },
        ],
      },
      abilities: [
        {
          id: "ability:ogry_ogry_wojownicy:chodzace_miesnie",
          kind: "ability",
          name: "Chodzące Mięśnie",
          page: 30,
          text: "co piąty poziom otrzymujesz 2 punkty Siły (STR)[poziomy: 5, 10, 15, 20, 25].",
          combat: {},
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
              when: {
                level: 5,
              },
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
              when: {
                level: 10,
              },
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
              when: {
                level: 15,
              },
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
              when: {
                level: 20,
              },
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
              when: {
                level: 25,
              },
            },
          ],
        },
        {
          id: "ability:ogry_ogry_wojownicy:potezne_grzmotniecie",
          kind: "ability",
          name: "Potężne Grzmotnięcie",
          page: 30,
          text: "raz na 4 tury masz możliwość wzmocnić swój kolejny atak podstawowy w tej turze. Jeśli trafi cel, zada mu dodatkowo 1d4 obrażeń i odrzuci cel o 1d4 j. do tyłu [o ile jest duży lub mniejszy]. Jest to darmowa, pewna akcja „Inne” .",
          combat: {
            effect: {
              kind: "buff",
              duration: {
                turns: 1,
              },
              bonuses: [
                {
                  kind: "damage",
                  scope: {
                    kind: "basicAttack",
                  },
                  amount: "1d4",
                },
                {
                  kind: "reminder",
                  note: "Jeśli następny atak podstawowy trafi, odrzuć cel duży lub mniejszy o 1d4 j.",
                },
              ],
              consumedBy: {
                kind: "basicAttack",
              },
              noManualExit: true,
            },
          },
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Szansa: "pewne",
            Odnowienie: "raz na 4 tury",
          },
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
      ],
    },
  ],
};

export default data;

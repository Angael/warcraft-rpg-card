import type { ClassFile } from "../../src/content.ts";

const data: ClassFile = {
  class: {
    id: "class:majster",
    kind: "class",
    name: "Majster",
    page: 56,
    images: [
      {
        src: "/wiki/images/class/majster.avif",
        page: 56,
        width: 598,
        height: 472,
      },
    ],
    emblem: {
      src: "/wiki/images/classEmblem/majster.avif",
      page: 384,
      width: 280,
      height: 311,
    },
    text: "Ekwipunek początkowy:\n- Młot dwuręczny lub broń palna dwuręczna + 30 pocisków wraz z prochem\n- Skórzana Kurtka [skóra, tułów]\n- 8 j. Żótego Prochu\n- Części o wartości 50 srebra\n- prowiant na 4 dni\n\nZdolności:\n- „Zawodowy Inżynier” (pasywna)\n- „Złom” (pasywna/aktywna)\n- „Genialny Strzał” (aktywna) lub „Cios Techniczny” (aktywna)\n\nUmiejętności podstawowe: [[Majsterkowanie|skill:majsterkowanie]] (1 i 2), [[Wiedza o Świecie|skill:wiedza_o_swiecie]] (1), + 3 PU na wybrane umiejętności podstawowe\n\nUmiejętności bitewne:\n\n[[Wytrzymałość|skill:wytrzymalosc]] (1), [[Koncentracja|skill:koncentracja]] (1)\n\nUmiejętności zaawansowane: [[Mistrzostwo Broni Białej|skill:mistrzostwo_broni_bialej]] (1), [[Mistrzostwo Broni Strzeleckiej|skill:mistrzostwo_broni_strzeleckiej]] (1)",
    fields: {
      "Dostępny typ pancerza": "tkanina, skóra",
      Cechy: "+3 AGY, +3 INT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: 3,
      },
      {
        kind: "skillRank",
        skillId: "skill:majsterkowanie",
        rank: 2,
      },
      {
        kind: "skillRank",
        skillId: "skill:wiedza_o_swiecie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wytrzymalosc",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:koncentracja",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:mistrzostwo_broni_bialej",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:mistrzostwo_broni_strzeleckiej",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:inzynieria_ogolna:zawodowy_inzynier",
      },
      {
        kind: "ability",
        abilityId: "ability:inzynieria_ogolna:zlom",
      },
      {
        kind: "choice",
        id: "starter_ability",
        options: [
          {
            id: "genialny_strzal",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:rozbiorka:genialny_strzal",
              },
            ],
          },
          {
            id: "cios_techniczny",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:fortyfikacja:cios_techniczny",
              },
            ],
          },
        ],
      },
      {
        kind: "points",
        pool: "freeBasicPu",
        amount: 3,
      },
    ],
  },
  talentTiers: [
    {
      tier: {
        id: "talentTier:majster:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 398,
        text: "",
        classId: "class:majster",
        level: 5,
      },
      talents: [
        {
          id: "talent:majster:5:fachowiec",
          kind: "talent",
          name: "Fachowiec",
          page: 398,
          text: "postać zyskuje dodatkowo 2 PU do wydania w ramach Księgi Inżynierii, jak również 2 PU do wydania na [[umiejętności podstawowe|rule:umiejetnosci:basic]].",
          combat: {},
          classId: "class:majster",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "points",
              pool: "freeBasicPu",
              amount: 2,
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:inzynieria_ogolna"],
            },
          ],
        },
        {
          id: "talent:majster:5:milosnik_ruchu_i_zasobow_zuzywalnych",
          kind: "talent",
          name: "Miłośnik ruchu i zasobów zużywalnych",
          page: 398,
          text: "ilekroć postać używa przedmiotu zużywalnego z Księgi Technologii lub Mikstury leczniczej, ma możliwość wykonania akcji „Ruch” jako akcji darmowej, jednak z kosztem 1 punktu Kondycji.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Po użyciu przedmiotu zużywalnego z Księgi Technologii lub Mikstury leczniczej możesz wykonać darmowy Ruch za 1 Kondycji.",
              },
            ],
          },
          classId: "class:majster",
          level: 5,
          activation: "pasywna",
        },
        {
          id: "talent:majster:5:tragarz",
          kind: "talent",
          name: "Tragarz",
          page: 398,
          text: "zwiększa Siłę (STR) postaci o +4, jak również jej Maksymalne [[Obciążenie|keyword:obciazenie]] o +2 j.",
          combat: {},
          classId: "class:majster",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 4,
            },
            { kind: "derivedStat", stat: "carryCapacity", amount: 2 },
          ],
        },
        {
          id: "talent:majster:5:zlomiarz",
          kind: "talent",
          name: "Złomiarz",
          page: 398,
          text: "postać generuje na początku dnia dodatkowy 1 punkt „Złomu”. Począwszy od poziomu 15-tego ma na początku każdego dnia 25% szansy na wygenerowanie dodatkowo 1 j. „Lepszego Złomu”.",
          combat: {
            pending: [
              {
                need: "trigger",
                note: "Na początku dnia generujesz dodatkowo 1 Złomu, a od poziomu 15 masz też 25% szansy na 1 Lepszego Złomu.",
              },
            ],
          },
          classId: "class:majster",
          level: 5,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:majster:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 398,
        text: "",
        classId: "class:majster",
        level: 10,
      },
      talents: [
        {
          id: "talent:majster:10:specjalizacja_rozbiorka",
          kind: "talent",
          name: "Specjalizacja: Rozbiórka",
          page: 398,
          text: "pozwala na [[wykupienie zdolności|rule:wydawanie_punktow_umiejetnosci:zdolnosci]] III Kręgu księgi Rozbiórki. Zwiększa szansę na sukces wszystkich zdolności typu Rozbiórki o +5.",
          combat: {},
          classId: "class:majster",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:rozbiorka",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:rozbiorka",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:majster:10:specjalizacja_wsparcie",
          kind: "talent",
          name: "Specjalizacja: Wsparcie",
          page: 398,
          text: "pozwala na [[wykupienie zdolności|rule:wydawanie_punktow_umiejetnosci:zdolnosci]] III Kręgu księgi Wsparcia. Zwiększa szansę na sukces wszystkich zdolności typu Wsparcia o +5.",
          combat: {},
          classId: "class:majster",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:wsparcie",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:wsparcie",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:majster:10:specjalizacja_fortyfikacja",
          kind: "talent",
          name: "Specjalizacja: Fortyfikacja",
          page: 398,
          text: "pozwala na [[wykupienie zdolności|rule:wydawanie_punktow_umiejetnosci:zdolnosci]] III Kręgu księgi Fortyfikacji. Zwiększa szansę na sukces wszystkich zdolności typu Fortyfikacji o +5.",
          combat: {},
          classId: "class:majster",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:fortyfikacja",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:fortyfikacja",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:majster:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 398,
        text: "",
        classId: "class:majster",
        level: 15,
      },
      talents: [
        {
          id: "talent:majster:15:ekspert_od_stacji",
          kind: "talent",
          name: "Ekspert od stacji",
          page: 398,
          text: "zwiększa szansę na sukces aktywacji Mechanizmów z Ksiąg Majstra o +8%, jak również zwiększa zasięg aktywacji ich efektów o +1 j..",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Aktywacja Mechanizmów z Ksiąg Majstra ma +8% szansy na sukces i +1 j. zasięgu efektu.",
              },
            ],
          },
          classId: "class:majster",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:majster:15:generator_na_korbke",
          kind: "talent",
          name: "Generator na korbkę",
          page: 398,
          text: "kiedy postać kończy swoją tury z niewykorzystanym co najmniej 0,5 tury, przywraca sobie 1d4 punktów Energii i 1 punkt Kondycji.",
          combat: {
            triggers: [
              {
                on: "manual",
                label: "Koniec tury z 0,5 tury zapasu",
                gain: [
                  { pool: { resource: "energy" }, amount: "1d4" },
                  { pool: { resource: "stamina" }, amount: 1 },
                ],
              },
            ],
          },
          classId: "class:majster",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:majster:15:eksplozja_ogluszajaca",
          kind: "talent",
          name: "Eksplozja ogłuszająca",
          page: 398,
          text: "Majster wzmacnia kolejne użycie granatu lub bomby w tej lub kolejnej turze. Wszystkie cele, które otrzymały obrażenia od granatu lub bomby muszą wykonać test na [[Ogłuszenie|keyword:ogluszenie_x]] (0). Jeśli granat lub bomba miałyby wywołać test na ogłuszenie standardowo, szansa na sukces wywołanego testu jest mniejsza o -20. Można użyć raz na 4 tury.",
          combat: {
            effect: {
              kind: "buff",
              duration: { turns: 2 },
              bonuses: [
                {
                  kind: "reminder",
                  note: "Kolejny granat lub bomba wymusza na zranionych celach Ogłuszenie (0) albo nakłada karę 20 do istniejącego testu. Zakończ efekt po użyciu.",
                },
              ],
            },
          },
          classId: "class:majster",
          level: 15,
          activation: "aktywna",
          fields: {
            Typ: "wzmocnienie strzału",
            "Czas rzucania": "darmowe",
            Koszt: "4 Energii",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
            ],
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
    {
      tier: {
        id: "talentTier:majster:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 398,
        text: "",
        classId: "class:majster",
        level: 20,
      },
      talents: [
        {
          id: "talent:majster:20:mechanizm_stacja_automatycznego_ostrzalu",
          kind: "talent",
          name: "Mechanizm: Stacja Automatycznego Ostrzału",
          page: 398,
          text: "postać rozstawia mechaniczną wieżyczkę obronną, która ostrzeliwuje pobliskich wrogów. Mechanizm ma 20 Życia, 4 Pancerza i rozmiar „średni”. Po upływie czasu działania Mechanizmu kończy się zasilanie efektu stacji (mechanizm przestaje działać), jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki mechanizm nie został zniszczony, Majster odzyskuje 1 punkt Złomu.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Stacja działa 5 tur, ma 20 Życia i 4 Pancerza; na koniec twojej tury strzela z szansą 67%, zasięgiem 6+1/20 INT i obrażeniami 1d8+1/10 INT.",
              },
              {
                kind: "reminder",
                note: "Jeśli wieżyczka przetrwa walkę, odzyskujesz 1 Złomu.",
              },
            ],
          },
          classId: "class:majster",
          level: 20,
          activation: "aktywna",
          fields: {
            Typ: "przywołanie",
            "Czas rzucania": "0,5 tury",
            Zasięg: "3 j.",
            Koszt: "2 Energii, 1 Złomu",
            Szansa: "Majsterkowanie +15",
            "Czas działania": "5 tur",
            "Zasięg strzału": "6+1/20 INT",
            Efekt:
              "na koniec tury Majstra, Mechanizm wykonać w cel w zasięgu strzał, który zadaje przy trafieniu 1d8+1/10 INT obrażeń [fizyczne]",
            "Szansa na sukces strzału": "67%",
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
          id: "talent:majster:20:zasilanie_awaryjne",
          kind: "talent",
          name: "Zasilanie awaryjne",
          page: 398,
          text: "postać przywraca sobie 1d4+1/20 INT punktów Energii. Przez kolejne 4 tury postać generuje na początku tury +1 Energii. Można użyć nie częściej niż raz na minutę.",
          combat: {
            effect: {
              kind: "buff",
              duration: { turns: 5 },
              bonuses: [],
              noManualExit: true,
              triggers: [
                {
                  on: "turnStart",
                  gain: [{ pool: { resource: "energy" }, amount: 1 }],
                },
              ],
            },
            triggers: [
              {
                on: "use",
                scope: {
                  kind: "ability",
                  abilityId: "talent:majster:20:zasilanie_awaryjne",
                },
                gain: [
                  { pool: { resource: "energy" }, amount: "1d4+1/20 INT" },
                ],
              },
            ],
          },
          classId: "class:majster",
          level: 20,
          activation: "aktywna",
          fields: {
            Typ: "wzmocnienie",
            "Czas rzucania": "darmowe",
            Koszt: "1 Punkt Przygotowania",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [
              {
                resource: "preparation",
                amount: 1,
              },
            ],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "minute",
            },
          },
        },
        {
          id: "talent:majster:20:mechaniczna_wszczepka",
          kind: "talent",
          name: "Mechaniczna wszczepka",
          page: 398,
          text: "„Zabezpieczenie Ran” (z umiejętności podstawowej „[[Pierwsza Pomoc & Medycyna|skill:pierwsza_pomoc_medycyna]]) może zostać użyta na celu raz na 4 tury. Podczas takiego użycia tej umiejętności, możesz zużyć 1 Złomu by zapewnić celowi +0,5 tury w jego kolejnej turze.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Zabezpieczenie Ran działa na cel raz na 4 tury; możesz wydać 1 Złomu, by dać mu +0,5 tury w jego kolejnej turze.",
              },
            ],
          },
          classId: "class:majster",
          level: 20,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:majster:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 398,
        text: "",
        classId: "class:majster",
        level: 25,
      },
      talents: [
        {
          id: "talent:majster:25:nagrzane_silniki",
          kind: "talent",
          name: "Nagrzane Silniki",
          page: 398,
          text: "kiedy postać zużyje w ciągu tury sumarycznie 10 punktów Energii i Kondycji, zyskuje +0,5 tury w swojej następnej turze. Efekt może aktywować się nie częściej niż raz na 3 tury.",
          combat: {
            pending: [
              {
                need: "trigger",
                note: "Wydanie łącznie 10 Energii i Kondycji w turze daje +0,5 tury w następnej turze, najwyżej raz na 3 tury.",
              },
            ],
          },
          classId: "class:majster",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:majster:25:optymalizacja_stacji",
          kind: "talent",
          name: "Optymalizacja Stacji",
          page: 398,
          text: "wydłuża czas działania Mechanizmów z Ksiąg Majstra o +1 turę. W ostatniej turze działania Mechanizmy mają szansę aktywować się dodatkowy raz, jednak szansa na sukces dodatkowej aktywacji jest zmniejszona o -15.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Mechanizmy z Ksiąg Majstra działają o 1 turę dłużej; w ostatniej turze mogą aktywować się drugi raz z karą 15 do szansy.",
              },
            ],
          },
          classId: "class:majster",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:majster:25:strzal_laserowy",
          kind: "talent",
          name: "Strzał laserowy",
          page: 398,
          text: "wzmacniasz swój kolejny strzał potężną wiązką, by obrał za cele również wszystkie cele znajdujące się po drodze strzału (zyskuje słowo kluczowe „przeszycie”).",
          combat: {
            effect: {
              kind: "buff",
              bonuses: [
                {
                  kind: "reminder",
                  note: "Kolejny strzał zyskuje przeszycie i obejmuje wszystkie cele na jego drodze. Zakończ efekt po strzale.",
                },
              ],
            },
          },
          classId: "class:majster",
          level: 25,
          activation: "aktywna",
          fields: {
            Typ: "wzmocnienie strzału",
            "Czas rzucania": "0,5 tury",
            Koszt: "4 Energii, 1 Złomu",
            Szansa: "Majsterkowanie + 15",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
              {
                resource: "scrap",
                amount: 1,
              },
            ],
            castTime: {
              turns: 0.5,
            },
          },
        },
      ],
    },
  ],
};

export default data;

import type { ClassFile } from "../../src/content.ts";

const data: ClassFile = {
  class: {
    id: "class:druid",
    kind: "class",
    name: "Druid",
    page: 54,
    images: [
      {
        src: "/wiki/images/class/druid.avif",
        page: 54,
        width: 589,
        height: 436,
      },
    ],
    emblem: {
      src: "/wiki/images/classEmblem/druid.avif",
      page: 318,
      width: 320,
      height: 312,
    },
    text: "Ekwipunek początkowy:\n- Kostur\n- Znak lasu [talizman] (+2 losowej statystyki, +2 losowej statystyki, 0,25 j.)\n- 1x Krzesiwo\n- prowiant na 6 dni\n\nZdolności:\n- „Orzeźwienie” (aktywna)\n\nUmiejętności podstawowe: [[Sztuka Przetrwania|skill:sztuka_przetrwania]] (1), [[Wiedza o Świecie|skill:wiedza_o_swiecie]] (1), [[Zastraszanie|skill:zastraszanie_przesluchiwanie]] (1), +3 PU na wybrane umiejętności podstawowe\n\nUmiejętności bitewne:\n\n[[Ukrycie|skill:ukrycie]] (1), [[Wytrzymałość|skill:wytrzymalosc]] (1), [[Unik|skill:unik]] (1)\n\nUmiejętności zaawansowane: [[Mistrzostwo Broni Białej|skill:mistrzostwo_broni_bialej]] (1), [[Sztuka Magiczna|skill:sztuka_magiczna]] (1)",
    fields: {
      "Dostępny typ pancerza": "tkanina, skóra",
      Cechy: "+2 AGY, +2 SPT, +2 STA",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: 2,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_przetrwania",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wiedza_o_swiecie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:zastraszanie_przesluchiwanie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:ukrycie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wytrzymalosc",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:unik",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:mistrzostwo_broni_bialej",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_magiczna",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:odnowienie:orzezwienie",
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
        id: "talentTier:druid:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 329,
        text: "",
        classId: "class:druid",
        level: 5,
      },
      talents: [
        {
          id: "talent:druid:5:wieksze_orzezwienie",
          kind: "talent",
          name: "Większe Orzeźwienie",
          page: 329,
          text: "Orzeźwienia można teraz użyć raz na 3 tury. Przywraca dodatkowo 2 punkty Energii celowi.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Większe Orzeźwienie przywraca celowi dodatkowo 2 Energii.",
              },
            ],
          },
          classId: "class:druid",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:odnowienie:orzezwienie",
              ops: [
                {
                  op: "setCooldown",
                  cooldown: {
                    every: 3,
                    unit: "turn",
                  },
                },
              ],
              note: "Przywraca dodatkowo 2 punkty Energii celowi.",
            },
          ],
        },
        {
          id: "talent:druid:5:symbioza",
          kind: "talent",
          name: "Symbioza",
          page: 329,
          text: "Orzeźwienia można teraz użyć raz na 5 tur, ale przywraca Energię zarówno sojusznikowi, jak i rzucającemu Druidowi. Usuwa koszt Energii tej zdolności.",
          combat: {
            triggers: [
              {
                on: "use",
                scope: {
                  kind: "ability",
                  abilityId: "ability:odnowienie:orzezwienie",
                },
                gain: [{ pool: { resource: "energy" }, amount: "1d4" }],
              },
            ],
            passive: [
              {
                kind: "reminder",
                note: "Odzyskujesz tyle Energii, ile przywróciłeś sojusznikowi: popraw rzut w powiadomieniu.",
              },
            ],
          },
          classId: "class:druid",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:odnowienie:orzezwienie",
              ops: [
                {
                  op: "setCooldown",
                  cooldown: {
                    every: 5,
                    unit: "turn",
                  },
                },
                {
                  op: "setCost",
                  resource: "energy",
                  amount: 0,
                },
              ],
              note: "przywraca Energię zarówno sojusznikowi, jak i rzucającemu Druidowi",
            },
          ],
        },
        {
          id: "talent:druid:5:naturalna_korelacja",
          kind: "talent",
          name: "Naturalna korelacja",
          page: 329,
          text: "Orzeźwienia można użyć w formie zwierzęcej. Po rzuceniu Orzeźwienia szansa na sukces kolejnego ataku podstawowego jest zwiększona o +10, a jego obrażenia o +1/20 SPT.",
          combat: {
            effect: {
              kind: "buff",
              bonuses: [
                { kind: "chance", scope: { kind: "basicAttack" }, amount: 10 },
                {
                  kind: "damage",
                  scope: { kind: "basicAttack" },
                  amount: "1/20 SPT",
                },
              ],
              consumedBy: { kind: "basicAttack" },
            },
            triggers: [
              {
                on: "use",
                scope: {
                  kind: "ability",
                  abilityId: "ability:odnowienie:orzezwienie",
                },
                startsEffect: true,
              },
            ],
            passive: [
              {
                kind: "reminder",
                note: "Orzeźwienia możesz użyć w formie zwierzęcej.",
              },
            ],
          },
          classId: "class:druid",
          level: 5,
          activation: "pasywna",
        },
        {
          id: "talent:druid:5:oczyszczajace_wody",
          kind: "talent",
          name: "Oczyszczające Wody",
          page: 329,
          text: "Orzeźwienie powoduje na celu efekt [[oczyszczenie|keyword:oczyszczenie]] i przywrócenie mu 1d4 punktów Życia.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Orzeźwienie oczyszcza cel i przywraca mu 1d4 Życia.",
              },
            ],
          },
          classId: "class:druid",
          level: 5,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:druid:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 329,
        text: "",
        classId: "class:druid",
        level: 10,
      },
      talents: [
        {
          id: "talent:druid:10:straznik_rownowagi",
          kind: "talent",
          name: "Strażnik Równowagi",
          page: 329,
          text: "pozwala na wykupienie zdolności Kręgu III typu Równowagi. Zwiększa szansę na sukces wszystkich zdolności typu Równowagi o 5.",
          combat: {},
          classId: "class:druid",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:rownowaga",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:rownowaga",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:druid:10:druid_pazura",
          kind: "talent",
          name: "Druid Pazura",
          page: 329,
          text: "pozwala na wykupienie zdolności Kręgu III typu Dzikość. Zwiększa szansę na sukces wszystkich zdolności typu Dzikość o 5.",
          combat: {},
          classId: "class:druid",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:dzikosc",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:dzikosc",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:druid:10:wielki_uzdrowiciel",
          kind: "talent",
          name: "Wielki Uzdrowiciel",
          page: 329,
          text: "pozwala na wykupienie zdolności Kręgu III typu Odnowienie. Zwiększa szansę na sukces wszystkich zdolności typu Odnowienie o 5.",
          combat: {},
          classId: "class:druid",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:odnowienie",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:odnowienie",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:druid:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 329,
        text: "",
        classId: "class:druid",
        level: 15,
      },
      talents: [
        {
          id: "talent:druid:15:kompost",
          kind: "talent",
          name: "Kompost",
          page: 329,
          text: "zadanie obrażeń wrogowi zwiększa skuteczność kolejnej zdolności leczącej o +3 lub +1 w przypadku efektów: obszarowe, pierścień, stożek, [[rozbłysk|keyword:rozblysk]] (efekt nie kumuluje się).",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Kolejna zdolność lecząca leczy o +3, a obszarowa, pierścień, stożek lub rozbłysk o +1; nie kumuluje się.",
                when: [{ kind: "judged", note: "Zadałeś obrażenia wrogowi." }],
              },
            ],
          },
          classId: "class:druid",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:druid:15:oczy_ziemi",
          kind: "talent",
          name: "Oczy Ziemi",
          page: 329,
          text: "kiedy na niebie świeci Księżyc, twoja szansa na obrażenia krytyczne rośnie o 4%, a kiedy świeci Słońce, twoje maksymalne Życie rośnie o 4.",
          combat: {
            passive: [
              {
                kind: "critRange",
                scope: { kind: "all" },
                amount: 4,
                when: [{ kind: "judged", note: "Na niebie świeci Księżyc." }],
              },
              {
                kind: "stat",
                grant: { kind: "resourceMax", resource: "health", amount: 4 },
                when: [{ kind: "judged", note: "Na niebie świeci Słońce." }],
              },
            ],
          },
          classId: "class:druid",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:druid:15:drzewiec",
          kind: "talent",
          name: "Drzewiec",
          page: 329,
          text: "na okres 4+1/20 SPT tur powołujesz do życia pobliskie drzewo. Staje ono do walki po twojej stronie jako Drzewiec.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Pobliskie drzewo walczy jako Drzewiec przez 4+1/20 SPT tur.",
              },
            ],
          },
          classId: "class:druid",
          level: 15,
          activation: "aktywna",
          fields: {
            "Czas rzucania": "1 tura",
            Koszt: "4 Energii",
            Zasięg: "10",
            Szansa: "UM",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
            ],
            range: {
              base: 10,
            },
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:druid:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 329,
        text: "",
        classId: "class:druid",
        level: 20,
      },
      talents: [
        {
          id: "talent:druid:20:niebieskie_dziecko",
          kind: "talent",
          name: "Niebieskie Dziecko",
          page: 329,
          text: "–Księżycowy Ogień przywraca rzucającemu 1d4+1/20 SPT punkty Życia.",
          combat: {
            triggers: [
              {
                on: "use",
                scope: {
                  kind: "ability",
                  abilityId: "ability:rownowaga:ksiezycowy_ogien",
                },
                gain: [
                  { pool: { resource: "health" }, amount: "1d4+1/20 SPT" },
                ],
              },
            ],
          },
          classId: "class:druid",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:druid:20:zwierzeca_dusza",
          kind: "talent",
          name: "Zwierzęca Dusza",
          page: 329,
          text: "kiedy używasz zdolności typu [[transformacja|keyword:transformacja]], możesz użyć jej jako akcji darmowej – efekt ten może aktywować się nie częściej niż raz na 2 tury.",
          combat: {
            pending: [
              {
                need: "conditionalBonus",
                note: "Możesz użyć transformacji jako darmowej akcji, najwyżej raz na 2 tury.",
              },
            ],
          },
          classId: "class:druid",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:druid:20:oslona_dziczy",
          kind: "talent",
          name: "Osłona Dziczy",
          page: 329,
          text: "kiedy życie Druida spada poniżej 1/3 maksymalnej wartości, otrzymuje 4d4+4 punktów Osłony. Na początku twojej kolejnej tury, jeśli nie zostanie ona zniszczona, Druid regeneruje punkty Życia o jej pozostałej wartości. Może aktywować się raz na godzinę.",
          combat: {
            pending: [
              {
                need: "trigger",
                note: "Spadek poniżej 1/3 Życia daje 4d4+4 Osłony; na początku kolejnej tury odzyskujesz Życie równe pozostałej Osłonie, raz na godzinę.",
              },
            ],
          },
          classId: "class:druid",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:druid:20:odnowienie",
          kind: "talent",
          name: "Odnowienie",
          page: 329,
          text: "przywracasz sobie 1d8+1/10 STA Energii. Jest to akcja darmowa, której można użyć raz na minutę. Sukces tej akcji jest pewny. Użyte w formie Zwierzęcej przywraca zamiast tego 1d8+1/10 SPT punktów Życia.",
          combat: {
            pending: [
              {
                need: "trigger",
                note: "Odzyskaj 1d8+1/10 STA Energii, a w formie zwierzęcej zamiast tego 1d8+1/10 SPT Życia.",
              },
            ],
          },
          classId: "class:druid",
          level: 20,
          activation: "aktywna",
          fields: {
            "Czas rzucania": "darmowe",
            Szansa: "pewne",
            Odnowienie: "raz na minutę",
          },
          mechanicsCurated: {
            cost: [],
          },
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "minute",
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:druid:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 329,
        text: "",
        classId: "class:druid",
        level: 25,
      },
      talents: [
        {
          id: "talent:druid:25:potega_znakow",
          kind: "talent",
          name: "Potęga Znaków",
          page: 329,
          text: "działaniem Znaku można teraz objąć 2 sojuszników.",
          combat: {
            passive: [
              { kind: "reminder", note: "Znakiem można objąć 2 sojuszników." },
            ],
          },
          classId: "class:druid",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:druid:25:bardzo_gwaltowny_wzrost",
          kind: "talent",
          name: "Bardzo Gwałtowny Wzrost",
          page: 329,
          text: "możesz sprawić, by twój następny „Gwałtowny Wzrost” przywrócił dodatkowo 2d8+4 punktów Życia, ale posiadał koszt zwiększony o 3 Energii. Po użyciu „Gwałtownego Wzrostu” w taki sposób, nie możesz użyć go ponownie przez 3 tury.",
          combat: {
            pending: [
              {
                need: "waysOfUse",
                note: "Wzmocniony Gwałtowny Wzrost przywraca dodatkowo 2d8+4 Życia, kosztuje o 3 Energii więcej i odnawia się przez 3 tury.",
              },
            ],
          },
          classId: "class:druid",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:druid:25:konstelacja",
          kind: "talent",
          name: "Konstelacja",
          page: 329,
          text: "kiedy masz więcej niż 2/3 maksymalnych zasobów Energii, twoje zdolności zadające obrażenia zadają dodatkowo 2+1/20 SPT obrażeń.",
          combat: {
            passive: [
              {
                kind: "damage",
                scope: { kind: "abilities" },
                amount: "2+1/20 SPT",
                when: [
                  {
                    kind: "judged",
                    note: "Masz więcej niż 2/3 maksymalnej Energii, a zdolność zadaje obrażenia.",
                  },
                ],
              },
            ],
          },
          classId: "class:druid",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:druid:25:dzikie_odnowienie",
          kind: "talent",
          name: "Dzikie Odnowienie",
          page: 329,
          text: "„Dzika Regeneracja” staje się typem „stan”, trwającym do momentu utraty przytomności lub wyjścia z formy zwierzęcej. Usuwa koszt Energii zdolności.",
          combat: {
            passive: [
              {
                kind: "abilityNote",
                abilityIds: ["ability:dzikosc:dzika_regeneracja"],
                note: "staje się stanem trwającym do utraty przytomności lub wyjścia z formy zwierzęcej",
              },
            ],
          },
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:dzikosc:dzika_regeneracja",
              ops: [{ op: "setCost", resource: "energy", amount: 0 }],
            },
          ],
          classId: "class:druid",
          level: 25,
          activation: "pasywna",
        },
      ],
    },
  ],
};

export default data;

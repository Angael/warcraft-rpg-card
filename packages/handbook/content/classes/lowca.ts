import type { ClassFile } from "../../src/content.ts";

const data: ClassFile = {
  class: {
    id: "class:lowca",
    kind: "class",
    name: "Łowca",
    page: 52,
    images: [
      {
        src: "/wiki/images/class/lowca.avif",
        page: 52,
        width: 595,
        height: 417,
      },
    ],
    emblem: {
      src: "/wiki/images/classEmblem/lowca.avif",
      page: 272,
      width: 250,
      height: 263,
    },
    text: "Ekwipunek początkowy:\n- Dzida dwuręczna lub łuk + 40 strzał\n- 1x Lina (20 metrów)\n- 5x Pochodnia\n- 1x Krzesiwo\n- prowiant na 6 dni\n\nZdolności:\n- „Duchowy Strzał” (aktywna) lub „Cios Mangusty” (aktywna)\n- „Zwierzęcy Towarzysz” (pasywna)\n\nUmiejętności podstawowe: [[Sztuka Przetrwania|skill:sztuka_przetrwania]] (1 i 2), [[Akrobatyka|skill:akrobatyka]] (1), [[Pierwsza Pomoc|skill:pierwsza_pomoc_medycyna]] (1), [[Pływanie|skill:plywanie]] (1), +2 PU na wybrane umiejętności podstawowe\n\nUmiejętności bitewne:\n\n[[Unik|skill:unik]] (1), [[Spostrzegawczość|skill:spostrzegawczosc]] (1)\n\nUmiejętności zaawansowane: [[Mistrzostwo Broni Białej|skill:mistrzostwo_broni_bialej]] (1 i 2) lub [[Mistrzostwo Broni Strzeleckiej|skill:mistrzostwo_broni_strzeleckiej]] (1 i 2)",
    fields: {
      "Dostępny typ pancerza": "tkanina, skóra, lekki",
      Cechy: "+2 AGY, +2 PER, +2 CHA",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "PER",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "CHA",
        amount: 2,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_przetrwania",
        rank: 2,
      },
      {
        kind: "skillRank",
        skillId: "skill:akrobatyka",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:pierwsza_pomoc_medycyna",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:plywanie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:unik",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:spostrzegawczosc",
        rank: 1,
      },
      {
        kind: "choice",
        id: "advanced_skill",
        options: [
          {
            id: "mistrzostwo_broni_bialej",
            grants: [
              {
                kind: "skillRank",
                skillId: "skill:mistrzostwo_broni_bialej",
                rank: 2,
              },
            ],
          },
          {
            id: "mistrzostwo_broni_strzeleckiej",
            grants: [
              {
                kind: "skillRank",
                skillId: "skill:mistrzostwo_broni_strzeleckiej",
                rank: 2,
              },
            ],
          },
        ],
      },
      {
        kind: "choice",
        id: "starter_ability",
        options: [
          {
            id: "duchowy_strzal",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:strzelectwo:duchowy_strzal",
              },
            ],
          },
          {
            id: "cios_mangusty",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:przetrwanie:cios_mangusty",
              },
            ],
          },
        ],
      },
      {
        kind: "ability",
        abilityId: "ability:wladza_nad_zwierzetami:zwierzecy_towarzysz",
      },
      {
        kind: "points",
        pool: "freeBasicPu",
        amount: 2,
      },
    ],
  },
  talentTiers: [
    {
      tier: {
        id: "talentTier:lowca:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 281,
        text: "",
        classId: "class:lowca",
        level: 5,
      },
      talents: [
        {
          id: "talent:lowca:5:duchowy_strzelec",
          kind: "talent",
          name: "Duchowy Strzelec",
          page: 281,
          text: "zdolność „Duchowy Strzał” może wywoływać trafienie krytyczne. Trafienie krytyczne Tajemnego Strzału refunduje 2 punkty Energii.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Duchowy Strzał może trafić krytycznie.",
              },
            ],
            pending: [
              {
                need: "trigger",
                note: "Krytyczny Tajemny Strzał zwraca 2 Energii; tej zdolności nie ma pod tą nazwą w Księdze Strzelectwa.",
              },
            ],
          },
          classId: "class:lowca",
          level: 5,
          activation: "pasywna",
        },
        {
          id: "talent:lowca:5:i_po_strachu",
          kind: "talent",
          name: "I po strachu",
          page: 281,
          text: "zwiększa Odwagę Łowcy o 15. Utrata przytomności przez Łowcę nie powoduje już, że Towarzysz musi zdać test na Odwagę, a zamiast tego dostaje on darmową turę (poza kolejnością) po celu, który spowodował utratę przytomności Łowcy.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Po utracie twojej przytomności Towarzysz pomija test Odwagi i dostaje darmową turę po sprawcy.",
              },
            ],
          },
          classId: "class:lowca",
          level: 5,
          activation: "pasywna",
          grants: [{ kind: "derivedStat", stat: "courage", amount: 15 }],
        },
        {
          id: "talent:lowca:5:dzika_bestia",
          kind: "talent",
          name: "Dzika bestia",
          page: 281,
          text: "zwiększa obrażenia ataku podstawowego lub strzału podstawowego wykonywanego przez Zwierzęcego Towarzysza o 1 i jego maksymalne Życie o 4.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Zwierzęcy Towarzysz zyskuje +1 obrażeń ataku i strzału podstawowego oraz +4 maksymalnego Życia.",
              },
            ],
          },
          classId: "class:lowca",
          level: 5,
          activation: "pasywna",
        },
        {
          id: "talent:lowca:5:strzal_kobry",
          kind: "talent",
          name: "Strzał Kobry",
          page: 281,
          text: "wystrzeliwujesz we wroga zatruty pocisk. Zadaje on 1d6 [[prawdziwych|keyword:prawdziwe]] obrażeń przy kontakcie. Jeśli obrażenia wyniosły 4, 5 lub 6, nakłada dodatkowo na wroga truciznę ([[klątwę|keyword:klatwa_x]]), która zada mu na początku jego tury 2 punkty prawdziwych obrażeń(utrzymuje się przez okres 2 kolejnych tur celu). Można użyć raz na 3 tury.",
          combat: {},
          classId: "class:lowca",
          level: 5,
          activation: "aktywna",
          fields: {
            Typ: "strzał",
            "Czas rzucania": "darmowe",
            Koszt: "3 Energii",
            Szansa: "BS + MBS + 5",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
            ],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 3,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lowca:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 281,
        text: "",
        classId: "class:lowca",
        level: 10,
      },
      talents: [
        {
          id: "talent:lowca:10:strzelec_wyborowy",
          kind: "talent",
          name: "Strzelec wyborowy",
          page: 281,
          text: "pozwala wykupić zdolności kręgu 3 typu Strzelectwo. Zwiększa szansę na sukces umiejętności typu Strzelectwo o 5.",
          combat: {},
          classId: "class:lowca",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:strzelectwo",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:strzelectwo",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:lowca:10:mistrz_przetrwania",
          kind: "talent",
          name: "Mistrz przetrwania",
          page: 281,
          text: "pozwala wykupić zdolności kręgu 3 typu Przetrwanie. Zwiększa szansę na sukces umiejętności typu Przetrwanie o 5.",
          combat: {},
          classId: "class:lowca",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:przetrwanie",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:przetrwanie",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:lowca:10:wladca_bestii",
          kind: "talent",
          name: "Władca Bestii",
          page: 281,
          text: "pozwala wykupić zdolności kręgu 3 typu Władza nad zwierzętami. Zwiększa szansę na sukces umiejętności tego typu o 5.",
          combat: {},
          classId: "class:lowca",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:wladza_nad_zwierzetami",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:wladza_nad_zwierzetami",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lowca:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 281,
        text: "",
        classId: "class:lowca",
        level: 15,
      },
      talents: [
        {
          id: "talent:lowca:15:wola_przezycia",
          kind: "talent",
          name: "Wola Przeżycia",
          page: 281,
          text: "kiedy Zwierzęcy Towarzysz kończy turę mając mniej niż połowę maksymalnego Życia, może zaczerpnąć do rezerw swych sił, by przywrócić sobie 1d4+1 Życia. Efekt może się aktywować maksymalnie 1/10 CHA razy dziennie.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Towarzysz może odzyskać 1d4+1 Życia na koniec swojej tury poniżej połowy Życia, do 1/10 CHA razy dziennie.",
              },
            ],
          },
          classId: "class:lowca",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:lowca:15:taktyki_partyzanckie",
          kind: "talent",
          name: "Taktyki partyzanckie",
          page: 281,
          text: "od teraz możesz Unikać ataków wyprowadzanych w walce wręcz. Kiedy Unikasz ataku okazji, nie tracisz akcji [[reakcji|keyword:reakcja_2]].",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Możesz Unikać ataków wręcz. Unik ataku okazji nie zużywa reakcji.",
              },
            ],
          },
          classId: "class:lowca",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:lowca:15:zycie_to_pulapki",
          kind: "talent",
          name: "Życie to pułapki",
          page: 281,
          text: "użycie pułapki zwiększa zasięg ruchu Łowcy o +1/+1/+2 na 2 tury [efekt może się kumulować 2 razy]. Zwiększa szansę na Unik o 5.",
          combat: {
            effect: {
              kind: "buff",
              duration: { turns: 2 },
              bonuses: [
                {
                  kind: "stat",
                  grant: { kind: "movement", movement: 1, charge: 1, run: 2 },
                },
              ],
              noManualExit: true,
            },
            triggers: [
              {
                on: "use",
                scope: { kind: "abilityType", type: "pułapka" },
                startsEffect: true,
              },
            ],
            pending: [
              {
                need: "buff",
                note: "Premia +1/+1/+2 za pułapkę może wystąpić równocześnie z drugą taką premią na 2 tury.",
              },
            ],
          },
          grants: [{ kind: "skillChance", skillId: "skill:unik", amount: 5 }],
          classId: "class:lowca",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:lowca:15:duchowa_koncentracja",
          kind: "talent",
          name: "Duchowa Koncentracja",
          page: 281,
          text: "„Skupienie” zwiększa szansę na trafienie kolejnym „Duchowym Strzałem” o dodatkowe 10, a jego obrażenia o +1d4. Skupienie zajmuje teraz tylko 0,5 tury.",
          combat: {
            passive: [
              {
                kind: "chance",
                scope: {
                  kind: "ability",
                  abilityId: "ability:strzelectwo:duchowy_strzal",
                },
                amount: 10,
                when: [
                  {
                    kind: "judged",
                    note: "Następny Duchowy Strzał po Skupieniu.",
                  },
                ],
              },
              {
                kind: "damage",
                scope: {
                  kind: "ability",
                  abilityId: "ability:strzelectwo:duchowy_strzal",
                },
                amount: "1d4",
                when: [
                  {
                    kind: "judged",
                    note: "Następny Duchowy Strzał po Skupieniu.",
                  },
                ],
              },
              { kind: "reminder", note: "Skupienie zajmuje 0,5 tury." },
            ],
          },
          classId: "class:lowca",
          level: 15,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lowca:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 281,
        text: "",
        classId: "class:lowca",
        level: 20,
      },
      talents: [
        {
          id: "talent:lowca:20:inicjacja",
          kind: "talent",
          name: "Inicjacja",
          page: 281,
          text: "zwiększa szansę na trafienie krytyczne akcji „Szarża” o 5%. Zwiększa obrażenia „Szarży” o 1d4 punktów obrażeń.",
          combat: {
            passive: [
              {
                kind: "critRange",
                scope: { kind: "basicAction", actionId: "action:szarza" },
                amount: 5,
              },
              {
                kind: "damage",
                scope: { kind: "basicAction", actionId: "action:szarza" },
                amount: "1d4",
              },
            ],
          },
          classId: "class:lowca",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:lowca:20:wsciekla_bestia",
          kind: "talent",
          name: "Wściekła Bestia",
          page: 281,
          text: "obrażenia otrzymane przez Zwierzęcego Towarzysza zwiększają obrażenia od ataku podstawowego zadane przez niego w kolejnej turze o 2. [może się kumulować]",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Za każde otrzymanie obrażeń Towarzysz zadaje w kolejnej turze +2 obrażeń atakiem podstawowym.",
              },
            ],
          },
          classId: "class:lowca",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:lowca:20:aspekt_dziczy",
          kind: "talent",
          name: "Aspekt Dziczy",
          page: 281,
          text: "jeśli znajdujesz się pod wpływem zdolności typu „Stan”, możesz użyć efektu tego talentu, by zamiast tego wejść w inny posiadany przez siebie „Stan”. Jest to pewna akcja darmowa o koszcie 2 Energii lub 1 Kondycji.",
          combat: {
            pending: [
              {
                need: "stance",
                note: "Będąc w stanie, zamień go na inny posiadany stan.",
              },
            ],
            ways: [
              {
                id: "energia",
                label: "Za Energię",
                mechanics: { cost: [{ resource: "energy", amount: 2 }] },
              },
              {
                id: "kondycja",
                label: "Za Kondycję",
                mechanics: { cost: [{ resource: "stamina", amount: 1 }] },
              },
            ],
          },
          classId: "class:lowca",
          level: 20,
          activation: "aktywna",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "2 Energii lub 1 Kondycji",
            Szansa: "pewne",
          },
          mechanicsCurated: {
            cost: [
              {
                resource: "energy",
                amount: 2,
              },
            ],
          },
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "talent:lowca:20:koordynacja_ruchow",
          kind: "talent",
          name: "Koordynacja Ruchów",
          page: 281,
          text: "po wyprowadzeniu ataku podstawowego lub strzału podstawowego, Łowca ma możliwość przemieszczenia się za darmo na dystans 1/20 AGY w dowolnym kierunku. Zwiększa szansę na „Unik” i „Paradę” o 3.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Po ataku lub strzale podstawowym możesz przemieścić się za darmo o 1/20 AGY.",
              },
            ],
          },
          grants: [
            { kind: "skillChance", skillId: "skill:unik", amount: 3 },
            { kind: "skillChance", skillId: "skill:parada", amount: 3 },
          ],
          classId: "class:lowca",
          level: 20,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:lowca:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 281,
        text: "",
        classId: "class:lowca",
        level: 25,
      },
      talents: [
        {
          id: "talent:lowca:25:przewaga_pozycji",
          kind: "talent",
          name: "Przewaga Pozycji",
          page: 281,
          text: "jeśli jesteś z danym wrogiem w zwarciu przez przynajmniej 2 tury (na koniec tury), możesz wyprowadzić w niego na początku każdej kolejnej tury 1 atak podstawowy, jako darmową akcję.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Po 2 turach w zwarciu z tym samym wrogiem możesz wykonać przeciw niemu darmowy atak podstawowy na początku każdej kolejnej tury.",
              },
            ],
          },
          classId: "class:lowca",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:lowca:25:wielokrotny_cios",
          kind: "talent",
          name: "Wielokrotny cios",
          page: 281,
          text: "zadanie obrażeń przynajmniej 4 razy w przeciągu tury [Łowca razem z Towarzyszem], powoduje wzrost wszystkich obrażeń zadawanych przez Łowcę i Towarzysza w kolejnej turze o +1, jak również sprawia, że Łowca regeneruje 2 punkty Energii.",
          combat: {
            triggers: [
              {
                on: "manual",
                label: "4 trafienia w turze",
                gain: [{ pool: { resource: "energy" }, amount: 2 }],
              },
            ],
            passive: [
              {
                kind: "reminder",
                note: "Po 4 zadaniach obrażeń w turze (Łowca z Towarzyszem) obaj zadajecie w kolejnej turze +1 obrażeń.",
              },
            ],
          },
          classId: "class:lowca",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:lowca:25:wieksze_pulapki",
          kind: "talent",
          name: "Większe pułapki",
          page: 281,
          text: "pułapki oddziaływają również na obszarze [[rozbłysku|keyword:rozblysk]]. Zwiększa obrażenia zadawane przez pułapki (również obrażenia w czasie) o +1.",
          combat: {
            passive: [
              {
                kind: "damage",
                scope: { kind: "abilityType", type: "pułapka" },
                amount: 1,
              },
              {
                kind: "reminder",
                note: "Pułapki obejmują też rozbłysk, a ich obrażenia w czasie rosną o 1.",
              },
            ],
          },
          classId: "class:lowca",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:lowca:25:aspekt_zelaznego_jastrzebia",
          kind: "talent",
          name: "Aspekt Żelaznego Jastrzębia",
          page: 281,
          text: "zwiększa obrażenia zadawane przez strzały podstawowe o +2; obrażenia jego zdolności typu „Strzał” o +1, jak również zwiększa zasięg strzału o +2 j. Jeśli cel twoich akcji ofensywnych jest oddalony o co najmniej 10 j., szansa trafienie krytyczne tej akcji wzrasta o +1/10 BS.",
          combat: {
            effect: {
              kind: "stance",
              bonuses: [
                { kind: "damage", scope: { kind: "basicShot" }, amount: 2 },
                {
                  kind: "damage",
                  scope: { kind: "abilityType", type: "strzał" },
                  amount: 1,
                },
                { kind: "reminder", note: "Zasięg strzału rośnie o 2 j." },
                {
                  kind: "critRange",
                  scope: { kind: "all" },
                  amount: "1/10 BS",
                  when: [
                    {
                      kind: "judged",
                      note: "Cel akcji ofensywnej jest oddalony o co najmniej 10 j.",
                    },
                  ],
                },
              ],
            },
          },
          classId: "class:lowca",
          level: 25,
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
      ],
    },
  ],
};

export default data;

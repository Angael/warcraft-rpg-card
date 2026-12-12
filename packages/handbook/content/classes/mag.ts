import type { ClassFile } from "../../src/content.ts";

const data: ClassFile = {
  class: {
    id: "class:mag",
    kind: "class",
    name: "Mag",
    page: 55,
    images: [
      {
        src: "/wiki/images/class/mag.avif",
        page: 55,
        width: 626,
        height: 416,
      },
    ],
    emblem: {
      src: "/wiki/images/classEmblem/mag.avif",
      page: 369,
      width: 250,
      height: 250,
    },
    text: "Ekwipunek początkowy:\n- Kostur\n- 1x Mniejsza Mikstura Energii (0,25 j.)\n- Szata [tkanina, tułów]\n- prowiant na 4 dni\n\nZdolności:\n- „Kula Ognia” (aktywna) lub „Lodowy Pocisk” (aktywna)\n- „Błysk” (aktywna)\n\nUmiejętności podstawowe: [[Mistycyzm|skill:mistycyzm]] (1), [[Przekonywanie & Dyplomacja|skill:przekonywanie_dyplomacja]] (1), [[Wiedza o Świecie|skill:wiedza_o_swiecie]] (1), [[Zbieranie Informacji|skill:zbieranie_informacji]] (1), +2 PU na wybrane umiejętności podstawowe\n\nUmiejętności bitewne:\n\n[[Wyczucie Aury|skill:wyczucie_aury]] (1), [[Koncentracja|skill:koncentracja]] (1)\n\nUmiejętności zaawansowane:\n\n[[Sztuka Magiczna|skill:sztuka_magiczna]] (1 i 2)",
    fields: {
      "Dostępny typ pancerza": "tkanina",
      Cechy: "+3 INT, +3 SPT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "INT",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 3,
      },
      {
        kind: "skillRank",
        skillId: "skill:mistycyzm",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:przekonywanie_dyplomacja",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wiedza_o_swiecie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:zbieranie_informacji",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wyczucie_aury",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:koncentracja",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_magiczna",
        rank: 2,
      },
      {
        kind: "choice",
        id: "starter_ability",
        options: [
          {
            id: "kula_ognia",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:ksiega_ognia:kula_ognia",
              },
            ],
          },
          {
            id: "lodowy_pocisk",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:ksiega_mrozu:lodowy_pocisk",
              },
            ],
          },
        ],
      },
      {
        kind: "ability",
        abilityId: "ability:ksiega_mocy_tajemnych:blysk",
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
        id: "talentTier:mag:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 383,
        text: "",
        classId: "class:mag",
        level: 5,
      },
      talents: [
        {
          id: "talent:mag:5:kirys",
          kind: "talent",
          name: "Kirys",
          page: 383,
          text: "możesz używać elementu pancerza typu płytowego na tułowiu.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Możesz nosić płytowy pancerz na tułowiu.",
              },
            ],
          },
          classId: "class:mag",
          level: 5,
          activation: "pasywna",
        },
        {
          id: "talent:mag:5:mistrzostwo_w_rozdzkach",
          kind: "talent",
          name: "Mistrzostwo w różdżkach",
          page: 383,
          text: "zwiększa szansę na trafienie różdżką w walce dystansowej o 7 oraz obrażenia zadawane przez różdżki o 2.",
          combat: {
            passive: [
              {
                kind: "chance",
                scope: { kind: "basicShot" },
                amount: 7,
                when: [
                  {
                    kind: "judged",
                    note: "Strzał z różdżki w walce dystansowej.",
                  },
                ],
              },
              {
                kind: "damage",
                scope: { kind: "basicShot" },
                amount: 2,
                when: [{ kind: "judged", note: "Strzał z różdżki." }],
              },
            ],
          },
          classId: "class:mag",
          level: 5,
          activation: "pasywna",
        },
        {
          id: "talent:mag:5:tajemny_intelekt",
          kind: "talent",
          name: "Tajemny Intelekt",
          page: 383,
          text: "zwiększa maksymalną Energię o 3. Otrzymujesz jednorazowo 1 dodatkowy Punkt Umiejętności.",
          combat: {},
          classId: "class:mag",
          level: 5,
          activation: "pasywna",
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 3,
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
            },
          ],
        },
        {
          id: "talent:mag:5:ognisty_pocisk",
          kind: "talent",
          name: "Ognisty Pocisk",
          page: 383,
          text: "zyskujesz możliwość rzucenia alternatywnej wersji „Kuli Ognia”. Zdolność nie zużyje w tym trybie Energii, lecz jej obrażenia wynosić będą jedynie 1d10. Przy awansach na poziomy 10, 15, 20 i 25 obrażenia rosną o 1d4. Na poziomie 10-tym zyskuje dodatkowe bonusy zależne od wybranej specjalizacji:\n\n- „Specjalizacji w Magii Ognia”: zwiększa szansę na [[trafienie krytyczne|keyword:trafienie_krytyczne]] w kolejnej turze o 7%\n\n- „Specjalizacja w Magii Mrozu”: [[spowalnia|keyword:spowolnienie_x_y]] trafiony cel (2,1)\n\n- „Specjalizacja w Magii Tajemnej”: przywraca jeden punkt Energii\n\nPOZIOM 10",
          combat: {
            pending: [
              {
                need: "waysOfUse",
                note: "Darmowa Kula Ognia zadaje 1d10 obrażeń i +1d4 na poziomach 10, 15, 20 i 25. Od poziomu 10 Ogień daje +7% szansy na krytyk w kolejnej turze, Mróz spowolnienie (2,1), a Magia Tajemna zwraca 1 Energii.",
              },
            ],
          },
          classId: "class:mag",
          level: 5,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:mag:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 383,
        text: "",
        classId: "class:mag",
        level: 10,
      },
      talents: [
        {
          id: "talent:mag:10:specjalizacja_w_magii_ognia",
          kind: "talent",
          name: "Specjalizacja w Magii Ognia",
          page: 383,
          text: "pozwala na [[wykupienie zdolności|rule:wydawanie_punktow_umiejetnosci:zdolnosci]] Kręgu III typu Ognia. Zwiększa szansę na sukces wszystkich zdolności typu Ognia o 5.",
          combat: {},
          classId: "class:mag",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_ognia",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:ksiega_ognia",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:mag:10:specjalizacja_w_magii_mrozu",
          kind: "talent",
          name: "Specjalizacja w Magii Mrozu",
          page: 383,
          text: "pozwala na [[wykupienie zdolności|rule:wydawanie_punktow_umiejetnosci:zdolnosci]] Kręgu III typu Mrozu. Zwiększa szansę na sukces wszystkich zdolności typu Mrozu o 5.",
          combat: {},
          classId: "class:mag",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_mrozu",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:ksiega_mrozu",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:mag:10:specjalizacja_w_magii_tajemnej",
          kind: "talent",
          name: "Specjalizacja w Magii Tajemnej",
          page: 383,
          text: "pozwala na [[wykupienie zdolności|rule:wydawanie_punktow_umiejetnosci:zdolnosci]] Kręgu III typu Magii Tajemnej. Zwiększa szansę na sukces wszystkich zdolności tego typu o 5.\n\nPOZIOM 15",
          combat: {},
          classId: "class:mag",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:mag:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 383,
        text: "",
        classId: "class:mag",
        level: 15,
      },
      talents: [
        {
          id: "talent:mag:15:niewidzialnosc",
          kind: "talent",
          name: "Niewidzialność",
          page: 383,
          text: "natychmiastowo wchodzisz w Ukrycie magiczne, niezależnie od otoczenia. Zdolność działa 10 minut, ale możesz ją odświeżyć będąc w Ukryciu.",
          combat: {
            effect: {
              kind: "buff",
              duration: { minutes: 10 },
              bonuses: [
                {
                  kind: "reminder",
                  note: "Pozostajesz w Ukryciu magicznym niezależnie od otoczenia; możesz odświeżyć efekt w Ukryciu.",
                },
              ],
              noManualExit: true,
            },
          },
          classId: "class:mag",
          level: 15,
          activation: "aktywna",
          fields: {
            Typ: "wzmocnienie",
            Koszt: "4 Energii",
            "Czas rzucania": "0,5 tury",
            Szansa: "UM + 10",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
            ],
            castTime: {
              turns: 0.5,
            },
          },
        },
        {
          id: "talent:mag:15:mobilnosc",
          kind: "talent",
          name: "Mobilność",
          page: 383,
          text: "raz na turę możesz użyć zdolności „Błysk” jako akcję darmową.",
          combat: {
            pending: [
              {
                need: "conditionalBonus",
                note: "Błysk może być akcją darmową raz na turę.",
              },
            ],
          },
          classId: "class:mag",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:mag:15:zmrozenie_krwi",
          kind: "talent",
          name: "Zmrożenie Krwi",
          page: 383,
          text: "jeśli w promieniu 20 jednostek znajdują się przynajmniej 4 [[spowolnione|keyword:spowolnienie_x_y]] przez Ciebie istoty, na końcu swojej tury regenerujesz 1d4 Energii.\n\nPOZIOM 20",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Na koniec tury odzyskujesz 1d4 Energii, jeśli w promieniu 20 j. są co najmniej 4 spowolnione przez ciebie istoty.",
              },
            ],
          },
          classId: "class:mag",
          level: 15,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:mag:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 383,
        text: "",
        classId: "class:mag",
        level: 20,
      },
      talents: [
        {
          id: "talent:mag:20:rewersja_czasu",
          kind: "talent",
          name: "Rewersja czasu",
          page: 383,
          text: "przywraca Życie, Energię i lokalizację oraz efekty obejmujące Maga do stanu z początku poprzedniej tury. Można użyć raz na dzień.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Wróć na pozycję z początku poprzedniej tury.",
              },
            ],
            pending: [
              {
                need: "custom",
                note: "Przywróć Życie, Energię i efekty z początku poprzedniej tury.",
              },
            ],
          },
          classId: "class:mag",
          level: 20,
          activation: "aktywna",
          fields: {
            "Czas rzucania": "0,5 tury",
            Szansa: "pewne",
            Koszt: "3 Energii, 1 Punkt Przygotowania",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
              {
                resource: "preparation",
                amount: 1,
              },
            ],
            castTime: {
              turns: 0.5,
            },
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
        {
          id: "talent:mag:20:fluktuacje_zyly_swiata",
          kind: "talent",
          name: "Fluktuacje Żyły Świata",
          page: 383,
          text: "rzut na sukces zdolności o wartościach: 11, 22, 33, 44, 55, 66, 77 i 88 [nawet jeśli zdolność się nie powiodła] powoduje wygenerowanie Anomalii Magicznej. Anomalia pojawia się w odległości 3 j. od Maga w losowym kierunku (rzut 1d8 – od „godziny 12”, zgodnie z ruchem wskazówek zegara, co 45°). Wejście na pole zajmowane przez Anomalie przez Maga powoduje jej [[zniknięcie|ability:mistrzostwo_cieni:znikniecie]] i odzyskanie 1d4 Życia i Energii, a także wzrost wartości Pancerza o 1 do początku następnej tury.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Wynik rzutu na zdolność od 11 do 88 z jednakowymi cyframi tworzy Anomalię 3 j. od ciebie w kierunku ustalonym przez 1d8. Wejście na jej pole przywraca po 1d4 Życia i Energii oraz daje +1 Pancerza do początku następnej tury.",
              },
            ],
          },
          classId: "class:mag",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:mag:20:obieg_many",
          kind: "talent",
          name: "Obieg Many",
          page: 383,
          text: "[[trafienia krytyczne|keyword:trafienie_krytyczne]] oddziaływają na zdolności. Nie zwiększają one jednak obrażeń, a powodują przywrócenie 2 punktów Energii Maga.\n\nPOZIOM 25",
          combat: {
            triggers: [
              {
                on: "crit",
                scope: { kind: "abilities" },
                gain: [{ pool: { resource: "energy" }, amount: 2 }],
              },
            ],
            passive: [
              {
                kind: "critMultiplier",
                scope: { kind: "abilities" },
                percent: 100,
              },
            ],
            pending: [
              {
                need: "scopedBonus",
                note: "Zdolności mogą trafiać krytycznie.",
              },
            ],
          },
          classId: "class:mag",
          level: 20,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:mag:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 383,
        text: "",
        classId: "class:mag",
        level: 25,
      },
      talents: [
        {
          id: "talent:mag:25:trojzaklecie",
          kind: "talent",
          name: "Trójzaklęcie",
          page: 383,
          text: "potężny pocisk magiczny, który łączy w sobie moc Mrozu, Energii Tajemnej i Ognia. Zadaje 1d6+1d8+1d10+1+1/5 INT obrażeń, jak również [[spowalnia|keyword:spowolnienie_x_y]]. Po użyciu tego zaklęcia rzuć 1d4 – jeśli wyrzucisz 1, nie tracisz kosztu Energii tej zdolności. Można użyć raz na godzinę. Liczy się jako zdolność zarówno z Księgi Ognia, Mrozu i Mocy Tajemnych.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Trójzaklęcie należy do Ksiąg Ognia, Mrozu i Mocy Tajemnych.",
              },
            ],
            pending: [
              {
                need: "trigger",
                note: "Po użyciu wynik 1 na 1d4 zwraca koszt Energii.",
              },
            ],
          },
          classId: "class:mag",
          level: 25,
          activation: "aktywna",
          fields: {
            Typ: "pocisk, spowolnienie (2,1)",
            Koszt: "7 Energii",
            "Czas rzucania": "1 Tura",
            Szansa: "91%",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 7,
              },
            ],
            castTime: {
              turns: 1,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "talent:mag:25:zakrzywienie_czasu",
          kind: "talent",
          name: "Zakrzywienie Czasu",
          page: 383,
          text: "dajesz sobie i wszystkim sojusznikom dodatkowe 0,5 tury w tej turze. Zasięg zdolności to 100 j. Jest to akcja darmowa, której można użyć raz na dzień.",
          combat: {
            pending: [
              {
                need: "buff",
                note: "Dajesz sobie i sojusznikom do 100 j. dodatkowe 0,5 tury w tej turze.",
              },
            ],
          },
          classId: "class:mag",
          level: 25,
          activation: "aktywna",
          fields: {
            "Czas rzucania": "darmowe",
            Zasięg: "100 j.",
            Odnowienie: "raz na dzień",
          },
          mechanicsCurated: {
            cost: [],
          },
          mechanics: {
            range: {
              base: 100,
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
        {
          id: "talent:mag:25:polibomba",
          kind: "talent",
          name: "Polibomba",
          page: 383,
          text: "jeśli cel „Polimorfii” zostanie przez nią przemieniony, możesz wybrać do 2 dodatkowych celów w zasięgu 5 j. od pierwotnego celu, by też stały się celem zdolności. Efekt może aktywować się ponownie od dodatkowych celów.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Po udanej przemianie Polimorfią możesz objąć do 2 dodatkowych celów w zasięgu 5 j. od przemienionego. Można powtórzyć od kolejnych celów.",
              },
            ],
          },
          classId: "class:mag",
          level: 25,
          activation: "pasywna",
        },
      ],
    },
  ],
};

export default data;

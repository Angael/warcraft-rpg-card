import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
    kind: "classPath",
    name: "Czarnoksiężnik Czarnego Żniwa",
    page: 150,
    images: [
      {
        src: "/wiki/images/classPath/czarnoksieznik_czarnoksieznik_czarnego_zniwa.avif",
        page: 150,
        width: 498,
        height: 621,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_czarnoksieznik_czarnego_zniwa_02.avif",
        page: 150,
        width: 583,
        height: 440,
      },
    ],
    text: "",
    classId: "class:czarnoksieznik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:czarnoksieznik:czarnoksieznik_czarnego_zniwa:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 150,
        text: "",
        classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
        level: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:1:chciwy_mag_na_sciezce_upadku",
          kind: "pathOption",
          name: "Chciwy Mag na ścieżce Upadku",
          page: 150,
          text: "zapewnia dostęp do zdolności 1-wszego Kręgu z wszystkich Ksiąg Maga. Rozpoczynasz z 4 PU do wydania na zdolności z tych ksiąg.",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:magia_uniwersalna",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_ognia",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_mrozu",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
              maxCircle: 1,
            },
            {
              kind: "abilityPoints",
              amount: 4,
              schoolIds: [
                "abilitySchool:magia_uniwersalna",
                "abilitySchool:ksiega_ognia",
                "abilitySchool:ksiega_mrozu",
                "abilitySchool:ksiega_mocy_tajemnych",
              ],
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:1:kontrola_spaczenia",
          kind: "pathOption",
          name: "Kontrola Spaczenia",
          page: 150,
          text: "zmniejsza otrzymywane obrażenia własne o 1.",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 1,
        },
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:1:opt_3",
          kind: "pathOption",
          name: "+6 SPT, -2 INT",
          page: 150,
          text: "+6 SPT, -2 INT",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 6,
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: -2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:czarnoksieznik_czarnego_zniwa:5",
        kind: "pathLevel",
        name: "Poziom 5",
        page: 150,
        text: "",
        classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
        level: 5,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:5:magia_rytualna",
          kind: "pathOption",
          name: "Magia Rytualna",
          page: 150,
          text: "zyskujesz dostęp do specjalnych zaklęć Magii Rytualnej. Przygotowanie Rytuału wymaga 1 [[Punktu Przygotowania|keyword:punkty_przygotowania]] oraz 30 minut. Przygotowane rytuały mogą być użyte przez Czarnoksiężnika przez dobę [wyjątkiem jest „Rytuał Kręgu Magicznego”, który można aktywować w przeciągu tygodnia].",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 5,
        },
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:5:opt_2",
          kind: "pathOption",
          name: "+1 Punkt Przygotowania, +2 STA",
          page: 150,
          text: "+1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], +2 STA",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 5,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:czarnoksieznik_czarnego_zniwa:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 150,
        text: "",
        classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:12:magia_prawem_odwaznych",
          kind: "pathOption",
          name: "Magia prawem odważnych",
          page: 150,
          text: "zwiększa Odwagę o 10. Zyskujesz dostęp do zdolności 2-giego Kręgu wybranej z Ksiąg Maga: Ognia, Lodu lub Mocy Tajemnej i 2 PU do wykorzystania w jej zakresie.",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 12,
          grants: [
            {
              kind: "choice",
              id: "ksiega",
              options: [
                {
                  id: "ksiega_ognia",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:ksiega_ognia",
                      maxCircle: 2,
                    },
                    {
                      kind: "abilityPoints",
                      amount: 2,
                      schoolIds: ["abilitySchool:ksiega_ognia"],
                    },
                  ],
                },
                {
                  id: "ksiega_mrozu",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:ksiega_mrozu",
                      maxCircle: 2,
                    },
                    {
                      kind: "abilityPoints",
                      amount: 2,
                      schoolIds: ["abilitySchool:ksiega_mrozu"],
                    },
                  ],
                },
                {
                  id: "ksiega_mocy_tajemnych",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:ksiega_mocy_tajemnych",
                      maxCircle: 2,
                    },
                    {
                      kind: "abilityPoints",
                      amount: 2,
                      schoolIds: ["abilitySchool:ksiega_mocy_tajemnych"],
                    },
                  ],
                },
              ],
            },
            { kind: "derivedStat", stat: "courage", amount: 10 },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:12:lepsze_rytualy",
          kind: "pathOption",
          name: "Lepsze Rytuały",
          page: 150,
          text: "skraca czas przygotowania Rytuałów do 10 minut. Zapewnia +1/20 INT [[Punktów Przygotowania|keyword:punkty_przygotowania]].",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 12,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 0,
              per: { of: "INT", every: 20 },
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:12:porzadkowanie_chaosu",
          kind: "pathOption",
          name: "Porządkowanie Chaosu",
          page: 150,
          text: "użycie zdolności z jednej z ksiąg Maga zmniejsza następne obrażenia własne zadane przez zdolność z księgi Czarnoksiężnika o 1 [efekt może się kumulować i utrzymuje się do końca dnia].\n\nUżycie zdolności z jednej z ksiąg Czarnoksiężnika zwiększa szansę na sukces o +5 i zmniejsza koszt Energii o 1 następnej zdolności z księgi Maga, jaka zostanie rzucona przez postać [efekt może się kumulować maksymalnie 4 razy i utrzymuje się do końca dnia].",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:czarnoksieznik_czarnego_zniwa:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 150,
        text: "",
        classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:16:bezpiecznie_kroczacy_w_mrok",
          kind: "pathOption",
          name: "Bezpiecznie kroczący w mrok",
          page: 150,
          text: "postać zyskuje 2 Odporności na Magię, jak również +10 do Koncentracji. Zwiększa obrażenia zadawane przez ataki, strzały i zdolności Czarnoksiężnika wobec Demonów i innych niż sam Czarnoksiężnik istot z dostępem do Księgi Demonologii o 1d4-1.",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 16,
          grants: [
            { kind: "derivedStat", stat: "resistance", amount: 2 },
            {
              kind: "skillChance",
              skillId: "skill:koncentracja",
              amount: 10,
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:16:oszukiwanie_smierci",
          kind: "pathOption",
          name: "Oszukiwanie Śmierci",
          page: 150,
          text: "Z „Rytuału Reanimacji” mogą korzystać osoby inne niż Czarnoksiężnik. Pierwszy „Rytuał Reanimacji” wykonany w ciągu dnia nie zabiera [[Punktu Przygotowania|keyword:punkty_przygotowania]]. Zwiększa wartość uzdrawiania tego rytuału o 1d6+3.",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 16,
        },
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:16:loza_mrocznych_magow",
          kind: "pathOption",
          name: "Loża Mrocznych Magów",
          page: 150,
          text: "jeśli w zasięgu do 10 j. są przynajmniej 2 sprzymierzone istoty ze Sztuką Magiczną (3), możecie poświęcić 1 h i 2 [[Punkty Przygotowania|keyword:punkty_przygotowania]], by studiować razem sekrety magii i lepiej uzupełniać się, przy rzucaniu zaklęć.\n\nEfekt zapewnia członkom na stałe +1 INT (może kumulować się do +5), jak również zwiększa maksymalną Energię uczestników w następnym dniu o +3. Spotkanie Loży można wykonać maksymalnie raz dziennie.",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 16,
          activation: "zadanie",
          fields: {
            "Czas rzucania": "1 godzina",
            Koszt: "2 Punkty Przygotowania",
            Zasięg: "10 j.",
            Odnowienie: "raz na dzień",
          },
          quest: {
            task: "Poprowadź łącznie 5 Spotkań Loży.",
            reward:
              "Jeśli jesteś przynajmniej 10 j. od innego członka loży, wasze UM rośnie o +10, a obrażenia waszych zdolności rosną o +1 [nie kumuluje się].",
          },
          mechanics: {
            cost: [
              {
                resource: "preparation",
                amount: 2,
              },
            ],
            range: {
              base: 10,
            },
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:czarnoksieznik_czarnego_zniwa:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 150,
        text: "",
        classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
        level: 21,
        choose: 3,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:21:kontrola_mocy",
          kind: "pathOption",
          name: "Kontrola mocy",
          page: 150,
          text: "rzuty w zakresie 92-94 nie kończą się już pewną porażką. Znosi negatywne efekty za rzuty 95-98, ale nadal kończą się one pewną porażką.",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 21,
        },
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:21:dusza_wzmacniajaca_cialo",
          kind: "pathOption",
          name: "Dusza wzmacniająca ciało",
          page: 150,
          text: "Żywotność (STA) rośnie o 1+1/10 Ducha (SPT).",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 21,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 1,
              per: { of: "SPT", every: 10 },
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:21:perfekcyjne_przygotowanie",
          kind: "pathOption",
          name: "Perfekcyjne Przygotowanie",
          page: 150,
          text: "podnosi Charyzmę (CHA) o +5. Zapewnia +1 [[Punkt Przygotowania|keyword:punkty_przygotowania]].",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 21,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 5,
            },
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:21:plan_awaryjny",
          kind: "pathOption",
          name: "Plan awaryjny",
          page: 150,
          text: "możesz zużyć 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] (jako akcję darmową), by przenieść się na wybraną niezajętą pozycję w odległości do 8 j. Akcja nie generuje ataków okazji.",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 21,
        },
        {
          id: "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:21:wytrwalosc",
          kind: "pathOption",
          name: "Wytrwałość",
          page: 150,
          text: "Wytrzymałość i Koncentracja postaci rosną o +10. Zapewnia +1 Odporności na Magię.",
          classPathId: "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
          level: 21,
          grants: [
            { kind: "derivedStat", stat: "resistance", amount: 1 },
            { kind: "skillChance", skillId: "skill:wytrzymalosc", amount: 10 },
            { kind: "skillChance", skillId: "skill:koncentracja", amount: 10 },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:paladyn:sloncowierca",
    kind: "classPath",
    name: "Słońcowierca",
    page: 75,
    images: [
      {
        src: "/wiki/images/classPath/paladyn_sloncowierca.avif",
        page: 75,
        width: 535,
        height: 484,
      },
      {
        src: "/wiki/images/classPath/paladyn_sloncowierca_02.avif",
        page: 75,
        width: 539,
        height: 397,
      },
      {
        src: "/wiki/images/classPath/paladyn_sloncowierca_03.avif",
        page: 75,
        width: 528,
        height: 520,
      },
      {
        src: "/wiki/images/classPath/paladyn_sloncowierca_04.avif",
        page: 75,
        width: 1259,
        height: 448,
      },
    ],
    text: "",
    classId: "class:paladyn",
  },
  levels: [
    {
      level: {
        id: "pathLevel:paladyn:sloncowierca:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 75,
        text: "",
        classPathId: "classPath:paladyn:sloncowierca",
        level: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:sloncowierca:1:hold_matce_naturze",
          kind: "pathOption",
          name: "Hołd Matce Naturze",
          page: 75,
          text: "daje Słońcowiercy dostęp do zdolności 1 Kręgu z ksiąg Powietrza, Ognia, Ziemi i Wody Szamana. Otrzymujesz 2 PU do wydania na zdolności z tych Ksiąg.",
          classPathId: "classPath:paladyn:sloncowierca",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:powietrze",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ogien",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ziemia",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:woda",
              maxCircle: 1,
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:powietrze",
                "abilitySchool:ogien",
                "abilitySchool:ziemia",
                "abilitySchool:woda",
              ],
            },
          ],
        },
        {
          id: "pathOption:paladyn:sloncowierca:1:opt_2",
          kind: "pathOption",
          name: "+2 SPT, +4 INT",
          page: 75,
          text: "+2 SPT, +4 INT",
          classPathId: "classPath:paladyn:sloncowierca",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:sloncowierca:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 75,
        text: "",
        classPathId: "classPath:paladyn:sloncowierca",
        level: 6,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:sloncowierca:6:dzielna_dusza",
          kind: "pathOption",
          name: "Dzielna Dusza",
          page: 75,
          text: "zwiększa [[Odwagę|keyword:odwaga]] Paladyna o 20. Zwiększasz odwagę sprzymierzeńców w promieniu 5+1/20 SPT j. o 5+1/20 SPT.",
          classPathId: "classPath:paladyn:sloncowierca",
          level: 6,
          grants: [{ kind: "derivedStat", stat: "courage", amount: 20 }],
        },
        {
          id: "pathOption:paladyn:sloncowierca:6:swietliste_kodo",
          kind: "pathOption",
          name: "Świetliste Kodo",
          grants: [{ kind: "armor", amount: 1, when: { mounted: true } }],
          page: 75,
          text: "zwiększa bonus do zasięgu zapewniany przez „Wierzchowca Krzyżowca” o +1/+2/+3. W czasie, kiedy przebywasz na wierzchowcu, twój [[Pancerz|keyword:pancerz]] jest większy o 1.",
          classPathId: "classPath:paladyn:sloncowierca",
          level: 6,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:sloncowierca:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 75,
        text: "",
        classPathId: "classPath:paladyn:sloncowierca",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:sloncowierca:11:obronca_ludu",
          kind: "pathOption",
          name: "Obrońca Ludu",
          page: 75,
          text: "kiedy zdolność „Obrońca Uciśnionych” jest aktywna, wszystkie zdolności leczące wyprowadzane na Ciebie zwiększą też dodatkowo twój [[Pancerz|keyword:pancerz]] o 1 na okres 1 tury [nie kumuluje się]. Dodatkowo wydłuża czas działania „Obrońcy Uciśnionych” o 1 turę.",
          classPathId: "classPath:paladyn:sloncowierca",
          level: 11,
        },
        {
          id: "pathOption:paladyn:sloncowierca:11:pasterz_duchow",
          kind: "pathOption",
          name: "Pasterz Duchów",
          page: 75,
          text: "zyskujesz dostęp do zdolności 2 Kręgu wybranej Księgi Żywiołów Szamana. Możesz wybrać jedną z tych zdolności za darmo.",
          classPathId: "classPath:paladyn:sloncowierca",
          level: 11,
          grants: [
            {
              kind: "choice",
              id: "ksiega",
              options: [
                {
                  id: "powietrze",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:powietrze",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "ogien",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:ogien",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "ziemia",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:ziemia",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "woda",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:woda",
                      maxCircle: 2,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "pathOption:paladyn:sloncowierca:11:rycerz_matki_ziemi",
          kind: "pathOption",
          name: "Rycerz Matki Ziemi",
          page: 75,
          text: "otrzymujesz dostęp do zdolności 1 i 2 Kręgu z księgi „Odnowienie” Druida. Zyskujesz 2 PU do wydania na zdolności z tejże księgi.",
          classPathId: "classPath:paladyn:sloncowierca",
          level: 11,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:odnowienie",
              maxCircle: 2,
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:odnowienie"],
              maxCircle: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:sloncowierca:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 75,
        text: "",
        classPathId: "classPath:paladyn:sloncowierca",
        level: 16,
      },
      options: [
        {
          id: "pathOption:paladyn:sloncowierca:16:sloneczny_wojownik",
          kind: "pathOption",
          name: "Słoneczny Wojownik",
          grants: [
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 3,
              when: { situation: "daylight" },
            },
            {
              kind: "derivedStat",
              stat: "meleeHit",
              amount: 6,
              when: { situation: "daylight" },
            },
            {
              kind: "derivedStat",
              stat: "shotHit",
              amount: 6,
              when: { situation: "daylight" },
            },
            {
              kind: "derivedStat",
              stat: "throwHit",
              amount: 6,
              when: { situation: "daylight" },
            },
            {
              kind: "abilityChance",
              amount: 6,
              when: { situation: "daylight" },
            },
            {
              kind: "skillChance",
              skillId: "skill:unik",
              amount: 6,
              when: { situation: "daylight" },
            },
            {
              kind: "skillChance",
              skillId: "skill:parada",
              amount: 6,
              when: { situation: "daylight" },
            },
            {
              kind: "skillChance",
              skillId: "skill:wytrzymalosc",
              amount: 6,
              when: { situation: "daylight" },
            },
            {
              kind: "skillChance",
              skillId: "skill:koncentracja",
              amount: 6,
              when: { situation: "daylight" },
            },
            {
              kind: "derivedStat",
              stat: "blockChance",
              amount: 6,
              when: { situation: "daylight" },
            },
          ],
          page: 75,
          text: "kiedy Słońce spogląda na Ciebie z Niebios, twoja szansa na sukces wszystkich akcji rośnie o 6, a szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] wzrasta o 3%.",
          classPathId: "classPath:paladyn:sloncowierca",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:sloncowierca:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 75,
        text: "",
        classPathId: "classPath:paladyn:sloncowierca",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:sloncowierca:21:bezinteresownosc",
          kind: "pathOption",
          name: "Bezinteresowność",
          page: 75,
          text: "kiedy używasz „Świętą Ochronę”, obejmuje ona swoim efektem również wybranego sojusznika. Zwiększa Duch (SPT) o 5.",
          classPathId: "classPath:paladyn:sloncowierca",
          level: 21,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 5,
            },
          ],
        },
        {
          id: "pathOption:paladyn:sloncowierca:21:straznik_dnia",
          kind: "pathOption",
          name: "Strażnik Dnia",
          grants: [
            { kind: "armor", amount: 1, when: { situation: "daylight" } },
            {
              kind: "modifySchool",
              books: "all",
              ops: [{ op: "addValue", value: "damage", formula: "1/20 SPT" }],
              when: { situation: "daylight" },
            },
          ],
          page: 75,
          text: "kiedy stoisz w świetle dnia, twój [[Pancerz|keyword:pancerz]] rośnie o 1, a obrażenia zadawane przez twoje zdolności rosną o 1/20 SPT.",
          classPathId: "classPath:paladyn:sloncowierca",
          level: 21,
        },
        {
          id: "pathOption:paladyn:sloncowierca:21:sloneczny_ruch",
          kind: "pathOption",
          name: "Słoneczny Ruch",
          page: 75,
          text: "jeśli w turze przemieściłeś się o przynajmniej 6 j., na jej koniec, twoja szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] rośnie o 2%. Może się kumulować maksymalnie do 8%, na czas pojedynczej walki. Zwiększa Percepcję (PER) o 5.",
          classPathId: "classPath:paladyn:sloncowierca",
          level: 21,
          grants: [
            {
              kind: "characteristic",
              stat: "PER",
              amount: 5,
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

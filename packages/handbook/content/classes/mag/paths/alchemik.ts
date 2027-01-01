import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mag:alchemik",
    kind: "classPath",
    name: "Alchemik",
    page: 167,
    images: [
      {
        src: "/wiki/images/classPath/mag_alchemik.avif",
        page: 167,
        width: 610,
        height: 381,
      },
      {
        src: "/wiki/images/classPath/mag_alchemik_02.avif",
        page: 167,
        width: 602,
        height: 469,
      },
    ],
    text: "",
    classId: "class:mag",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mag:alchemik:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 167,
        text: "",
        classPathId: "classPath:mag:alchemik",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:alchemik:12:zielarz_doskonaly",
          kind: "pathOption",
          name: "Zielarz doskonały",
          page: 167,
          text: "otrzymujesz za darmo zdolność „Ekspert Herbalizmu” z Księgi Tajemnic Alchemicznych. Skraca czas użycia „Herbalizmu” do 30 minut. Otrzymujesz dodatkowo 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]].",
          classPathId: "classPath:mag:alchemik",
          level: 12,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 1,
            },
          ],
        },
        {
          id: "pathOption:mag:alchemik:12:poznanie_szerszej_prawdy",
          kind: "pathOption",
          name: "Poznanie szerszej prawdy",
          page: 167,
          text: "kiedy Alchemik użyje zdolności z innej klasy, zyskuje bonus +5 szansy na sukces i +1 do obrażeń kolejnej zdolności z księgi Maga [efekt kumuluje się i utrzymuje maksymalnie do 1 minuty poza walką]. Zapewnia +2 PU na zdolności spoza ksiąg Maga.",
          classPathId: "classPath:mag:alchemik",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:alchemik:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 167,
        text: "",
        classPathId: "classPath:mag:alchemik",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mag:alchemik:1:poczatek_drogi_ku_poznaniu",
          kind: "pathOption",
          name: "Początek drogi ku poznaniu",
          page: 167,
          text: "zyskujesz dostęp do Księgi Tajemnic Alchemicznych. Otrzymujesz zdolność pasywną Herbalizm oraz 3 wybrane mikstury pierwszego poziomu z tejże księgi.",
          classPathId: "classPath:mag:alchemik",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
            },
            {
              kind: "alchemyFreeRecipes",
              circle: 1,
              count: 3,
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_tajemnic_alchemicznych:herbalizm",
            },
          ],
        },
        {
          id: "pathOption:mag:alchemik:1:kunsztowne_mikstury",
          kind: "pathOption",
          name: "Kunsztowne mikstury (!)",
          page: 167,
          text: "",
          classPathId: "classPath:mag:alchemik",
          level: 1,
          quest: {
            task: "wykonaj 20 mikstur alchemicznych.",
            reward:
              "Mikstury stają się bezpieczniejsze. Można wypić 5 stworzonych przez Ciebie mikstur bez efektów ubocznych. Nie tyczy się mikstur kupionych. Dodatkowo zwiększa twój INT o 4.",
          },
          grants: [{ kind: "characteristic", stat: "INT", amount: 4 }],
          activation: "zadanie",
        },
        {
          id: "pathOption:mag:alchemik:1:opt_4",
          kind: "pathOption",
          name: "+3 STA, +3 AGY",
          page: 167,
          text: "",
          classPathId: "classPath:mag:alchemik",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 3,
            },
          ],
        },
        {
          id: "pathOption:mag:alchemik:1:opt_5",
          kind: "pathOption",
          name: "+2 Punkty Przygotowania",
          page: 167,
          text: "",
          classPathId: "classPath:mag:alchemik",
          level: 1,
          grants: [
            {
              kind: "resourceMax",
              resource: "preparationPoints",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:alchemik:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 167,
        text: "",
        classPathId: "classPath:mag:alchemik",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:alchemik:4:obce_ksiegi",
          kind: "pathOption",
          name: "Obce Księgi",
          page: 167,
          text: "zyskujesz dostęp do zaklęć pierwszego poziomu z ksiąg „Równowagi” Druida, „Ognia”, „Ziemi”, „Powietrza” i „Wody” Szamana oraz „Cieni” Kapłana. Zyskujesz 3 PU do wydania w ramach zdolności tych ksiąg.",
          classPathId: "classPath:mag:alchemik",
          level: 4,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:rownowaga",
              maxCircle: 1,
            },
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
              kind: "schoolAccess",
              schoolId: "abilitySchool:cien",
              maxCircle: 1,
            },
            {
              kind: "abilityPoints",
              amount: 3,
              schoolIds: [
                "abilitySchool:rownowaga",
                "abilitySchool:powietrze",
                "abilitySchool:ogien",
                "abilitySchool:ziemia",
                "abilitySchool:woda",
                "abilitySchool:cien",
              ],
            },
          ],
        },
        {
          id: "pathOption:mag:alchemik:4:magiczne_przedawkowanie",
          kind: "pathOption",
          name: "Magiczne przedawkowanie (!)",
          page: 167,
          text: "",
          classPathId: "classPath:mag:alchemik",
          level: 4,
          quest: {
            task: "uzyskaj 3 efekty niepożądane po wypiciu mikstury.",
            reward:
              "Wybierz jedną z ewolucji. Zapewnia +4 STA i +2 do wybranej innej Cechy. Zyskujesz zdolność „Zaczerpnięcie Życia” z Księgi Zniszczenia Czarnoksiężnika, a jej koszt Życia jest obniżony do 2 punktów.",
          },
          grants: [
            { kind: "characteristic", stat: "STA", amount: 4 },
            { kind: "characteristicChoice", id: "a", amount: 2 },
            {
              kind: "ability",
              abilityId: "ability:zniszczenie:zaczerpniecie_zycia",
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:zniszczenie:zaczerpniecie_zycia",
              ops: [{ op: "setCost", resource: "health", amount: 2 }],
            },
          ],
          activation: "zadanie",
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:alchemik:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 167,
        text: "",
        classPathId: "classPath:mag:alchemik",
        level: 6,
      },
      options: [
        {
          id: "pathOption:mag:alchemik:6:postac_otrzymuje_pule_2_pu_do_wydania_w_zakresie",
          kind: "pathOption",
          name: "Postać otrzymuje pulę 2 PU do wydania w zakresie",
          page: 167,
          text: "„Księgi Tajemnic Alchemicznych”. Otrzymuje kolejne +1 PU na poziomach 12-tym i 18-tym.",
          classPathId: "classPath:mag:alchemik",
          level: 6,
          grants: [
            {
              kind: "points",
              pool: "alchemyRecipePu",
              amount: 2,
            },
            {
              kind: "points",
              pool: "alchemyRecipePu",
              amount: 1,
              when: {
                level: 12,
              },
            },
            {
              kind: "points",
              pool: "alchemyRecipePu",
              amount: 1,
              when: {
                level: 18,
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:alchemik:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 167,
        text: "",
        classPathId: "classPath:mag:alchemik",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:alchemik:9:energetyczne_lekarstwa",
          kind: "pathOption",
          name: "Energetyczne Lekarstwa",
          page: 167,
          text: "jeśli ty lub sojusznik wypijecie w ciągu dnia 2 mikstury przywracające życie/energię (mniejsze, zwykłe czy większe), trzecia mikstura lecząca przywróci dwukrotność zasobu. Efekt resetuje się po co 3-ciej miksturze.",
          classPathId: "classPath:mag:alchemik",
          level: 9,
        },
        {
          id: "pathOption:mag:alchemik:9:mikstury_balistyczne",
          kind: "pathOption",
          name: "„Mikstury balistyczne”",
          page: 167,
          text: "zwiększa zasięg rzutu i strzału miksturą o +2 j. Zwiększa szasnę na sukces trafienia miksturą w cel (zarówno rzutu, jak i strzału) o +10.\n\nJeśli postać posiada co najmniej 80 Percepcji + Inteligencji, szansa na trafienie krytyczne może oddziaływać na mikstury zadające obrażenia (jednak zamiast zadawać 150% obrażeń, zadają one obrażenia zwiększone o +1/10 PER).",
          classPathId: "classPath:mag:alchemik",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:alchemik:15",
        kind: "pathLevel",
        name: "Poziom 15",
        page: 167,
        text: "",
        classPathId: "classPath:mag:alchemik",
        level: 15,
      },
      options: [
        {
          id: "pathOption:mag:alchemik:15:wielkie_dzielo",
          kind: "pathOption",
          name: "Wielkie Dzieło",
          page: 167,
          text: "zyskujesz dostęp do III kręgu Księgi Tajemnic Alchemicznych. Zapewnia +4 PU do wydania w zakresie tej księgi, jak również bonus +2 do wszystkich Cech. Zapewnia dodatkowe +2 do wszystkich Cech i +2 PU na poziomie 25-tym.",
          classPathId: "classPath:mag:alchemik",
          level: 15,
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
              circle: 3,
            },
            {
              kind: "points",
              pool: "alchemyRecipePu",
              amount: 4,
            },
            {
              kind: "characteristic",
              stat: "WS",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "BS",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 2,
            },
            {
              kind: "points",
              pool: "alchemyRecipePu",
              amount: 2,
              when: {
                level: 25,
              },
            },
            {
              kind: "characteristic",
              stat: "WS",
              amount: 2,
              when: {
                level: 25,
              },
            },
            {
              kind: "characteristic",
              stat: "BS",
              amount: 2,
              when: {
                level: 25,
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
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 2,
              when: {
                level: 25,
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
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
              when: {
                level: 25,
              },
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
              when: {
                level: 25,
              },
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 2,
              when: {
                level: 25,
              },
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 2,
              when: {
                level: 25,
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:alchemik:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 167,
        text: "",
        classPathId: "classPath:mag:alchemik",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:alchemik:21:niestabilne_wzmocnienie",
          kind: "pathOption",
          name: "Niestabilne Wzmocnienie",
          page: 167,
          text: "kiedy wytwarzasz miksturę, możesz wzmocnić ją kosztem jej trwałości – po 1 dniu od wytworzenia przestaje być efektywna.\n\nPrzy użyciu wzmocnionej mikstury (zadającej obrażenia lub przywracającej zasób) rzuć na „Majsterkowanie” – jeśli zdasz wartość efektu owej mikstury wzrośnie o +3d4, jeśli nie zdasz zaś mikstura traci swoje właściwości i nie daje efektu",
          classPathId: "classPath:mag:alchemik",
          level: 21,
        },
        {
          id: "pathOption:mag:alchemik:21:iskra_oswiecenia",
          kind: "pathOption",
          name: "Iskra Oświecenia",
          page: 167,
          text: "za każdą poznaną zdolność spoza ksiąg Maga lub Księgi Tajemnic Alchemicznych, Alchemik zyskuje +1 INT (maksymalnie +15 INT). Za każdą umiejętność podstawową rozwiniętą na poziom 5-ty, postać zyskuje +1 STA (maksymalnie +10 STA).",
          classPathId: "classPath:mag:alchemik",
          level: 21,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 0,
              per: { of: "basicSkillsAt5", every: 1, max: 10 },
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 0,
              per: {
                of: "knownAbilities",
                every: 1,
                max: 15,
                abilities: {
                  exceptSchoolIds: [
                    "abilitySchool:ksiega_mocy_tajemnych",
                    "abilitySchool:ksiega_mrozu",
                    "abilitySchool:ksiega_ognia",
                    "abilitySchool:magia_uniwersalna",
                    "abilitySchool:ksiega_tajemnic_alchemicznych",
                  ],
                },
              },
            },
          ],
        },
        {
          id: "pathOption:mag:alchemik:21:panaceum",
          kind: "pathOption",
          name: "Panaceum",
          grants: [
            {
              kind: "derivedStat",
              stat: "courage",
              amount: 0,
              per: {
                of: "skill:pierwsza_pomoc_i_medycyna",
                every: 5,
                times: 10,
                max: 10,
              },
            },
          ],
          page: 167,
          text: "mikstury przywracające istocie życie lub energię liczą się dla niej jedynie jako 0,5 mikstury dla progu wystąpienia efektów niepożądanych. Zwiększa skuteczność efektu mikstur leczących o +4, a mikstur przywracających energię o +2. Jeśli Alchemik posiada zdolność „Pierwsza Pomoc & Medycyna (5)”, jego Odwaga rośnie o +10.",
          classPathId: "classPath:mag:alchemik",
          level: 21,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

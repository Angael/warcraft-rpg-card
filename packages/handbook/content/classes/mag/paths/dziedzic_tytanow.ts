import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:mag:dziedzic_tytanow",
    kind: "classPath",
    name: "Dziedzic Tytanów",
    page: 165,
    images: [
      {
        src: "/wiki/images/classPath/mag_dziedzic_tytanow.avif",
        page: 165,
        width: 577,
        height: 608,
      },
      {
        src: "/wiki/images/classPath/mag_dziedzic_tytanow_02.avif",
        page: 165,
        width: 590,
        height: 690,
      },
    ],
    text: "",
    classId: "class:mag",
  },
  levels: [
    {
      level: {
        id: "pathLevel:mag:dziedzic_tytanow:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 165,
        text: "",
        classPathId: "classPath:mag:dziedzic_tytanow",
        level: 1,
      },
      options: [
        {
          id: "pathOption:mag:dziedzic_tytanow:1:dziedzictwo_magii_tajemnej",
          kind: "pathOption",
          name: "Dziedzictwo Magii Tajemnej",
          page: 165,
          text: "Mag zyskuje 4 PU do wykorzystania na zdolności z księgi Mocy Tajemnych. Zwiększa szansę na sukces zdolności z Księgi Mocy Tajemnych o 5%.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 1,
          grants: [
            {
              kind: "abilityPoints",
              amount: 4,
              schoolIds: ["abilitySchool:ksiega_mocy_tajemnych"],
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:ksiega_mocy_tajemnych",
              amount: 5,
            },
          ],
        },
        {
          id: "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow",
          kind: "pathOption",
          name: "Forma Wykuta przez Tytanów",
          grants: [
            {
              kind: "armor",
              amount: 1,
              when: {
                active:
                  "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow",
              },
            },
            {
              kind: "skillChance",
              skillId: "skill:koncentracja",
              amount: 10,
              when: {
                active:
                  "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow",
              },
            },
            {
              kind: "skillChance",
              skillId: "skill:wytrzymalosc",
              amount: 10,
              when: {
                active:
                  "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow",
              },
            },
          ],
          page: 165,
          text: "zyskujesz możliwość chwilowego przezwyciężenia Klątwy Ciała i przybrania formy z kamienia, metalu i magii. Jako akcję darmową (pewną) możesz przybrać te formę. Kiedy w niej jesteś, zyskujesz +1 Pancerza, odporność na Strach, +10% szansy na sukces „Koncentracji” i „Wytrzymałości”, jak również odporność na efekty czytania w myślach.\n\nW tej formie możesz przebywać łącznie 2+poziom tur dziennie (minione tury nalicza się na początku każdej kolejnej tury Maga). Na początku swojej tury Mag może zdecydować czy wychodzi z formy (akcja pewna, darmowa) czy pozostaje w niej na kolejną turę.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 1,
        },
        {
          id: "pathOption:mag:dziedzic_tytanow:1:opt_3",
          kind: "pathOption",
          name: "+2 INT, +2 STA, +2 STR",
          page: 165,
          text: "",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:dziedzic_tytanow:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 165,
        text: "",
        classPathId: "classPath:mag:dziedzic_tytanow",
        level: 13,
      },
      options: [
        {
          id: "pathOption:mag:dziedzic_tytanow:13:blogoslawiony_przez_panteon",
          kind: "pathOption",
          name: "Błogosławiony przez Panteon",
          page: 165,
          text: "możesz wybrać jednego z Tytanów, a otrzymasz jego Dar.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 13,
        },
        {
          id: "pathOption:mag:dziedzic_tytanow:13:opt_2",
          kind: "pathOption",
          name: "+2 PU do wydania na umiejętności podstawowe",
          page: 165,
          text: "",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 13,
          grants: [
            {
              kind: "points",
              pool: "freeBasicPu",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:dziedzic_tytanow:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 165,
        text: "",
        classPathId: "classPath:mag:dziedzic_tytanow",
        level: 16,
      },
      options: [
        {
          id: "pathOption:mag:dziedzic_tytanow:16:reka_panteonu",
          kind: "pathOption",
          name: "Ręka Panteonu",
          page: 165,
          text: "zwiększa zasięg wszystkich twoich zdolności o 4. Zwiększa obrażenia wszystkich twoich zdolności o 1.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 16,
          grants: [
            {
              kind: "modifySchool",
              books: "all",
              ops: [
                { op: "addRange", amount: 4 },
                { op: "addValue", value: "damage", formula: "1" },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:dziedzic_tytanow:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 165,
        text: "",
        classPathId: "classPath:mag:dziedzic_tytanow",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:mag:dziedzic_tytanow:22:zlamanie_klatwy_ciala",
          kind: "pathOption",
          name: "Złamanie Klątwy Ciała",
          grants: [
            {
              kind: "armor",
              amount: 1,
              when: {
                active:
                  "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow",
              },
            },
            {
              kind: "skillChance",
              skillId: "skill:koncentracja",
              amount: 5,
              when: {
                active:
                  "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow",
              },
            },
            {
              kind: "skillChance",
              skillId: "skill:wytrzymalosc",
              amount: 5,
              when: {
                active:
                  "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow",
              },
            },
          ],
          page: 165,
          text: "na zawsze łamiesz Klątwę Ciała i na stałe przyjmujesz „Formę Wykutą przez Tytanów”, wraz ze wszystkimi jej bonusami. Bonusy, jakie zapewnia ona do „Koncentracji” i „Wytrzymałości” rosną do +15%, a zapewniana wartość bonusu do pancerza zwiększa się do +2.\n\nWszystkie efekty, które przy wykorzystaniu pobierają 1 turę z dostępnego czasu „Formy Wykutej przez Tytanów” stają się od tej pory pozbawione kosztu. Od tej pory nie musisz jeść, spać, pić, ani oddychać.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 22,
        },
        {
          id: "pathOption:mag:dziedzic_tytanow:22:wywyzszenie_konstelara",
          kind: "pathOption",
          name: "Wywyższenie Konstelara",
          page: 165,
          text: "od tej pory, twoje ciało staje się złożone jedynie z magii tajemnej. Zyskujesz dostęp do Księgi Kosmosu, jak również zyskujesz 5 PU do wykorzystania na jej zawartość. Zyskujesz zdolność „Wywyższenie Konstelara (pasywna)” z tej Księgi. Kiedy wchodzisz w „Formę Wykutą przez Tytanów” nie wpływa ona na wygląd, lecz zapewnia bonusy.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 22,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_kosmosu",
            },
            {
              kind: "abilityPoints",
              amount: 5,
              schoolIds: ["abilitySchool:ksiega_kosmosu"],
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_kosmosu:wywyzszenie_konstelara",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:dziedzic_tytanow:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 165,
        text: "Ciała i na stałe przyjmujesz „Formę Wykutą przez",
        classPathId: "classPath:mag:dziedzic_tytanow",
        level: 4,
      },
      options: [
        {
          id: "pathOption:mag:dziedzic_tytanow:4:porzadkowanie_swiata",
          kind: "pathOption",
          name: "Porządkowanie Świata",
          page: 165,
          text: "zwiększa szansę na sukces akcji ofensywnych wymierzonych przeciw Istotom Pustki o 5, oraz zadawane im obrażenia o 1.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 4,
        },
        {
          id: "pathOption:mag:dziedzic_tytanow:4:opt_2",
          kind: "pathOption",
          name: "+3 SPT lub +3 STA",
          page: 165,
          text: "+3 SPT lub +3 STA",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 4,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "spt",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 3,
                    },
                  ],
                },
                {
                  id: "sta",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 3,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:mag:dziedzic_tytanow:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 165,
        text: "Wszystkie efekty, które przy wykorzystaniu",
        classPathId: "classPath:mag:dziedzic_tytanow",
        level: 8,
        choose: 3,
      },
      options: [
        {
          id: "pathOption:mag:dziedzic_tytanow:8:cialo_z_platyny",
          kind: "pathOption",
          name: "Ciało z Platyny",
          page: 165,
          text: "kiedy wykonujesz rzut na umiejętność interpersonalną, możesz zużyć 1 turę „Formy Wykutej przez Tytanów”, by rzucić 2 kośćmi d100 i wybrać korzystniejszy wynik.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 8,
        },
        {
          id: "pathOption:mag:dziedzic_tytanow:8:cialo_z_prawdziwego_srebra",
          kind: "pathOption",
          name: "Ciało z Prawdziwego Srebra",
          page: 165,
          text: "w „Formie Wykutej przez Tytanów” dajesz odporność na Strach wszystkim sojusznikom w zasięgu 5 j., jak również +20 bonusu do testów przeciwko Strachowi wszystkim sojusznikom w zasięgu 10 j.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 8,
        },
        {
          id: "pathOption:mag:dziedzic_tytanow:8:cialo_z_elementium",
          kind: "pathOption",
          name: "Ciało z Elementium",
          grants: [
            {
              kind: "derivedStat",
              stat: "resistance",
              amount: 1,
              when: {
                active:
                  "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow",
              },
            },
          ],
          page: 165,
          text: "w „Formie Wykutej przez Tytanów” zyskujesz +1 Odporności na Magię.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 8,
        },
        {
          id: "pathOption:mag:dziedzic_tytanow:8:mechanizmy_mimirona",
          kind: "pathOption",
          name: "Mechanizmy Mimirona",
          page: 165,
          text: "w „Formie Wykutej przez Tytanów” zyskujesz odporność na „Wyciszenie”.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 8,
        },
        {
          id: "pathOption:mag:dziedzic_tytanow:8:cialo_z_titanium",
          kind: "pathOption",
          name: "Ciało z Titanium",
          page: 165,
          text: "w „Formie Wykutej przez Tytanów” zyskujesz odporność na „Spowolnienie” i „Spętanie”.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 8,
        },
        {
          id: "pathOption:mag:dziedzic_tytanow:8:cialo_z_thorium",
          kind: "pathOption",
          name: "Ciało z Thorium",
          page: 165,
          text: "w „Formie Wykutej przez Tytanów” zyskujesz odporność na „Ogłuszenie”.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 8,
        },
        {
          id: "pathOption:mag:dziedzic_tytanow:8:cialo_z_mithrilu",
          kind: "pathOption",
          name: "Ciało z Mithrilu",
          grants: [
            {
              kind: "movement",
              movement: 1,
              charge: 2,
              run: 3,
              when: {
                active:
                  "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow",
              },
            },
          ],
          page: 165,
          text: "w „Formie Wykutej przez Tytanów” zyskujesz +1/+2/+3 do ruchu.",
          classPathId: "classPath:mag:dziedzic_tytanow",
          level: 8,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

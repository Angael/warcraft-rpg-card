import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lotr:truciciel",
    kind: "classPath",
    name: "Truciciel",
    page: 92,
    images: [
      {
        src: "/wiki/images/classPath/lotr_truciciel.avif",
        page: 92,
        width: 525,
        height: 535,
      },
      {
        src: "/wiki/images/classPath/lotr_truciciel_02.avif",
        page: 92,
        width: 545,
        height: 408,
      },
      {
        src: "/wiki/images/classPath/lotr_truciciel_03.avif",
        page: 92,
        width: 578,
        height: 587,
      },
    ],
    text: "",
    classId: "class:lotr",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lotr:truciciel:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 92,
        text: "",
        classPathId: "classPath:lotr:truciciel",
        level: 1,
      },
      options: [
        {
          id: "pathOption:lotr:truciciel:1:podstawy_alchemii",
          kind: "pathOption",
          name: "Podstawy Alchemii",
          page: 92,
          text: "otrzymujesz dostęp do Księgi Tajemnic Alchemicznych, zdolność pasywną „Herbalizm” z tejże Księgi oraz 2 wybrane mikstury 1-wszego Kręgu z tej Księgi.",
          classPathId: "classPath:lotr:truciciel",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
            },
            {
              kind: "alchemyFreeRecipes",
              circle: 1,
              count: 2,
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_tajemnic_alchemicznych:herbalizm",
            },
          ],
        },
        {
          id: "pathOption:lotr:truciciel:1:otrzymujesz_zdolnosc_trucizny_na_bronie_z",
          kind: "pathOption",
          name: "Otrzymujesz zdolność „Trucizny na Bronie” z księgi Zabójstwa Łotra.",
          page: 92,
          text: "Otrzymujesz zdolność „Trucizny na Bronie” z księgi Zabójstwa Łotra.",
          classPathId: "classPath:lotr:truciciel",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:zabojstwo:trucizny_na_bronie",
            },
          ],
        },
        {
          id: "pathOption:lotr:truciciel:1:trwale_trucizny",
          kind: "pathOption",
          name: "Trwałe Trucizny",
          page: 92,
          text: "trucizny wyprodukowane przez „Trucizny na Bronie” nie przestają działać już po okresie 1 minuty, a zamiast tego utrzymują się przez godzinę – limit ataków/strzałów nie zmienia się.",
          classPathId: "classPath:lotr:truciciel",
          level: 1,
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:zabojstwo:trucizny_na_bronie",
              note: "trucizny wyprodukowane przez „Trucizny na Bronie” nie przestają działać już po okresie 1 minuty, a zamiast tego utrzymują się przez godzinę – limit ataków/strzałów nie zmienia się.",
            },
          ],
        },
        {
          id: "pathOption:lotr:truciciel:1:3_agy_4_int",
          kind: "pathOption",
          name: "+3 AGY, +4 INT",
          page: 92,
          text: "",
          classPathId: "classPath:lotr:truciciel",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 3,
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
        id: "pathLevel:lotr:truciciel:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 92,
        text: "",
        classPathId: "classPath:lotr:truciciel",
        level: 4,
      },
      options: [
        {
          id: "pathOption:lotr:truciciel:4:zestaw_malego_alchemika",
          kind: "pathOption",
          name: "Zestaw Małego Alchemika",
          page: 92,
          text: "otrzymujesz dodatkową pulę [[Punktów Przygotowania|keyword:punkty_przygotowania]] o wartości 1+1/20 INT. Pula ta może być wykorzystana jedynie na wytwarzanie trucizn i w ramach „Herbalizmu”.",
          classPathId: "classPath:lotr:truciciel",
          level: 4,
        },
        {
          id: "pathOption:lotr:truciciel:4:2_wybrane_mikstury_pierwszego_poziomu",
          kind: "pathOption",
          name: "+2 wybrane mikstury pierwszego poziomu",
          page: 92,
          text: "+2 wybrane mikstury pierwszego poziomu",
          classPathId: "classPath:lotr:truciciel",
          level: 4,
          grants: [
            {
              kind: "alchemyFreeRecipes",
              circle: 1,
              count: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:truciciel:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 92,
        text: "",
        classPathId: "classPath:lotr:truciciel",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:truciciel:9:wytrzymale_trucizny",
          kind: "pathOption",
          name: "Wytrzymałe Trucizny",
          page: 92,
          text: "od teraz efekt „Trucizny na Bronie” obejmuje 10 ataków podstawowych bronią do walki wręcz lub 10 sztuk amunicji.",
          classPathId: "classPath:lotr:truciciel",
          level: 9,
        },
        {
          id: "pathOption:lotr:truciciel:9:wytrwaly_zielarz",
          kind: "pathOption",
          name: "Wytrwały Zielarz",
          page: 92,
          text: "otrzymujesz +3 INT. Dodatkowo możesz poznać 1 wybraną miksturę 1-wszego poziomu i 1 miksturę poziomu 2-giego.",
          classPathId: "classPath:lotr:truciciel",
          level: 9,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 3,
            },
            {
              kind: "alchemyFreeRecipes",
              circle: 1,
              count: 1,
            },
            {
              kind: "alchemyFreeRecipes",
              circle: 2,
              count: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:truciciel:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 92,
        text: "",
        classPathId: "classPath:lotr:truciciel",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:truciciel:13:lepsze_trucizny",
          kind: "pathOption",
          name: "Lepsze Trucizny",
          page: 92,
          text: "trucizny jakie wykonujesz są potężniejsze. Ich siła rośnie:\n- Przeciwkrzepliwa: obniża dodatkowo [[Odporność na Magię|keyword:odpornosc_na_magie]] celu o 1/20 INT.\n- Dezorientacji: szansa na sukces akcji i [[reakcji|keyword:reakcja]] celu jest obniżona o 5+1/10 INT (zamiast 5).\n- Martwicza: obrażenia rosną do 1+1/15 INT.\n- Niestabilnej Magii: jeśli cel otrzymał w czasie 1 tury 2 ataki/[[strzały|keyword:strzal]] podst. z broni wzmocnionej tą trucizną, cel otrzyma dodatkowo 1d4 obrażeń [[prawdziwych|keyword:prawdziwe]] [Magia Tajemna].",
          classPathId: "classPath:lotr:truciciel",
          level: 13,
        },
        {
          id: "pathOption:lotr:truciciel:13:prawdziwy_alchemik",
          kind: "pathOption",
          name: "Prawdziwy Alchemik",
          page: 92,
          text: "otrzymujesz dostęp do 3-ciego Kręgu Księgi Tajemnic Alchemicznych. Otrzymujesz 3 PU do wydania na zawartość tejże księgi.",
          classPathId: "classPath:lotr:truciciel",
          level: 13,
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
              circle: 3,
            },
            {
              kind: "points",
              pool: "alchemyRecipePu",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:truciciel:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 92,
        text: "",
        classPathId: "classPath:lotr:truciciel",
        level: 16,
      },
      options: [
        {
          id: "pathOption:lotr:truciciel:16:zatruta_precyzja",
          kind: "pathOption",
          name: "Zatruta Precyzja",
          grants: [
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 2,
              when: { situation: "poisoned" },
            },
          ],
          page: 92,
          text: "ataki i [[strzały podstawowe|keyword:strzal_podstawowy]], które objęte są efektem jednej z trucizn, zyskują +2% szansy na [[trafienie krytyczne|keyword:trafienie_krytyczne]].",
          classPathId: "classPath:lotr:truciciel",
          level: 16,
        },
        {
          id: "pathOption:lotr:truciciel:16:2_do_trzech_wybranych_cech",
          kind: "pathOption",
          name: "+2 do trzech wybranych Cech",
          page: 92,
          text: "",
          classPathId: "classPath:lotr:truciciel",
          level: 16,
          grants: [
            {
              kind: "characteristicChoice",
              id: "a",
              amount: 2,
            },
            {
              kind: "characteristicChoice",
              id: "b",
              amount: 2,
            },
            {
              kind: "characteristicChoice",
              id: "c",
              amount: 2,
            },
          ],
        },
        {
          id: "pathOption:lotr:truciciel:16:2_wybrane_mikstury_drugiego_poziomu",
          kind: "pathOption",
          name: "+2 wybrane mikstury drugiego poziomu",
          page: 92,
          text: "+2 wybrane mikstury drugiego poziomu",
          classPathId: "classPath:lotr:truciciel",
          level: 16,
          grants: [
            {
              kind: "alchemyFreeRecipes",
              circle: 2,
              count: 2,
            },
          ],
        },
        {
          id: "pathOption:lotr:truciciel:16:1_wybrana_mikstura_trzeciego_poziomu_nawet",
          kind: "pathOption",
          name: "+1 wybrana mikstura trzeciego poziomu (nawet jeśli nie wybrano „Prawdziwy Alchemik”)",
          page: 92,
          text: "+1 wybrana mikstura trzeciego poziomu (nawet jeśli nie wybrano „Prawdziwy Alchemik”)",
          classPathId: "classPath:lotr:truciciel",
          level: 16,
          grants: [
            {
              kind: "alchemyFreeRecipes",
              circle: 3,
              count: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:truciciel:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 92,
        text: "",
        classPathId: "classPath:lotr:truciciel",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:truciciel:21:przygotowany_truciciel",
          kind: "pathOption",
          name: "Przygotowany Truciciel",
          page: 92,
          text: "podwaja pulę [[Punktów Przygotowania|keyword:punkty_przygotowania]] zapewnianą przez „Zestaw Małego Alchemika”. Na początku walki możesz zużyć 1 punkt Przygotowania, by zatruć do 4 broni (swoich lub sojuszników w zasięgu do 10 j.) dowolnymi truciznami. Zdolność ta nie pobiera trucizn z twojego ekwipunku. Zdolności można użyć raz na dzień.",
          fields: {
            Koszt: "1 Punkt Przygotowania",
            Zasięg: "10 j.",
          },
          classPathId: "classPath:lotr:truciciel",
          level: 21,
          mechanics: {
            cost: [
              {
                resource: "preparation",
                amount: 1,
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
        {
          id: "pathOption:lotr:truciciel:21:niesamowity_konsument",
          kind: "pathOption",
          name: "Niesamowity Konsument",
          page: 92,
          text: "otrzymujesz talent „Częsty Konsument” (jeśli już go posiadasz, otrzymujesz zamiast tego +2 PU). Bonus 50% do skuteczności przywracania [[Życia|keyword:zycie]] i [[Energii|keyword:energia]] obejmuje też każdą istotę, która pije stworzone przez Ciebie Mikstury.",
          classPathId: "classPath:lotr:truciciel",
          level: 21,
          grants: [
            {
              kind: "abilityOrPoints",
              abilityId: "talent:lotr:5:czesty_konsument",
              pool: "generalPu",
              amount: 2,
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

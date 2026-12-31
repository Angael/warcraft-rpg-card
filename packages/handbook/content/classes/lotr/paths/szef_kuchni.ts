import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lotr:szef_kuchni",
    kind: "classPath",
    name: "Szef Kuchni",
    page: 100,
    images: [
      {
        src: "/wiki/images/classPath/lotr_szef_kuchni.avif",
        page: 100,
        width: 541,
        height: 716,
      },
      {
        src: "/wiki/images/classPath/lotr_szef_kuchni_02.avif",
        page: 100,
        width: 599,
        height: 783,
      },
    ],
    text: "",
    classId: "class:lotr",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lotr:szef_kuchni:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 100,
        text: "",
        classPathId: "classPath:lotr:szef_kuchni",
        level: 1,
      },
      options: [
        {
          id: "pathOption:lotr:szef_kuchni:1:kucharz",
          kind: "pathOption",
          name: "Kucharz",
          page: 100,
          text: "otrzymujesz dostęp do Księgi Kucharskiej, zdolność „Podstawy Kuchni” z tejże Księgi oraz 2 wybrane przepisy 1-wszego Kręgu z tej Księgi.",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 1,
          refs: ["table:przepisy_kucharskie"],
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_kucharska",
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_kucharska:podstawy_kuchni",
            },
          ],
        },
        {
          id: "pathOption:lotr:szef_kuchni:1:noz_szefa_kuchni",
          kind: "pathOption",
          name: "Nóż Szefa Kuchni",
          page: 100,
          text: "rozpoczynasz grę z „Nożem Szefa Kuchni” – przedmiotem, który zapewnia +2+1/5 poziomu AGY i PER, jak również +10 do „Kuglarstwa”. Skraca czas „Porcjowania Mięsa” do 10 minut. Nóż może liczyć się jako talizman lub sztylet (dla potrzeby bonusów liczy się jako przedmiot magiczny).",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 2,
              when: { gear: "pathOption:lotr:szef_kuchni:1:noz_szefa_kuchni" },
              per: { of: "level", every: 5 },
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 2,
              when: { gear: "pathOption:lotr:szef_kuchni:1:noz_szefa_kuchni" },
              per: { of: "level", every: 5 },
            },
            {
              kind: "skillChance",
              skillId: "skill:kuglarstwo",
              amount: 10,
              when: { gear: "pathOption:lotr:szef_kuchni:1:noz_szefa_kuchni" },
            },
          ],
        },
        {
          id: "pathOption:lotr:szef_kuchni:1:otrzymujesz_sztuka_przetrwania_1_i_2",
          kind: "pathOption",
          name: "Otrzymujesz „Sztuka Przetrwania (1 i 2)”.",
          text: "Otrzymujesz „Sztuka Przetrwania (1 i 2)”.",
          grants: [
            { kind: "skillRank", skillId: "skill:sztuka_przetrwania", rank: 2 },
          ],
          page: 100,
          classPathId: "classPath:lotr:szef_kuchni",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:szef_kuchni:5",
        kind: "pathLevel",
        name: "Poziom 5",
        page: 100,
        text: "",
        classPathId: "classPath:lotr:szef_kuchni",
        level: 5,
      },
      options: [
        {
          id: "pathOption:lotr:szef_kuchni:5:podstawy_warzenia",
          kind: "pathOption",
          name: "Podstawy warzenia",
          page: 100,
          text: "otrzymujesz talent „Częsty Konsument” oraz zdolności „Herbalizm” i „Specyficzne Wywary” z Księgi Tajemnic Alchemicznych. [nie otrzymujesz dostępu do tej Księgi].",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 5,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_tajemnic_alchemicznych:herbalizm",
            },
            {
              kind: "ability",
              abilityId:
                "ability:ksiega_tajemnic_alchemicznych:specyficzne_wywary",
            },
          ],
        },
        {
          id: "pathOption:lotr:szef_kuchni:5:2_pu_do_wydania_na_umiejetnosci_podstawowe",
          kind: "pathOption",
          name: "+2 PU do wydania na umiejętności podstawowe",
          page: 100,
          text: "",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 5,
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
        id: "pathLevel:lotr:szef_kuchni:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 100,
        text: "",
        classPathId: "classPath:lotr:szef_kuchni",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:szef_kuchni:8:pysznosci",
          kind: "pathOption",
          name: "Pyszności",
          page: 100,
          text: "efekty twoich przepisów z Księgi Kucharskiej są podwojone. Otrzymujesz 2 wybrane przepisy z tej Księgi.",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 8,
          refs: ["table:przepisy_kucharskie"],
        },
        {
          id: "pathOption:lotr:szef_kuchni:8:ostroznosc",
          kind: "pathOption",
          name: "Ostrożność",
          page: 100,
          text: "podczas „Porcjowania Mięsa” zwierzęcia posiadającego swoją truciznę lub jad [do konsultacji z GM] wytwarzasz również darmowo 1 dawkę Trucizny [ze zdolności „Trucizny na bronie”]. Ataki i [[strzały|keyword:strzal]] z nałożoną taką trucizną zadają +1 obrażeń.",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:szef_kuchni:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 100,
        text: "",
        classPathId: "classPath:lotr:szef_kuchni",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:szef_kuchni:12:filetowanie",
          kind: "pathOption",
          name: "Filetowanie",
          page: 100,
          text: "zdolność „Wypatroszenie” w zakresie [[trafienia krytycznego|keyword:trafienie_krytyczne]] zadaje dodatkowe +1/20 PER.",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 12,
        },
        {
          id: "pathOption:lotr:szef_kuchni:12:ciasna_kuchnia",
          kind: "pathOption",
          name: "Ciasna kuchnia",
          grants: [
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 4,
              when: { situation: "closeShot" },
            },
          ],
          page: 100,
          text: "[[strzały|keyword:strzal]] oddane w zwarciu posiadają +4% do szansy na [[trafienie krytyczne|keyword:trafienie_krytyczne]].",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:szef_kuchni:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 100,
        text: "",
        classPathId: "classPath:lotr:szef_kuchni",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:szef_kuchni:16:garsc_przypraw",
          kind: "pathOption",
          name: "Garść Przypraw",
          page: 100,
          text: "możesz cisnąć garścią przypraw, by szybko rozproszyć wroga. Nie otrzymujesz w tej turze od niego Ataków Okazji, oraz zmniejszasz jego szanse na akcje do początku twojej kolejnej tury o 10. Nie działa na cele bez oczu i Konstrukty. Można użyć raz na turę na cel.",
          fields: {
            Typ: "pocisk",
            "Czas rzucania": "darmowe",
            Koszt: "1x Przyprawa (dowolna), 1 Kondycji",
            Szansa: "pewne",
            Odnowienie: "raz na turę na cel",
          },
          classPathId: "classPath:lotr:szef_kuchni",
          level: 16,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:lotr:szef_kuchni:16:rozprysk_maki",
          kind: "pathOption",
          name: "Rozprysk Mąki",
          page: 100,
          text: "możesz rozbić wór mąki wokół siebie, tworząc potężną chmurę blokującą widok. Po użyciu, liczysz się dla objętych celów jako będący w „Ukryciu” do końca swojej tury. Po wykonaniu akcji ofensywnej wobec celu, możesz rzucasz na „Ukrycie-25” by spróbować pozostać ukrytym. Można użyć raz na 4 tury.",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 16,
          fields: {
            Typ: "natychmiastowe, rozbłysk",
            "Czas rzucania": "darmowe",
            Koszt: "1x Mąka, 2 Energii",
            Szansa: "„Ukrycie”+10",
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
    {
      level: {
        id: "pathLevel:lotr:szef_kuchni:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 100,
        text: "",
        classPathId: "classPath:lotr:szef_kuchni",
        level: 19,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:szef_kuchni:19:profesjonalne_oprawianie",
          kind: "pathOption",
          name: "Profesjonalne oprawianie",
          page: 100,
          text: "otrzymujesz zdolność „Kolekcjoner Kości” [nawet jeśli nie posiadasz odpowiedniego talentu]. Jeśli już ją posiadałeś, przelicznik bonusu kości wzrasta do 1/8.",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 19,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:mistrzostwo_cieni:kolekcjoner_kosci",
            },
          ],
        },
        {
          id: "pathOption:lotr:szef_kuchni:19:musimy_gotowac",
          kind: "pathOption",
          name: "Musimy gotować!",
          page: 100,
          text: "otrzymujesz dostęp do I i II Kręgu Księgi Tajemnic Alchemicznych i 3 PU do wydania w jej obrębie.",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 19,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
              maxCircle: 2,
            },
            {
              kind: "points",
              pool: "alchemyRecipePu",
              amount: 3,
            },
          ],
        },
        {
          id: "pathOption:lotr:szef_kuchni:19:na_ostrzu_noza",
          kind: "pathOption",
          name: "Na ostrzu noża",
          page: 100,
          text: "[[ataki podstawowe|keyword:atak_podstawowy]] Noża zapewniają po 2 ładunki na potrzeby zdolności „Skrytobójca” i „Szybki Atak”.",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 19,
        },
        {
          id: "pathOption:lotr:szef_kuchni:19:wypalenie_zawodowe",
          kind: "pathOption",
          name: "Wypalenie zawodowe",
          page: 100,
          text: "po udanym strzale w połowie zakresu [[trafienia krytycznego|keyword:trafienie_krytyczne]], możesz wykonać darmowy [[atak podstawowy|keyword:atak_podstawowy]] „Nożem Szefa Kuchni” w tej turze.",
          classPathId: "classPath:lotr:szef_kuchni",
          level: 19,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

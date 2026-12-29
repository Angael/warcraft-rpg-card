import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:szaman:szaman_bitewny",
    kind: "classPath",
    name: "Szaman Bitewny",
    page: 137,
    images: [
      {
        src: "/wiki/images/classPath/szaman_szaman_bitewny.avif",
        page: 137,
        width: 621,
        height: 571,
      },
      {
        src: "/wiki/images/classPath/szaman_szaman_bitewny_02.avif",
        page: 137,
        width: 578,
        height: 414,
      },
      {
        src: "/wiki/images/classPath/szaman_szaman_bitewny_03.avif",
        page: 137,
        width: 517,
        height: 537,
      },
    ],
    text: "",
    classId: "class:szaman",
  },
  levels: [
    {
      level: {
        id: "pathLevel:szaman:szaman_bitewny:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 137,
        text: "",
        classPathId: "classPath:szaman:szaman_bitewny",
        level: 1,
      },
      options: [
        {
          id: "pathOption:szaman:szaman_bitewny:1:bitewny_rytm",
          kind: "pathOption",
          name: "Bitewny Rytm",
          page: 137,
          text: "użycie zdolności zwiększa szansę na sukces ataku podstawowego lub szarży o 5 do końca tury. Atak podstawowy [wyprowadzony, niezależnie od wyniku rzutu lub reakcji wroga] zmniejsza koszt użycia kolejnej zdolności do końca tury o 1 Energii. Efekty mogą się kumulować.",
          classPathId: "classPath:szaman:szaman_bitewny",
          level: 1,
        },
        {
          id: "pathOption:szaman:szaman_bitewny:1:otrzymujesz_zdolnosc_pasywna_podstawy_obrony",
          kind: "pathOption",
          name: "Otrzymujesz zdolność pasywną „Podstawy obrony” z Księgi Ziemi Szamana.",
          page: 137,
          text: "Otrzymujesz zdolność pasywną „Podstawy obrony” z Księgi Ziemi Szamana.",
          classPathId: "classPath:szaman:szaman_bitewny",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ziemia:podstawy_obrony",
            },
          ],
        },
        {
          id: "pathOption:szaman:szaman_bitewny:1:2_ws_2_str",
          kind: "pathOption",
          name: "+2 WS, +2 STR",
          page: 137,
          text: "+2 WS, +2 STR",
          classPathId: "classPath:szaman:szaman_bitewny",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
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
        id: "pathLevel:szaman:szaman_bitewny:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 137,
        text: "",
        classPathId: "classPath:szaman:szaman_bitewny",
        level: 3,
      },
      options: [
        {
          id: "pathOption:szaman:szaman_bitewny:3:furia_przodkow",
          kind: "pathOption",
          name: "Furia Przodków",
          page: 137,
          text: "Szaman zyskuje dodatkowy zasób – Furia. Maksymalna wartość tego zasobu to 6. Generujesz 1 punkt Furii za każdy trafiony atak podstawowy [wykonany był rzut na obrażenia]. Tracisz zasoby Furii po 10 minutach bez walki. Furię można wykorzystać na poniższe sposoby:\n- Przelanie – regenerujesz 4 punkty Energii [akcja darmowa, koszt: 4 Furii].\n- Przyspieszenie – zyskujesz dodatkowe 0,5 tury [akcja darmowa, koszt: 4 Furii].\n- Naładowanie – do końca twojej tury, ataki podstawowe zadają dodatkowo 1d4 obrażeń. [akcja darmowa, koszt: 6 Furii].",
          classPathId: "classPath:szaman:szaman_bitewny",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:szaman_bitewny:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 137,
        text: "",
        classPathId: "classPath:szaman:szaman_bitewny",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:szaman_bitewny:9:kontratak",
          kind: "pathOption",
          name: "Kontratak",
          page: 137,
          text: "kiedy z sukcesem użyjesz „Parady”, możesz wyprowadzić w atakujący Cię cel 1 atak podstawowy. Atak ten ma szansę na sukces zmniejszoną o 20, oraz nie może zadawać obrażeń krytycznych, ale jest niemożliwy do zniweczenia „blokiem” czy reakcją.",
          classPathId: "classPath:szaman:szaman_bitewny",
          level: 9,
        },
        {
          id: "pathOption:szaman:szaman_bitewny:9:wyladowanie",
          kind: "pathOption",
          name: "Wyładowanie",
          page: 137,
          text: "po udanym „Bloku” lub „Paradzie”, możesz posłać w cel Cię atakujący „Pocisk Błyskawic” jako darmową akcję. Pocisk ma szansę na sukces zmniejszoną o 20, ale nie da się go „Uniknąć” lub zablokować przy użyciu „Bloku”. Efekt może aktywować się raz na turę.",
          classPathId: "classPath:szaman:szaman_bitewny",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:szaman_bitewny:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 137,
        text: "",
        classPathId: "classPath:szaman:szaman_bitewny",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:szaman_bitewny:12:specjalizacja_w_broniach_dwurecznych",
          kind: "pathOption",
          name: "Specjalizacja w broniach dwuręcznych",
          page: 137,
          text: "kiedy używasz broni dwuręcznej, zyskujesz 1 dodatkową reakcję typu „Parada” na turę. Kiedy na kostce obrażeń broni wyrzucisz 1 lub 2, wartości te liczą się jako 3.",
          classPathId: "classPath:szaman:szaman_bitewny",
          level: 12,
        },
        {
          id: "pathOption:szaman:szaman_bitewny:12:specjalizacja_w_broniach_jednorecznych",
          kind: "pathOption",
          name: "Specjalizacja w broniach jednoręcznych",
          page: 137,
          text: "kiedy używasz broni jednoręcznych, zyskujesz 1 dodatkową reakcję typu „Unik” na turę. Zwiększa obrażenia ataków bronią jednoręczną o +1.",
          classPathId: "classPath:szaman:szaman_bitewny",
          level: 12,
        },
        {
          id: "pathOption:szaman:szaman_bitewny:12:specjalizacja_w_tarczach",
          kind: "pathOption",
          name: "Specjalizacja w tarczach",
          page: 137,
          text: "kiedy korzystasz z tarczy, możesz użyć swojej reakcji, by zmniejszyć obrażenia od ataku, strzału lub pocisku wobec celu znajdującego się na przyległym polu o 1d6+2. Zwiększa szansę na „blok” tarczy o 1/15 SPT.",
          classPathId: "classPath:szaman:szaman_bitewny",
          level: 12,
          grants: [
            {
              kind: "derivedStat",
              stat: "blockChance",
              amount: 0,
              when: { gear: "shield" },
              per: { of: "SPT", every: 15 },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:szaman_bitewny:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 137,
        text: "",
        classPathId: "classPath:szaman:szaman_bitewny",
        level: 18,
      },
      options: [
        {
          id: "pathOption:szaman:szaman_bitewny:18:reinkarnacja",
          kind: "pathOption",
          name: "Reinkarnacja",
          page: 137,
          text: "kiedy tracisz przytomność, możesz użyć 1 [[Punktu Przeznaczenia|keyword:punkty_przeznaczenia]] by móc powrócić z 1d8+1/10 STA Życia. Jest to akcja darmowa.",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "1 Punkt Przeznaczenia",
          },
          classPathId: "classPath:szaman:szaman_bitewny",
          level: 18,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:szaman:szaman_bitewny:18:przeladowana_ofensywa",
          kind: "pathOption",
          name: "Przeładowana ofensywa",
          page: 137,
          text: "pierwsza zdolność ofensywna lub atak podstawowy, który zada obrażenia w turze, zada dodatkowo 1d4 obrażeń [[prawdziwych|keyword:prawdziwe]] celowi [nie mnoży się w przypadku trafień krytycznych]. Jeśli zdolność zadała obrażenia więcej niż 1 celowi, Szaman wybiera, który cel otrzyma obrażenia.",
          classPathId: "classPath:szaman:szaman_bitewny",
          level: 18,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

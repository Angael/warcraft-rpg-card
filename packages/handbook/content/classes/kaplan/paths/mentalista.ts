import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:mentalista",
    kind: "classPath",
    name: "Mentalista",
    page: 112,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_mentalista.avif",
        page: 112,
        width: 631,
        height: 841,
      },
      {
        src: "/wiki/images/classPath/kaplan_mentalista_02.avif",
        page: 112,
        width: 596,
        height: 421,
      },
      {
        src: "/wiki/images/classPath/kaplan_mentalista_03.avif",
        page: 112,
        width: 609,
        height: 426,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:mentalista:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 112,
        text: "",
        classPathId: "classPath:kaplan:mentalista",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:mentalista:1:naginanie_woli",
          kind: "pathOption",
          name: "Naginanie Woli",
          page: 112,
          text: "otrzymujesz dostęp do Księgi Dominacji. Otrzymujesz zdolność „Natarcie Umysłu” z tej księgi. Tracisz dostęp do Księgi Światła Kapłana. Na poziomie 10 zamiast wybrać jeden z talentów, możesz otrzymać dostęp do Kręgu III Księgi Dominacji i bonus +5 na szanse wszystkich zdolności z tej księgi.",
          classPathId: "classPath:kaplan:mentalista",
          level: 1,
          grants: [
            {
              kind: "talentAlternative",
              level: 10,
              grants: [
                {
                  kind: "schoolCircle",
                  schoolId: "abilitySchool:ksiega_dominacji",
                  circle: 3,
                },
                {
                  kind: "schoolChance",
                  schoolId: "abilitySchool:ksiega_dominacji",
                  amount: 5,
                },
              ],
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_dominacji:natarcie_umyslu",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_dominacji",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:swiatlo_kaplana",
            },
          ],
        },
        {
          id: "pathOption:kaplan:mentalista:1:3_int_2_spt",
          kind: "pathOption",
          name: "+3 INT, +2 SPT",
          page: 112,
          text: "+3 INT, +2 SPT",
          classPathId: "classPath:kaplan:mentalista",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:mentalista:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 112,
        text: "",
        classPathId: "classPath:kaplan:mentalista",
        level: 3,
      },
      options: [
        {
          id: "pathOption:kaplan:mentalista:3:wymeczona_jazn",
          kind: "pathOption",
          name: "Wymęczona Jaźń",
          page: 112,
          text: "jeśli cel posiada na sobie co najmniej 2 efekty negatywne wywołane przez Mentalistę, jego Odporność na Magię spada o 2. Jeśli nie posiadał [[Odporności na Magię|keyword:odpornosc_na_magie]], otrzymuje obrażenia magiczne zwiększone o 1.",
          classPathId: "classPath:kaplan:mentalista",
          level: 3,
        },
        {
          id: "pathOption:kaplan:mentalista:3:uleczona_jazn",
          kind: "pathOption",
          name: "Uleczona Jaźń",
          page: 112,
          text: "możesz przeprowadzać rytuał, lecząc umysł sojuszników ze starych ran. Możesz pomóc im wyzbyć się dawnych traum (w tym efektów Fobii i Manii), jak również zmniejszyć w ten sposób [[Szaleństwo|keyword:szalenstwo]] o 1d4. Koszt to 1 godzina czasu oraz 1 j. pyłu magicznego.",
          classPathId: "classPath:kaplan:mentalista",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:mentalista:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 112,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:mentalista",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:mentalista:8:mentalne_zwierciadlo",
          kind: "pathOption",
          name: "Mentalne Zwierciadło",
          page: 112,
          text: "jeśli Kapłan lub dowolny sojusznik miałby zostać objęty negatywnym efektem, na którego sukces wykonuje się rzut na Koncentrację lub Odwagę, może zniwelować go i wybrać rzucającego jako cel tego efektu. Efekt może aktywować się raz na godzinę.",
          classPathId: "classPath:kaplan:mentalista",
          level: 8,
        },
        {
          id: "pathOption:kaplan:mentalista:8:tarcza_umyslu",
          kind: "pathOption",
          name: "Tarcza Umysłu",
          page: 112,
          text: "trafienia krytyczne zdolności z Księgi Dominacji i Cienia zwiększają kolejną [[Osłonę|keyword:oslona]] rzuconą na sojusznika o 1/10 INT. Zwiększa szansę na trafienie krytyczne o 1/10 INT.",
          classPathId: "classPath:kaplan:mentalista",
          level: 8,
          grants: [
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 0,
              per: { of: "INT", every: 10 },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:mentalista:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 112,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:mentalista",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:mentalista:12:glowa_nie_od_parady",
          kind: "pathOption",
          name: "Głowa nie od parady",
          page: 112,
          text: "zamiast użyć „Parady”, możesz użyć dowolnej zdolności ofensywnej typu „Cień” lub „Dominacja” w celu redukcji obrażeń od ataku (przed redukcją przez Pancerz) o wartość obrażeń ze zdolności. Jeśli twoja wartość będzie wyższa, nadmiar przechodzi na atakującego jako obrażenia [[prawdziwe|keyword:prawdziwe]].",
          classPathId: "classPath:kaplan:mentalista",
          level: 12,
        },
        {
          id: "pathOption:kaplan:mentalista:12:manipulacja_emocji",
          kind: "pathOption",
          name: "Manipulacja emocji",
          page: 112,
          text: "umożliwia naginać skruchę i poczucie winy wrogów. Możesz wydać 3 Energii 1 Punkt Przygotowania, by zresetować czasy odnowienia „Pokuty” i „Zarzutu”.",
          classPathId: "classPath:kaplan:mentalista",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:mentalista:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 112,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:mentalista",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:mentalista:17:natlok_mysli",
          kind: "pathOption",
          name: "Natłok myśli",
          page: 112,
          text: "„Natarcie Umysłu” staje się darmową reakcją, z szansą na sukces zmniejszoną o 25. Można użyć jej 2 razy na kolejkę inicjatywy.",
          classPathId: "classPath:kaplan:mentalista",
          level: 17,
        },
        {
          id: "pathOption:kaplan:mentalista:17:zle_emocje",
          kind: "pathOption",
          name: "Złe emocje",
          page: 112,
          text: "otrzymujesz zdolność „Uderzenie Wizji” z Księgi Cienia. Efekty dodatkowe obejmują również „Natarcie Umysłu” i zwiększają kostkę obrażeń tej zdolności z 1d4 do 1d6.",
          classPathId: "classPath:kaplan:mentalista",
          level: 17,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:cien:uderzenie_wizji",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:mentalista:23",
        kind: "pathLevel",
        name: "Poziom 23",
        page: 112,
        text: "Wybierz 1 z poniższych:",
        classPathId: "classPath:kaplan:mentalista",
        level: 23,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:mentalista:23:kontrola_umyslu",
          kind: "pathOption",
          name: "Kontrola Umysłu",
          page: 112,
          text: "możesz przeprowadzić rytuał na unieruchomionej, przytomnej istocie, by zmienić ją w twojego oddanego sojusznika. Będzie traktował Cię jak bliskiego przyjaciela. Szczegóły rytuału są opisane w tabeli.",
          classPathId: "classPath:kaplan:mentalista",
          level: 23,
          refs: ["table:tabela_kontroli_umyslu"],
        },
        {
          id: "pathOption:kaplan:mentalista:23:nadanie_swiadomosci",
          kind: "pathOption",
          name: "Nadanie Świadomości",
          page: 112,
          text: "możesz nadać umysł przedmiotowi, który go nie posiada. Może udzielić informacji jakich był świadkiem gdy jeszcze nie był świadomy i służyć u twojego boku, według tabeli. Rytuał trwa godzinę. Możesz nadać świadomość 1 przedmiotowi na raz – po nadaniu świadomości innemu przedmiotowi, poprzedni ją traci.",
          classPathId: "classPath:kaplan:mentalista",
          level: 23,
          refs: ["table:tabela_nadania_swiadomosci"],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

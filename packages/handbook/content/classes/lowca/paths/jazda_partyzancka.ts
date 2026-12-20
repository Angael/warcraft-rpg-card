import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lowca:jazda_partyzancka",
    kind: "classPath",
    name: "Jazda Partyzancka",
    page: 83,
    images: [
      {
        src: "/wiki/images/classPath/lowca_jazda_partyzancka.avif",
        page: 83,
        width: 603,
        height: 529,
      },
      {
        src: "/wiki/images/classPath/lowca_jazda_partyzancka_02.avif",
        page: 83,
        width: 608,
        height: 512,
      },
    ],
    text: "",
    classId: "class:lowca",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lowca:jazda_partyzancka:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 83,
        text: "",
        classPathId: "classPath:lowca:jazda_partyzancka",
        level: 1,
      },
      options: [
        {
          id: "pathOption:lowca:jazda_partyzancka:1:bliskozasiegowiec",
          kind: "pathOption",
          name: "Bliskozasięgowiec",
          page: 83,
          text: "tracisz dostęp do Księgi Strzelectwa Łowcy, Otrzymujesz dostęp do 1wszego i 2-giego Kręgu Księgi Oręża Wojownika. Otrzymujesz zdolność „Triumf” z tej księgi, jak również zdolność „Gniew” z Księgi Furii Wojownika, nie tracisz jednak dostępu do [[Energii|keyword:energia]].",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:orez:triumf",
            },
            {
              kind: "ability",
              abilityId: "ability:furia:gniew",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:strzelectwo",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:orez",
              maxCircle: 2,
            },
          ],
        },
        {
          id: "pathOption:lowca:jazda_partyzancka:1:dosiadanie_przyjaciela",
          kind: "pathOption",
          name: "Dosiadanie Przyjaciela",
          page: 83,
          text: "zwiększa zasięg [[ruchu|keyword:ruch]] Towarzyszy o +1/+1/+2. Otrzymujesz dostęp do Księgi Manewrów Jeździeckich oraz umiejętność „Jeździectwo” (1) i (2). Szansa na trafienie towarzysza przez ataki i [[strzały|keyword:strzal]] wrogów jest zmniejszona a -15.",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:jezdziectwo",
              rank: 2,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_manewrow_jezdzieckich",
            },
          ],
        },
        {
          id: "pathOption:lowca:jazda_partyzancka:1:opt_3",
          kind: "pathOption",
          name: "+2 STR, +2 CHA",
          page: 83,
          text: "+2 STR, +2 CHA",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STR",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 2,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:jazda_partyzancka:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 83,
        text: "",
        classPathId: "classPath:lowca:jazda_partyzancka",
        level: 3,
      },
      options: [
        {
          id: "pathOption:lowca:jazda_partyzancka:3:kulbaka",
          kind: "pathOption",
          name: "Kulbaka",
          page: 83,
          text: "usuwa karę do szansy na [[Unik|skill:unik]] podczas dosiadania Towarzysza, a szanse na sukces [[reakcji|keyword:reakcja]] Towarzysza zwiększają się o +5. Zwiększa [[Kondycję|keyword:kondycja]] Towarzysza o 2.",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:jazda_partyzancka:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 83,
        text: "",
        classPathId: "classPath:lowca:jazda_partyzancka",
        level: 6,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:jazda_partyzancka:6:adept_broni_jednorecznych",
          kind: "pathOption",
          name: "Adept Broni Jednoręcznych",
          page: 83,
          text: "jeśli korzystasz z broni jednoręcznej, możesz powtarzać akcje typu „Atak”. Każda kolejna akcja tego typu ma szanse na sukces zmniejszoną o -15 (kumuluje się, lecz nie dotyczy akcji darmowych).",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 6,
        },
        {
          id: "pathOption:lowca:jazda_partyzancka:6:adept_broni_dwurecznych",
          kind: "pathOption",
          name: "Adept Broni Dwuręcznych",
          page: 83,
          text: "jeśli korzystasz z broni dwuręcznej i dosiadasz [[wierzchowca|keyword:wierzchowiec]], twój zasięg ataku podst. zwiększony jest o 1,5 j., a [[trafienia krytyczne|keyword:trafienie_krytyczne]] zadają +1/20 STR obrażeń (mnoży się wraz z modyfikatorem).",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 6,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:jazda_partyzancka:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 83,
        text: "",
        classPathId: "classPath:lowca:jazda_partyzancka",
        level: 12,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:lowca:jazda_partyzancka:12:bolas",
          kind: "pathOption",
          name: "Bolas",
          page: 83,
          text: "raz na godzinę, jako darmową akcję typu [[strzał|keyword:strzal]], możesz spowodować Spętanie przeciwnika w zasięgu do 6 j. Szansa akcji ofensywnych Jeźdźca, jak i Towarzysza wobec [[spętanych|keyword:spetanie]] celów rosną o +10.",
          fields: {
            Typ: "strzał",
            "Czas rzucania": "darmowe",
            Zasięg: "6 j.",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 12,
          mechanics: {
            range: {
              base: 6,
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "pathOption:lowca:jazda_partyzancka:12:przejmowanie_ciosu",
          kind: "pathOption",
          name: "Przejmowanie Ciosu",
          page: 83,
          text: "możesz przejąć obrażenia, które otrzymałby twój Towarzysz. Twój Towarzysz może przejąć obrażenia, które otrzymałby Jeździec. Każdy z tych efektów może aktywować się raz na godzinę. Wartości obrażeń liczą się przed redukcją przez [[Pancerz|keyword:pancerz]].",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 12,
        },
        {
          id: "pathOption:lowca:jazda_partyzancka:12:sidla",
          kind: "pathOption",
          name: "Sidła",
          page: 83,
          text: "raz na godzinę możesz umieścić pułapkę jako akcję darmową, o zasięgu zwiększonym o 2 j.",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 12,
        },
        {
          id: "pathOption:lowca:jazda_partyzancka:12:skok_gniewu",
          kind: "pathOption",
          name: "Skok Gniewu",
          page: 83,
          text: "raz na godzinę twój Towarzysz może wykonać skok lądując w maksymalnej odległości 4 j., zadając obrażenia natychmiastowe wrogom na obszarze rozbłysku wokół swojej nowej pozycji o wartości 1d8+1/20 CHA. Jest to pewna akcja typu [[translokacja|keyword:translokacja]], o czasie rzucania 1 tury i koszcie 3 Gniewu, która nie generuje ataków okazji.",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 12,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:jazda_partyzancka:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 83,
        text: "",
        classPathId: "classPath:lowca:jazda_partyzancka",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:jazda_partyzancka:17:jezdzieckie_trafienia",
          kind: "pathOption",
          name: "Jeździeckie Trafienia",
          page: 83,
          text: "podczas „Szarży” lub „Biegu” Towarzysza, możesz wykonać jeden [[atak podstawowy|keyword:atak_podstawowy]] w cel w zasięgu znajdujący się wzdłuż trasy tych akcji. Dodatkowo, tak wzmocniona „Szarża” lub „Bieg” nie wygeneruje ataków okazji. Efekt może się aktywować raz na godzinę.",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 17,
        },
        {
          id: "pathOption:lowca:jazda_partyzancka:17:mistrz_pulapek",
          kind: "pathOption",
          name: "Mistrz Pułapek",
          page: 83,
          text: "podczas „Szarży” lub „Biegu” Towarzysza, możesz rozstawić 2 pułapki w zasięgu zdolności wzdłuż trasy tych akcji. Dodatkowo, tak wzmocniona „Szarża” lub „Bieg” nie wygeneruje Ataków Okazji. Efekt może się aktywować raz na godzinę.",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:jazda_partyzancka:23",
        kind: "pathLevel",
        name: "Poziom 23",
        page: 83,
        text: "",
        classPathId: "classPath:lowca:jazda_partyzancka",
        level: 23,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:jazda_partyzancka:23:grupowe_lowy",
          kind: "pathOption",
          name: "Grupowe Łowy",
          page: 83,
          text: "kiedy dosiadasz Wierzchowca, „Okrzyk bitewny” zapewnia dodatkowo bonus do [[ruchu|keyword:ruch]] +1/+2/+3 na okres 1 tury.",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 23,
        },
        {
          id: "pathOption:lowca:jazda_partyzancka:23:nawalnica_grozy",
          kind: "pathOption",
          name: "Nawałnica Grozy",
          page: 83,
          text: "kiedy dosiadasz Wierzchowca, „Okrzyk bitewny” może wywołać u jednego celu w zasięgu test na [[Strach|keyword:strach_x]] (10).",
          classPathId: "classPath:lowca:jazda_partyzancka",
          level: 23,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

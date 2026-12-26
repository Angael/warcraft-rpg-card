import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:paladyn:kleryk_kuzni",
    kind: "classPath",
    name: "Kleryk Kuźni",
    page: 74,
    images: [
      {
        src: "/wiki/images/classPath/paladyn_kleryk_kuzni.avif",
        page: 74,
        width: 590,
        height: 476,
      },
      {
        src: "/wiki/images/classPath/paladyn_kleryk_kuzni_02.avif",
        page: 74,
        width: 533,
        height: 624,
      },
      {
        src: "/wiki/images/classPath/paladyn_kleryk_kuzni_03.avif",
        page: 74,
        width: 442,
        height: 507,
      },
    ],
    text: "",
    classId: "class:paladyn",
  },
  levels: [
    {
      level: {
        id: "pathLevel:paladyn:kleryk_kuzni:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 74,
        text: "",
        classPathId: "classPath:paladyn:kleryk_kuzni",
        level: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:kleryk_kuzni:1:bron_duszy",
          kind: "pathOption",
          name: "Broń Duszy",
          page: 74,
          text: "rozpoczynając grę Paladyn wybiera jedną z wyjątkowych broni.",
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 1,
        },
        {
          id: "pathOption:paladyn:kleryk_kuzni:1:dary_kuzni",
          kind: "pathOption",
          name: "Dary Kuźni",
          page: 74,
          text: "Kleryk kuźni ma możliwość wzmocnienia przedmiotów swoich i sojuszników (według tabeli). Kiedy Kleryk awansuje na kolejny poziom, ma możliwość wymiany jednego znanego Wzmocnienia na inne dostępne.\n\nWzmocnienie przedmiotu wymaga przebywania w Kuźni przez określony czas [podany przy opisie wzmocnienia]. Otrzymuje dodatkowo wzmocnienie „Kowal”, które nie wlicza się do limitu z tabeli. Nie można wielokrotnie wzmocnić jednego przedmiotu.",
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 1,
        },
        {
          id: "pathOption:paladyn:kleryk_kuzni:1:opt_3",
          kind: "pathOption",
          name: "+3 STR lub +3 PER",
          page: 74,
          text: "+3 STR lub +3 PER",
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 1,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "str",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STR",
                      amount: 3,
                    },
                  ],
                },
                {
                  id: "per",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "PER",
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
        id: "pathLevel:paladyn:kleryk_kuzni:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 74,
        text: "",
        classPathId: "classPath:paladyn:kleryk_kuzni",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:kleryk_kuzni:4:walka_oburacz",
          kind: "pathOption",
          name: "Walka oburącz",
          page: 74,
          text: "jeśli używasz dwóch broni jednoręcznych, po wykonaniu ataku jedną z nich, możesz wykonać atak drugą z nich jako darmową akcję. Dodatkowy atak może wystąpić raz na turę. Dodatkowo zwiększa WS o 3.",
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 4,
          grants: [{ kind: "characteristic", stat: "WS", amount: 3 }],
        },
        {
          id: "pathOption:paladyn:kleryk_kuzni:4:wewnetrzny_ogien",
          kind: "pathOption",
          name: "Wewnętrzny Ogień",
          page: 74,
          text: "możesz wykorzystać pokłady swojej wewnętrznej siły, by przywrócić sobie część utraconej żywotności. Raz na godzinę, możesz jako darmową akcję przywrócić sobie 1d6+1/5 poziomu [[Życia|keyword:zycie]].",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 4,
          mechanics: {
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
          id: "pathOption:paladyn:kleryk_kuzni:4:inzynier",
          kind: "pathOption",
          name: "Inżynier",
          page: 74,
          text: "zyskujesz dostęp do Księgi Technologii. Otrzymujesz za darmo zdolność „Majster” oraz 4 PU do wydania na projekty z tejże Księgi.",
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 4,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_technologii:majster",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_technologii",
            },
            {
              kind: "abilityPoints",
              amount: 4,
              schoolIds: ["abilitySchool:ksiega_technologii"],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:kleryk_kuzni:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 74,
        text: "",
        classPathId: "classPath:paladyn:kleryk_kuzni",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:kleryk_kuzni:9:ogien_kuzni",
          kind: "pathOption",
          name: "Ogień Kuźni",
          page: 74,
          text: "otrzymujesz dostęp do 1-wszego i 2-giego Kręgu Księgi Ognia Maga. Zyskujesz 2 PU do wydania na zdolności z tej Księgi. Modyfikatory obrażeń dla zdolności z tej księgi zmieniają się na przeliczniki z Charyzmy [zamiast Inteligencji].",
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 9,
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
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:ksiega_ognia",
              note: "Modyfikatory obrażeń dla zdolności z tej księgi zmieniają się na przeliczniki z Charyzmy [zamiast Inteligencji].",
            },
          ],
        },
        {
          id: "pathOption:paladyn:kleryk_kuzni:9:swiety_kuzni",
          kind: "pathOption",
          name: "Święty Kuźni",
          page: 74,
          text: "jeśli trafiłeś atakiem lub [[strzałem podstawowym|keyword:strzal_podstawowy]] wroga, możesz rzucić na sojusznika [nie siebie] zdolność o czasie rzucania 1 tury jako akcję darmową. Może wystąpić raz na turę.",
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 9,
        },
        {
          id: "pathOption:paladyn:kleryk_kuzni:9:roztapiajace_ataki",
          kind: "pathOption",
          name: "Roztapiające ataki",
          page: 74,
          text: "[[trafienia krytyczne|keyword:trafienie_krytyczne]] ataków i strzałów podstawowych Kleryka zadają [[obrażenia prawdziwe|keyword:prawdziwe]]. Zwiększa szansę na trafienie krytyczne Kleryka o 3%.",
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 9,
          grants: [{ kind: "derivedStat", stat: "criticalChance", amount: 3 }],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:kleryk_kuzni:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 74,
        text: "",
        classPathId: "classPath:paladyn:kleryk_kuzni",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:kleryk_kuzni:13:boski_kowal",
          kind: "pathOption",
          name: "Boski Kowal",
          page: 74,
          text: "każda istota, która dzierży jeden ze Wzmocnionych przez Ciebie przedmiotów, ma możliwość osłonięcia się mocą Kleryka. Kiedy istota otrzymuje obrażenia, może wybrać, by otrzymać jedynie ich połowę [decyzja może być podjęta po poznaniu wartości obrażeń]. Efekt może wystąpić raz na godzinę na cel.",
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 13,
        },
        {
          id: "pathOption:paladyn:kleryk_kuzni:13:cierpliwosc_i_skupienie",
          kind: "pathOption",
          name: "Cierpliwość i Skupienie",
          page: 74,
          text: "kiedy zdajesz z sukcesem test na „Koncentrację”, regenerujesz 3 punkty [[Życia|keyword:zycie]] i 2 punkty [[Energii|keyword:energia]].",
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 13,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:kleryk_kuzni:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 74,
        text: "",
        classPathId: "classPath:paladyn:kleryk_kuzni",
        level: 18,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:kleryk_kuzni:18:dar_kuzni",
          kind: "pathOption",
          name: "Dar Kuźni",
          page: 74,
          text: "jeśli masz wykupioną zdolność „Dar Królów”, zostajesz nią również pasywnie objęty. Dodatkowo, jeśli używasz „Daru Królów”, by wzmocnić sojusznika dzierżącego jeden ze wzmocnionych przez Ciebie przedmiotów, wszyscy inni sojusznicy dzierżący Wzmocnione przedmioty zostają nim objęci (wersją podstawową zdolności „Dar Królów”).",
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 18,
        },
        {
          id: "pathOption:paladyn:kleryk_kuzni:18:golem_kuzni",
          kind: "pathOption",
          name: "Golem Kuźni",
          page: 74,
          text: "możesz wykuć potężnego Golema. Wykucie zajmuje 12 godzin i wymaga surowców o koszcie 15 złotych monet. Możesz kontrolować na raz maksymalnie 1 Golema.",
          summons: [
            { text: "potężnego Golema", creatures: ["creature:golem_kuzni"] },
          ],
          classPathId: "classPath:paladyn:kleryk_kuzni",
          level: 18,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:szaman:kultysta_mlota_zmierzchu",
    kind: "classPath",
    name: "Kultysta Młota Zmierzchu",
    page: 144,
    images: [
      {
        src: "/wiki/images/classPath/szaman_kultysta_mlota_zmierzchu.avif",
        page: 144,
        width: 590,
        height: 669,
      },
      {
        src: "/wiki/images/classPath/szaman_kultysta_mlota_zmierzchu_02.avif",
        page: 144,
        width: 609,
        height: 475,
      },
    ],
    text: "",
    classId: "class:szaman",
  },
  levels: [
    {
      level: {
        id: "pathLevel:szaman:kultysta_mlota_zmierzchu:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 144,
        text: "",
        classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
        level: 14,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:kultysta_mlota_zmierzchu:14:dziedzictwo_cho_galla",
          kind: "pathOption",
          name: "Dziedzictwo Cho’Galla",
          page: 144,
          text: "zapewnia +5 WS. Po sukcesie ataku podstawowego (wykonano rzut na obrażenia), twoja następna zdolność w tej turze zyskuje bonus +2 do obrażeń / uzdrowienia / [[osłony|keyword:oslona]] (+1 jeśli grad lub obszarowe).",
          classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          level: 14,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: 5,
            },
          ],
        },
        {
          id: "pathOption:szaman:kultysta_mlota_zmierzchu:14:dziedzictwo_benedictusa",
          kind: "pathOption",
          name: "Dziedzictwo Benedictusa",
          page: 144,
          text: "postać zyskuje +3 CHA za każdy posiadany poziom „Ukrycia”, jak również +1 do Energii za każdy posiadany poziom „Blefowania”. Jeśli postać ma przynajmniej 40 CHA, zyskuje +1 [[Odporności na Magię|keyword:odpornosc_na_magie]].",
          classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          level: 14,
          grants: [
            {
              kind: "derivedStat",
              stat: "resistance",
              amount: 0,
              per: { of: "CHA", every: 40, max: 1 },
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 0,
              per: { of: "skill:ukrycie", every: 1, times: 3 },
            },
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 0,
              per: { of: "skill:blefowanie", every: 1 },
            },
          ],
        },
        {
          id: "pathOption:szaman:kultysta_mlota_zmierzchu:1:moc_elementium",
          kind: "pathOption",
          name: "Moc Elementium",
          page: 144,
          text: "Szaman ma możliwość nasycenia pancerza lub broni do walki wręcz mocą żywiołów. Proces zajmuje 30 minut i wymaga 1 [[Punktu Przygotowania|keyword:punkty_przygotowania]]. Daje elementowi pancerza +0,25 Pancerza, a w przypadku broni zwiększa jej obrażenia o +1, ale zmniejsza szansę na trafienie -5. Kultysta może mieć wzmocnionych na raz do 1/10 SPT przedmiotów. Zdjęcie wzmocnienia trwa 10 minut i nie wymaga obecności przedmiotu.",
          classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          level: 14,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:kultysta_mlota_zmierzchu:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 144,
        text: "",
        classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
        level: 1,
      },
      options: [
        {
          id: "pathOption:szaman:kultysta_mlota_zmierzchu:1:dominacja_zywiolow",
          kind: "pathOption",
          name: "Dominacja Żywiołów",
          page: 144,
          text: "Szaman traci dostęp do Księgi Harmonii Żywiołów, nie otrzymuje zdolności „Moc Duchów”. Kultysta zyskuje dostęp do Księgi Zmierzchu i otrzymuje zawartą w niej zdolność „Dziedzictwo Czarnego Imperium”.",
          classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          level: 1,
          grants: [
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:harmonia_zywiolow",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_zmierzchu",
            },
            {
              kind: "abilityLoss",
              abilityId: "ability:harmonia_zywiolow:moc_duchow",
            },
            {
              kind: "ability",
              abilityId:
                "ability:ksiega_zmierzchu:dziedzictwo_czarnego_imperium",
            },
          ],
        },
        {
          id: "pathOption:szaman:kultysta_mlota_zmierzchu:1:3_spt_2_sta_2_int_10_szalenstwa",
          kind: "pathOption",
          name: "+3 SPT, +2 STA, -2 INT, +10 Szaleństwa",
          page: 144,
          text: "+3 SPT, +2 STA, -2 INT, +10 Szaleństwa",
          classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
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
        id: "pathLevel:szaman:kultysta_mlota_zmierzchu:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 144,
        text: "",
        classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
        level: 4,
      },
      options: [
        {
          id: "pathOption:szaman:kultysta_mlota_zmierzchu:4:bastion_szalenstwa",
          kind: "pathOption",
          name: "Bastion Szaleństwa",
          page: 144,
          text: "Maksymalne Życie Kultysty rośnie o +2 za każde 15 posiadanych przez niego Punktów Szaleństwa. Jeśli punkty Szaleństwa osiągną wartość 80, postać zyskuje +1 [[Odporności na Magię|keyword:odpornosc_na_magie]].",
          classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          level: 4,
          grants: [
            {
              kind: "derivedStat",
              stat: "resistance",
              amount: 0,
              per: { of: "madness", every: 80, max: 1 },
            },
            {
              kind: "resourceMax",
              resource: "health",
              amount: 0,
              per: { of: "madness", every: 15, times: 2 },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:kultysta_mlota_zmierzchu:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 144,
        text: "",
        classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:kultysta_mlota_zmierzchu:9:moc_niszczyciela",
          kind: "pathOption",
          name: "Moc Niszczyciela",
          page: 144,
          text: "obrażenia od zdolności w przedziale trafienia krytycznego stają się obrażeniami [[prawdziwymi|keyword:prawdziwe]]. Jeśli postać zadaje obrażenia prawdziwe, ich wartość rośnie o +1/5 poziomu postaci. Zwiększa szansę na trafienie krytyczne o +2%.",
          classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          level: 9,
          grants: [{ kind: "derivedStat", stat: "criticalChance", amount: 2 }],
        },
        {
          id: "pathOption:szaman:kultysta_mlota_zmierzchu:9:tysiaclecia_zniewolenia",
          kind: "pathOption",
          name: "Tysiąclecia zniewolenia",
          page: 144,
          text: "zwiększa obrażenia Żywiołaków przyzwanych przez Szamana o +1, a ich szansę na sukces akcji ofensywnych o +5. Efekty podwajają się na poziomie 16-tym. Przywołani przez Kultystę Furiaci zyskują +5 punktów Maksymalnego Życia. Zwiększa obrażenia Szamana i jego Żywiołaków przeciwko istotom tytanicznym i ich sługom o +2.",
          classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          level: 9,
        },
        {
          id: "pathOption:szaman:kultysta_mlota_zmierzchu:9:niejasne_wizje",
          kind: "pathOption",
          name: "Niejasne Wizje",
          page: 144,
          text: "w czasie Snu (co najmniej 4 godziny) Kultysta może pogrążyć się w wizjach. Musi wykonać test na Szaleństwo (średni) – jeśli nie zda, otrzymuje punkty Szaleństwa. Jeśli zaś zda, zyskuje 1 Punkt Szaleństwa, a wszystkie akcje i reakcje (poza darmowymi) w ciągu kolejnego dnia jakie wykona mają +1/10 SPT szansy na sukces.",
          classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          level: 9,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:kultysta_mlota_zmierzchu:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 144,
        text: "",
        classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:kultysta_mlota_zmierzchu:22:dary_c_thuna",
          kind: "pathOption",
          name: "Dary C’Thuna",
          page: 144,
          text: "postać zyskuje 1 wybraną Mutację. Jeśli przy rzucie na sukces zdolności wyrzucisz 11, 22, 33, 44, 55 ,66, 77, 88 lub 99, rzucasz na efekt z tabeli. Postać zyskuje dostęp do 1. i 2. Kręgu Księgi Cienia Kapłana i 8 PU do wykupienia na zdolności z tej Księgi.",
          classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          level: 22,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:cien",
              maxCircle: 2,
            },
            {
              kind: "abilityPoints",
              amount: 8,
              schoolIds: ["abilitySchool:cien"],
            },
          ],
        },
        {
          id: "pathOption:szaman:kultysta_mlota_zmierzchu:22:zywiolowe_wywyzszenie",
          kind: "pathOption",
          name: "Żywiołowe Wywyższenie",
          page: 144,
          text: "postać przełamuje ograniczenia śmiertelności i staje się Żywiołakiem. Zyskuje +10 Maksymalnego Życia i Energii. Wybierz jeden z Żywiołów, a otrzymasz dodatkowe bonusy:\n- Powietrze – zwiększa szansę na trafienie krytyczne o +2% i zapewnia dodatkową reakcję na turę.\n- Ogień – zwiększa obrażenia od zdolności o +1. Jeśli zdolność pozwala Ci dorzucić dodatkową kostkę obrażeń przy wyrzuceniu wartości X, efekt aktywuje się już przy X-1.\n- Ziemia – postać zyskuje dodatkowo +20 do Maksymalnego Życia.\n- Woda – na początku każdej tury regenerujesz dodatkowo 1 punkt Energii. Wybranie danego Żywiołu wymaga dostępu do zdolności jego 3-ciego Kręgu.",
          classPathId: "classPath:szaman:kultysta_mlota_zmierzchu",
          level: 22,
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 10,
            },
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 10,
            },
            {
              kind: "choice",
              id: "zywiol",
              options: [
                {
                  id: "powietrze",
                  label: "Powietrze",
                  grants: [
                    { kind: "derivedStat", stat: "criticalChance", amount: 2 },
                    { kind: "derivedStat", stat: "reactions", amount: 1 },
                  ],
                },
                {
                  id: "ogien",
                  label: "Ogień",
                  grants: [
                    {
                      kind: "modifySchool",
                      books: "all",
                      ops: [{ op: "addValue", value: "damage", formula: "1" }],
                    },
                  ],
                },
                {
                  id: "ziemia",
                  grants: [
                    {
                      kind: "resourceMax",
                      resource: "health",
                      amount: 20,
                    },
                  ],
                },
                {
                  id: "woda",
                  label: "Woda",
                  grants: [],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

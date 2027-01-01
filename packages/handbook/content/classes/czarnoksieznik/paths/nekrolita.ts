import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:czarnoksieznik:nekrolita",
    kind: "classPath",
    name: "Nekrolita",
    page: 154,
    images: [
      {
        src: "/wiki/images/classPath/czarnoksieznik_nekrolita.avif",
        page: 154,
        width: 612,
        height: 547,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_nekrolita_02.avif",
        page: 154,
        width: 595,
        height: 468,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_nekrolita_03.avif",
        page: 155,
        width: 576,
        height: 613,
      },
      {
        src: "/wiki/images/classPath/czarnoksieznik_nekrolita_04.avif",
        page: 155,
        width: 1261,
        height: 815,
      },
    ],
    text: "",
    classId: "class:czarnoksieznik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:czarnoksieznik:nekrolita:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 154,
        text: "",
        classPathId: "classPath:czarnoksieznik:nekrolita",
        level: 1,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:nekrolita:1:nekromanta_legionu",
          kind: "pathOption",
          name: "Nekromanta Legionu",
          page: 154,
          text: "postać zyskuje dostęp do Zakazanej Księgi Nekromancji. Otrzymuje zdolność „Kolekcjoner Dusz” z tejże księgi, jak również bonusy do Cech: +2 STA, +3 INT, +3 SPT. Postać traci dostęp do Księgi Zniszczenia.",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
            {
              kind: "ability",
              abilityId: "ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:zakazana_ksiega_nekromancji",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:zniszczenie",
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:nekrolita:1:rycerz_zaglady",
          kind: "pathOption",
          name: "Rycerz Zagłady",
          page: 154,
          text: "postać zyskuje dostęp do Czarnej Księgi Śmierci, jak również otrzymuje zdolność „Moc Runiczna”. Postać zyskuje dostęp do pancerzy lekkich, jak również bonusy do Cech: +4 WS, +4 STR, +4 STA. Postać traci dostęp do Księgi Zniszczenia.",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "WS",
              amount: 4,
            },
            {
              kind: "characteristic",
              stat: "STR",
              amount: 4,
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 4,
            },
            {
              kind: "ability",
              abilityId: "ability:czarna_ksiega_smierci:moc_runiczna",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:czarna_ksiega_smierci",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:zniszczenie",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:nekrolita:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 154,
        text: "",
        classPathId: "classPath:czarnoksieznik:nekrolita",
        level: 4,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:nekrolita:4:ostatni_rozkaz",
          kind: "pathOption",
          name: "Ostatni Rozkaz",
          page: 154,
          text: "Demony przywołane przez postać są przepełnione mocą nekromancji.\n\nKiedy przywołany demon umiera, na początku najbliższej tury Nekrolity powstaje w miejscu swojego upadku (lub najbliższym wolnym miejscu) mając 1 punkt Życia i może wykonać standardowo swoją turę, bo czym upada ponownie. Efekt może wystąpić jednorazowo na przyzwanie Demona.",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 4,
        },
        {
          id: "pathOption:czarnoksieznik:nekrolita:4:opt_2",
          kind: "pathOption",
          name: "+2 INT lub +2 STA",
          page: 154,
          text: "+2 INT lub +2 STA",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 4,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "int",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "INT",
                      amount: 2,
                    },
                  ],
                },
                {
                  id: "sta",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 2,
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
        id: "pathLevel:czarnoksieznik:nekrolita:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 154,
        pageEnd: 155,
        text: "",
        classPathId: "classPath:czarnoksieznik:nekrolita",
        level: 8,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:nekrolita:8:plugawa_przemiana",
          kind: "pathOption",
          name: "Plugawa Przemiana",
          page: 154,
          text: "postać staje się Nieumarła: nie musi już oddychać, jeść, spać ani pić. Nieumarły może jednak spożywać przygotowane potrawy i napoje, czerpiąc z nich normalne korzyści. Nekrolita zyskuje dodatkowe zdolności rasowe „Wola Nieumarłego” i „Przegniły Umysł”, jak również bonusy do Cech: +2 PER, +3 SPT, -2 CHA.",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 8,
          grants: [
            {
              kind: "characteristic",
              stat: "PER",
              amount: 2,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "CHA",
              amount: -2,
            },
            {
              kind: "ability",
              abilityId: "ability:nieumarli:wola_nieumarlego",
            },
            { kind: "ability", abilityId: "ability:nieumarli:przegnily_umysl" },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:nekrolita:8:ofiara_z_dusz",
          kind: "pathOption",
          name: "Ofiara z Dusz",
          page: 154,
          text: "Nekrolita może zużyć 1 punkt Mocy Runicznej albo 2 Fragmenty Duszy, by jako akcja darmowa zwiększyć do końca tury szansę na sukces akcji ofensywnych wszystkich swoich istot przywołanych o +5, jak również przywrócić im sumarycznie 1/5 poziomu (d4+1) punktów Życia (Czarnoksiężnik dzieli pulę w dowolny wybrany przez siebie sposób). Można użyć raz na turę.",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 8,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:czarnoksieznik:nekrolita:8:nekrotyczna_agonia",
          kind: "pathOption",
          name: "Nekrotyczna Agonia",
          page: 154,
          pageEnd: 155,
          text: "na początku walki (jako akcja darmowa) lub w dowolnym jej momencie (akcja typu „Inne” za 0,5 tury) możesz wybrać istotę w zasięgu do 15 j. i objąć ją wersją zdolności „Agonia”, która jest większą klątwą i, utrzymuje się aż 10 tur. Efektu można użyć nie częściej niż raz na godzinę.",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "0,5 tury [na początku walki: darmowe]",
            Zasięg: "15 j.",
          },
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 8,
          mechanics: {
            range: {
              base: 15,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "pathOption:czarnoksieznik:nekrolita:8:pozywka_z_dusz",
          kind: "pathOption",
          name: "Pożywka z dusz",
          page: 154,
          text: "za każdym razem, gdy upada przyjazna istota nieumarła (zostaje zniszczona lub kończy się jej czas [[przywołania|keyword:przywolanie]]), Nekrolita może przekierować jej esencję do wybranego przez siebie Demona.\n\nDemon ten otrzyma w swojej najbliższej turze bonus +1 do obrażeń, +5 do szansy na sukces akcji ofensywnych, jak również będzie mógł wykonać jedną darmową akcję „Ruch”. Ten efekt nie kumuluje się.",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:nekrolita:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 154,
        text: "",
        classPathId: "classPath:czarnoksieznik:nekrolita",
        level: 13,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:nekrolita:13:spaczone_fragmenty_nekromanta_legionu",
          kind: "pathOption",
          name: "Spaczone Fragmenty [Nekromanta Legionu]",
          page: 154,
          text: "jeśli w ciągu tury zużyłeś co najmniej 3 Fragmenty Duszy, koszt użycia wszystkich zdolności z Księgi Demonologii lub Cierpienia w twojej kolejnej turze jest zredukowany o 1 punkt Energii.\n\nTwoje istoty przywołane zyskują 1 punkt Odporności na Magię.\n\nKiedy staniesz się Liszem, zyskujesz zdolności „Zaczerpnięcie Życia” i „Niestabilna Teleportacja” z Księgi Zniszczenia (mimo braku dostępu do jej pozostałych zdolności).",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 13,
        },
        {
          id: "pathOption:czarnoksieznik:nekrolita:13:runy_z_argus_rycerz_zaglady",
          kind: "pathOption",
          name: "Runy z Argus [Rycerz Zagłady]",
          page: 154,
          text: "możesz wybrać 1 dodatkowy talent poziomu 5-tego.\n\nJeśli posiadasz talent „Władca Śmierci”, zyskujesz zdolności „Cios Krzyżowca”, „Święte Porażenie” i „Konsekracja” z księgi Pomsty Paladyna. Możesz zyskać te bonusy do zdolności Rycerza Śmierci, które pochodzą z wyboru Mocy Nieczystej.\n\nJeśli posiadasz inny talent poziomu 10., a w ciągu tury zużyłeś przynajmniej 2 punkty Mocy Runicznej, na jej koniec możesz jako akcja natychmiastowa (darmowa) zadać celowi w zasięgu 10 j. 1d6+1 punktów obrażeń [[prawdziwych|keyword:prawdziwe]] lub przywrócić dwukrotność tej wartości punktów Życia jednej ze swoich istot przywołanych.",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 13,
          grants: [
            {
              kind: "choice",
              id: "extra_talent",
              options: [
                {
                  id: "imp_onujacy_ochroniarze",
                  grants: [
                    {
                      kind: "ability",
                      abilityId:
                        "talent:czarnoksieznik:5:imp_onujacy_ochroniarze",
                    },
                  ],
                },
                {
                  id: "grymuar",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:czarnoksieznik:5:grymuar",
                    },
                  ],
                },
                {
                  id: "potega_samotnosci",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:czarnoksieznik:5:potega_samotnosci",
                    },
                  ],
                },
              ],
            },
            {
              kind: "ability",
              abilityId: "ability:pomsta:cios_krzyzowca",
              when: { has: "talent:rycerz_smierci:10:wladca_smierci" },
            },
            {
              kind: "ability",
              abilityId: "ability:pomsta:swiete_porazenie",
              when: { has: "talent:rycerz_smierci:10:wladca_smierci" },
            },
            {
              kind: "ability",
              abilityId: "ability:ochrona:konsekracja",
              when: { has: "talent:rycerz_smierci:10:wladca_smierci" },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:nekrolita:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 154,
        pageEnd: 155,
        text: "",
        classPathId: "classPath:czarnoksieznik:nekrolita",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:nekrolita:17:pomor",
          kind: "pathOption",
          name: "Pomór",
          page: 154,
          pageEnd: 155,
          text: "zwiększa obrażenia zdolności „Agonia” o +1.\n\nKiedy cel objęty zdolnością traci przytomność, czas działania „Agonii” zostaje wydłużony o 3 tury. Zdolność ta zadaje 200% obrażeń nieprzytomnym celom.\n\nJeśli cel objęty „Agonią” umrze po otrzymaniu obrażeń od tej zdolności przynajmniej raz w czasie okresu braku przytomności, Nekrolita zregeneruje 1 punkt Energii, jak również będzie mógł użyć na nim zdolności „Ożywione Zwłok” jako akcji darmowej.",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 17,
          grants: [
            {
              kind: "modifyAbility",
              abilityId: "ability:cierpienie:agonia",
              ops: [{ op: "addValue", value: "damage", formula: "1" }],
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:nekrolita:17:umysl_spaczenia_i_smierci",
          kind: "pathOption",
          name: "Umysł Spaczenia i Śmierci",
          page: 154,
          pageEnd: 155,
          text: "postać może wygenerować sobie 4 punkty [[Szaleństwa|keyword:szalenstwo]], by jako akcja darmowa uzyskać 1 punkt Mocy Runicznej lub 2 Fragmenty Duszy. Zwiększa zasięg zdolności Nekrolity o 1/25 Szaleństwa. Jeśli postać posiada 90 Szaleństwa lub więcej, zyskuje dodatkowo 2 punkty Odporności na Magię.",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 17,
          grants: [
            {
              kind: "modifySchool",
              books: "all",
              ops: [
                {
                  op: "addRange",
                  amount: 0,
                  per: { of: "madness", every: 25 },
                },
              ],
            },
            {
              kind: "derivedStat",
              stat: "resistance",
              amount: 0,
              per: { of: "madness", every: 90, times: 2, max: 2 },
            },
          ],
        },
        {
          id: "pathOption:czarnoksieznik:nekrolita:17:infuzja",
          kind: "pathOption",
          name: "Infuzja",
          page: 154,
          pageEnd: 155,
          text: "korzystając z energii poległych sług możesz wzmacniać nowo przywołane istoty. Za każdym razem, gdy upada istota przywołana (ginie lub jej czas [[przywołania|keyword:przywolanie]] kończy się), zyskujesz 1 ładunek tej zdolności – możesz posiadać maksymalnie 10 ładunków Infuzji, które są tracone w tempie 1 na godzinę poza walką.\n\nKiedy przywołujesz istotę, możesz wydać odpowiednią ilość ładunków (wedle tabeli), by przywoływana istota otrzymała wskazany bonus.",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 17,
          refs: ["table:tabela_infuzji_nekrolity"],
        },
        {
          id: "pathOption:czarnoksieznik:nekrolita:17:spaczony_zniwiarz",
          kind: "pathOption",
          name: "Spaczony Żniwiarz",
          page: 154,
          pageEnd: 155,
          text: "kiedy trafiasz we wroga atakiem podstawowym (wykonano rzut na obrażenia), możesz rzucić na niego zdolność „Agonia” jako akcję darmową. Zapewnia bonus +4 do Walki Wręcz (WS), jak i +2 do Ducha (SPT).",
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 17,
          grants: [
            { kind: "characteristic", stat: "WS", amount: 4 },
            { kind: "characteristic", stat: "SPT", amount: 2 },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:czarnoksieznik:nekrolita:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 154,
        text: "",
        classPathId: "classPath:czarnoksieznik:nekrolita",
        level: 22,
      },
      options: [
        {
          id: "pathOption:czarnoksieznik:nekrolita:22:szczyt_nekromancji_otchlani",
          kind: "pathOption",
          name: "Szczyt Nekromancji Otchłani",
          page: 154,
          pageEnd: 155,
          text: "możesz przywołać z głębi Otchłani straszliwego Ur’zula. Istota pojawia się na 1 minutę. Akcja zajmuje 1 turę, jest pewna i może być wykonana jedynie raz na dzień. Jej koszt to 4 punkty Życia, 4 Energii jak również 4 Fragmenty Duszy / 2 punkty Mocy Runicznej.",
          summons: [{ text: "Ur’zula", creatures: ["creature:ur_zul"] }],
          classPathId: "classPath:czarnoksieznik:nekrolita",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

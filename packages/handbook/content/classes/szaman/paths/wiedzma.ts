import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:szaman:wiedzma",
    kind: "classPath",
    name: "Wiedźma",
    page: 141,
    images: [
      {
        src: "/wiki/images/classPath/szaman_wiedzma.avif",
        page: 141,
        width: 542,
        height: 438,
      },
      {
        src: "/wiki/images/classPath/szaman_wiedzma_02.avif",
        page: 141,
        width: 566,
        height: 659,
      },
    ],
    text: "",
    classId: "class:szaman",
  },
  levels: [
    {
      level: {
        id: "pathLevel:szaman:wiedzma:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 141,
        text: "",
        classPathId: "classPath:szaman:wiedzma",
        level: 1,
      },
      options: [
        {
          id: "pathOption:szaman:wiedzma:1:kociol_wiedzmy",
          kind: "pathOption",
          name: "Kocioł Wiedźmy",
          page: 141,
          text: "Szaman zyskuje potężny przedmiot – Zaklęty Kocioł, który zapewnia mu bonusy. Szczegóły dotyczące jego działania znajdują się w suplemencie.",
          classPathId: "classPath:szaman:wiedzma",
          level: 1,
        },
        {
          id: "pathOption:szaman:wiedzma:1:szaty_obrzadkow",
          kind: "pathOption",
          name: "Szaty Obrządków",
          page: 141,
          text: "za każdy element pancerza typu skóra na wyposażeniu otrzymujesz +1 AGY, +1 STA. Za każdy element pancerza typu tkanina na wyposażeniu otrzymujesz +2 INT, +1 SPT.",
          classPathId: "classPath:szaman:wiedzma",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "AGY",
              amount: 0,
              per: { of: "leatherPieces", every: 1 },
            },
            {
              kind: "characteristic",
              stat: "STA",
              amount: 0,
              per: { of: "leatherPieces", every: 1 },
            },
            {
              kind: "characteristic",
              stat: "INT",
              amount: 0,
              per: { of: "clothPieces", every: 1, times: 2 },
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 0,
              per: { of: "clothPieces", every: 1 },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:wiedzma:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 141,
        text: "",
        classPathId: "classPath:szaman:wiedzma",
        level: 3,
      },
      options: [
        {
          id: "pathOption:szaman:wiedzma:3:lesne_przywolance",
          kind: "pathOption",
          name: "Leśne Przywołańce",
          page: 141,
          text: "każda istota przyzwana przez Wiedźmę otrzymuje +1 [[Odporności na Magię|keyword:odpornosc_na_magie]], +5 szansy na sukces akcji ofensywnych i zadaje +1 obrażeń.",
          classPathId: "classPath:szaman:wiedzma",
          level: 3,
        },
        {
          id: "pathOption:szaman:wiedzma:3:2_sta_2_spt",
          kind: "pathOption",
          name: "+2 STA, +2 SPT",
          page: 141,
          text: "+2 STA, +2 SPT",
          classPathId: "classPath:szaman:wiedzma",
          level: 3,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 2,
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
        id: "pathLevel:szaman:wiedzma:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 141,
        text: "",
        classPathId: "classPath:szaman:wiedzma",
        level: 8,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:szaman:wiedzma:8:soki_wrogow",
          kind: "pathOption",
          name: "Soki Wrogów",
          page: 141,
          text: "możesz uwarzyć dawkę eliksiru z pozostałości pokonanego wroga. Za 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] i 15 minut wytwarzasz miksturę, która daje na 1 dobę bonus równy 1/10 najwyższej Cechy przeciwnika.\n\nWypicie innego eliksiru z tej zdolności usuwa efekty poprzedniego. Z jednego wroga może powstać więcej niż 1 Eliksir. Eliksir jest stabilny przez 3 dni, potem ulega zniszczeniu.",
          classPathId: "classPath:szaman:wiedzma",
          level: 8,
        },
        {
          id: "pathOption:szaman:wiedzma:8:soki_przyjaciela",
          kind: "pathOption",
          name: "Soki Przyjaciela",
          page: 141,
          text: "możesz uwarzyć dawkę eliksiru z krwi sojusznika, którą możesz wypić jedynie ty. Za 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]] i 15 minut wytwarzasz miksturę, która na 1 dobę zmniejsza Maksymalne Życie sojusznika o 1d4, ale w zamian otrzymujesz 1 z jego zdolności rasowych. Można użyć raz na dobę. Eliksir jest stabilny przez 1 dobę.",
          fields: {
            "Czas rzucania": "15 minut",
            Koszt: "1 Punkt Przygotowania",
            Odnowienie: "raz na dobę",
          },
          classPathId: "classPath:szaman:wiedzma",
          level: 8,
          mechanics: {
            cost: [
              {
                resource: "preparation",
                amount: 1,
              },
            ],
            castTime: {
              minutes: 15,
            },
          },
        },
        {
          id: "pathOption:szaman:wiedzma:8:kociol_kolizyjny",
          kind: "pathOption",
          name: "Kocioł Kolizyjny",
          page: 141,
          text: "posyłasz Zaklęty Kocioł w linii (zasięg do 5 j.). Kocioł uderza w pierwszy cel, zadaje mu 3d4+6 obrażeń fizycznych i wywołuje test na [[Ogłuszenie|keyword:ogluszenie_x]] (10). Kocioł otrzymuje przy zderzeniu 1d4+1 obrażeń [[prawdziwych|keyword:prawdziwe]]. Jest to akcja pewna typu („Inne”), o czasie rzucania: 0,5 tury. Można jej użyć raz na 4 tury.",
          classPathId: "classPath:szaman:wiedzma",
          level: 8,
          mechanics: {
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:szaman:wiedzma:8:tele_kotlacja",
          kind: "pathOption",
          name: "Tele-kotłacja",
          page: 141,
          text: "wskakujesz do kotła (oddalonego o max. 3 jednostki od Ciebie) i teleportujesz się z nim na widoczne pole w zasięgu 15 j. Po efekcie znajdujesz się na polu przyległym do Kotła, jak również odzyskujesz 1d4+1 Życia i Energii. Jest to akcja darmowa, do użycia raz na godzinę.",
          fields: {
            "Czas rzucania": "darmowe",
            Zasięg: "15 j.",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:szaman:wiedzma",
          level: 8,
          mechanics: {
            range: {
              base: 15,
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
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:wiedzma:14",
        kind: "pathLevel",
        name: "Poziom 14",
        page: 141,
        text: "",
        classPathId: "classPath:szaman:wiedzma",
        level: 14,
      },
      options: [
        {
          id: "pathOption:szaman:wiedzma:14:dziki_kociol",
          kind: "pathOption",
          name: "Dziki Kocioł",
          page: 141,
          text: "jako akcję darmową możesz przelać wiele mocy w swój Kocioł. Kocioł wystrzeli w 3 wybranych wrogów w zasięgu do 10 j. od siebie pociski zadające 1d4+1 obrażeń [[przebijających|keyword:przebijajace]] [Natura], jak również przyzwie na polach w promieniu do 3 j. 2 Żałosne Impy. Efektu można użyć 3 razy dziennie, maksymalnie 1 raz na turę.",
          summons: [
            {
              text: "2 Żałosne Impy",
              creatures: ["creature:zalosny_imp"],
              count: 2,
            },
          ],
          fields: {
            "Czas rzucania": "darmowe",
            Zasięg: "10 j.",
            Odnowienie: "raz na turę, 3 razy dziennie",
          },
          classPathId: "classPath:szaman:wiedzma",
          level: 14,
          mechanics: {
            range: {
              base: 10,
            },
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:wiedzma:19",
        kind: "pathLevel",
        name: "Poziom 19",
        page: 141,
        text: "",
        classPathId: "classPath:szaman:wiedzma",
        level: 19,
      },
      options: [
        {
          id: "pathOption:szaman:wiedzma:19:rytual_plag",
          kind: "pathOption",
          name: "Rytuał Plag",
          page: 141,
          text: "możesz przeprowadzić 4 godzinny rytuał o koszcie 6 [[Punktów Przygotowania|keyword:punkty_przygotowania]]. Przed jego rozpoczęciem, wybierz jeden z jego możliwych efektów:\n- [[Klątwa|keyword:klatwa_x]] Choroby – istota zapada na ciężką chorobę. Każdej Północy jej maksymalne Życie spada o 3, a kiedy sięgnie 0 istota umiera. Dodatkowo, począwszy od momentu w którym istota straciła w ten sposób co najmniej 15 Maksymalnych Punktów Życia, szansę na sukces jej wszystkich akcji spadają o 20. Klątwę można oczyścić tylko przy użyciu Serca Magii jako źródła mocy, które pochłonie rytuał oczyszczający (lub innego Reliktu lub miejsca wielkiej Mocy). By rzucić zaklęcie, musiałeś widzieć istotę w ciągu ostatniej doby.\n- Spaczenie Ziemi – ziemie w promieniu do 5 kilometrów od miejsca rzucania Rytuału stają się jałowe. Roślinność staje się trująca, a zwierzęta wrogie wszelkiemu innemu życiu. Efekt narasta stopniowo, a pełną siłę osiąga po miesiącu. Po tym czasie Rytuał można powtórzyć, by zwiększyć promień Klątwy o kolejne 5 km. Ziemia pozostaje przeklęta na wieki, chyba że wszelkie życie na jej obszarze zostanie wytępione.\n- Rytuał Życia – rytualnie składasz w ofierze Humanoida. Ty lub inna istota przez Ciebie wybrana (obecna w miejscu rytuału) staje się biologicznie młodsza o 10 lat (o ile zabijany Humanoida nie był w wieku podeszłym).",
          classPathId: "classPath:szaman:wiedzma",
          level: 19,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:krwawy_apostol",
    kind: "classPath",
    name: "Krwawy Apostoł",
    page: 105,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_krwawy_apostol.avif",
        page: 105,
        width: 525,
        height: 594,
      },
      {
        src: "/wiki/images/classPath/kaplan_krwawy_apostol_02.avif",
        page: 105,
        width: 510,
        height: 508,
      },
      {
        src: "/wiki/images/classPath/kaplan_krwawy_apostol_03.avif",
        page: 105,
        width: 567,
        height: 508,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:krwawy_apostol:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 105,
        text: "",
        classPathId: "classPath:kaplan:krwawy_apostol",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:krwawy_apostol:1:moc_z_krwi",
          kind: "pathOption",
          name: "Moc z Krwi",
          page: 105,
          text: "zyskujesz dostęp do zdolności z mistycznej Księgi Krwi. Tracisz jednak dostęp do zdolności z księgi Dyscypliny.",
          classPathId: "classPath:kaplan:krwawy_apostol",
          level: 1,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_krwi",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:dyscyplina",
            },
          ],
        },
        {
          id: "pathOption:kaplan:krwawy_apostol:1:krwawy_pakt",
          kind: "pathOption",
          name: "Krwawy Pakt",
          page: 105,
          text: "Kapłan może rzucać swoje zdolności za koszt punktów Życia (zamiast Energii). Koszt rzucania zdolności z Księgi Krwi jest równy kosztowi Energii. W przypadku zdolności z innych ksiąg, koszt jest zwiększony o jedną (1) jednostkę.",
          classPathId: "classPath:kaplan:krwawy_apostol",
          level: 1,
        },
        {
          id: "pathOption:kaplan:krwawy_apostol:1:ochronne_mojo",
          kind: "pathOption",
          name: "Ochronne Mojo",
          page: 105,
          text: "zyskujesz dostęp do pancerzy skórzanych. Zwiększa Żywotność (STA) o 4.",
          classPathId: "classPath:kaplan:krwawy_apostol",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 4,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:krwawy_apostol:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 105,
        text: "",
        classPathId: "classPath:kaplan:krwawy_apostol",
        level: 4,
      },
      options: [
        {
          id: "pathOption:kaplan:krwawy_apostol:4:kradziez_zycia",
          kind: "pathOption",
          name: "Kradzież Życia",
          page: 105,
          text: "zadanie obrażeń zdolnościami z Księgi Krwi może przywrócić Kapłanowi punkty Życia o wartości 20% zadanych obrażeń. Efekt może aktywować się maksymalnie raz na turę. Nadmiar leczenia przekształcany jest w [[osłonę|keyword:oslona]], która utrzymuje się do początku kolejnej tury.",
          classPathId: "classPath:kaplan:krwawy_apostol",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:krwawy_apostol:8",
        kind: "pathLevel",
        name: "Poziom 8",
        page: 105,
        text: "",
        classPathId: "classPath:kaplan:krwawy_apostol",
        level: 8,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:krwawy_apostol:8:krew_to_zycie",
          kind: "pathOption",
          name: "Krew to Życie",
          page: 105,
          text: "twoje maksymalne Życie zwiększa się o 1+1/10 SPT. Można wybrać tylko, jeśli nie jesteś istotą Nieumarłą. Jeśli zostajesz wskrzeszony jako Nieumarły, tracisz ten bonus i musisz wybrać inny bonus tego poziomu.",
          classPathId: "classPath:kaplan:krwawy_apostol",
          level: 8,
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 1,
              per: { of: "SPT", every: 10 },
            },
          ],
        },
        {
          id: "pathOption:kaplan:krwawy_apostol:8:wampiryzm",
          kind: "pathOption",
          name: "Wampiryzm",
          page: 105,
          text: "raz na godzinę możesz wyssać energię życiową z istoty w zasięgu do 5 jednostek. Jest to darmowa, pewna akcja typu natychmiastowe. Zadaje 1d4+2 obrażeń [[prawdziwych|keyword:prawdziwe]] i przywraca tę samą ilość Życia rzucającemu.",
          fields: {
            Typ: "natychmiastowe",
            "Czas rzucania": "darmowe",
            Zasięg: "5 j.",
            Szansa: "pewne",
            Odnowienie: "raz na godzinę",
          },
          classPathId: "classPath:kaplan:krwawy_apostol",
          level: 8,
          mechanics: {
            range: {
              base: 5,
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
          id: "pathOption:kaplan:krwawy_apostol:8:skazona_krew",
          kind: "pathOption",
          name: "Skażona Krew",
          page: 105,
          text: "istoty zranione przez zdolność „Pocisk Krwi” lub „Nova Krwi” otrzymują klątwę. Klątwa ta zadaje im 1 punkt obrażeń [[prawdziwych|keyword:prawdziwe]] na początku ich kolejnych 2 tur. Nie kumuluje się.",
          classPathId: "classPath:kaplan:krwawy_apostol",
          level: 8,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:krwawy_apostol:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 105,
        text: "",
        classPathId: "classPath:kaplan:krwawy_apostol",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:krwawy_apostol:12:kula_krwi",
          kind: "pathOption",
          name: "Kula Krwi",
          page: 105,
          text: "masz możliwość przeprowadzenia rytuału, który wyssie z istoty krew i zmagazynuje ją w postaci kuli, lewitującej w odległości do 2 j. od Kapłana i podążającej za jego wolą. Istota musi mieć rozmiar średni lub duży i być żywa [nie Nieumarły, Konstrukt, Demon lub byt Pustki]. Przeprowadzenie rytuału zajmuje 10 minut i ma pewny sukces.\n\nKula znika, kiedy Kapłan straci przytomność, uśnie lub po upływie 24 godzin. Kula ma 7+poziom Kapłana punktów Życia. Istota objęta rytuałem otrzymuje obrażenia [[prawdziwe|keyword:prawdziwe]] o wartości Życia Kuli.\n\nMożesz kontrolować jedynie 1 kulę na raz. Kula nie może zostać uleczona.\n\nJako akcję [Inną] zajmującą 0,5 tury o pewnym sukcesie, możesz wyssać z Kuli d8+1/20 SPT Życia i przywrócić je sojusznikowi w zasięgu 10 j od Kapłana. Kula znika po wyczerpaniu zapasów zmagazynowanej krwi.",
          classPathId: "classPath:kaplan:krwawy_apostol",
          level: 12,
        },
        {
          id: "pathOption:kaplan:krwawy_apostol:12:krwawy_pralat",
          kind: "pathOption",
          name: "Krwawy Prałat",
          page: 105,
          text: "zyskujesz dostęp do pancerzy lekkich. Zwiększa Żywotność (STA) o 3.",
          classPathId: "classPath:kaplan:krwawy_apostol",
          level: 12,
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
    {
      level: {
        id: "pathLevel:kaplan:krwawy_apostol:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 105,
        text: "",
        classPathId: "classPath:kaplan:krwawy_apostol",
        level: 21,
      },
      options: [
        {
          id: "pathOption:kaplan:krwawy_apostol:21:opt_1",
          kind: "pathOption",
          name: "+4 Życia",
          page: 105,
          text: "+4 Życia",
          classPathId: "classPath:kaplan:krwawy_apostol",
          level: 21,
          grants: [
            {
              kind: "resourceMax",
              resource: "health",
              amount: 4,
            },
          ],
        },
        {
          id: "pathOption:kaplan:krwawy_apostol:21:krwawy_ksiezyc",
          kind: "pathOption",
          name: "Krwawy Księżyc",
          page: 105,
          text: "na niebie dominować zaczyna ogromny Krwawy Księżyc [niezależnie od pory dnia]. Na 5 kolejnych tur, koszt Energii wszystkich twoich zdolności zostaje zmniejszony o połowę. Zdolności z Księgi Krwi zadają w tym okresie obrażenia [[przebijające|keyword:przebijajace]] [o ile nie zadają już obrażeń przebijających lub prawdziwych].\n\nUżycie „Krwawego Księżyca” jest akcją natychmiastową o pewnym sukcesie. Koszt wynosi 10 punktów Życia, czas rzucania to 1 tura. Można użyć raz na godzinę.",
          classPathId: "classPath:kaplan:krwawy_apostol",
          level: 21,
          mechanics: {
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

import type { PathFile } from "../../../../src/content.ts";
import { bareChestGrants } from "../../../../src/gearGrants.ts";

const data: PathFile = {
  path: {
    id: "classPath:wojownik:dziki_barbarzynca",
    kind: "classPath",
    name: "Dziki Barbarzyńca",
    page: 66,
    images: [
      {
        src: "/wiki/images/classPath/wojownik_dziki_barbarzynca.avif",
        page: 66,
        width: 523,
        height: 547,
      },
      {
        src: "/wiki/images/classPath/wojownik_dziki_barbarzynca_02.avif",
        page: 66,
        width: 614,
        height: 702,
      },
    ],
    text: "",
    classId: "class:wojownik",
  },
  levels: [
    {
      level: {
        id: "pathLevel:wojownik:dziki_barbarzynca:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 66,
        text: "",
        classPathId: "classPath:wojownik:dziki_barbarzynca",
        level: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:dziki_barbarzynca:1:wsciekla_bestia",
          kind: "pathOption",
          name: "Wściekła Bestia",
          page: 66,
          text: "zyskujesz dostęp do Księgi Dzikości Druida. Zdolności te kosztują Gniew zamiast [[Energii|keyword:energia]], o tej samej wartości. Będąc w formie zwierzęcej, możesz aktywnie używać zdolności typu Komenda i [[Okrzyk|keyword:okrzyk]] oraz czerpać korzyści ze zdolności pasywnych i Stanów. Na poziomie 10-tym możesz wybrać talent „Druid Pazura” z drzewka Druida.",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 1,
          grants: [
            {
              kind: "talentOption",
              level: 10,
              talentIds: ["talent:druid:10:druid_pazura"],
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:dzikosc",
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:dzikosc",
              ops: [
                {
                  op: "convertCost",
                  from: "energy",
                  to: "rage",
                },
              ],
            },
          ],
        },
        {
          id: "pathOption:wojownik:dziki_barbarzynca:1:prymitywne_uzbrojenie",
          kind: "pathOption",
          name: "Prymitywne Uzbrojenie",
          page: 66,
          text: "tracisz dostęp do księgi Protekcji wojownika oraz [[pancerzy|keyword:pancerz]] płytowych i lekkich.",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 1,
          grants: [
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:protekcja",
            },
          ],
        },
        {
          id: "pathOption:wojownik:dziki_barbarzynca:1:opt_3",
          kind: "pathOption",
          name: "Otrzymujesz umiejętność „Sztuka Przetrwania (2)”",
          page: 66,
          text: "Otrzymujesz umiejętność „Sztuka Przetrwania (2)”",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:sztuka_przetrwania",
              rank: 2,
              firstRank: 2,
            },
          ],
        },
        {
          id: "pathOption:wojownik:dziki_barbarzynca:1:opt_4",
          kind: "pathOption",
          name: "+3 CHA lub +2 STR lub +2 AGY",
          page: 66,
          text: "+3 CHA lub +2 STR lub +2 AGY",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 1,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "cha",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "CHA",
                      amount: 3,
                    },
                  ],
                },
                {
                  id: "str",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STR",
                      amount: 2,
                    },
                  ],
                },
                {
                  id: "agy",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "AGY",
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
        id: "pathLevel:wojownik:dziki_barbarzynca:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 66,
        text: "",
        classPathId: "classPath:wojownik:dziki_barbarzynca",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:dziki_barbarzynca:4:zwierzeca_adaptacja",
          kind: "pathOption",
          name: "Zwierzęca Adaptacja",
          page: 66,
          text: "kiedy twoje [[Życie|keyword:zycie]] jest poniżej 1/2 maksymalnej wartości, możesz wejść w formę zwierzęcą jako darmowa akcja o koszcie 1 [[Kondycji|keyword:kondycja]], dodatkowo generując 2 Gniewu.",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 4,
        },
        {
          id: "pathOption:wojownik:dziki_barbarzynca:4:mordercze_wycie",
          kind: "pathOption",
          name: "Mordercze Wycie",
          page: 66,
          text: "zwiększa zasięg [[Okrzyków|keyword:okrzyk]] o 1. Jeśli w zasięgu Okrzyku znajduje się co najmniej 5 istot, generujesz 1 Gniewu.",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 4,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:dziki_barbarzynca:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 66,
        text: "",
        classPathId: "classPath:wojownik:dziki_barbarzynca",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:dziki_barbarzynca:17:instynkt_stadny",
          kind: "pathOption",
          name: "Instynkt Stadny",
          page: 66,
          text: "zadawanie obrażeń przez twojego towarzysza [nie w czasie] generuje Barbarzyńcy 1 punkt Gniewu. Wymaga przebywania w zwierzęcych formie.",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 17,
        },
        {
          id: "pathOption:wojownik:dziki_barbarzynca:17:flankowanie",
          kind: "pathOption",
          name: "Flankowanie",
          page: 66,
          text: "jeśli ty i twój towarzysz sąsiadujecie z jednym wrogiem, obrażenia zadawane temu wrogowi przez Ciebie i towarzysza zwiększone są o 1. Wymaga nie przebywania w zwierzęcej formie.",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:dziki_barbarzynca:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 66,
        text: "",
        classPathId: "classPath:wojownik:dziki_barbarzynca",
        level: 7,
      },
      options: [
        {
          id: "pathOption:wojownik:dziki_barbarzynca:7:moj_brat_niedzwiedz",
          kind: "pathOption",
          name: "Mój Brat Niedźwiedź",
          page: 66,
          text: "otrzymujesz dostęp do Księgi Władzy Nad Zwierzętami Łowcy oraz zdolności „Zwierzęcy Towarzysz” i „Oswojenie” z tej księgi. Zdolności te kosztują Gniew zamiast [[Energii|keyword:energia]], o tej samej wartości. Na poziomie 10-tym możesz wybrać talent „Władca Bestii” z drzewka Łowcy.",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 7,
          grants: [
            {
              kind: "talentOption",
              level: 10,
              talentIds: ["talent:lowca:10:wladca_bestii"],
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:wladza_nad_zwierzetami",
            },
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:wladza_nad_zwierzetami",
              ops: [
                {
                  op: "convertCost",
                  from: "energy",
                  to: "rage",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:dziki_barbarzynca:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 66,
        text: "",
        classPathId: "classPath:wojownik:dziki_barbarzynca",
        level: 12,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:dziki_barbarzynca:12:gola_doskonalosc",
          kind: "pathOption",
          name: "Goła Doskonałość",
          page: 66,
          text: "jeśli nie nosisz elementu ekwipunku na tułowiu, otrzymujesz 1 [[Pancerza|keyword:pancerz]] oraz 2+1/5 Poziomu do wszystkich Cech.",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 12,
          grants: bareChestGrants(1),
        },
        {
          id: "pathOption:wojownik:dziki_barbarzynca:12:bestialska_sila",
          kind: "pathOption",
          name: "Bestialska Siła",
          page: 66,
          text: "na początku walki wykonujesz rzut na „Sztukę Przetrwania”. Nie będąc w formie zwierzęcej, otrzymujesz +1/20 STA obrażeń do [[ataków podstawowych|keyword:atak_podstawowy]] na tyle tur, ile stopni sukcesu osiągnąłeś w teście.",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 12,
        },
        {
          id: "pathOption:wojownik:dziki_barbarzynca:12:zwierzecy_ryk",
          kind: "pathOption",
          name: "Zwierzęcy Ryk",
          page: 66,
          text: "jeżeli walczysz w miejscu, gdzie w obrębie 0,5 km przebywać może dzikie zwierzę, możesz wezwać bestię do walki po twojej stronie (poziom pospolity, na poziomie 22 poziom awanturniczy). Przybędzie na początku twojej następnej tury, na obrzeża pola walki. Tylko jedna bestia może zostać wezwana na raz.",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 12,
          fields: {
            Typ: "Okrzyk",
            "Czas rzucania": "0,5 tury",
            Szansa: "CHA+25",
            Koszt: "3 Triumfu",
          },
          mechanics: {
            cost: [
              {
                resource: "triumph",
                amount: 3,
              },
            ],
            castTime: {
              turns: 0.5,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:wojownik:dziki_barbarzynca:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 66,
        text: "",
        classPathId: "classPath:wojownik:dziki_barbarzynca",
        level: 22,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:wojownik:dziki_barbarzynca:22:bratnia_dusza",
          kind: "pathOption",
          name: "Bratnia Dusza",
          page: 66,
          text: "uczysz się walczyć jak twój najbliższy kompan. Dostajesz bonus zależny od aktualnie posiadanego typu towarzysza:\n- Ofensywny – zwiększa zasięg ruchów o +1/+1/+1. Szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] wzrasta o 3%.\n- Defensywny – otrzymujesz 1 [[Pancerza|keyword:pancerz]], +4 STA, oraz +5 do szans na wszystkie reakcje.\n- Przebiegły – zwiększa obrażenia od „Heroicznego Rzutu”, zasięg rzutu i Punkty Przygotowania Postaci o 2. Jeśli wykonasz „Heroiczny Rzut” wraz z [[strzałem podstawowym|keyword:strzal_podstawowy]] towarzysza w jeden cel w swojej turze, zostaje on spętany [jeśli jest odporny na Spętanie, otrzymuje 1d6+2 [[obrażeń prawdziwych|keyword:prawdziwe]]].",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 22,
        },
        {
          id: "pathOption:wojownik:dziki_barbarzynca:22:bohater_ostepow",
          kind: "pathOption",
          name: "Bohater Ostępów",
          page: 66,
          text: "możesz wykonywać zdolności „Heroiczny Cios” i „Heroiczny Skok” w formie zwierzęcej. Na początku tury będąc w formie zwierzęcej, generujesz dodatkowe 1 Gniewu.",
          classPathId: "classPath:wojownik:dziki_barbarzynca",
          level: 22,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lowca:demoniczny_tropiciel",
    kind: "classPath",
    name: "Demoniczny Tropiciel",
    page: 86,
    images: [
      {
        src: "/wiki/images/classPath/lowca_demoniczny_tropiciel.avif",
        page: 86,
        width: 589,
        height: 718,
      },
      {
        src: "/wiki/images/classPath/lowca_demoniczny_tropiciel_02.avif",
        page: 86,
        width: 503,
        height: 507,
      },
      {
        src: "/wiki/images/classPath/lowca_demoniczny_tropiciel_03.avif",
        page: 86,
        width: 518,
        height: 518,
      },
      {
        src: "/wiki/images/classPath/lowca_demoniczny_tropiciel_04.avif",
        page: 87,
        width: 560,
        height: 455,
      },
      {
        src: "/wiki/images/classPath/lowca_demoniczny_tropiciel_05.avif",
        page: 87,
        width: 501,
        height: 452,
      },
      {
        src: "/wiki/images/classPath/lowca_demoniczny_tropiciel_06.avif",
        page: 87,
        width: 1335,
        height: 825,
      },
    ],
    text: "",
    classId: "class:lowca",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lowca:demoniczny_tropiciel:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 86,
        text: "",
        classPathId: "classPath:lowca:demoniczny_tropiciel",
        level: 1,
      },
      options: [
        {
          id: "pathOption:lowca:demoniczny_tropiciel:1:lowy_na_demony",
          kind: "pathOption",
          name: "Łowy na demony",
          page: 86,
          text: "Łowca zyskuje dostęp do Księgi Magii Chaosu, ale traci dostęp do pancerzy lekkich. Otrzymuje za darmo zdolność „Walka Oburącz” z tej księgi. Obejmuje ona również broń zasięgową, jednak darmowy [[strzał|keyword:strzal]] ma szansę na sukces zmniejszoną o 15. Kara niwelowana jest, gdy celem jest Demon.",
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_magii_chaosu:walka_oburacz",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_magii_chaosu",
            },
          ],
        },
        {
          id: "pathOption:lowca:demoniczny_tropiciel:1:spaczony_towarzysz",
          kind: "pathOption",
          name: "Spaczony towarzysz",
          page: 86,
          text: "Zwierzęcy Towarzysz zyskuje demoniczne cechy pijąc krew demonów. Wybierz typ demona z tabeli, by towarzysz nabył jego cechy, zaczął liczyć się jako Demon, oraz stracił 4 maksymalnego [[Życia|keyword:zycie]].",
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 1,
        },
        {
          id: "pathOption:lowca:demoniczny_tropiciel:1:opt_3",
          kind: "pathOption",
          name: "+3 AGY lub +3 STA",
          page: 86,
          text: "+3 AGY lub +3 STA",
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 1,
          grants: [
            {
              kind: "choice",
              id: "characteristic",
              options: [
                {
                  id: "agy",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "AGY",
                      amount: 3,
                    },
                  ],
                },
                {
                  id: "sta",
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
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:demoniczny_tropiciel:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 86,
        text: "",
        classPathId: "classPath:lowca:demoniczny_tropiciel",
        level: 4,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:demoniczny_tropiciel:4:strzaly_wyrzeczen",
          kind: "pathOption",
          name: "Strzały Wyrzeczeń",
          page: 86,
          text: 'otrzymujesz zdolność "Ostrza Wyrzeczeń". Dodatkowe obrażenia z "Ostrzy Wyrzeczeń" po użyciu zdolności obejmują również twój następny [[strzał podstawowy|keyword:strzal_podstawowy]].',
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 4,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:ksiega_magii_chaosu:ostrza_wyrzeczen",
            },
          ],
        },
        {
          id: "pathOption:lowca:demoniczny_tropiciel:4:poskromienie_demonicznego_serca",
          kind: "pathOption",
          name: "Poskromienie Demonicznego Serca",
          page: 86,
          text: 'otrzymujesz zdolność "Odzyskanie Sił" z Księgi Przetrwania. Podczas użycia "Odzyskania Sił", możesz jako akcję darmową rzucić zdolność z Księgi Magii Chaosu o czasie rzucania 0,5 tury. Dodatkowo, każde użycie zdolności z Księgi Magii Chaosu podnosi leczenie kolejnego "Odzyskania Sił" o 1 [kumuluje się do 4 razy].',
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 4,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:przetrwanie:odzyskanie_sil",
            },
          ],
        },
        {
          id: "pathOption:lowca:demoniczny_tropiciel:4:chmara_krukow",
          kind: "pathOption",
          name: "Chmara Kruków",
          page: 86,
          text: "przywołujesz Chmarę Kruków, by rozdziobały twoich przeciwników. Utrzymują się one 10 minut i możesz utrzymać z nimi mentalną więź - widząc oczami wybranego z kruków. Na raz przywołana może być tylko jedna chmara.",
          summons: [
            { text: "Chmarę Kruków", creatures: ["creature:chmara_krukow"] },
          ],
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 4,
          fields: {
            Typ: "przywołanie",
            "Czas rzucania": "1 tura",
            Zasięg: "6+1/20 PER",
            Koszt: "4 Energii, 1 Punkt Przygotowania",
            Szansa: "CHA+INT",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
              {
                resource: "preparation",
                amount: 1,
              },
            ],
            range: {
              base: 6,
              scale: {
                characteristic: "PER",
                add: 1,
                per: 20,
              },
            },
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:demoniczny_tropiciel:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 86,
        text: "",
        classPathId: "classPath:lowca:demoniczny_tropiciel",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:demoniczny_tropiciel:9:aspekt_pieklodzika",
          kind: "pathOption",
          name: "Aspekt Piekłodzika",
          page: 86,
          text: "twoje [[trafienia krytyczne|keyword:trafienie_krytyczne]] [[ataku podstawowego|keyword:atak_podstawowy]] [również zniweczone przez [[reakcje|keyword:reakcja]]] stapiają duszę celu, zadając na początku jego tury 1d4+2 obrażeń [[przebijających|keyword:przebijajace]] [Fel] przez 2 kolejne tury.",
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 9,
          fields: {
            Typ: "stan",
            "Czas rzucania": "1 tura",
            Koszt: "brak",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [],
            castTime: {
              turns: 1,
            },
          },
        },
        {
          id: "pathOption:lowca:demoniczny_tropiciel:9:aspekt_ogara_spaczenia",
          kind: "pathOption",
          name: "Aspekt Ogara Spaczenia",
          grants: [
            {
              kind: "derivedStat",
              stat: "resistance",
              amount: 2,
              when: {
                activeStance:
                  "pathOption:lowca:demoniczny_tropiciel:9:aspekt_ogara_spaczenia",
              },
            },
          ],
          page: 86,
          text: "zapewnia 2 [[Odporności na Magię|keyword:odpornosc_na_magie]] tobie i towarzyszowi, a wasze skuteczne ataki i [[strzały podstawowe|keyword:strzal_podstawowy]] [wykonano rzut na obrażenia] spalają 1 [[Energii|keyword:energia]] celu i zmniejszają szansę na sukces jego kolejnej zdolności o 5",
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 9,
          fields: {
            Typ: "stan",
            "Czas rzucania": "1 tura",
            Koszt: "brak",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [],
            castTime: {
              turns: 1,
            },
          },
        },
        {
          id: "pathOption:lowca:demoniczny_tropiciel:9:aspekt_bestii_spaczenia",
          kind: "pathOption",
          name: "Aspekt Bestii Spaczenia",
          grants: [
            {
              kind: "modifySchool",
              books: "all",
              ofType: "pocisk",
              ops: [{ op: "addValue", value: "damage", formula: "1" }],
              when: {
                activeStance:
                  "pathOption:lowca:demoniczny_tropiciel:9:aspekt_bestii_spaczenia",
              },
            },
          ],
          page: 86,
          text: "zwiększa obrażenia od zdolności typu “pocisk” o 1. Po wykonaniu takiej zdolności, kolejny atak/[[strzał podstawowy|keyword:strzal_podstawowy]] towarzysza zadaje dodatkowe 1 obrażeń.",
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 9,
          fields: {
            Typ: "stan",
            "Czas rzucania": "1 tura",
            Koszt: "brak",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [],
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:demoniczny_tropiciel:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 86,
        text: "",
        classPathId: "classPath:lowca:demoniczny_tropiciel",
        level: 12,
      },
      options: [
        {
          id: "pathOption:lowca:demoniczny_tropiciel:12:demoniczne_oblicze",
          kind: "pathOption",
          name: "Demoniczne Oblicze",
          page: 86,
          text: "siła demona w twoim wnętrzu zaczyna manifestować się w twoich cechach. z głowy wyrastają Ci rogi, kopyta zastępują stopy, a skrzydła wyrastają z twoim pleców. Możesz bezpiecznie szybować z wysokości, zasięg twoich skoków zwiększa się o 2, [[Kondycja|keyword:kondycja]] o 1, oraz otrzymujesz bonus +10 do „Zastraszania i Przesłuchiwania”.",
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 12,
          grants: [
            {
              kind: "skillChance",
              skillId: "skill:zastraszanie_przesluchiwanie",
              amount: 10,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:demoniczny_tropiciel:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 87,
        text: "",
        classPathId: "classPath:lowca:demoniczny_tropiciel",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lowca:demoniczny_tropiciel:16:strzaly_z_piekiel",
          kind: "pathOption",
          name: "Strzały z Piekieł",
          page: 87,
          text: "otrzymujesz dostęp do I i II kręgu księgi Zniszczenia Czarnoksiężnika. Wszelkie bonusy do “Duchowego strzału” tyczą się również zdolności ofensywnych z tej księgi, które obejmują wyłącznie jeden cel.",
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 16,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:zniszczenie",
              maxCircle: 2,
            },
          ],
        },
        {
          id: "pathOption:lowca:demoniczny_tropiciel:16:jazgot_zniszczenia",
          kind: "pathOption",
          name: "Jazgot zniszczenia",
          page: 87,
          text: "towarzysz wydaje ryk, przerażając wrogów. Można użyć raz na 4 tury.",
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 16,
          fields: {
            Typ: "natychmiastowe, rozbłysk, strach (20)",
            Szansa: "CHA+15",
            "Czas rzucania": "0,5 tury towarzysza",
          },
          mechanics: {
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
        {
          id: "pathOption:lowca:demoniczny_tropiciel:16:pieczecie_lowne",
          kind: "pathOption",
          name: "Pieczęcie Łowne",
          page: 87,
          text: "zyskujesz możliwość używania twoich pułapek w formie magicznej.\n\nJest to zdolność natychmiastowa o zasięgu 8 j., nie wymagająca wcześniejszego przygotowania, kosztująca jednak 3 [[Energii|keyword:energia]]. Tak postawiona pułapka pozostanie na polu do początku twojej następnej tury - wtedy samoistnie wybucha, obejmując swoim efektem obszar 3x3, wycentrowany na pułapce.",
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lowca:demoniczny_tropiciel:22",
        kind: "pathLevel",
        name: "Poziom 22",
        page: 87,
        text: "",
        classPathId: "classPath:lowca:demoniczny_tropiciel",
        level: 22,
      },
      options: [
        {
          id: "pathOption:lowca:demoniczny_tropiciel:22:forma_demona",
          kind: "pathOption",
          name: "Forma Demona",
          grants: [
            {
              kind: "armor",
              amount: 1,
              when: {
                active: "pathOption:lowca:demoniczny_tropiciel:22:forma_demona",
              },
            },
            {
              kind: "modifySchool",
              books: "all",
              ops: [{ op: "addCost", resource: "energy", amount: -1 }],
              when: {
                active: "pathOption:lowca:demoniczny_tropiciel:22:forma_demona",
              },
            },
          ],
          page: 87,
          text: "na 10 tur uwalniasz pełnię mocy swojego Demona. Twój [[Pancerz|keyword:pancerz]] rośnie o 1, a koszt [[Energii|keyword:energia]] twoich zdolności zmniejsza się o 1. Wejście w stan przywraca Ci 1+1/20 STA [[Życia|keyword:zycie]]. Zdolności można użyć raz na dzień. (dzieli czas odnowienia ze „Zwierzęcą Formą Demona”)",
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 22,
          fields: {
            Typ: "wzmocnienie",
            "Czas rzucania": "darmowe",
            Koszt: "2 Kondycji, 2 Energii",
            Szansa: "pewne",
          },
          mechanics: {
            cost: [
              {
                resource: "stamina",
                amount: 2,
              },
              {
                resource: "energy",
                amount: 2,
              },
            ],
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "day",
            },
          },
        },
        {
          id: "pathOption:lowca:demoniczny_tropiciel:22:zwierzeca_forma_demona",
          kind: "pathOption",
          name: "Zwierzęca Forma Demona",
          page: 87,
          text: 'na 10 tur twój towarzysz uwalnia pełnię mocy swojego Demona. Zadawane przez niego obrażenia wzrastają o 1 oraz zasięg ruchów o +1/+2/+2.\n\nPodczas wejścia w stan otrzymuje 1d20 Osłony, która na początku jego kolejnej tury wybucha, zadając wszystkim istotom w zasięgu 3j. natychmiastowe obrażenia [Fel] równe pozostałej osłonie. (dzieli czas odnowienia z "Formą Demona”).',
          classPathId: "classPath:lowca:demoniczny_tropiciel",
          level: 22,
          fields: {
            Typ: "wzmocnienie",
            "Czas rzucania": "darmowe",
            Koszt: "2 Kondycji (towarzysza), 2 Energii (łowcy)",
            Szansa: "pewne",
          },
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

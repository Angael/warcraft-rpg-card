import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:kaplan:zawierzony_smokom",
    kind: "classPath",
    name: "Zawierzony Smokom",
    page: 106,
    images: [
      {
        src: "/wiki/images/classPath/kaplan_zawierzony_smokom.avif",
        page: 106,
        width: 605,
        height: 414,
      },
      {
        src: "/wiki/images/classPath/kaplan_zawierzony_smokom_02.avif",
        page: 106,
        width: 615,
        height: 522,
      },
    ],
    text: "",
    classId: "class:kaplan",
  },
  levels: [
    {
      level: {
        id: "pathLevel:kaplan:zawierzony_smokom:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 106,
        text: "",
        classPathId: "classPath:kaplan:zawierzony_smokom",
        level: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:zawierzony_smokom:1:stado",
          kind: "pathOption",
          name: "Stado",
          page: 106,
          text: "wybierz Smocze Stado z tabeli, któremu służysz. Wpływa na Smocze Błogosławieństwa postaci i zdolności, jakie otrzymujesz przy dalszych awansach. Otrzymujesz 1 Smocze Błogosławieństwo Postaci teraz, jak również na poziomach 4-tym, 12-tym, i 16-tym.",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 1,
          refs: ["table:tabela_smoczych_blogoslawienstw"],
          grants: [
            {
              kind: "choice",
              id: "stado",
              options: [
                {
                  id: "czerwone",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 1,
                    },
                    {
                      kind: "characteristic",
                      stat: "CHA",
                      amount: 1,
                    },
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 1,
                      when: {
                        level: 4,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "CHA",
                      amount: 1,
                      when: {
                        level: 4,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 1,
                      when: {
                        level: 12,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "CHA",
                      amount: 1,
                      when: {
                        level: 12,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 1,
                      when: {
                        level: 16,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "CHA",
                      amount: 1,
                      when: {
                        level: 16,
                      },
                    },
                  ],
                },
                {
                  id: "zielone",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 2,
                    },
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 2,
                      when: {
                        level: 4,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 2,
                      when: {
                        level: 12,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 2,
                      when: {
                        level: 16,
                      },
                    },
                  ],
                },
                {
                  id: "brazowe",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 1,
                    },
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 1,
                      when: {
                        level: 4,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 1,
                      when: {
                        level: 12,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "SPT",
                      amount: 1,
                      when: {
                        level: 16,
                      },
                    },
                  ],
                },
                {
                  id: "niebieskie",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "INT",
                      amount: 1,
                    },
                    {
                      kind: "characteristic",
                      stat: "INT",
                      amount: 1,
                      when: {
                        level: 4,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "INT",
                      amount: 1,
                      when: {
                        level: 12,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "INT",
                      amount: 1,
                      when: {
                        level: 16,
                      },
                    },
                  ],
                },
                {
                  id: "czarne",
                  grants: [
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 2,
                    },
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 2,
                      when: {
                        level: 4,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 2,
                      when: {
                        level: 12,
                      },
                    },
                    {
                      kind: "characteristic",
                      stat: "STA",
                      amount: 2,
                      when: {
                        level: 16,
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: "pathOption:kaplan:zawierzony_smokom:1:smocze_skrzydla",
          kind: "pathOption",
          name: "Smocze Skrzydła",
          page: 106,
          text: "jeśli suma twojego Ducha (SPT) i Zręczności (AGY) wynosi co najmniej 70, możesz wezwać moc stada, by użyczyło Ci skrzydeł i zdolności latania na 10 minut. Można użyć 1+1/5 poziomu razy na dzień.\n\nW czasie lotu nie możesz wykonywać żadnych skomplikowanych akcji [m.in. bitewnych]. Jeśli już posiadałeś zdolność do lotu, możesz dać „Smocze Skrzydła” wybranemu sojusznikowi, jednak wówczas efekt ten trwa jedynie 1 minutę.",
          fields: {
            Odnowienie: "1+1/5 poziomu razy na dzień",
          },
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:zawierzony_smokom:4",
        kind: "pathLevel",
        name: "Poziom 4",
        page: 106,
        text: "",
        classPathId: "classPath:kaplan:zawierzony_smokom",
        level: 4,
      },
      options: [
        {
          id: "pathOption:kaplan:zawierzony_smokom:4:opt_1",
          kind: "pathOption",
          name: "„Porażenie”, „Pokuta” i „Uderzenie Umysłu” otrzymują Smocze Błogosławieństwo zdolności.",
          page: 106,
          text: "„Porażenie”, „Pokuta” i „Uderzenie Umysłu” otrzymują Smocze Błogosławieństwo zdolności.",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 4,
        },
        {
          id: "pathOption:kaplan:zawierzony_smokom:4:zioniecie",
          kind: "pathOption",
          name: "Zionięcie",
          page: 106,
          text: "wywołujesz podmuch wzmocniony Smoczym Błogosławieństwem. Obrażenia zwiększają się o 1d4 na poziomach 10-tym i 20-tym.",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 4,
          fields: {
            Typ: "pocisk, stożek",
            "Czas rzucania": "1 tura",
            Koszt: "3 Energii",
            Obrażenia: "2d4+1/15 SPT",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
            ],
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:zawierzony_smokom:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 106,
        text: "",
        classPathId: "classPath:kaplan:zawierzony_smokom",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:kaplan:zawierzony_smokom:7:lot_wiary",
          kind: "pathOption",
          name: "Lot Wiary",
          page: 106,
          text: "„Skok Wiary” zapewnia sojusznikowi możliwość latania na kolejną minutę. Efekt może aktywować się maksymalnie 1 raz dziennie na danym sojuszniku. Czas lotu zwiększa się do 5 minut na poziomie 10-tym i do 15 minut na 20-tym. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji [m.in. bitewnych].",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 7,
        },
        {
          id: "pathOption:kaplan:zawierzony_smokom:7:plomien_aspektow",
          kind: "pathOption",
          name: "Płomień Aspektów",
          page: 106,
          text: "„Krzyż Płomieni” zyskuje rozmiar 5x5.",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 7,
        },
        {
          id: "pathOption:kaplan:zawierzony_smokom:7:ryk_smoka",
          kind: "pathOption",
          name: "Ryk Smoka",
          page: 106,
          text: "„Krzyk Umysłów” wywołuje Strach (10) u istot do 3 j. od Ciebie. Jeśli przynajmniej 3 cele nie zdadzą testu na Odwagę, refundujesz 0,5 tury.",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 7,
        },
        {
          id: "pathOption:kaplan:zawierzony_smokom:7:ku_chwale_azeroth",
          kind: "pathOption",
          name: "Ku chwale Azeroth!",
          page: 106,
          text: "otrzymujesz MBB (1). Udane trafienie atakiem podstawowym (nawet jeśli został zniweczony reakcją) skraca czas rzucania kolejnej zdolności objętej Smoczym Błogosławieństwem w tej turze o 0,5 tury.",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 7,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:mistrzostwo_broni_bialej",
              rank: 1,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:zawierzony_smokom:12",
        kind: "pathLevel",
        name: "Poziom 12",
        page: 106,
        text: "",
        classPathId: "classPath:kaplan:zawierzony_smokom",
        level: 12,
      },
      options: [
        {
          id: "pathOption:kaplan:zawierzony_smokom:12:opt_1",
          kind: "pathOption",
          name: "„Pocisk Pustki”, „Zarzut”, „Krzyż Płomieni” oraz „Święta Nova” otrzymują Smocze Błogosławieństwo zdolności.",
          page: 106,
          text: "„Pocisk Pustki”, „Zarzut”, „Krzyż Płomieni” oraz „Święta Nova” otrzymują Smocze Błogosławieństwo zdolności.",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 12,
        },
        {
          id: "pathOption:kaplan:zawierzony_smokom:12:opt_2",
          kind: "pathOption",
          name: "Otrzymujesz bonus zależny od posiadanego Smoczego Stada",
          page: 106,
          text: "Otrzymujesz bonus zależny od posiadanego Smoczego Stada:\n- Czerwone – użycie zdolności leczącej lub zapewniającej [[osłonę|keyword:oslona]], zwiększa obrażenia następnej zdolności wzmocnionej Smoczym Błogosławieństwem o 1 [nie kumuluje się]\n- Zielone – otrzymujesz dostęp do Księgi Odnowienia Druida oraz zdolność „Orzeźwienie” z tej księgi. Po użyciu „Orzeźwienia”, kolejna zdolność ze Smoczym Błogosławieństwem może chwilowo uśpić przeciwnika – wywołać test na Uśpienie (-10).\n- Brązowe – otrzymujesz +4 PU oraz „Zaklęcie Spowalniające” (z księgi Mocy Tajemnej Maga) objęte Smoczym Błogosławieństwem zdolności.\n- Niebieskie – otrzymujesz dostęp do Księgi Magii Uniwersalnej Maga oraz 4 PU do wydania na zdolności z tejże księgi. Jeśli posiadasz przynajmniej 40 INT, otrzymujesz dostęp do Kręgu 1. wszystkich Ksiąg Maga.\n- Czarne – otrzymujesz dostęp do pancerzy skórzanych i lekkich. Użycie na sobie zdolności leczącej lub zapewniającej osłonę aktywuje efekt Smoczego Błogosławieństwa na obszarze rozbłysku.",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 12,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:odnowienie",
              when: {
                pick: {
                  key: "pathOption:kaplan:zawierzony_smokom:1:stado/stado",
                  option: "zielone",
                },
              },
            },
            {
              kind: "ability",
              abilityId: "ability:odnowienie:orzezwienie",
              when: {
                pick: {
                  key: "pathOption:kaplan:zawierzony_smokom:1:stado/stado",
                  option: "zielone",
                },
              },
            },
            {
              kind: "points",
              pool: "generalPu",
              amount: 4,
              when: {
                pick: {
                  key: "pathOption:kaplan:zawierzony_smokom:1:stado/stado",
                  option: "brazowe",
                },
              },
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_mocy_tajemnych:zaklecie_spowalniajace",
              when: {
                pick: {
                  key: "pathOption:kaplan:zawierzony_smokom:1:stado/stado",
                  option: "brazowe",
                },
              },
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:magia_uniwersalna",
              when: {
                pick: {
                  key: "pathOption:kaplan:zawierzony_smokom:1:stado/stado",
                  option: "niebieskie",
                },
              },
            },
            {
              kind: "abilityPoints",
              amount: 4,
              schoolIds: ["abilitySchool:magia_uniwersalna"],
              when: {
                pick: {
                  key: "pathOption:kaplan:zawierzony_smokom:1:stado/stado",
                  option: "niebieskie",
                },
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:zawierzony_smokom:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 106,
        text: "",
        classPathId: "classPath:kaplan:zawierzony_smokom",
        level: 16,
      },
      options: [
        {
          id: "pathOption:kaplan:zawierzony_smokom:16:rytualy_obroncow_azeroth",
          kind: "pathOption",
          name: "Rytuały Obrońców Azeroth",
          page: 106,
          text: "dostajesz dostęp do rytuału twojego Smoczego Stada. Każdy kosztuje 2 Punkty przygotowania i 1 godzinę czasu.",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 16,
          refs: ["table:tabela_rytualow_aspektu"],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:kaplan:zawierzony_smokom:20",
        kind: "pathLevel",
        name: "Poziom 20",
        page: 106,
        text: "",
        classPathId: "classPath:kaplan:zawierzony_smokom",
        level: 20,
      },
      options: [
        {
          id: "pathOption:kaplan:zawierzony_smokom:20:apostol_aspektu",
          kind: "pathOption",
          name: "Apostoł Aspektu",
          page: 106,
          text: "wszystkie zdolności ofensywne z ksiąg Kapłana objęte są Smoczym Błogosławieństwem.",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 20,
        },
        {
          id: "pathOption:kaplan:zawierzony_smokom:20:zasluzony_sluga",
          kind: "pathOption",
          name: "Zasłużony Sługa",
          page: 106,
          text: "twoja bliskość do smoków upodobania do niego twoje ciało. Otrzymujesz bonusy rasowe oraz upodabniasz się do jednej wybranej rasy Smoczych Służebników. Jeżeli już nim byłeś, otrzymujesz +3 PU oraz +3 do dwóch wybranych cech.",
          classPathId: "classPath:kaplan:zawierzony_smokom",
          level: 20,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

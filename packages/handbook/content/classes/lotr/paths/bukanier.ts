import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:lotr:bukanier",
    kind: "classPath",
    name: "Bukanier",
    page: 99,
    images: [
      {
        src: "/wiki/images/classPath/lotr_bukanier.avif",
        page: 99,
        width: 555,
        height: 489,
      },
      {
        src: "/wiki/images/classPath/lotr_bukanier_02.avif",
        page: 99,
        width: 563,
        height: 680,
      },
    ],
    text: "",
    classId: "class:lotr",
  },
  levels: [
    {
      level: {
        id: "pathLevel:lotr:bukanier:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 99,
        text: "",
        classPathId: "classPath:lotr:bukanier",
        level: 1,
      },
      options: [
        {
          id: "pathOption:lotr:bukanier:1:walka_na_otwartym_morzu",
          kind: "pathOption",
          name: "Walka na otwartym morzu",
          page: 99,
          text: 'tracisz dostęp do księgi Mistrzostwa Cieni łotra, z wyjątkiem zdolności „Zabójcza Kombinacja”. Wybierz jedną z poniższych umiejętności, by podczas rzucania na jej sukces rzucać 2 razy i móc wybierać wynik: "Przeszukiwanie", "Pływanie", "Zastraszenie & Przesłuchiwanie" i "Żegluga & Nawigacja".',
          classPathId: "classPath:lotr:bukanier",
          level: 1,
          grants: [
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:mistrzostwo_cieni",
            },
          ],
        },
        {
          id: "pathOption:lotr:bukanier:1:zycie_portowe",
          kind: "pathOption",
          name: "Życie Portowe",
          page: 99,
          text: "otrzymujesz dostęp do Kręgu I jednej z poniższych ksiąg: Powietrza Szamana, Wody Szamana, Gorzelnika Mnicha, Harpunnika oraz 2 PU do wykorzystania na zdolności z tej księgi.\n\nNa kolejnych poziomach możesz, zamiast otrzymać bonus ze ścieżki, wybrać kolejną z dostępnych tu ksiąg. Na poziomie 10-tym i 20-tym otrzymujesz dostęp do Kręgu II jednej z tych ksiąg.\n\nZa każdą księgę zdolności do której masz dostęp, zwiększa Żywotność (STA) i Współczynnik Doświadczenia postaci o 1.",
          classPathId: "classPath:lotr:bukanier",
          level: 1,
          grants: [
            {
              kind: "choice",
              id: "ksiega",
              options: [
                {
                  id: "powietrze",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:powietrze",
                      maxCircle: 1,
                    },
                    {
                      kind: "abilityPoints",
                      amount: 2,
                      schoolIds: ["abilitySchool:powietrze"],
                    },
                  ],
                },
                {
                  id: "woda",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:woda",
                      maxCircle: 1,
                    },
                    {
                      kind: "abilityPoints",
                      amount: 2,
                      schoolIds: ["abilitySchool:woda"],
                    },
                  ],
                },
                {
                  id: "gorzelnik",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:gorzelnik",
                      maxCircle: 1,
                    },
                    {
                      kind: "abilityPoints",
                      amount: 2,
                      schoolIds: ["abilitySchool:gorzelnik"],
                    },
                  ],
                },
                {
                  id: "ksiega_harpunnika",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:ksiega_harpunnika",
                      maxCircle: 1,
                    },
                    {
                      kind: "abilityPoints",
                      amount: 2,
                      schoolIds: ["abilitySchool:ksiega_harpunnika"],
                    },
                  ],
                },
              ],
            },
            {
              kind: "choice",
              id: "krag_ii_10",
              options: [
                {
                  id: "powietrze",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:powietrze",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "woda",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:woda",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "gorzelnik",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:gorzelnik",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "ksiega_harpunnika",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:ksiega_harpunnika",
                      maxCircle: 2,
                    },
                  ],
                },
              ],
              when: {
                level: 10,
              },
            },
            {
              kind: "choice",
              id: "krag_ii_20",
              options: [
                {
                  id: "powietrze",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:powietrze",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "woda",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:woda",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "gorzelnik",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:gorzelnik",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "ksiega_harpunnika",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:ksiega_harpunnika",
                      maxCircle: 2,
                    },
                  ],
                },
              ],
              when: {
                level: 20,
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:bukanier:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 99,
        text: "",
        classPathId: "classPath:lotr:bukanier",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:bukanier:3:szermierka",
          kind: "pathOption",
          name: "Szermierka",
          page: 99,
          text: 'dodatkowy atak ze zdolności "Szybki atak" zadaje 2 dodatkowych obrażeń, albo daje możliwość odskoczenia na 2 j. po wykonaniu ataku, nie wywołując Ataku Okazji.',
          classPathId: "classPath:lotr:bukanier",
          level: 3,
        },
        {
          id: "pathOption:lotr:bukanier:3:partyzantka",
          kind: "pathOption",
          name: "Partyzantka",
          page: 99,
          text: '[[strzały podstawowe|keyword:strzal_podstawowy]] wzmocnione przez "Cios i strzał" zadają obrażenia wszystkim wrogom którzy sąsiadują zarówno z celem jak i z Bukanierem. [[Ataki podstawowe|keyword:atak_podstawowy]] wzmocnione przez "Cios i strzał" są trudniejsze do sparowania o 5%.',
          classPathId: "classPath:lotr:bukanier",
          level: 3,
        },
        {
          id: "pathOption:lotr:bukanier:3:dwa_miecze",
          kind: "pathOption",
          name: "Dwa miecze",
          page: 99,
          text: 'jeśli korzystasz z mieczy, dodatkowy atak z "Walki Oburącz" może aktywować się dowolną ilość razy na turę.',
          classPathId: "classPath:lotr:bukanier",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:bukanier:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 99,
        text: "",
        classPathId: "classPath:lotr:bukanier",
        level: 6,
      },
      options: [
        {
          id: "pathOption:lotr:bukanier:6:beczka_prochu",
          kind: "pathOption",
          name: "Beczka prochu",
          page: 99,
          text: 'możesz postawić Beczkę Prochu, która wybuchnie na początku twojej kolejnej tury zadając 1d8+1/4 poziomu natychmiastowych obrażeń fizycznych w zasięgu 2j. wokół beczki.\n\nDo wykonania 2 beczek (0,5 j. wagi każda) potrzeba 1 punktu przygotowania, 1 godziny czasu, dostęp do naczynia i prochu. Postawienie beczki zajmuje 0,5 tury, jest pewną akcją typu "inne" o zasięgu 3 j. Beczka jest mała.',
          classPathId: "classPath:lotr:bukanier",
          level: 6,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:bukanier:9",
        kind: "pathLevel",
        name: "Poziom 9",
        page: 99,
        text: "",
        classPathId: "classPath:lotr:bukanier",
        level: 9,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:bukanier:9:mistrz_abordazu",
          kind: "pathOption",
          name: "Mistrz abordażu",
          page: 99,
          text: "jeśli walczysz bronią jednoręczną, a w zasięgu 4j. znajduje się więcej niż 2 wrogów, otrzymujesz +5 do szans na wszystkie akcje i [[reakcje|keyword:reakcja]].",
          classPathId: "classPath:lotr:bukanier",
          level: 9,
        },
        {
          id: "pathOption:lotr:bukanier:9:cien_mgly",
          kind: "pathOption",
          name: "Cień Mgły",
          page: 99,
          text: "przywraca dostęp do księgi Mistrzostwa Cieni łotra. Jeśli korzystasz z miecza, atak oddany z Ukrycia nie zawsze powoduje wyjścia z tego stanu. Wykonujesz darmowy test: Ukrycie-10. Jeśli go zdasz, pozostajesz w [[Ukryciu|skill:ukrycie]].",
          classPathId: "classPath:lotr:bukanier",
          level: 9,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:mistrzostwo_cieni",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:bukanier:13",
        kind: "pathLevel",
        name: "Poziom 13",
        page: 99,
        text: "",
        classPathId: "classPath:lotr:bukanier",
        level: 13,
      },
      options: [
        {
          id: "pathOption:lotr:bukanier:13:marynarz",
          kind: "pathOption",
          name: "Marynarz",
          page: 99,
          text: "zwiększa zasięg skoku o 1j. i zasięg ruchów o +1/+1/+2. Bonusy podwajają się w środowisku wodnym (wodzie, na pokładzie statku).",
          classPathId: "classPath:lotr:bukanier",
          level: 13,
          grants: [
            {
              kind: "movement",
              movement: 1,
              charge: 1,
              run: 2,
            },
          ],
        },
        {
          id: "pathOption:lotr:bukanier:13:1_poziom_umiejetnosci_podstawowej_zegluga",
          kind: "pathOption",
          name: "+1 poziom umiejętności podstawowej „Żegluga & Nawigacja”, +3 PER",
          page: 99,
          text: "+1 poziom umiejętności podstawowej „Żegluga & Nawigacja”, +3 PER",
          classPathId: "classPath:lotr:bukanier",
          level: 13,
          grants: [
            {
              kind: "skillRankIncrease",
              skillId: "skill:zegluga_nawigacja",
              levels: 1,
            },
            {
              kind: "characteristic",
              stat: "PER",
              amount: 3,
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:bukanier:18",
        kind: "pathLevel",
        name: "Poziom 18",
        page: 99,
        text: "",
        classPathId: "classPath:lotr:bukanier",
        level: 18,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:bukanier:18:obiezyswiat",
          kind: "pathOption",
          name: "Obieżyświat",
          page: 99,
          text: "zdolności z innych klas mają wszystkie wartości obrażeń, leczenia oraz osłon zwiększone o 1. Rzucenie tych zdolności w zakresie krytycznym zwiększa ten bonus do +3. Jeśli słyszysz język którego nie znasz, możesz rzucić na „Wiedzę o Świecie”. Jeśli zdasz, rozumiesz ogólny przekaz konwersacji.",
          classPathId: "classPath:lotr:bukanier",
          level: 18,
        },
        {
          id: "pathOption:lotr:bukanier:18:zasiegowy_zaplon",
          kind: "pathOption",
          name: "Zasięgowy Zapłon",
          page: 99,
          text: "możesz spowodować wybuch Beczki Prochu [[strzałem podstawowym|keyword:strzal_podstawowy]] z broni palnej. Taki wybuch jest gwałtowniejszy – zwiększa kość obrażeń wybuchu do 1d10.",
          classPathId: "classPath:lotr:bukanier",
          level: 18,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:lotr:bukanier:23",
        kind: "pathLevel",
        name: "Poziom 23",
        page: 99,
        text: "",
        classPathId: "classPath:lotr:bukanier",
        level: 23,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:lotr:bukanier:23:usmiech_losu",
          kind: "pathOption",
          name: "Uśmiech losu",
          page: 99,
          text: "jeśli wyrzucisz 11, 22, 33, 44, 55, 66, 77, 88, 99 na [[reakcji|keyword:reakcja]], liczy się ona jako sukces. Taki rzut przywraca również jeden zużyty [[Punkt Przeznaczenia|keyword:punkty_przeznaczenia]] na sesję.",
          classPathId: "classPath:lotr:bukanier",
          level: 23,
        },
        {
          id: "pathOption:lotr:bukanier:23:postrach_morz",
          kind: "pathOption",
          name: "Postrach Mórz",
          page: 99,
          text: 'za każdym razem gdy zadajesz obrażenia, otrzymujesz ładunek "Postrachu". Możesz użyć 15 ładunków, by jako akcja darmowa wywołać test na [[Strach|keyword:strach_x]] (10) u istoty w zasięgu 12 j.',
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "15 ładunków „Postrachu”",
            Zasięg: "12 j.",
          },
          classPathId: "classPath:lotr:bukanier",
          level: 23,
          mechanics: {
            range: {
              base: 12,
            },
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

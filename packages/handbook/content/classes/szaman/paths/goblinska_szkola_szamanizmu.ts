import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:szaman:goblinska_szkola_szamanizmu",
    kind: "classPath",
    name: "Goblińska Szkoła Szamanizmu",
    page: 148,
    images: [
      {
        src: "/wiki/images/classPath/szaman_goblinska_szkola_szamanizmu.avif",
        page: 148,
        width: 578,
        height: 664,
      },
      {
        src: "/wiki/images/classPath/szaman_goblinska_szkola_szamanizmu_02.avif",
        page: 148,
        width: 608,
        height: 503,
      },
      {
        src: "/wiki/images/classPath/szaman_goblinska_szkola_szamanizmu_03.avif",
        page: 149,
        width: 610,
        height: 863,
      },
      {
        src: "/wiki/images/classPath/szaman_goblinska_szkola_szamanizmu_04.avif",
        page: 149,
        width: 1032,
        height: 747,
      },
    ],
    text: "",
    classId: "class:szaman",
    pageEnd: 149,
  },
  levels: [
    {
      level: {
        id: "pathLevel:szaman:goblinska_szkola_szamanizmu:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 148,
        text: "",
        classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
        level: 1,
      },
      options: [
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:1:lukratywny_kontrakt",
          kind: "pathOption",
          name: "Lukratywny Kontrakt",
          page: 148,
          text: "postać włada mocami żywiołów dzięki kontraktom jakie zawiera z potężnymi żywiołakami. Możesz wykonać „Rytuał Komunikacji” by połączyć się ze swoim mocodawcą w dowolnym miejscu, bez wykorzystania [[Punktów Przygotowania|keyword:punkty_przygotowania]], o czasie rzucania jedynie 1 minuty.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 1,
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik",
          kind: "pathOption",
          name: "Żywiołowy Technik",
          page: 148,
          text: "zyskujesz dostęp do I kręgu ksiąg Majstra, i do jednego wybranego II kręgu. Otrzymujesz zdolność „Złom” z księgi Inżynierii Ogólnej oraz 2 PU na zdolności z ksiąg Majstra.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 1,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:inzynieria_ogolna:zlom",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:inzynieria_ogolna",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:rozbiorka",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:wsparcie",
              maxCircle: 1,
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:fortyfikacja",
              maxCircle: 1,
            },
            {
              kind: "choice",
              id: "krag_ii",
              options: [
                {
                  id: "inzynieria_ogolna",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:inzynieria_ogolna",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "rozbiorka",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:rozbiorka",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "wsparcie",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:wsparcie",
                      maxCircle: 2,
                    },
                  ],
                },
                {
                  id: "fortyfikacja",
                  grants: [
                    {
                      kind: "schoolAccess",
                      schoolId: "abilitySchool:fortyfikacja",
                      maxCircle: 2,
                    },
                  ],
                },
              ],
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:inzynieria_ogolna",
                "abilitySchool:rozbiorka",
                "abilitySchool:wsparcie",
                "abilitySchool:fortyfikacja",
              ],
            },
          ],
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:1:wihajstry",
          kind: "pathOption",
          name: "Wihajstry",
          page: 148,
          text: "szaman nosi swoje totemy w formie miniaturowych urządzeń-breloków, które aktywuje mocą żywiołów. Totemy liczą się jako „Mechanizmy: Stacje” i odwrotnie [podczas tworzenia Totemicznego Golema, wykorzystuje się jedynie 25% Życia Stacji]. Totemy Szaman posiadają bazowo 3 Pancerza.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 1,
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:1:otrzymujesz_umiejetnosc_majsterkowanie_1_i_2",
          kind: "pathOption",
          name: "Otrzymujesz umiejętność „Majsterkowanie (1 i 2)”.",
          page: 148,
          text: "Otrzymujesz umiejętność „Majsterkowanie (1 i 2)”.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:majsterkowanie",
              rank: 2,
            },
          ],
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:1:2_int_2_cha",
          kind: "pathOption",
          name: "+2 INT, +2 CHA",
          page: 148,
          text: "+2 INT, +2 CHA",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "INT",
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
        id: "pathLevel:szaman:goblinska_szkola_szamanizmu:3",
        kind: "pathLevel",
        name: "Poziom 3",
        page: 148,
        text: "",
        classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
        level: 3,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:3:aneks_do_umowy",
          kind: "pathOption",
          name: "Aneks do umowy",
          page: 148,
          text: "otrzymujesz dostęp do I kręgu Księgi Paktów, zdolność „Duchowe Transakcje” i 2 PU do wydania na inne zdolności tejże Księgi.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 3,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_paktow",
              maxCircle: 1,
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: ["abilitySchool:ksiega_paktow"],
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_paktow:duchowe_transakcje",
            },
          ],
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:3:zywiolaki_wspomagane",
          kind: "pathOption",
          name: "Żywiołaki wspomagane",
          page: 148,
          text: "podczas przywoływania Żywiołaka, możesz wydać 2 Złomu, by zwiększyć jego Pancerz i zadawane obrażenia o 1.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 3,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:goblinska_szkola_szamanizmu:7",
        kind: "pathLevel",
        name: "Poziom 7",
        page: 148,
        text: "",
        classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
        level: 7,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:7:harmonijna_technika",
          kind: "pathOption",
          name: "Harmonijna Technika",
          page: 148,
          text: "wzmocnienia ataku z ksiąg szamana mogą obejmować „Cios Techniczny” oraz „Genialny Strzał”.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 7,
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:7:czas_to_pieniadz",
          kind: "pathOption",
          name: "„Czas to pieniądz!”",
          page: 148,
          text: "zdolności „Pęd Wiatru” albo „Doczepy Rakietowe” można użyć w pierwszej turze walki jako akcji darmowej, bez kosztu Energii. Jeśli akcja była już darmowa, zapewnia +0,5 tury w obecnej turze.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 7,
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:1:mechanizm_stacja_meteorologiczna",
          kind: "pathOption",
          name: "Mechanizm: Stacja Meteorologiczna",
          text: "możesz przyzwać stację, która może lokalnie kontrolować pogodę (w obrębie ok. 500 metrów) – na końcu tury wybierz przejrzyste niebo, zachmurzenie, opady lub burzę. Jeśli w ciągu walki nie została zniszczona, Majster odzyskuje 1 Złom. Stacja ma 20 Życia i 4 Pancerza.",
          page: 148,
          level: 7,
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          fields: {
            Typ: "przywołanie",
            Koszt: "3 Energii, 1 Złomu",
            "Czas rzucania": "0,5 tury",
            Szansa: "„Majsterkowanie” + 15",
            Zasięg: "3 j.",
            "Szansa (aktywacja efektu)": "67%",
            "Czas trwania": "4 tury",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
              {
                resource: "scrap",
                amount: 1,
              },
            ],
            range: {
              base: 3,
            },
            castTime: {
              turns: 0.5,
            },
          },
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:goblinska_szkola_szamanizmu:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 149,
        text: "",
        classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
        level: 16,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:16:uklad_scalonych_zywiolow",
          kind: "pathOption",
          name: "Układ Scalonych Żywiołów",
          page: 149,
          text: "możesz natychmiast wyzerować Czas Odnowienia zdolności „Pocisk Żywiołów”, kosztem 1 Złomu za każdą pozostałą turę odnowienia, oraz dodatkowo 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]]. Dodatkowo, akcja ta zwiększa zasięg kolejnego „Pocisku Żywiołów” o 1 za każdy wydany punkt Złomu. Jest to pewna akcja darmowa.",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt:
              "1 Złomu za każdą pozostałą turę odnowienia, 1 Punkt Przygotowania",
            Szansa: "pewne",
          },
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 16,
          mechanics: {
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:16:doladowanie",
          kind: "pathOption",
          name: "Doładowanie",
          page: 149,
          text: "możesz obrać sojusznika za cel „Pocisku Błyskawic”, „Błyskawicy”, oraz pojedynczej instancji „Rozwidlonej Błyskawicy”. „Łańcucha Błyskawic” i „Burzy z Piorunami”, by zamiast zadania obrażeń, przywrócić mu zdrowie o wartości obrażeń.\n\nTakie użycie liczy się jak użycie zdolności „Defibrylacja” [na potrzeby synergii, oraz kar do ponownego leczenia]. Zwiększa liczbę celów jakie możesz objąć „Burzą z Piorunami” o 1.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 16,
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:16:skalne_fortyfikacje",
          kind: "pathOption",
          name: "Skalne Fortyfikacje",
          page: 149,
          text: "przeszkody terenowe wytworzone przez zdolności z Księgi Ziemi Szamana liczą się na potrzeby synergii, jako „Projekt: Rozkładana Barykada”, nie zapewniając jednak efektów samej barykady. Podczas użycia zdolności tworzących takie przeszkody, możesz dopłacić 1 Złomu, by przeszkody zapewniały efekt „Projektu: Rozkładana Barykada”.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 16,
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:16:fuzja_i_dekonstrukcja_materii",
          kind: "pathOption",
          name: "Fuzja i Dekonstrukcja Materii",
          page: 149,
          text: "otrzymujesz zdolność „Naprawa” z księgi Magii Uniwersalnej Maga.\n\nJeśli do użycia zdolności brakuje Ci Złomu, możesz dopłacić 1 Energii za każdą brakującą sztukę, formując mechanizmy z materiałów zbudowanych z okolicznych żywiołów. Możesz też wymienić zasób w drugą stronę - dopłacić 1 Złomu za każde 1 brakującej Energii na zdolność. Możesz wymienić w ten sposób sumarycznie 1/15 SPT zasobów [Złomu/Energii] dziennie.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 16,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:magia_uniwersalna:naprawa",
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:goblinska_szkola_szamanizmu:21",
        kind: "pathLevel",
        name: "Poziom 21",
        page: 149,
        text: "",
        classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
        level: 21,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:21:poszerzenie_kompetencji",
          kind: "pathOption",
          name: "Poszerzenie kompetencji",
          page: 149,
          text: "otrzymujesz II Kręgi pozostałych ksiąg Majstra. Otrzymujesz 2 PU do wydania w ich obrębie.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 21,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:inzynieria_ogolna",
              maxCircle: 2,
              when: {
                notPick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "inzynieria_ogolna",
                },
              },
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:rozbiorka",
              maxCircle: 2,
              when: {
                notPick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "rozbiorka",
                },
              },
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:wsparcie",
              maxCircle: 2,
              when: {
                notPick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "wsparcie",
                },
              },
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:fortyfikacja",
              maxCircle: 2,
              when: {
                notPick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "fortyfikacja",
                },
              },
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:rozbiorka",
                "abilitySchool:wsparcie",
                "abilitySchool:fortyfikacja",
              ],
              when: {
                pick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "inzynieria_ogolna",
                },
              },
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:inzynieria_ogolna",
                "abilitySchool:wsparcie",
                "abilitySchool:fortyfikacja",
              ],
              when: {
                pick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "rozbiorka",
                },
              },
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:inzynieria_ogolna",
                "abilitySchool:rozbiorka",
                "abilitySchool:fortyfikacja",
              ],
              when: {
                pick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "wsparcie",
                },
              },
            },
            {
              kind: "abilityPoints",
              amount: 2,
              schoolIds: [
                "abilitySchool:inzynieria_ogolna",
                "abilitySchool:rozbiorka",
                "abilitySchool:wsparcie",
              ],
              when: {
                pick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "fortyfikacja",
                },
              },
            },
          ],
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:21:specjalizacja",
          kind: "pathOption",
          name: "Specjalizacja",
          page: 149,
          text: "otrzymujesz dostęp do zdolności III Kręgu jednej z ksiąg Majstra [uzależnionej od wyboru danego Kręgu I przy „Zywiołowym Techniku”]. Otrzymujesz 1 zdolność z tej Księgi za darmo.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 21,
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:inzynieria_ogolna",
              circle: 3,
              when: {
                pick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "inzynieria_ogolna",
                },
              },
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:rozbiorka",
              circle: 3,
              when: {
                pick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "rozbiorka",
                },
              },
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:wsparcie",
              circle: 3,
              when: {
                pick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "wsparcie",
                },
              },
            },
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:fortyfikacja",
              circle: 3,
              when: {
                pick: {
                  key: "pathOption:szaman:goblinska_szkola_szamanizmu:1:zywiolowy_technik/krag_ii",
                  option: "fortyfikacja",
                },
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:szaman:goblinska_szkola_szamanizmu:10",
        kind: "pathLevel",
        name: "Poziom 10",
        page: 148,
        text: "",
        classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
        level: 10,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:1:totemy_faradaya_mistrzostwo_zywiolu",
          kind: "pathOption",
          name: "Totemy Faradaya [Mistrzostwo Żywiołu: Powietrze]",
          page: 148,
          text: "twoje totemy mogą odbijać zdolności „Pocisk Błyskawic”, „Błyskawica”, oraz pojedyncze instancje „Rozwidlonej Błyskawicy”, „Łańcucha Błyskawic” i „Burzy z Piorunami”, bez otrzymania obrażeń. Odbita zdolność liczy zasięg od miejsca położenia totemu. Szansa na odbicie wynosi 91%.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 10,
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:10:totem_wydobycia_ropy_mistrzostwo_zywiolu",
          kind: "pathOption",
          name: "Totem wydobycia ropy [Mistrzostwo Żywiołu: Ziemia]",
          page: 148,
          text: "aktywacja „Totemu Ziemnochwytnego”, poza nałożeniem [[spowolnienia|keyword:spowolnienie_x_y]], powoduje wylanie ropy w obszarze [[rozbłysku|keyword:rozblysk]] – każda istota która przez nią przejdzie otrzyma spowolnienie totemu.\n\nRopa utrzymuje się na ziemi przez 2 tury, a następnie znika, choć może zostać odnowiona. Jeśli istoty spowolnione tym totemem otrzymają obrażenia od Ognia lub materiału wybuchowego, otrzymują dodatkowo 1d4 obrażeń [[prawdziwych|keyword:prawdziwe]], a spowolnienie zostaje oczyszczone.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 10,
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:10:totem_hydrologiczny_mistrzostwo_zywiolu",
          kind: "pathOption",
          name: "Totem hydrologiczny [Mistrzostwo Żywiołu: Woda]",
          page: 148,
          text: "za każde 2 nadmiarowe stopnie sukcesu w rzucie na efekt „Totemu Życiodajnego”, możesz obrać kolejny cel uzdrowienia w zasięgu. Skuteczna aktywacja tego totemu zapewnia 1 ładunek „Przypływu” [na poczet zdolności pasywnej „Przypływ” z Księgi Wody].",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 10,
        },
        {
          id: "pathOption:szaman:goblinska_szkola_szamanizmu:10:totem_pieca_hutniczego_mistrzostwo_zywiolu",
          kind: "pathOption",
          name: "Totem pieca hutniczego [Mistrzostwo Żywiołu: Ogień]",
          page: 148,
          text: "„Totem Ognistego Języka” na koniec tury zadaje 1 obrażeń [[przebijających|keyword:przebijajace]] [Ogień] na obszarze [[rozbłysku|keyword:rozblysk]]. Jeśli jesteś w zasięgu 3 j. od totemu w trakcie jego aktywacji, możesz wydać 1 Złomu by spowodować ponowną próbę aktywacji.",
          classPathId: "classPath:szaman:goblinska_szkola_szamanizmu",
          level: 10,
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:majster:goblinska_inzynieria",
    kind: "classPath",
    name: "Goblińska Inżynieria",
    page: 174,
    images: [
      {
        src: "/wiki/images/classPath/majster_goblinska_inzynieria.avif",
        page: 174,
        width: 606,
        height: 728,
      },
      {
        src: "/wiki/images/classPath/majster_goblinska_inzynieria_02.avif",
        page: 174,
        width: 562,
        height: 512,
      },
    ],
    text: "",
    classId: "class:majster",
  },
  levels: [
    {
      level: {
        id: "pathLevel:majster:goblinska_inzynieria:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 174,
        text: "",
        classPathId: "classPath:majster:goblinska_inzynieria",
        level: 1,
      },
      options: [
        {
          id: "pathOption:majster:goblinska_inzynieria:1:szybko_i_tanio",
          kind: "pathOption",
          name: "Szybko i tanio",
          page: 174,
          text: "czas wytwarzania projektów z Księgi Technologii i z Ksiąg Majstra spada o 1/4, a koszt „części” jest mniejszy o 1/3.",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 1,
        },
        {
          id: "pathOption:majster:goblinska_inzynieria:1:niestabilny_sprzet",
          kind: "pathOption",
          name: "Niestabilny sprzęt",
          page: 174,
          text: "kiedy korzystasz ze zdolności z Ksiąg Majstra lub używasz wykonanych przez siebie przedmiotów z Księgi Technologii, rzut w zakresie 96-100 wywołuje otrzymanie 1d4+1 punktów obrażeń [[prawdziwych|keyword:prawdziwe]] [obok ewentualnego efektu z Tabeli Pecha].",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 1,
        },
        {
          id: "pathOption:majster:goblinska_inzynieria:1:otrzymujesz_umiejetnosc_targowanie_1",
          kind: "pathOption",
          name: "Otrzymujesz umiejętność „Targowanie (1)”.",
          page: 174,
          text: "Otrzymujesz umiejętność „Targowanie (1)”.",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 1,
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:targowanie",
              rank: 1,
            },
          ],
        },
        {
          id: "pathOption:majster:goblinska_inzynieria:1:opt_4",
          kind: "pathOption",
          name: "+2 AGY, +2 CHA",
          page: 174,
          text: "+2 AGY, +2 CHA",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 1,
          grants: [
            {
              kind: "characteristic",
              stat: "AGY",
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
        id: "pathLevel:majster:goblinska_inzynieria:5",
        kind: "pathLevel",
        name: "Poziom 5",
        page: 174,
        text: "",
        classPathId: "classPath:majster:goblinska_inzynieria",
        level: 5,
        choose: 2,
      },
      options: [
        {
          id: "pathOption:majster:goblinska_inzynieria:5:wybuch_niezbyt_kontrolowany",
          kind: "pathOption",
          name: "Wybuch niezbyt kontrolowany",
          page: 174,
          text: "„Granat” i „Boom-Bot” wybuchają teraz w ręce przy rzucie w zakresie 92-100 (zamiast 96-100). Kiedy Granat lub Boom-Bot wybuchną postaci w rękach, zyskuje ona 0,5 tury w tej turze i odzyskuje 2d4 Energii.",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 5,
        },
        {
          id: "pathOption:majster:goblinska_inzynieria:5:goblinska_alchemia",
          kind: "pathOption",
          name: "Goblińska Alchemia",
          page: 174,
          text: "postać zyskuje dostęp do pierwszego kręgu Księgi Tajemnic Alchemicznych i zdolność „Herbalizm” z tej Księgi. Na poziomie 15-tym otrzymuje dostęp do drugiego kręgu tej Księgi, jak również +2 PU do wykorzystania w jej obrębie.",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 5,
          grants: [
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
              maxCircle: 1,
            },
            {
              kind: "ability",
              abilityId: "ability:ksiega_tajemnic_alchemicznych:herbalizm",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
              maxCircle: 2,
              when: {
                level: 15,
              },
            },
            {
              kind: "points",
              pool: "alchemyRecipePu",
              amount: 2,
              when: {
                level: 15,
              },
            },
          ],
        },
        {
          id: "pathOption:majster:goblinska_inzynieria:5:ubezpieczenie_od_nieszczesliwych_wypadkow",
          kind: "pathOption",
          name: "Ubezpieczenie od nieszczęśliwych wypadków",
          page: 174,
          text: "postać i jej sojusznicy zyskują o 1 punkt obrażeń mniej od wybuchów sprzętu Inżyniera czy w inny sposób wywołanych przez jego efekty i zdolności.\n\nRaz na dzień postać może wykonać test na „Targowanie” z karą -30 – jeśli zda, Ubezpieczyciel wypłaca mu 5+poziom srebrnych monet. Szansa na sukces testu wzrasta o +10 za każdą otrzymaną w ciągu dnia instancję obrażeń własnych.",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 5,
        },
        {
          id: "pathOption:majster:goblinska_inzynieria:5:doswiadczony_pracownik_kartelu",
          kind: "pathOption",
          name: "Doświadczony pracownik Kartelu",
          page: 174,
          text: "postać może wybrać dodatkowy talent poziomu 5-tego.",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 5,
          grants: [
            {
              kind: "choice",
              id: "extra_talent",
              options: [
                {
                  id: "fachowiec",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:majster:5:fachowiec",
                    },
                  ],
                },
                {
                  id: "milosnik_ruchu_i_zasobow_zuzywalnych",
                  grants: [
                    {
                      kind: "ability",
                      abilityId:
                        "talent:majster:5:milosnik_ruchu_i_zasobow_zuzywalnych",
                    },
                  ],
                },
                {
                  id: "tragarz",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:majster:5:tragarz",
                    },
                  ],
                },
                {
                  id: "zlomiarz",
                  grants: [
                    {
                      kind: "ability",
                      abilityId: "talent:majster:5:zlomiarz",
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
        id: "pathLevel:majster:goblinska_inzynieria:10",
        kind: "pathLevel",
        name: "Poziom 10",
        page: 174,
        text: "",
        classPathId: "classPath:majster:goblinska_inzynieria",
        level: 10,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:majster:goblinska_inzynieria:10:tanie_wyburzanie",
          kind: "pathOption",
          name: "Tanie wyburzanie",
          page: 174,
          text: "[„Specjalizacja: Rozbiórka”] – obrażenia twoich granatów i bomb rosną o +1. Otrzymujesz zdolność „Ładunek Improwizowany” – przy użyciu zdolność wytwarza 1 dodatkowy granat, a szansa na jej sukces rośnie o +10.",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 10,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:rozbiorka:ladunek_improwizowany",
              when: {
                has: "talent:majster:10:specjalizacja_rozbiorka",
              },
            },
            {
              kind: "abilityChance",
              abilityId: "ability:rozbiorka:ladunek_improwizowany",
              amount: 10,
              when: { has: "talent:majster:10:specjalizacja_rozbiorka" },
            },
            {
              kind: "abilityChance",
              abilityId: "ability:rozbiorka:ladunek_improwizowany",
              amount: 10,
              when: { has: "talent:majster:10:specjalizacja_rozbiorka" },
            },
          ],
        },
        {
          id: "pathOption:majster:goblinska_inzynieria:10:najszybsze_rakiety",
          kind: "pathOption",
          name: "Najszybsze rakiety",
          page: 174,
          text: "[„Specjalizacja: Wsparcie”] – postać zyskuje zdolność „Doczepy Rakietowe” (jeśli ją posiada, refunduje 2 PU). Kiedy postać używa tej zdolności może wybrać, by za koszt 2 dodatkowych punktów Energii użyć mocniejszych rakiet – cel może natychmiastowo za darmową reakcję użyć akcji „Bieg” lub „Szarża” (zamiast „Ruch”), a bonus do zasięgów ruchu wzrasta do +2/+3/+4.\n\nMocniejsze rakiety są mniej stabilne – po upływie 2 tury wybuchają, zadając celowi zdolności obrażenia [[prawdziwe|keyword:prawdziwe]] o wartości 2d4+4 [Ogień].",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 10,
          grants: [
            {
              kind: "abilityOrPoints",
              abilityId: "ability:wsparcie:doczepy_rakietowe",
              pool: "generalPu",
              amount: 2,
              when: {
                has: "talent:majster:10:specjalizacja_wsparcie",
              },
            },
          ],
        },
        {
          id: "pathOption:majster:goblinska_inzynieria:10:zlomowa_zbroja",
          kind: "pathOption",
          name: "Złomowa Zbroja",
          page: 174,
          text: "[„Specjalizacja: Fortyfikacja”] – postać otrzymuje zdolność „Projekt: Mech-Plecak”. Koszt wytworzenia tego projektu spada do 2 j. Złomu, a czas budowy o 1 godzinę (kumuluje się z innymi efektami).\n\nPocząwszy od poziomu 14-tego, kiedy Mech-Plecak zostaje zniszczony, Majster może wystrzelić w 1+1/20 INT wrogów w zasięgu do 3+1/10 INT j. pociski (szansa na trafienie pewne), które zadadzą 1d6+1/20 INT obrażeń [[przebijających|keyword:przebijajace]].",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 10,
          grants: [
            {
              kind: "ability",
              abilityId: "ability:fortyfikacja:projekt_mech_plecak",
              when: {
                has: "talent:majster:10:specjalizacja_fortyfikacja",
              },
            },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:goblinska_inzynieria:16",
        kind: "pathLevel",
        name: "Poziom 16",
        page: 174,
        text: "",
        classPathId: "classPath:majster:goblinska_inzynieria",
        level: 16,
      },
      options: [
        {
          id: "pathOption:majster:goblinska_inzynieria:16:nagrzanie",
          kind: "pathOption",
          name: "Nagrzanie",
          page: 174,
          text: "na początku tury postać może zapłacić 1 punkt Kondycji, by zyskać bonus +1/+1/+3 do zasięgu ruchów, a także zregenerować 1d4 Energii. Na koniec tury postać otrzymuje 1d4+1 punktów obrażeń [[prawdziwych|keyword:prawdziwe]] [Ogień].",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 16,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:majster:goblinska_inzynieria:23",
        kind: "pathLevel",
        name: "Poziom 23",
        page: 174,
        text: "",
        classPathId: "classPath:majster:goblinska_inzynieria",
        level: 23,
      },
      options: [
        {
          id: "pathOption:majster:goblinska_inzynieria:23:teoria_wielkiego_wybuchu",
          kind: "pathOption",
          name: "Teoria Wielkiego Wybuchu",
          page: 174,
          text: "postać tworzy ostateczny granat. Wygląda i działa tak samo jak Projekt: Granat, jednak jego obrażenia i pole rażenia są równe tym zadawanym przez Bombę Miedziową.\n\nKiedy postać chce rzucić tym granatem, wykonuje rzut 1d100 dwukrotnie i wybiera gorszy wynik. Granat ten jest niestabilny – może być przechowywany jedynie przez okres INT+10 minut – po tym czasie wybucha.",
          classPathId: "classPath:majster:goblinska_inzynieria",
          level: 23,
          fields: {
            "Czas wytworzenia": "0,5 tury",
            Koszt: "5 Energii, 1 Lepszy Złom",
          },
        },
      ],
    },
  ],
  talentTiers: [],
};

export default data;

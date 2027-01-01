import type { PathFile } from "../../../../src/content.ts";

const data: PathFile = {
  path: {
    id: "classPath:paladyn:tarczownik",
    kind: "classPath",
    name: "Tarczownik",
    page: 79,
    images: [
      {
        src: "/wiki/images/classPath/paladyn_tarczownik.avif",
        page: 79,
        width: 564,
        height: 739,
      },
      {
        src: "/wiki/images/classPath/paladyn_tarczownik_02.avif",
        page: 79,
        width: 593,
        height: 498,
      },
      {
        src: "/wiki/images/classPath/paladyn_tarczownik_03.avif",
        page: 79,
        width: 603,
        height: 730,
      },
    ],
    text: "",
    classId: "class:paladyn",
  },
  levels: [
    {
      level: {
        id: "pathLevel:paladyn:tarczownik:1",
        kind: "pathLevel",
        name: "Poziom 1",
        page: 79,
        text: "",
        classPathId: "classPath:paladyn:tarczownik",
        level: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:tarczownik:1:droga_wyrozumialosci",
          kind: "pathOption",
          name: "Droga wyrozumiałości",
          page: 79,
          text: "postać traci dostęp do Księgi Pomsty, ale zyskuje dostęp do zdolności z Księgi Tarczownika. Otrzymujesz za darmo zdolność „Niegodziwe narzędzia: Wielka Tarcza Opieki” lub „Niegodziwe narzędzia: Dwie tarcze sprawiedliwości” z tejże księgi. Otrzymujesz również zdolność „Podstawy Obrony” z Księgi Ochrony.",
          classPathId: "classPath:paladyn:tarczownik",
          level: 1,
          grants: [
            {
              kind: "choice",
              id: "narzedzie",
              options: [
                {
                  id: "wielka_tarcza_opieki",
                  grants: [
                    {
                      kind: "ability",
                      abilityId:
                        "ability:ksiega_tarczownika:niegodziwe_narzedzia_wielka_tarcza_opieki",
                    },
                  ],
                },
                {
                  id: "dwie_tarcze",
                  grants: [
                    {
                      kind: "ability",
                      abilityId:
                        "ability:ksiega_tarczownika:niegodziwe_narzedzia_dwie_tarcze_sprawiedliwosci",
                    },
                  ],
                },
              ],
            },
            {
              kind: "ability",
              abilityId: "ability:ochrona:podstawy_obrony",
            },
            {
              kind: "schoolLoss",
              schoolId: "abilitySchool:pomsta",
            },
            {
              kind: "schoolAccess",
              schoolId: "abilitySchool:ksiega_tarczownika",
            },
          ],
        },
        {
          id: "pathOption:paladyn:tarczownik:1:dotyk_swiatla",
          kind: "pathOption",
          name: "Dotyk światła",
          page: 79,
          text: "zasięg wszystkich zdolności z Księgi Światła zmniejsza się do „dotyk”, a ich koszt spada o 1 punkt [[Energii|keyword:energia]].",
          classPathId: "classPath:paladyn:tarczownik",
          level: 1,
          grants: [
            {
              kind: "modifySchool",
              schoolId: "abilitySchool:swiatlo",
              ops: [
                {
                  op: "addCost",
                  resource: "energy",
                  amount: -1,
                },
              ],
              note: "zasięg wszystkich zdolności z Księgi Światła zmniejsza się do „dotyk”",
            },
          ],
        },
        {
          id: "pathOption:paladyn:tarczownik:1:postawa_defensywna",
          kind: "pathOption",
          name: "Postawa defensywna",
          page: 79,
          text: "akcja defensywna trwa teraz 0,5 tury.",
          classPathId: "classPath:paladyn:tarczownik",
          level: 1,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:tarczownik:6",
        kind: "pathLevel",
        name: "Poziom 6",
        page: 79,
        text: "",
        classPathId: "classPath:paladyn:tarczownik",
        level: 6,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:tarczownik:6:opt_1",
          kind: "pathOption",
          name: "+3 CHA, +3 SPT",
          page: 79,
          text: "+3 CHA, +3 SPT",
          classPathId: "classPath:paladyn:tarczownik",
          level: 6,
          grants: [
            {
              kind: "characteristic",
              stat: "CHA",
              amount: 3,
            },
            {
              kind: "characteristic",
              stat: "SPT",
              amount: 3,
            },
          ],
        },
        {
          id: "pathOption:paladyn:tarczownik:6:opt_2",
          kind: "pathOption",
          name: "+1 PU, +10 Odwagi",
          page: 79,
          text: "+1 PU, +10 [[Odwagi|keyword:odwaga]]",
          classPathId: "classPath:paladyn:tarczownik",
          level: 6,
          grants: [
            {
              kind: "points",
              pool: "generalPu",
              amount: 1,
            },
            { kind: "derivedStat", stat: "courage", amount: 10 },
          ],
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:tarczownik:11",
        kind: "pathLevel",
        name: "Poziom 11",
        page: 79,
        text: "",
        classPathId: "classPath:paladyn:tarczownik",
        level: 11,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:tarczownik:11:cialo_i_duch",
          kind: "pathOption",
          name: "Ciało i duch",
          page: 79,
          text: "twoja Żywotność (STA) podnosi się o 1/5 twojego Ducha (SPT).",
          classPathId: "classPath:paladyn:tarczownik",
          level: 11,
          grants: [
            {
              kind: "characteristic",
              stat: "STA",
              amount: 0,
              per: { of: "SPT", every: 5 },
            },
          ],
        },
        {
          id: "pathOption:paladyn:tarczownik:11:zakaz_agresji",
          kind: "pathOption",
          name: "Zakaz agresji",
          page: 79,
          text: "zwiększa liczbę [[akcji reakcji|keyword:reakcja]] otrzymanych za akcję defensywną o 1, ale po użyciu jej nie możesz wykonywać w najbliższej turze akcji ofensywnych. Permanentnie uniemożliwia wykonywanie ataków okazji.",
          classPathId: "classPath:paladyn:tarczownik",
          level: 11,
        },
        {
          id: "pathOption:paladyn:tarczownik:11:ciezar_tarcz_lekkosc_serca",
          kind: "pathOption",
          name: "Ciężar Tarcz, Lekkość Serca",
          grants: [
            {
              kind: "movement",
              movement: 1,
              charge: 1,
              run: 2,
              when: { gear: "twoShields" },
            },
          ],
          page: 79,
          text: "jeśli korzystasz z 2 tarczy, twoja prędkość ruchu zwiększa się o +1/+1/+2. Akcja Sprint zwiększa szansę na blok o 10 do początku twojej kolejnej tury.",
          classPathId: "classPath:paladyn:tarczownik",
          level: 11,
        },
        {
          id: "pathOption:paladyn:tarczownik:11:inspirujaca_oslona",
          kind: "pathOption",
          name: "Inspirująca Osłona",
          page: 79,
          text: "sukces „bloku” zwiększa szansę na sukces kolejnego [[ataku podstawowego|keyword:atak_podstawowy]] o 15, a obrażenia jakie zada o 1/15 WS.",
          classPathId: "classPath:paladyn:tarczownik",
          level: 11,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:tarczownik:17",
        kind: "pathLevel",
        name: "Poziom 17",
        page: 79,
        text: "",
        classPathId: "classPath:paladyn:tarczownik",
        level: 17,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:tarczownik:17:piekna_walka",
          kind: "pathOption",
          name: "Piękna walka",
          page: 79,
          text: "zwiększa szansę na zdanie testów na [[Odwagę|keyword:odwaga]] wszystkich towarzyszy w zasięgu 10 j. o 30. Efekt działa tylko, jeśli Paladyn jest związany z przeciwnikiem w zwarciu.",
          classPathId: "classPath:paladyn:tarczownik",
          level: 17,
        },
        {
          id: "pathOption:paladyn:tarczownik:17:mobilna_forteca",
          kind: "pathOption",
          name: "Mobilna forteca",
          page: 79,
          text: "jeżeli ruszyłeś się o co najmniej 6 j., twój [[Pancerz|keyword:pancerz]] wzrasta o 1 do początku twojej następnej tury.",
          classPathId: "classPath:paladyn:tarczownik",
          level: 17,
        },
      ],
    },
    {
      level: {
        id: "pathLevel:paladyn:tarczownik:23",
        kind: "pathLevel",
        name: "Poziom 23",
        page: 79,
        text: "",
        classPathId: "classPath:paladyn:tarczownik",
        level: 23,
        choose: 1,
      },
      options: [
        {
          id: "pathOption:paladyn:tarczownik:23:nieugieta_wola",
          kind: "pathOption",
          name: "Nieugięta wola",
          page: 79,
          text: "Paladyn staje się odporny na [[Strach|keyword:strach_x]]. Dystans o jaki Tarczownik zostaje przemieszczony przez wrogów zmniejsza się o połowę.",
          classPathId: "classPath:paladyn:tarczownik",
          level: 23,
        },
        {
          id: "pathOption:paladyn:tarczownik:23:taran_tarczy",
          kind: "pathOption",
          name: "Taran Tarczy",
          page: 79,
          text: "jeśli [[szarża|keyword:ruch_szarza_bieg]] Tarczownika trafi w przeciwnika, szansa na trafienie w owego przeciwnika przez Ciebie i twoich sojuszników wzrasta o 15 do początku twojej kolejnej tury.",
          classPathId: "classPath:paladyn:tarczownik",
          level: 23,
        },
      ],
    },
  ],
  talentTiers: [
    {
      tier: {
        id: "talentTier:paladyn:10_2",
        kind: "talentTier",
        name: "Poziom 10",
        page: 473,
        text: "",
        classId: "class:paladyn",
        level: 10,
      },
      talents: [
        {
          id: "talent:paladyn:10:tarcza_to_zycie",
          kind: "talent",
          name: "Tarcza to życie",
          page: 473,
          text: "pozwala na wykupienie zdolności z III kręgu umiejętności Tarczownika.",
          classId: "class:paladyn",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:ksiega_tarczownika",
              circle: 3,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:paladyn:15_2",
        kind: "talentTier",
        name: "Poziom 15",
        page: 473,
        text: "",
        classId: "class:paladyn",
        level: 15,
      },
      talents: [
        {
          id: "talent:paladyn:15:pierwsza_pomoc",
          kind: "talent",
          name: "Pierwsza „pomoc”",
          page: 473,
          text: "jeżeli twój sojusznik straci przytomność, możesz wykonać darmową akcję typu Bieg w jego stronę lub w stronę osoby która go powaliła.",
          classId: "class:paladyn",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:paladyn:15:upadek_gory",
          kind: "talent",
          name: "Upadek góry",
          page: 473,
          text: "kiedy Tarczownik traci przytomność, uderza od niego fala świetlistej energii zadając d8+1/10 SPT obrażeń wszystkim wrogom w promieniu 10j. Może się aktywować raz na dzień.",
          classId: "class:paladyn",
          level: 15,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:paladyn:20_2",
        kind: "talentTier",
        name: "Poziom 20",
        page: 473,
        text: "",
        classId: "class:paladyn",
        level: 20,
      },
      talents: [
        {
          id: "talent:paladyn:20:grzmotniecie",
          kind: "talent",
          name: "Grzmotnięcie",
          page: 473,
          text: "Możesz wzmocnić swój kolejny atak, aby po trafieniu przeciwnika zmniejszył jego szanse na wszystkie akcje o 5 na 2 tury.",
          classId: "class:paladyn",
          level: 20,
          activation: "aktywna",
          fields: {
            Typ: "Wzmocnienie ataku, klątwa",
            Koszt: "3 Energii",
            Szansa: "UM + 10",
            "Czas rzucania": "darmowe",
          },
          mechanics: {
            cost: [
              {
                resource: "energy",
                amount: 3,
              },
            ],
            castTime: {
              free: true,
            },
          },
        },
        {
          id: "talent:paladyn:20:konwersja_energii",
          kind: "talent",
          name: "Konwersja energii",
          page: 473,
          text: "zablokowanie obrażeń magicznych za pomocą „Bloku” przywraca 1d4 Energii.",
          classId: "class:paladyn",
          level: 20,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:paladyn:25_2",
        kind: "talentTier",
        name: "Poziom 25",
        page: 473,
        text: "",
        classId: "class:paladyn",
        level: 25,
      },
      talents: [
        {
          id: "talent:paladyn:25:dar_sanktuarium",
          kind: "talent",
          name: "Dar Sanktuarium",
          page: 473,
          text: "Na początku walki wybierz jednego ze swoich sprzymierzeńców (nie siebie). Zaczyna krążyć wokół niego eteryczna tarcza, która zapewnia szansę na blok równą 15%/+5%, jak również zwiększa Maksymalne Życie celu o 10% Maksymalnego Życia Tarczownika.",
          classId: "class:paladyn",
          level: 25,
          activation: "pasywna",
        },
        {
          id: "talent:paladyn:25:ladunek_antymagiczny",
          kind: "talent",
          name: "Ładunek Antymagiczny",
          page: 473,
          text: "W każdej turze postać gromadzi wokół siebie jeden ładunek „Tarczy Antymagicznej”. Jeśli postać ma przynajmniej 4 ładunki, może zużyć wszystkie swoje ładunki (jako akcja darmowa lub reakcja), by zwiększyć swoją Odporność na Magię o wartość równą liczbie zużytych ładunków – efekt utrzymuje się do początku następnej tury Tarczownika.\n\nPostać rozpoczyna swoją pierwszą turę walki z 3 ładunkami, jak również może zebrać maksymalnie 6 ładunków.",
          classId: "class:paladyn",
          level: 25,
          activation: "pasywna",
        },
      ],
    },
    {
      tier: {
        id: "talentTier:paladyn:5_2",
        kind: "talentTier",
        name: "Poziom 5",
        page: 473,
        text: "",
        classId: "class:paladyn",
        level: 5,
      },
      talents: [
        {
          id: "talent:paladyn:5:optymistyczna_szarza",
          kind: "talent",
          name: "Optymistyczna szarża",
          page: 473,
          text: "po wykonaniu „Szarży” lub „Biegu” wszyscy sojusznicy poruszający się w tą samą stronę otrzymują bonus do prędkości ruchu +1/+1/+2 do początku twojej kolejnej tury.",
          classId: "class:paladyn",
          level: 5,
          activation: "pasywna",
        },
        {
          id: "talent:paladyn:5:szarza_tarcza",
          kind: "talent",
          name: "Szarża tarczą",
          page: 473,
          text: "po akcji typu szarża, twoja szansa na blok rośnie o 10 do początku twojej tury.",
          classId: "class:paladyn",
          level: 5,
          activation: "pasywna",
        },
      ],
    },
  ],
};

export default data;

import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_mocy_tajemnych",
    kind: "abilitySchool",
    name: "Księga Mocy Tajemnych",
    page: 379,
    text: "",
    classId: "class:mag",
  },
  abilities: [
    {
      id: "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
      kind: "ability",
      name: "Tajemny Wybuch",
      page: 379,
      text: "Mag wywołuje wybuch czystej Mocy Tajemnej.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        Obrażenia: "1d8+1+1/20 INT [Magia Tajemna]",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "5+1/20 INT",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 5,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_mocy_tajemnych:blysk",
      kind: "ability",
      name: "Błysk",
      page: 379,
      text: "Czarodziej używa swojej tajemnej sztuki, by przenieść się w mgnieniu oka w niedalekie miejsce, nie bliżej niż 5j. od miejsca użycia. Nie generuje ataków okazji. Można użyć będąc Powalonym.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "translokacja, natychmiastowe",
        Zasięg: "5+1/20 INT",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 5,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_mocy_tajemnych:tajemne_pociski",
      kind: "ability",
      name: "Tajemne pociski",
      page: 379,
      text: "Mag wystrzeliwuje w cel trzy magiczne pociski. Jeśli przynajmniej 2 pociski sięgnęły celu [rzut na obrażenia został wykonany], przywraca 1 punkt Energii.",
      combat: {
        triggers: [
          {
            on: "manual",
            label: "Trafiły 2 pociski",
            gain: [{ pool: { resource: "energy" }, amount: 1 }],
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "pocisk, grad (3)",
        Obrażenia: "1d6+1/20 INT [Magia Tajemna]",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "8+1/20 INT",
        Szansa: "UM - 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 8,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_mocy_tajemnych:tajemna_eksplozja",
      kind: "ability",
      name: "Tajemna Eksplozja",
      page: 379,
      text: "Wyzwalasz z siebie magiczną energię i zadajesz obrażenia wszystkim wrogom dookoła Ciebie.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, rozbłysk",
        Obrażenia: "1d6+1/10 INT [Magia Tajemna]",
        "Czas rzucania": "1 tura",
        Koszt: "3 Energii",
        Szansa: "UM + 5",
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
    {
      id: "ability:ksiega_mocy_tajemnych:podstawy_korzystania_z_rozdzek_i_kosturow",
      kind: "ability",
      name: "Podstawy korzystania z różdżek i kosturów",
      page: 379,
      text: "Umożliwia postaci prawidłowe korzystanie z różdżek. Używanie Kostura zwiększa szansę na sukces „Uniku” i „Parady” o 5.",
      combat: {
        passive: [
          {
            kind: "chance",
            scope: {
              kind: "reaction",
              skillIds: ["skill:unik", "skill:parada"],
            },
            amount: 5,
            when: [{ kind: "judged", note: "Podczas używania kostura." }],
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_mocy_tajemnych:zebranie_magii",
      kind: "ability",
      name: "Zebranie Magii",
      page: 379,
      text: "Wzmacniasz zmysły istoty Magią Tajemną. Zyskuje ona na czas działania efektu +5% szansy na „Spostrzegawczość” i +2% szansy na [[trafienie krytyczne|keyword:trafienie_krytyczne]]. Można objąć na raz maksymalnie 1 cel. Można użyć na sobie. Zdolność przestanie działać w momencie, gdy Energia użytkownika się skończy, lub jeśli użyto na sojuszniku, w momencie gdy dzieli was więcej niż wynosi maksymalny zasięg zdolności.",
      combat: {
        effect: {
          kind: "sustained",
          bonuses: [
            {
              kind: "stat",
              grant: {
                kind: "skillChance",
                skillId: "skill:spostrzegawczosc",
                amount: 5,
              },
            },
            { kind: "critRange", scope: { kind: "all" }, amount: 2 },
            {
              kind: "reminder",
              note: "Tylko 1 cel. Efekt kończy się po wyczerpaniu Energii lub gdy sojusznik znajdzie się poza zasięgiem.",
            },
          ],
          target: "ally",
          upkeep: { at: "turnEnd", cost: [{ resource: "energy", amount: 1 }] },
        },
        pending: [
          {
            need: "upkeep",
            note: "Po koszcie początkowym 3 Energii dopłacaj po 1 Energii za każdą kolejną turę, bez dopłaty w turze rzucenia.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "0,5 tury",
        Koszt:
          "3 Energii + 1 Energii za każdą kolejną turę [liczy się co koniec tury Maga]",
        Szansa: "UM + 5",
        Zasięg: "8+1/20 INT",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
      },
      mechanics: {
        range: {
          base: 8,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_mocy_tajemnych:zaklecie_spowalniajace",
      kind: "ability",
      name: "Zaklęcie spowalniające",
      page: 380,
      text: "Mag zaburza upływ czasu celu. Cel straci 0,5 tury w swojej najbliższej turze. Można użyć nie częściej niż raz na 4 tury.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, klątwa",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Zasięg: "5+1/20 INT",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 5,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:ksiega_mocy_tajemnych:polimorfia",
      kind: "ability",
      name: "Polimorfia",
      page: 380,
      text: "Zamienia cel w owcę (będącą wielkości oryginalnego celu). Cel musi być istotą organiczną. Otrzymanie obrażeń przez cel lub próba zmiany lokalizacji celu przez osoby inne niż sam cel znosi efekt. Efekt utrzymuje się przez 1d10+1/10 INT minut. Będąc w formie owcy, istota może jedynie wykonywać ruchy 3/-/-.\n\nW momencie rzucenia zdolności i na koniec każdej swojej tury, cel wykonuje rzut na „Koncentrację”. Jeśli powiedzie, efekty zaklęcia zostają zniesione.\n\nZaklęcie to działa dużo skutecznej na prostaczków (brana jest pod uwagę różnica INT rzucającego i celu, jak również poziom celu). Poniższa tabelka przedstawia zmienne i ich wpływ:\n\nINT (celu) / INT (rzucającego):\n- ≥ 2 – Brak modyfikatorów do rzutu na „Koncentrację”\n- > 0,5 i < 2 – Cel zyskuje karę do rzutu na „Koncentrację” o wartości -10\n- ≤ 0,5 – Cel zyskuje karę do rzutu na „Koncentrację” o wartości -20\n\nMaksymalne Życie (celu) / poziom (rzucającego):\n- ≥ 15 – Cel rzuca na „Koncentrację” 2 razy i wybiera lepszy wynik\n- > 3 i < 15 – Cel wykonuje pojedynczy rzut na „Koncentrację”\n- ≤ 3 – Cel rzuca na „Koncentrację” 2 razy i wybiera gorszy wynik\n\nJeśli zdolność użyta została poza walką na celu niespodziewającym się tego, cel wykonuje jedynie rzut wstępny na „Koncentrację”, a następnie powtarza rzut jedynie co minutę (zamiast co turę). Przez cel niespodziewający się rozumiemy taki, który nie ma obecnie powodów do niepokoju o swój dobrostan –przykładowo będzie to strażnik stojący spokojnie na nocnej warcie, ale nie gwardzista wyczekujący intruzów w czasie ataku na jego twierdzę.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "przemiana",
        "Czas rzucania": "1 tura",
        Koszt: "4 Energii",
        Zasięg: "6+1/20 INT",
        "Czas działania": "1d10+1/10 INT minut",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_mocy_tajemnych:teleportacja",
      kind: "ability",
      name: "Teleportacja",
      page: 380,
      text: "Potężniejsza wersja błyśnięcia. Pozwala Magowi na przeniesienie się na dużo większy dystans. Czas rzucania można wydłużyć się do 5 tur, by szansa na zdolność stała się pewna.",
      combat: {
        ways: [
          {
            id: "szybka",
            label: "Rzucanie przez 2 tury",
            mechanics: {
              cost: [{ resource: "energy", amount: 3 }],
              castTime: { turns: 2 },
            },
            bonuses: [{ kind: "reminder", note: "Szansa UM + 10 (x2)." }],
          },
          {
            id: "pewna",
            label: "Rzucanie przez 5 tur",
            mechanics: {
              cost: [{ resource: "energy", amount: 3 }],
              castTime: { turns: 5 },
            },
            bonuses: [{ kind: "reminder", note: "Pewny sukces." }],
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "translokacja",
        Dystans:
          "(1/5 INT) km, lub niedawno odwiedzone miejsce (max. 1 dzień temu)",
        "Czas rzucania": "2 tury / 5 tur",
        Koszt: "3 Energii",
        Szansa: "UM + 10 (x2) / pewne",
      },
      mechanicsCurated: {
        castTime: {
          turns: 2,
        },
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
      },
    },
    {
      id: "ability:ksiega_mocy_tajemnych:oslona_mocy_tajemnych",
      kind: "ability",
      name: "Osłona Mocy Tajemnych",
      page: 380,
      text: "Mag otacza wybrany cel (nie siebie) magiczną osłoną. Tarcza ta całkowicie chroni przed obrażeniami na okres 1 tury. Za każde 3 punkty obrażeń, jakie przyjęła na siebie tarcza (przed redukcją przez pancerz), rzucający Mag traci 1 punkt Energii.",
      combat: {
        ways: [
          {
            id: "reakcja",
            label: "Reakcja",
            mechanics: {
              cost: [{ resource: "energy", amount: 2 }],
              castTime: null,
            },
            bonuses: [
              { kind: "reminder", note: "Trwa do początku tury celu tarczy." },
            ],
          },
          {
            id: "pol_tury",
            label: "Rzucanie przez 0,5 tury",
            mechanics: {
              cost: [{ resource: "energy", amount: 2 }],
              castTime: { turns: 0.5 },
            },
            bonuses: [
              { kind: "reminder", note: "Trwa do początku tury Maga." },
            ],
          },
        ],
        pending: [
          {
            need: "scaledCost",
            note: "Po 1 Energii za każde 3 obrażenia przyjęte przez tarczę przed Pancerzem.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "reakcja / natychmiastowe, reaktywne",
        "Czas rzucania": "reakcja / 0,5 tury",
        Koszt:
          "2 Energii + 1 Energii za każde 3 obrażeń przyjętych przez tarczę",
        "Czas działania":
          "do początku tury celu tarczy / do początku tury maga",
        Zasięg: "10+1/10 INT",
        Szansa: "UM",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        castTime: {
          free: true,
        },
      },
      mechanics: {
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 10,
          },
        },
      },
    },
    {
      id: "ability:ksiega_mocy_tajemnych:tajemne_mistrzostwo",
      kind: "ability",
      name: "Tajemne Mistrzostwo",
      page: 381,
      text: "Pasywnie zwiększa twoją maksymalną Energię o 2. Ponadto zwiększa ono szansę na sukces umiejętności „Wyczucie Aury” o 10.",
      combat: {},
      grants: [
        { kind: "resourceMax", resource: "energy", amount: 2 },
        { kind: "skillChance", skillId: "skill:wyczucie_aury", amount: 10 },
      ],
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_mocy_tajemnych:ciasteczka_magiczne",
      kind: "ability",
      name: "Ciasteczka Magiczne",
      page: 381,
      text: "Wytwarza magiczne ciastka, które kiedy spożyte, zwiększają Maksymalną Energię o 1+1/20 INT Energii przez 30 minut. Ciastka znikają po godzinie. Przy zjedzeniu więcej niż 1 ciastka, efekty nie kumulują się.",
      combat: {
        pending: [
          {
            need: "buff",
            note: "Wytwarza 1d4+1 ciastek na 1 godzinę; zjedzenie daje +1+1/20 INT maksymalnej Energii na 30 minut, bez kumulacji.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "1 tura",
        Koszt: "3 Energii",
        "Ilość wytwarzanych ciasteczek": "1d4+1",
        Szansa: "UM + 10",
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
    {
      id: "ability:ksiega_mocy_tajemnych:mistrzostwo_energii",
      kind: "ability",
      name: "Mistrzostwo Energii",
      page: 381,
      text: "Za każdym razem, kiedy udaje Ci się rzucić zdolność „Tajemny Wybuch”, otrzymujesz poziom kumulacji „Przeładowania”, maksymalnie do 4 ładunków. Każdy ładunek „Przeładowania” zwiększa obrażenia zadawane przez kolejny „Tajemny Wybuch” o 1d8, lecz podwaja także koszt Energii tej zdolności. Użycie Tajemnych Pocisków usuwa wszystkie ładunki „Przeładowania” i przywraca 2d(obecna ilość ładunków) Energii. Niepowodzenie w rzucie na „Tajemny Wybuch” usuwa wszystkie obecne ładunki.",
      combat: {
        counters: [{ id: "przeladowanie", name: "Przeładowanie", max: 4 }],
        triggers: [
          {
            on: "success",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
            },
            gain: [{ pool: { counter: "przeladowanie" }, amount: 1 }],
          },
          {
            on: "fail",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
            },
            gain: [{ pool: { counter: "przeladowanie" }, amount: -4 }],
          },
          {
            on: "use",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_mocy_tajemnych:tajemne_pociski",
            },
            gain: [{ pool: { counter: "przeladowanie" }, amount: -4 }],
          },
        ],
        pending: [
          {
            need: "counter",
            note: "Każdy ładunek Przeładowania podwaja koszt Energii Tajemnego Wybuchu. Tajemne Pociski przywracają 2d(liczba ładunków) Energii.",
          },
        ],
        passive: [
          {
            kind: "damage",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
            },
            amount: "1d8",
            when: [
              {
                kind: "poolAtLeast",
                pool: { counter: "przeladowanie" },
                amount: 1,
              },
            ],
          },
          {
            kind: "damage",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
            },
            amount: "1d8",
            when: [
              {
                kind: "poolAtLeast",
                pool: { counter: "przeladowanie" },
                amount: 2,
              },
            ],
          },
          {
            kind: "damage",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
            },
            amount: "1d8",
            when: [
              {
                kind: "poolAtLeast",
                pool: { counter: "przeladowanie" },
                amount: 3,
              },
            ],
          },
          {
            kind: "damage",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
            },
            amount: "1d8",
            when: [
              {
                kind: "poolAtLeast",
                pool: { counter: "przeladowanie" },
                amount: 4,
              },
            ],
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:ksiega_mocy_tajemnych:przyspieszenie_fazowe",
      kind: "ability",
      name: "Przyspieszenie Fazowe",
      page: 381,
      text: "Zwiększa Zręczność (AGY) Maga o 3. Kiedy rzucisz „Tajemny Wybuch” lub „Tajemne Pociski”, masz możliwość wykonania jednej akcji „Ruch” jako akcji darmowej.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "castTime",
              scope: { kind: "basicAction", actionId: "action:ruch" },
              castTime: { free: true },
            },
          ],
          consumedBy: { kind: "basicAction", actionId: "action:ruch" },
        },
        triggers: [
          {
            on: "use",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
            },
            startsEffect: true,
          },
          {
            on: "use",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_mocy_tajemnych:tajemne_pociski",
            },
            startsEffect: true,
          },
        ],
      },
      grants: [{ kind: "characteristic", stat: "AGY", amount: 3 }],
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:ksiega_mocy_tajemnych:pryzmat_arkanum",
      kind: "ability",
      name: "Pryzmat Arkanum",
      page: 381,
      text: "Wytwarzasz na wybranym polu magiczny pryzmat, który przekształca magię tajemną. Posiada on 12 Życia, 3 odporności na magię i ma rozmiar mały. Możesz rzucić na pryzmat „Tajemne Pociski”, by oprócz zadania mu obrażeń spowodować, że każdy trafiony pocisk zmieni się kolejno w „Tajemny Wybuch”, „Lodowy Pocisk”, i „Kulę Ognia”, rzucane z miejsca pryzmatu. Te zaklęcia objęte są wszelkimi efektami pasywnymi maga. W przypadku dodatkowych instancji obrażeń, kolejność się powtarza (po Kuli Ognia rzucany jest [[Tajemny Wybuch|ability:ksiega_mocy_tajemnych:tajemny_wybuch]]). Jednocześnie istnieć może maksymalnie 1/20 INT pryzmatów.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      requirements: [
        "zdolności „Tajemne Pociski”, „Tajemny Wybuch”, „Lodowy Pocisk”, „Kula Ognia”",
      ],
      combat: {
        pending: [
          {
            need: "summon",
            note: "Pryzmat działa 5 tur, ma 12 Życia i 3 Odporności na Magię. Maks. 1/20 INT pryzmatów; trafienia Tajemnych Pocisków wyzwalają kolejne zaklęcia z pryzmatu.",
          },
        ],
      },
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "0,5 tury",
        "Czas działania (po stworzeniu)": "5 tur",
        Koszt: "5 energii",
        Zasięg: "3+1/20 PER",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: [
              "ability:ksiega_mocy_tajemnych:tajemne_pociski",
              "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
              "ability:ksiega_mrozu:lodowy_pocisk",
              "ability:ksiega_ognia:kula_ognia",
            ],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_mocy_tajemnych:wieksze_tajemne_pociski",
      kind: "ability",
      name: "Większe tajemne pociski",
      page: 381,
      text: "Pasywna: Jeśli cel „Tajemnych Pocisków” lub „Większych Tajemnych Pocisków” ma 4 punkty Pancerza lub więcej, wartość jego Pancerza względem tych zdolności liczy się jako 3. Aktywna: Mag wystrzeliwuje w cel trzy potężne magiczne pociski. Za każdy trafiony pocisk [wykonano rzut na obrażenia], Mag regeneruje 2 punkty Energii. Można użyć raz na 4 tury.",
      circle: 3,
      activation: "pasywna/aktywna",
      puCost: 3,
      requirements: ["zdolność „Tajemne pociski”"],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Tajemne Pociski i Większe Tajemne Pociski liczą Pancerz celu co najmniej 4 jako 3.",
          },
        ],
        triggers: [
          {
            on: "manual",
            label: "Trafiony pocisk",
            gain: [{ pool: { resource: "energy" }, amount: 2 }],
          },
        ],
      },
      fields: {
        Typ: "pocisk, grad (3)",
        Obrażenia: "2d6+1/15 INT [Magia Tajemna]",
        "Czas rzucania": "1 tura",
        Koszt: "8 Energii",
        Zasięg: "14+1/20 INT",
        Szansa: "UM – 15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
          },
        ],
        range: {
          base: 14,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_mocy_tajemnych:tajemne_pociski"],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_mocy_tajemnych:ewokacja",
      kind: "ability",
      name: "Ewokacja",
      page: 381,
      text: "Dzięki mistrzostwu w swojej dziedzinie, Czarodziej potrafi wyczuć subtelny [[przepływ Mocy|ability:ksiega_tarczownika:przeplyw_mocy]] Tajemnej przez otaczający go świat. Raz na godzinę, Mag może wykonać rytuał, który przywraca mu wartość zasobów energii równą jego INT.",
      combat: {
        pending: [
          { need: "trigger", note: "Sukces przywraca Energię równą INT." },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "1 tura",
        Koszt: "brak",
        Szansa: "UM",
      },
      mechanicsCurated: {
        cooldown: {
          every: 1,
          unit: "hour",
        },
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_mocy_tajemnych:portal",
      kind: "ability",
      name: "Portal",
      page: 382,
      text: "Najpotężniejsze zaklęcie translokacji. Mag otwiera portal do wybranej przez siebie, odwiedzonej już lokacji. Przez owe przejście może przejść każdy (działa w obie strony). Portal może pozostać otwarty maksymalnie przez 1 minutę.\n\nPo zamknięciu Portalu Mag rzuca dodatkowo 1d12 – jeśli wynik rzutu będzie równy lub mniejszy niż ilość użyć „Portalu” w ciągu ostatniego dnia, zdolności tej nie będzie można użyć przez kolejne 4+1d4 godziny.\n\nPortal stanowi wir energii tajemnej, przez środek którego można dostrzec bardzo rozmyty obraz strony przeciwnej – wszystkie testy na [[spostrzegawczość|skill:spostrzegawczosc]] na dostrzeżenie czegoś przez portal odbywają się z modyfikatorem -40, a nawet w razie sukcesu pozyskane informacje są dość ogólnikowe.\n\nKoszt utworzenia portalu różni się w zależności od dystansu (poszczególne dystanse opisano jako „stopnie” – im większy zasięg, tym wyższy stopień, a co za tym idzie większy koszt energii, większa szansa na otępienie, jak również ewentualne wymaganie wykorzystania dodatkowych zasobów. W czasie, gdy portal jest otwarty, Energia Maga nie regeneruje się, ani nie może zostać przywrócona.\n\nOsoba przechodząca przez portal musi wykonać rzut na Koncentrację lub [[Wytrzymałość|skill:wytrzymalosc]] (wybór rzucającego, z odpowiednim modyfikatorem zależnym od stopnia zdolności). Jeśli go nie zda, jest otumaniona od nadmiaru Energii Magicznej zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej. W najbliższym okresie czasu osoba taka, będzie posiadała karę -10 do wszystkich testów. Czas efektu kumuluje się w przypadku kolejnych porażek w teście.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: ["zdolność „Teleportacja”, >/= 40 INT"],
      combat: {
        effect: {
          kind: "buff",
          duration: { minutes: 1 },
          bonuses: [{ kind: "renewal", resource: "energy", stop: true }],
        },
        ways: [
          {
            id: "stopien_1",
            label: "Stopień 1",
            mechanics: { cost: [{ resource: "energy", amount: 4 }] },
            bonuses: [
              {
                kind: "reminder",
                note: "Do 2 + 1/5 INT km; test przechodzącego +15.",
              },
            ],
          },
          {
            id: "stopien_2",
            label: "Stopień 2",
            mechanics: { cost: [{ resource: "energy", amount: 7 }] },
            bonuses: [
              {
                kind: "reminder",
                note: "Zużywa 1 Pył Magiczny. Do 10 + 3 x INT km; test przechodzącego +0.",
              },
            ],
          },
          {
            id: "stopien_3",
            label: "Stopień 3",
            mechanics: { cost: [{ resource: "energy", amount: 10 }] },
            bonuses: [
              {
                kind: "reminder",
                note: "Zużywa 1 Kryształ Magiczny. Zasięg globalny; test przechodzącego −15.",
              },
            ],
          },
        ],
        pending: [
          {
            need: "scaledCost",
            note: "Za każdą istotę przechodzącą przez Portal: 1/2/3 Energii zależnie od stopnia.",
          },
          {
            need: "renewal",
            note: "Gdy Portal jest otwarty, także inne źródła nie mogą przywracać Energii.",
          },
          {
            need: "usesPerDay",
            note: "Licz wyłącznie użycia z ostatniego dnia. Po zamknięciu wynik 1d12 ≤ liczba tych użyć blokuje Portal na 4+1d4 godzin.",
          },
        ],
        counters: [{ id: "uzycia", name: "Użycia Portalu" }],
        triggers: [
          {
            on: "use",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_mocy_tajemnych:portal",
            },
            gain: [{ pool: { counter: "uzycia" }, amount: 1 }],
          },
        ],
      },
      fields: {
        Typ: "portal",
        Dystans:
          "miejsce, które odwiedził już Mag (dokładny zasięg zależny od „stopnia”)",
        "Czas rzucania": "1 minuta",
        Zasięg: "5+1/20 INT",
        "Długość efektu otępienia": "(1 x ilość stopni porażki) godzin",
        Szansa: "pewne",
        "Zasięg (Stopień 1)": "do 2 + 1/5 INT km",
        "Koszt (Stopień 1)":
          "4 Energii (otwarcie) oraz 1 Energii za każdą istotę, która przemieszcza się przez Portal",
        "Modyfikator do testu na Koncentrację (Stopień 1)": "+15",
        "Zasięg (Stopień 2)": "do 10 + 3 x INT km",
        "Koszt (Stopień 2)":
          "7 Energii + 1 Pył Magiczny (otwarcie) oraz 2 Energii za każdą istotę przechodzącą przez Portal",
        "Modyfikator do testu na Koncentrację (Stopień 2)": "+0",
        "Zasięg (Stopień 3)": "globalny",
        "Koszt (Stopień 3)":
          "10 Energii + 1 Kryształ Magiczny (otwarcie) oraz 3 Energii za każdą istotę przechodzącą przez Portal",
        "Modyfikator do testu na Koncentrację (Stopień 3)": "-15",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
      },
      mechanics: {
        range: {
          base: 5,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          minutes: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_mocy_tajemnych:teleportacja"],
          },
          {
            kind: "stat",
            stats: ["INT"],
            min: 40,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_mocy_tajemnych:wrota_miedzywymiarowe",
      kind: "ability",
      name: "Wrota Międzywymiarowe",
      page: 382,
      text: "Dodaje dodatkowy „stopień” zasięgu do zdolności „Portal” Stopień 4.",
      circle: 3,
      activation: "pasywna",
      puCost: 0,
      requirements: ["zdolność „Portal”, >/= 60 INT, poziom >/= 20"],
      combat: {
        passive: [
          {
            kind: "abilityNote",
            abilityIds: ["ability:ksiega_mocy_tajemnych:portal"],
            note: "Stopień 4: otwarcie za 13 Energii i 3 Kryształy Magiczne, potem 4 Energii za istotę; zasięg międzyplanetarny lub międzywymiarowy, test −30",
          },
        ],
      },
      minLevel: 20,
      fields: {
        Zasięg: "inna planeta bądź inny wymiar",
        Koszt:
          "13 Energii + 3x Kryształ Magiczny (otwarcie) oraz 4 Energii za każdą istotę przechodzącą przez Portal",
        "Modyfikator do testu na Koncentrację": "-30",
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_mocy_tajemnych:portal"],
          },
          {
            kind: "stat",
            stats: ["INT"],
            min: 60,
          },
          {
            kind: "level",
            min: 20,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_mocy_tajemnych:skupienie_magii",
      kind: "ability",
      name: "Skupienie Magii",
      page: 382,
      text: "Pasywna: Zapewnia dodatkowo 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]]. Aktywna: Mag skupia magię tajemną zwiększając swoją szansę na [[trafienie krytyczne|keyword:trafienie_krytyczne]] o 1+1/10 INT %. Trafienie krytyczne wpływa na zdolności Maga – zamiast jednak zwiększać wartość obrażeń do 150%, zapewnia w przypadku rzucenia zdolności w ich zakresie bonus do obrażeń (tej zdolności) o wartości +3, a w przypadku zdolności typu „grad”, zwiększa ilość instancji o 1.",
      combat: {
        effect: {
          kind: "buff",
          duration: { minutes: 10 },
          bonuses: [
            { kind: "critRange", scope: { kind: "all" }, amount: "1+1/10 INT" },
            {
              kind: "critMultiplier",
              scope: { kind: "abilities" },
              percent: 100,
            },
          ],
        },
        pending: [
          {
            need: "trigger",
            note: "Krytyk zdolności daje jej +3 obrażeń zamiast 150%, a zdolności typu Grad zwiększa liczbę instancji o 1.",
          },
        ],
      },
      grants: [
        { kind: "resourceMax", resource: "preparationPoints", amount: 1 },
      ],
      circle: 3,
      activation: "pasywna/aktywna",
      puCost: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "1 minuta",
        "Czas działania": "10 minut",
        Koszt: "1 Punkt Przygotowania",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        castTime: {
          minutes: 1,
        },
      },
    },
  ],
};

export default data;

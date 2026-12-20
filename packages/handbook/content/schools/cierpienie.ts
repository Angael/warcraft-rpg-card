import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:cierpienie",
    kind: "abilitySchool",
    name: "Cierpienie",
    page: 358,
    parentId: "class:czarnoksieznik",
    text: "",
    classId: "class:czarnoksieznik",
  },
  abilities: [
    {
      id: "ability:cierpienie:wyssanie_zycia",
      kind: "ability",
      name: "Wyssanie Życia",
      page: 358,
      text: "Wystrzeliwuje magiczny [[pocisk|keyword:pocisk]], który zadaje obrażenia [[przebijające|keyword:przebijajace]] i przekazuje połowę wartości skradzionego Życia rzucającemu. Wróg musi wykonać darmowy test na „Wytrzymałość” – jeśli nie zda, obrażenia zdolności rosną o +1d4.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przywróć rzucającemu Życie równe połowie skradzionego Życia.",
          },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[przebijające|keyword:przebijajace]]",
        Obrażenia: "1d6+1/20 INT [Cień]",
        Koszt: "3 Energii",
        "Czas rzucania": "1 tura",
        Szansa: "UM+10",
        Zasięg: "6+1/20 SPT",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "SPT",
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
      id: "ability:cierpienie:podstawy_korzystania_z_rozdzek_i_kosturow",
      kind: "ability",
      name: "Podstawy korzystania z różdżek i kosturów",
      page: 358,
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
            when: [
              {
                kind: "judged",
                note: "Używasz kostura.",
              },
            ],
          },
          {
            kind: "reminder",
            note: "Możesz prawidłowo korzystać z różdżek.",
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:cierpienie:agonia",
      kind: "ability",
      name: "Agonia",
      page: 358,
      text: "Rzucasz klątwę na wroga, która sprawia, że otrzymuje [[prawdziwe|keyword:prawdziwe]] obrażenia na początku 3 najbliższych tur.",
      combat: {},
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obrażenia w czasie (3), [[prawdziwe|keyword:prawdziwe]]",
        Obrażenia: "1d4+1/20 INT [Cień]",
        Koszt: "3 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "8+1/20 INT",
        Szansa: "UM+10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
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
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:cierpienie:pryzmat_spaczenia",
      kind: "ability",
      name: "Pryzmat Spaczenia",
      page: 358,
      text: "Rzucasz na wroga klątwę. Kiedy otrzyma on obrażenia od zdolności Czarnoksiężnika, połowa ich wartości (przed redukcją przez [[pancerz|keyword:pancerz]]) zostanie zadana celom w rozbłysku. Efekt nie szkodzi Demonom.",
      combat: {},
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], klątwa",
        "Czas działania": "3 tury",
        Koszt: "2 Energii",
        "Czas rzucania": "darmowe",
        Zasięg: "8+1/20 INT",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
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
          free: true,
        },
      },
    },
    {
      id: "ability:cierpienie:nawiedzenie",
      kind: "ability",
      name: "Nawiedzenie",
      page: 358,
      text: "Wysyłasz [[pocisk|keyword:pocisk]] mrocznych wizji, które wywołują u wroga test na Odwagę-10.",
      combat: {},
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], strach (10)",
        Koszt: "3 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "6+1/20 INT",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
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
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:cierpienie:kamien_zycia",
      kind: "ability",
      name: "Kamień Życia",
      page: 358,
      text: "Zamykasz energię życiową istoty w postaci kryształu, kosztem jej życia. Można go użyć w celu przywrócenia sobie punktów Życia. Wymaga przeprowadzenia rytuału na istocie rozumnej posiadającej duszę. Nie można mieć przy sobie więcej niż 1+1/10 Poziomu kamieni Życia naraz. Kamień Życia waży 0,05 j.",
      combat: {
        counters: [
          {
            id: "kamienie_zycia",
            name: "Kamienie Życia",
          },
        ],
        ways: [
          {
            id: "wytworzenie",
            label: "Wytwórz Kamień Życia",
            mechanics: {
              cost: [],
            },
            bonuses: [
              {
                kind: "reminder",
                note: "Rytuał trwa 60 − 1/5 INT minut i wymaga bezbronnego, unieruchomionego celu z duszą.",
              },
            ],
          },
          {
            id: "uzycie",
            label: "Użyj Kamienia Życia",
            mechanics: {
              cost: [],
              castTime: {
                turns: 0.5,
              },
            },
            counterCost: [
              {
                counter: "kamienie_zycia",
                amount: 1,
              },
            ],
            bonuses: [
              {
                kind: "reminder",
                note: "Odzyskaj 1d4+1/10 SPT poświęconej istoty Życia.",
              },
            ],
          },
        ],
        pending: [
          {
            need: "renewal",
            note: "Wytworzenie zatrzymuje bazową odnowę Energii na 60 − 1/5 INT minut.",
          },
          {
            need: "counter",
            note: "Po wytworzeniu dodaj 1 Kamień Życia do limitu 1+1/10 poziomu; zachowaj SPT poświęconej istoty dla formuły leczenia tego kamienia.",
          },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        "Typ (Wytworzenie)": "[[natychmiastowe|keyword:natychmiastowe]]",
        "Koszt (Wytworzenie)": "zatrzymuje bazową regenerację Energii.",
        "Czas rzucania (Wytworzenie)": "60 - 1/5 INT minut",
        "Wymaga (Wytworzenie)":
          "unieruchomionego, bezbronnego celu posiadającego duszę",
        "Typ (Użycie)": "użycie przedmiotu [inne]",
        "Wartość leczenia (Użycie)": "1d4+1/10 SPT poświęconej istoty",
        "Koszt (Użycie)": "1 Kamień Życia",
        "Czas rzucania (Użycie)": "0,5 tury",
        "Szansa (Użycie)": "pewne",
      },
      mechanicsCurated: {
        cost: [],
        castTime: {
          minutes: 60,
        },
      },
    },
    {
      id: "ability:cierpienie:niestabilne_cierpienie",
      kind: "ability",
      name: "Niestabilne cierpienie",
      page: 359,
      text: "Trafienie krytyczne wpływa na zdolność „Wyssanie Życia”: Zadaje 150% obrażeń i nakłada na cel zdolność „Agonia”.",
      activation: "pasywna",
      circle: 1,
      requirements: ["zdolność „Agonia”"],
      combat: {
        passive: [
          {
            kind: "critMultiplier",
            scope: {
              kind: "ability",
              abilityId: "ability:cierpienie:wyssanie_zycia",
            },
            percent: 150,
          },
          {
            kind: "reminder",
            note: "Krytyczne Wyssanie Życia nakłada Agonię na cel.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:cierpienie:agonia"],
          },
        ],
      ],
    },
    {
      id: "ability:cierpienie:zepsuta_dusza",
      kind: "ability",
      name: "Zepsuta Dusza",
      page: 359,
      text: "Powodzenie w rzuceniu zdolności zwiększa szansę na sukces pierwszej zdolności (której rzucania podejmiesz się) w następnej turze o 5.",
      combat: {
        counters: [
          {
            id: "gotowosc",
            name: "Zepsuta Dusza",
            max: 1,
          },
        ],
        triggers: [
          {
            on: "success",
            scope: {
              kind: "abilities",
            },
            gain: [
              {
                pool: {
                  counter: "gotowosc",
                },
                amount: 1,
              },
            ],
          },
          {
            on: "turnStart",
            when: [
              {
                kind: "poolAtLeast",
                pool: {
                  counter: "gotowosc",
                },
                amount: 1,
              },
            ],
            gain: [
              {
                pool: {
                  counter: "gotowosc",
                },
                amount: -1,
              },
            ],
            startsEffect: true,
          },
        ],
        effect: {
          kind: "buff",
          duration: {
            turns: 1,
          },
          consumedBy: {
            kind: "abilities",
          },
          noManualExit: true,
          bonuses: [
            {
              kind: "chance",
              scope: {
                kind: "abilities",
              },
              amount: 5,
            },
          ],
        },
      },
      activation: "pasywna",
      circle: 1,
    },
    {
      id: "ability:cierpienie:pietno_zepsucia",
      kind: "ability",
      name: "Piętno zepsucia",
      page: 359,
      text: "Nakłada na wroga piętno. Kiedy otrzymuje on obrażenia, szansa na sukces jego akcji zmniejsza się do końca walki o 1 [Kumuluje się do maksymalnie 10].",
      combat: {},
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], klątwa",
        Koszt: "4 Energii",
        "Czas rzucania": "darmowe",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:cierpienie:chmura_cierpienia",
      kind: "ability",
      name: "Chmura Cierpienia",
      page: 359,
      text: "Wywołujesz na obszarze eksplozję mieszanki magii Fel i Pustki. Wszystkie istoty na obszarze otrzymują obrażenia [[przebijające|keyword:przebijajace]] i muszą wykonać darmowy test na „Koncentrację” ([[Koncentracja|skill:koncentracja]] - 25). Jeśli go nie zdadzą, zostają objęci zdolnością „Agonia”.",
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (5), [[przebijające|keyword:przebijajace]]",
        Obrażenia: "1d6+1/20 INT [Cień]",
        Koszt: "5 Energii",
        "Czas rzucania": "1 tura",
        Zasięg: "8+1/20 INT",
        Szansa: "UM + 5",
      },
      requirements: ["zdolność „Agonia”"],
      combat: {},
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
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
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:cierpienie:agonia"],
          },
        ],
      ],
    },
    {
      id: "ability:cierpienie:studnia_dusz",
      kind: "ability",
      name: "Studnia Dusz",
      page: 359,
      text: "Czarnoksiężnik uczy się kontrolować Energię zmarłych dusz. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Próba wymuszenia informacji od danej duszy raz dziennie, test UM z modyfikatorem zależnym od mocy ducha.",
          },
        ],
      },
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:cierpienie:gra_chaosu",
      kind: "ability",
      name: "Gra Chaosu",
      page: 359,
      text: "Skracasz czas rzucania następnej zdolności o czasie rzucania 1 tury lub większym której się podejmujesz w tej turze o 0,5 tury. Zmniejsza jednak szansę na sukces tej zdolności o 15. Można użyć nie częściej niż raz na 3 tury.",
      combat: {
        effect: {
          kind: "buff",
          duration: {
            turns: 1,
          },
          noManualExit: true,
          bonuses: [],
        },
        pending: [
          {
            need: "buff",
            note: "Następna zdolność z czasem rzucania co najmniej 1 tury w tej turze: czas krótszy o 0,5 tury, −15 do sukcesu.",
          },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
        Koszt: "1 Energii",
        "Czas rzucania": "darmowe",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        castTime: {
          free: true,
        },
        cooldown: {
          every: 3,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:cierpienie:zepsuta_sciezka",
      kind: "ability",
      name: "Zepsuta Ścieżka",
      page: 359,
      text: "Wybierasz 3 punkty w zasięgu zdolności, które nie są zajmowane przez żadną istotę lub obiekt. Wytwarzasz na nich piętno widoczne tylko dla Ciebie. Kiedy jakaś istota wejdzie w jeden z punktów, wszystkie 3 punkty wybuchną energią zepsucia, stając się centrum obszaru (3). Wszystkie istoty na tych obszarach otrzymają obrażenia [[natychmiastowe|keyword:natychmiastowe]] [[przebijające|keyword:przebijajace]], jak również zostaną objęte efektem obrażeń w czasie, który zadawać im będzie obrażenia przebijające przez 2 tury. Obrażenia różnych piętn nie kumulują się.",
      combat: {},
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], pułapka, [[przebijające|keyword:przebijajace]], obrażenia w czasie (2)",
        Koszt: "5 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "UM+5",
        Zasięg: "10",
        "Obrażenia (detonacja)": "1d8+1/15 INT [Fel]",
        "Obrażenia (w czasie)": "1d4+1/20 INT [Cień]",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 10,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:cierpienie:dusze_zamkniete_w_kamieniu",
      kind: "ability",
      name: "Dusze zamknięte w kamieniu",
      page: 360,
      text: "Użycie „Kamienia Życia” przywraca teraz 2d4+1/10 SPT życia, jak również 2 Energii.\n\n### Awanse (5)\n\nUżycie „Kamienia Życia” przywraca teraz 3d4+1/10 SPT Życia, jak również 3 Energii.",
      activation: "pasywna",
      circle: 3,
      puCost: 0,
      requirements: [
        "zdolność „Kamień Życia”, umiejętność podstawowa „Mistycyzm (3)”",
      ],
      combat: {
        passive: [
          {
            kind: "abilityNote",
            abilityIds: ["ability:cierpienie:kamien_zycia"],
            note: "przywraca 2d4+1/10 SPT Życia i 2 Energii; od Awansów (5) 3d4+1/10 SPT Życia i 3 Energii",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:cierpienie:kamien_zycia"],
          },
          {
            kind: "skill",
            skillId: "skill:mistycyzm",
            rank: 3,
          },
        ],
      ],
    },
    {
      id: "ability:cierpienie:mistrz_tortur",
      kind: "ability",
      name: "Mistrz Tortur",
      page: 360,
      text: "Jesteś prawdziwym mistrzem w pozyskiwaniu informacji. Używając mrocznych mocy i odpowiednich technik możesz namówić do mówienia niemal każdego. Wybierz jak wiele czasu starasz się poświęcić na wydobycie informacji, a otrzymasz różne bonusy do szansy na sukces:\n- 1 minuta – rzucasz 1 dodatkową kością d100 i wybierasz lepszy wynik;\n- 5 minut – rzucasz 2 dodatkowymi kośćmi d100 i wybierasz najlepszy wynik;\n- 20 minut – rzucasz 3 dodatkowymi kośćmi d100 i wybierasz najlepszy wynik;\n- 1 godzina – rzucasz 4 dodatkowymi kośćmi d100 i wybierasz najlepszy wynik. Istota otrzymuję karę do Maksymalnego Życia o wartości zależnej od czasu trwania tortur (1 min.: -5; 5 min.: -10; 20 min.: -20; 1 godzina: -60). Jeśli Maksymalne Życie celu będzie </= 0, istota umiera. Jeśli istota umiera w wyniku tortur uznajemy, że potencjalne informacje zdradza przed swoją śmiercią (zależne od rzutów na sukces). Po zakończeniu tortur, istota regeneruje +15 Maksymalnego Życia za każde 6 godzin wypoczynku. Efektu „Mistrz Tortur” można użyć na 1 istocie nie częściej niż raz na 8 godzin.",
      activation: "pasywna",
      fields: {
        Odnowienie: "raz na 8 godzin na cel",
      },
      circle: 3,
      puCost: 0,
      requirements: [
        "umiejętność podstawowa „Zastraszanie & Przesłuchiwanie (2)”, INT >/= 40",
      ],
      combat: {
        ways: [
          {
            id: "czas_1",
            label: "1 min",
            mechanics: { castTime: { minutes: 1 } },
            bonuses: [{ kind: "reminder", note: "Maksymalne Życie celu −5." }],
          },
          {
            id: "czas_5",
            label: "5 min",
            mechanics: { castTime: { minutes: 5 } },
            bonuses: [{ kind: "reminder", note: "Maksymalne Życie celu −10." }],
          },
          {
            id: "czas_20",
            label: "20 min",
            mechanics: { castTime: { minutes: 20 } },
            bonuses: [{ kind: "reminder", note: "Maksymalne Życie celu −20." }],
          },
          {
            id: "czas_60",
            label: "60 min",
            mechanics: { castTime: { minutes: 60 } },
            bonuses: [{ kind: "reminder", note: "Maksymalne Życie celu −60." }],
          },
        ],
        passive: [
          { kind: "reminder", note: "Najwyżej raz na 8 godzin na danym celu." },
        ],
        pending: [
          {
            need: "custom",
            note: "Wybierz najlepszy wynik po rzucie dodatkowymi kośćmi d100. Za 1, 5, 20 lub 60 minut odpowiednio 1, 2, 3 lub 4 dodatkowe kości.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:zastraszanie_przesluchiwanie",
            rank: 2,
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
      id: "ability:cierpienie:oczy_inkwizytora",
      kind: "ability",
      name: "Oczy Inkwizytora",
      page: 360,
      text: "Pasywna: Twoim narządem wzroku stają się dwie kule mocy Fel – Oczy Inkwizytora [by wykupić zdolność wymagany brak fizycznego narządu wzroku]. Kule nie są fizycznie połączone z twoim ciałem, łączą się jednak z twoim umysłem. Kule te mają średnie około 15 cm i liczą się jako obiekty bardzo małe. Kąt widzenia Oczu Inkwizytora jest niemal identyczny z oryginalnymi oczami.\n\nOczy mogą dzielić z Tobą zajmowane pole, lub oddalić się od Ciebie na odległość maksymalnie 5 j. – mogą swobodnie latać w tym promieniu: przemieszczenie oka jest akcją darmową, jednak nie możesz przemieścić ponownie oka do początku swojej kolejnej tury.\n\nOczy liczą się jako elementy ciała postaci. Akcja ofensywa przeciw oku jest równoznaczna z akcją ofensywną przeciw Czarnoksiężnikowi, jednak z racji na bardzo mały rozmiar obiektu, szansa na sukces akcji typu „atak” i „strzał” mają karę do szansy na trafienie o wartości -10.\n\nJeśli Czarnoksiężnik i jego Oko zostają objęci zdolnością obszarową, efekt nie mnoży się, gdyż liczą się oni jako jedna istota (wyjątek stanowią zdolności, których efekt zależy od ilości pól objętych obszarem, a Oczy nie dzielą aktualnie pola z Czarnoksiężnikiem. Nie można objąć zarówno Oka jak i Czarnoksiężnika efektem zwiększającym liczbę celów objętych efektem (np. „Rozpłatanie” czy „Wielostrzał”, gdyż Czarnoksiężnik i Oko Inkwizytora liczą się jako jedna istota.\n\nAktywna – „Spojrzenie Inkwizytora”: wystrzeliwujesz promień Energii z jednego z Oczu Inkwizytora. Zasięg zdolności jest liczony od obecnej pozycji Oka. Po użyciu tej zdolności (niezależnie od sukcesu rzutu na sukces) z jednego Oka, możesz jako akcję darmową powtórzyć użycie tej zdolności jako akcję darmową i wystrzelić z drugiego Oka Inkwizytora, jednak z szansą na sukces zmniejszoną o -15.\n\nUżycie „Spojrzenia Inkwizytora” liczy się jako akcja typu „Inne”. Z pojedynczego Oka można próbować oddać wystrzał nie więcej niż raz na turę.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Oczy mogą oddalić się do 5 j. od postaci i poruszać się darmowo, każde najwyżej raz na turę. Zasięg Spojrzenia licz od pozycji oka. Ataki i strzały przeciw oku mają −10 do trafienia; oko i postać liczą się jako jedna istota.",
          },
          {
            kind: "damage",
            scope: {
              kind: "ability",
              abilityId: "ability:cierpienie:oczy_inkwizytora",
            },
            amount: 1,
            when: [{ kind: "judged", note: "Cel jest objęty Agonią." }],
          },
          {
            kind: "reminder",
            note: "Po strzale z jednego oka możesz strzelić z drugiego; każde oko najwyżej raz na turę, oba strzały typu „Inne”.",
          },
        ],
        ways: [
          {
            id: "pierwsze",
            label: "Pierwsze oko",
            mechanics: {
              castTime: { turns: 0.5 },
              cost: [{ resource: "energy", amount: 1 }],
            },
          },
          {
            id: "drugie",
            label: "Drugie oko",
            mechanics: {
              castTime: { free: true },
              cost: [{ resource: "energy", amount: 1 }],
            },
            bonuses: [
              {
                kind: "chance",
                scope: {
                  kind: "ability",
                  abilityId: "ability:cierpienie:oczy_inkwizytora",
                },
                amount: -15,
              },
            ],
          },
        ],
      },
      activation: "pasywna/aktywna",
      circle: 3,
      puCost: 3,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia:
          "1d6+1/20 INT [Fel] (+1 jeśli cel jest objęty zdolnością „Agonia”)",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Zasięg: "8+1/20 PER",
        Szansa: "„Spostrzegawczość” + 10",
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
            characteristic: "PER",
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
      id: "ability:cierpienie:dusza_spaczona_magia_otchlani",
      kind: "ability",
      name: "Dusza Spaczona Magią Otchłani",
      page: 360,
      text: "Powodzenie w rzucaniu zdolności zwiększa szansę na sukces pierwszej zdolności (której rzucania podejmiesz się) w kolejnej turze o dodatkowe +5, jak również zwiększa obrażenia tej zdolności o +1.",
      activation: "pasywna",
      circle: 3,
      puCost: 1,
      requirements: ["zdolność „Zepsuta Dusza”"],
      combat: {
        counters: [
          {
            id: "gotowosc",
            name: "Dusza Spaczona Magią Otchłani",
            max: 1,
          },
        ],
        triggers: [
          {
            on: "success",
            scope: {
              kind: "abilities",
            },
            gain: [
              {
                pool: {
                  counter: "gotowosc",
                },
                amount: 1,
              },
            ],
          },
          {
            on: "turnStart",
            when: [
              {
                kind: "poolAtLeast",
                pool: {
                  counter: "gotowosc",
                },
                amount: 1,
              },
            ],
            gain: [
              {
                pool: {
                  counter: "gotowosc",
                },
                amount: -1,
              },
            ],
            startsEffect: true,
          },
        ],
        effect: {
          kind: "buff",
          duration: {
            turns: 1,
          },
          consumedBy: {
            kind: "abilities",
          },
          noManualExit: true,
          bonuses: [
            {
              kind: "chance",
              scope: {
                kind: "abilities",
              },
              amount: 5,
            },
            {
              kind: "damage",
              scope: {
                kind: "abilities",
              },
              amount: 1,
            },
          ],
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:cierpienie:zepsuta_dusza"],
          },
        ],
      ],
    },
    {
      id: "ability:cierpienie:wyssanie_duszy",
      kind: "ability",
      name: "Wyssanie Duszy",
      page: 360,
      text: "Pozbawienie wroga przytomności lub zabicie go zdolnością „Wyssanie Życia” przywraca dodatkowo 1d4 Energii. Jeśli używasz „Wyssania Życia” na istotę objętą „Agonią”, „Wyssanie Życia” zada obrażenia zwiększone o 1d4.",
      combat: {
        passive: [
          {
            kind: "damage",
            scope: {
              kind: "ability",
              abilityId: "ability:cierpienie:wyssanie_zycia",
            },
            amount: "1d4",
            when: [{ kind: "judged", note: "Cel objęty Agonią." }],
          },
        ],
        triggers: [
          {
            on: "kill",
            scope: {
              kind: "ability",
              abilityId: "ability:cierpienie:wyssanie_zycia",
            },
            gain: [{ pool: { resource: "energy" }, amount: "1d4" }],
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 1,
    },
    {
      id: "ability:cierpienie:ziarno_zepsucia",
      kind: "ability",
      name: "Ziarno Zepsucia",
      page: 360,
      text: "Kiedy trafiasz przeciwnika akcją ofensywną, możesz przekląć go (do użycia raz na turę). Obejmujesz go efektem obrażeń w czasie (1), który zada 1 punkt obrażeń [[prawdziwych|keyword:prawdziwe]] na początku jego tury. Pierwsza kolejna akcja celu (nie reakcja) będzie miała szansę na sukces zmniejszoną o 5.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Raz na turę po trafieniu ofensywnym możesz przekląć cel: 1 prawdziwe obrażenie na początku jego tury i −5 do pierwszej kolejnej akcji celu poza reakcjami.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 1,
    },
    {
      id: "ability:cierpienie:aura_zepsucia",
      kind: "ability",
      name: "Aura Zepsucia",
      page: 361,
      text: "Każdy przeciwnik, który rozpoczyna turę na polach wokół Czarnoksiężnika, otrzymuje klątwę „Zepsucie” na okres 2 tur. „Zepsucie” zadaje obrażenia w czasie na początku tury objętego celu [1/20 INT, [[prawdziwe|keyword:prawdziwe]]]. Kolejne nałożenie „Zepsucia” nie powoduje kumulacji efektu klątwy, a jedynie odświeżenie czasu jego trwania. Zdolność „Wyssanie Życia” nakłada na wroga ładunek „Zepsucia”.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Wróg zaczynający turę obok Czarnoksiężnika lub trafiony Wyssaniem Życia zyskuje Zepsucie: 1/20 INT prawdziwych obrażeń na początku jego tury przez 2 tury. Ponowne nałożenie odświeża czas.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:cierpienie:upiorna_osobliwosc",
      kind: "ability",
      name: "Upiorna Osobliwość",
      page: 361,
      text: "Nakłada na wroga piętno. Jeśli w ciągu tury zadałeś mu przynajmniej 10 obrażeń, na jej koniec regenerujesz 1+1/20 STA Życia. Działa przez 5 tur. Kiedy cel zginie, przywracasz sobie 4 punkty Energii. Efektem może być objęty na raz maksymalnie 1 cel.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 5 },
          noManualExit: true,
          bonuses: [
            {
              kind: "reminder",
              note: "Śledź 1 naznaczony cel. Po zadaniu mu co najmniej 10 obrażeń w turze odzyskaj na jej koniec 1+1/20 STA Życia. Gdy cel zginie, odzyskaj 4 Energii.",
            },
          ],
        },
      },
      activation: "aktywna",
      circle: 3,
      puCost: 3,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], klątwa",
        Koszt: "3 Energii",
        "Czas rzucania": "darmowe",
        Szansa: "UM",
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
  ],
};

export default data;

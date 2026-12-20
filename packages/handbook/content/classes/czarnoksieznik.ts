import type { ClassFile } from "../../src/content.ts";

const data: ClassFile = {
  class: {
    id: "class:czarnoksieznik",
    kind: "class",
    name: "Czarnoksiężnik",
    page: 55,
    images: [
      {
        src: "/wiki/images/class/czarnoksieznik.avif",
        page: 55,
        width: 615,
        height: 499,
      },
    ],
    emblem: {
      src: "/wiki/images/classEmblem/czarnoksieznik.avif",
      page: 354,
      width: 250,
      height: 222,
    },
    text: "Ekwipunek początkowy:\n- Kostur\n- Serce Impa [talizman] (+2 Życia, +2 losowej statystyki, 0,25 j.)\n- Fiolka z krwią Eredara [zużywalne, 0,25 j.] (zwiększa szansę na sukces twoich zdolności o 20 i ich obrażenia o 2 na 5 tur)\n- prowiant na 4 dni\n\nZdolności:\n- „Pocisk Chaosu” (aktywna) lub „Demoniczny Pocisk” (aktywna)\n\nUmiejętności podstawowe: [[Mistycyzm|skill:mistycyzm]] (1), [[Wiedza o Świecie|skill:wiedza_o_swiecie]] (1), [[Blefowanie|skill:blefowanie]](1), +3 PU na wybrane umiejętności podstawowe\n\nUmiejętności bitewne: [[Wyczucie Aury|skill:wyczucie_aury]] (1), [[Wytrzymałość|skill:wytrzymalosc]] (1), [[Ukrycie|skill:ukrycie]] (1)\n\nUmiejętności zaawansowane:\n\n[[Sztuka Magiczna|skill:sztuka_magiczna]] (1 i 2)",
    fields: {
      "Dostępny typ pancerza": "tkanina",
      Cechy: "+2 INT, +2 SPT, +2 STA lub +2 CHA",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "INT",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 2,
      },
      {
        kind: "choice",
        id: "characteristic",
        options: [
          {
            id: "sta",
            grants: [
              {
                kind: "characteristic",
                stat: "STA",
                amount: 2,
              },
            ],
          },
          {
            id: "cha",
            grants: [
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
        kind: "skillRank",
        skillId: "skill:mistycyzm",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wiedza_o_swiecie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:blefowanie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wyczucie_aury",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wytrzymalosc",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:ukrycie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuka_magiczna",
        rank: 2,
      },
      {
        kind: "choice",
        id: "starter_ability",
        options: [
          {
            id: "pocisk_chaosu",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:zniszczenie:pocisk_chaosu",
              },
            ],
          },
          {
            id: "demoniczny_pocisk",
            grants: [
              {
                kind: "ability",
                abilityId: "ability:demonologia:demoniczny_pocisk",
              },
            ],
          },
        ],
      },
      {
        kind: "points",
        pool: "freeBasicPu",
        amount: 3,
      },
    ],
  },
  talentTiers: [
    {
      tier: {
        id: "talentTier:czarnoksieznik:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 366,
        text: "",
        classId: "class:czarnoksieznik",
        level: 5,
      },
      talents: [
        {
          id: "talent:czarnoksieznik:5:imp_onujacy_ochroniarze",
          kind: "talent",
          name: "Imp-onujący Ochroniarze",
          page: 366,
          text: "",
          classId: "class:czarnoksieznik",
          level: 5,
          activation: "zadanie",
          quest: {
            task: "Posiadaj wykupione zdolności „Przywołanie Impów”, „Demoniczna Siła” i „Imp-lozja”.",
            reward:
              "Możesz przywołać Żałosnego Impa, który będzie Ci towarzyszył do momentu twojego uśnięcia, utraty przytomności lub opuszczenia zasięgu 100 metrów od Czarnoksiężnika. [[Przywołanie|keyword:przywolanie]] tego Impa jest pewną akcją o czasie rzucania 1 tury. Przywołany Imp zmniejsza Maksymalną Energię Czarnoksiężnika o 1. Na poziomie 10-tym i 15-tym, zyskujesz możliwość przywołania dodatkowych Impów.",
          },
          combat: {
            pending: [
              {
                need: "summon",
                note: "Żałosny Imp obniża maksymalną Energię o 1. Na poziomach 10 i 15 można przywołać dodatkowego Impa.",
              },
            ],
          },
        },
        {
          id: "talent:czarnoksieznik:5:grymuar",
          kind: "talent",
          name: "Grymuar",
          page: 366,
          text: "",
          classId: "class:czarnoksieznik",
          level: 5,
          activation: "zadanie",
          quest: {
            task: "Wytwórz Księgę Mrocznych Mocy. Potrzebne składniki to artykuły papiernicze o wartości 40 srebra, 1 kryształ Magiczny, Serce Dziewicy i Sznur Wisielca. Wytworzenie to rytuał zajmujący 4 godziny, w trakcie którego Czarnoksiężnik otrzymuje 2d4 Szaleństwa.",
            reward:
              "Otrzymujesz Grymuar Mrocznych Mocy – przedmiot do trzymania w jednej ręce. Kiedy trzymasz Grymuar, daje Ci on 2+1/10 poziomu INT i 2+1/10 poziomu SPT. Zyskujesz pulę Punktów Umiejętności o wartości 2+1/4 poziomu – możesz przeznaczyć je na zdolności aktywne, które możesz normalnie wykupić. Dopóki trzymasz Księgę w jednej z rąk, możesz rzucać te zaklęcia tak, jakbyś poznał je za swoje Punkty Umiejętności. Kiedy awansujesz na kolejny poziom, możesz wymienić zdolności zapisane w tej Księdze na inne o wartości maksymalnie 3 PU.",
          },
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Trzymany Grymuar daje po 2+1/10 poziomu do INT i SPT; daje też 2+1/4 poziomu PU na zdolności aktywne dostępne z trzymaną księgą.",
              },
            ],
          },
        },
        {
          id: "talent:czarnoksieznik:5:potega_samotnosci",
          kind: "talent",
          name: "Potęga Samotności",
          page: 366,
          text: "jeśli nie kontrolujesz żadnego Demona, na koniec tury regenerujesz 1 punkt Energii. Możesz wydać 1 Kondycji, by otrzymać dodatkowe 0,5 tury [można użyć raz na turę].",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Bez kontrolowanego Demona odzyskujesz 1 Energii na koniec tury.",
              },
            ],
            pending: [
              {
                need: "custom",
                note: "Wydaj 1 Kondycji, by zyskać 0,5 tury, raz na turę.",
              },
            ],
          },
          classId: "class:czarnoksieznik",
          level: 5,
          activation: "pasywna",
          fields: {
            Koszt: "1 Kondycji",
            Odnowienie: "raz na turę",
          },
          mechanics: {
            cost: [
              {
                resource: "stamina",
                amount: 1,
              },
            ],
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:czarnoksieznik:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 366,
        text: "",
        classId: "class:czarnoksieznik",
        level: 10,
      },
      talents: [
        {
          id: "talent:czarnoksieznik:10:mistrzostwo_zniszczenia",
          kind: "talent",
          name: "Mistrzostwo Zniszczenia",
          page: 366,
          text: "pozwala na wykupienie zdolności Kręgu III typu Zniszczenia. Zwiększa szansę na sukces wszystkich zdolności typu Zniszczenia o 5.",
          combat: {},
          classId: "class:czarnoksieznik",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:zniszczenie",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:zniszczenie",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:czarnoksieznik:10:mistrzostwo_demonologii",
          kind: "talent",
          name: "Mistrzostwo Demonologii",
          page: 366,
          text: "pozwala na wykupienie zdolności Kręgu III typu Demonologii. Zwiększa szansę na sukces wszystkich zdolności typu Demonologii o 5.",
          combat: {},
          classId: "class:czarnoksieznik",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:demonologia",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:demonologia",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:czarnoksieznik:10:mistrzostwo_cierpienia",
          kind: "talent",
          name: "Mistrzostwo Cierpienia",
          page: 366,
          text: "pozwala na wykupienie zdolności Kręgu III typu Cierpienia. Zwiększa szansę na sukces wszystkich zdolności typu Cierpienia o 5.",
          combat: {},
          classId: "class:czarnoksieznik",
          level: 10,
          activation: "pasywna",
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:cierpienie",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:cierpienie",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:czarnoksieznik:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 366,
        text: "",
        classId: "class:czarnoksieznik",
        level: 15,
      },
      talents: [
        {
          id: "talent:czarnoksieznik:15:pozywka_z_zycia",
          kind: "talent",
          name: "Pożywka z Życia",
          page: 366,
          text: "kiedy powodujesz nieprzytomność lub zabijasz wroga, odzyskujesz 1d4-1 punkty Energii. Działa tylko, gdy istota była rozumna i posiadała duszę, raz na cel na dzień. Użycie stworzonego przez Ciebie „Kamienia Życia” powoduje również regenerację 1d4+1 punktów Energii.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Odzyskaj 1d4-1 Energii po obezwładnieniu lub zabiciu rozumnego wroga z duszą, raz na cel na dzień.",
              },
            ],
            triggers: [
              {
                on: "use",
                scope: {
                  kind: "ability",
                  abilityId: "ability:cierpienie:kamien_zycia",
                },
                gain: [{ pool: { resource: "energy" }, amount: "1d4+1" }],
              },
            ],
          },
          classId: "class:czarnoksieznik",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:czarnoksieznik:15:masochizm",
          kind: "talent",
          name: "Masochizm",
          page: 366,
          text: "otrzymanie obrażeń powoduje wzrost szansy na sukces kolejnej zdolności o 7, a także wzrost obrażeń jakie zada o 1 [nie podnosi obrażeń własnych]. Efekt może się kumulować do 3 razy.",
          combat: {
            passive: [
              {
                kind: "chance",
                scope: { kind: "abilities" },
                amount: 7,
                when: [
                  {
                    kind: "poolAtLeast",
                    pool: { counter: "masochizm" },
                    amount: 1,
                  },
                ],
              },
              {
                kind: "damage",
                scope: { kind: "abilities" },
                amount: 1,
                when: [
                  {
                    kind: "poolAtLeast",
                    pool: { counter: "masochizm" },
                    amount: 1,
                  },
                ],
              },
              {
                kind: "chance",
                scope: { kind: "abilities" },
                amount: 7,
                when: [
                  {
                    kind: "poolAtLeast",
                    pool: { counter: "masochizm" },
                    amount: 2,
                  },
                ],
              },
              {
                kind: "damage",
                scope: { kind: "abilities" },
                amount: 1,
                when: [
                  {
                    kind: "poolAtLeast",
                    pool: { counter: "masochizm" },
                    amount: 2,
                  },
                ],
              },
              {
                kind: "chance",
                scope: { kind: "abilities" },
                amount: 7,
                when: [
                  {
                    kind: "poolAtLeast",
                    pool: { counter: "masochizm" },
                    amount: 3,
                  },
                ],
              },
              {
                kind: "damage",
                scope: { kind: "abilities" },
                amount: 1,
                when: [
                  {
                    kind: "poolAtLeast",
                    pool: { counter: "masochizm" },
                    amount: 3,
                  },
                ],
              },
            ],
            triggers: [
              {
                on: "damageTaken",
                gain: [{ pool: { counter: "masochizm" }, amount: 1 }],
              },
              {
                on: "use",
                scope: { kind: "abilities" },
                gain: [{ pool: { counter: "masochizm" }, amount: -3 }],
              },
            ],
            counters: [{ id: "masochizm", name: "Masochizm", max: 3 }],
          },
          classId: "class:czarnoksieznik",
          level: 15,
          activation: "pasywna",
        },
        {
          id: "talent:czarnoksieznik:15:diabelski_krag",
          kind: "talent",
          name: "Diabelski Krąg",
          page: 366,
          text: "tworzysz magiczny Krąg, który będzie przywoływał na koniec każdej tury 1 Impa. Krąg jest aktywny od momentu przyzwania. Krąg utrzymuje się 6 tur. [[Przywołanie|keyword:przywolanie]] Kręgu jest pewną akcją o koszcie 4 Energii i czasie rzucania 0,5 tury [„Inne”]. Można użyć raz na godzinę.",
          combat: {
            effect: {
              kind: "buff",
              duration: { turns: 6 },
              bonuses: [
                {
                  kind: "reminder",
                  note: "Krąg przywołuje 1 Impa na koniec każdej tury przez 6 tur.",
                },
              ],
              noManualExit: true,
            },
          },
          classId: "class:czarnoksieznik",
          level: 15,
          activation: "aktywna",
          mechanicsCurated: {
            cost: [
              {
                resource: "energy",
                amount: 4,
              },
            ],
            castTime: {
              turns: 0.5,
            },
          },
          mechanics: {
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "talent:czarnoksieznik:15:demoniczne_opetanie",
          kind: "talent",
          name: "Demoniczne Opętanie",
          page: 366,
          text: "możesz przeprowadzić 10 minutowy rytuał na istocie żywej, unieruchomionej (na istocie żyjącej, rozumnej, posiadającej duszę). W jego trakcie składasz dusze owej istoty w ofierze Demonowi z Wirującej Otchłani. Demon ów zamieni się miejscem z duszą istoty, mogąc kontrolować jej ciało. Demon będzie posłuszny Czarnoksiężnikowi.\n\nZa każdą opętaną aktualnie istotę, maksymalna Energia Czarnoksiężnika spada o 2. Jeśli Czarnoksiężnik umrze, Demon musi wykonać rzut na [[Koncentrację|skill:koncentracja]] (jeśli zda: uniezależnia się; jeśli zawiedzie: wraca do Wirującej Otchłani, a kontrolowane przez niego ciało pada martwe.\n\nOpętującym Demonem jest najczęściej Żałosny Imp, jednak możesz próbować zamknąć w ciele potężniejszą (i bardziej kompetentną) istotę – możesz zwiększyć wartość redukcji Maksymalnej Energii z tej zdolności do 4, by wybrać by istotę opętał jeden z Pomniejszych Demonów. Szansa na umiejętności podstawowe opętującego Demona są zwiększone o 30, zaś szansa na umiejętności bitewne i wszelkie akcje ofensywne są odpowiednie wartościom posiadanym przez poprzedniego właściciela ciała, jednak zmniejszone o -20.\n\nNa polecenie Czarnoksiężnika, w wybranym przez siebie momencie lub w przypadku śmierci naczynia, Demon może je opuścić, pojawiając się na wolnym polu przyległym.\n\nOsoby posiadające [[Wyczucie Aury|skill:wyczucie_aury]] (3) mogą próbować wykryć otaczające opętanego piętno energii Fel o ile mają ku temu powody (nie jest to test pasywny) – muszą wykonać test przeciwstawny wobec progu 40+1/2 poziomu (dla Żałosnego Impa) lub 50+poziom (dla Pomniejszego Demona).",
          combat: {
            pending: [
              {
                need: "summon",
                note: "Każda aktualnie opętana istota zmniejsza maksymalną Energię o 2 (Żałosny Imp) lub 4 (Pomniejszy Demon).",
              },
            ],
          },
          classId: "class:czarnoksieznik",
          level: 15,
          activation: "aktywna",
          mechanicsCurated: {
            cost: [],
            castTime: {
              minutes: 10,
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:czarnoksieznik:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 367,
        text: "",
        classId: "class:czarnoksieznik",
        level: 20,
      },
      talents: [
        {
          id: "talent:czarnoksieznik:20:rowno_imp_rawnienie",
          kind: "talent",
          name: "Równo-Imp-rawnienie!",
          page: 367,
          text: "wydłuża okres przywołania Impów o 1 dodatkową turę.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Impy są przywoływane na 1 turę dłużej.",
              },
            ],
          },
          classId: "class:czarnoksieznik",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:czarnoksieznik:20:impy_to_musza_byc_impy",
          kind: "talent",
          name: "Impy, to muszą być Impy.",
          page: 367,
          text: "pierwsza zdolność, jaką rzuci Czarnoksiężnik w czasie swojej tury, przywołuje Żałosnego Impa na pustym polu w zasięgu 3 j. od Czarnoksiężnika.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Pierwsza zdolność w turze przywołuje Żałosnego Impa w zasięgu 3 j.",
              },
            ],
          },
          classId: "class:czarnoksieznik",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:czarnoksieznik:20:wizje_legionu",
          kind: "talent",
          name: "Wizje Legionu",
          page: 367,
          text: "zmniejsza szanse wrogów na powodzenie akcji reakcji przeciw zdolnościom Czarnoksiężnika o 15.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Wrogowie mają o 15 mniejszą szansę na reakcje przeciw twoim zdolnościom.",
              },
            ],
          },
          classId: "class:czarnoksieznik",
          level: 20,
          activation: "pasywna",
        },
        {
          id: "talent:czarnoksieznik:20:pocisk_zycia",
          kind: "talent",
          name: "Pocisk Życia",
          page: 367,
          text: "potężny [[pocisk|keyword:pocisk]] Energii Fel, który zużywa Życie rzucającego jako paliwa.",
          combat: {
            pending: [
              {
                need: "scaledCost",
                note: "Pocisk zadaje rzucającemu 1d8+1 obrażeń własnych; koszt ujmuje już stałe 1 Życia.",
              },
            ],
          },
          classId: "class:czarnoksieznik",
          level: 20,
          activation: "aktywna",
          fields: {
            Obrażenia: "2d8+1/5 INT [Fel].",
            "Obrażenia własne": "1d8+1 Życia.",
            "Czas rzucania": "1 tura.",
            Szansa: "UM – 10.",
          },
          mechanicsCurated: {
            cost: [
              {
                resource: "health",
                amount: 1,
              },
            ],
          },
          mechanics: {
            castTime: {
              turns: 1,
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:czarnoksieznik:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 367,
        text: "",
        classId: "class:czarnoksieznik",
        level: 25,
      },
      talents: [
        {
          id: "talent:czarnoksieznik:25:moc_lamiaca_przeznaczenie",
          kind: "talent",
          name: "Moc Łamiąca Przeznaczenie",
          page: 367,
          text: "Aktywna: ilekroć wykonujesz rzut na sukces kostką d100, możesz złamać los swoją mocą i zamienić wartości dziesiątek i jedności wyniku (np. zmieniając pierwotny rzut 91 na 19). Zdolności nie da się użyć w przypadku rzutu o wartości 100. Po wykonaniu zamiany musisz wykonać rzut 1d12 – przy wartości równej 4 lub mniej, nie możesz korzystać z tego efektu do końca obecnej sesji). Pasywna: rzuty na sukces zdolności ofensywnych o wartościach 11, 22, 33, 44, 55, 66, 77 i 88 sprawiają, że zdolność ta zadaje obrażenia zwiększone o 1d4.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Możesz zamienić cyfry rzutu d100 poza wynikiem 100; na 1d12 ≤ 4 tracisz tę możliwość do końca sesji.",
              },
              {
                kind: "damage",
                scope: { kind: "abilities" },
                amount: "1d4",
                when: [
                  {
                    kind: "judged",
                    note: "Rzut na sukces zdolności ofensywnej wynosi 11, 22, 33, 44, 55, 66, 77 lub 88.",
                  },
                ],
              },
            ],
          },
          classId: "class:czarnoksieznik",
          level: 25,
          activation: "aktywna/pasywna",
        },
        {
          id: "talent:czarnoksieznik:25:demoniczne_wywyzszenie",
          kind: "talent",
          name: "Demoniczne Wywyższenie",
          page: 367,
          text: "dusza Czarnoksiężnika jest przesiąknięta Magią Fel dostatecznie, by wykrzywić jego formę i związać go z Otchłanią na wieki. Przestaje się ona starzeć, jak i nie czuje potrzeby snu. Maksymalne Życie postaci rośnie o +10. Odwaga postaci rośnie o +30, a szansa na [[Koncentrację|skill:koncentracja]] i [[Wytrzymałość|skill:wytrzymalosc]] rosną o +10. .Postać liczy się od teraz jako Demon dla innych zdolności i efektów. Po śmierci ciała esencja postaci wraca do Wirującej Otchłani, gdzie reformuje się i może zostać ponownie sprowadzona, jednak postać nie może przez to zostać wskrzeszona (zarówno jako istota żywa, jak i nieumarła).",
          combat: {},
          classId: "class:czarnoksieznik",
          level: 25,
          activation: "pasywna",
          grants: [
            { kind: "skillChance", skillId: "skill:koncentracja", amount: 10 },
            { kind: "skillChance", skillId: "skill:wytrzymalosc", amount: 10 },
            {
              kind: "resourceMax",
              resource: "health",
              amount: 10,
            },
            { kind: "derivedStat", stat: "courage", amount: 30 },
          ],
        },
        {
          id: "talent:czarnoksieznik:25:mistrz_magii_otchlani",
          kind: "talent",
          name: "Mistrz Magii Otchłani",
          page: 367,
          text: "zmniejsza koszt Energii wszystkich zdolności” o 1. Zwiększa maksymalną Energię o 4. Jeśli poziom Życia po rzuceniu zdolności jest nadal większy niż 75% wartości maksymalnej, następna zdolność czarnoksiężnika (w tej lub następnej turze) rzucona z sukcesem, zada dodatkowo +1 obrażeń, lecz zada Czarnoksiężnikowi 1 punkt obrażeń [[prawdziwych|keyword:prawdziwe]].",
          combat: {
            passive: [
              {
                kind: "cost",
                scope: { kind: "abilities" },
                resource: "energy",
                amount: -1,
              },
            ],
            pending: [
              {
                need: "conditionalBonus",
                note: "Jeśli po rzuceniu masz ponad 75% Życia, kolejna udana zdolność w tej lub następnej turze zadaje +1 obrażeń oraz 1 obrażenie prawdziwe rzucającemu.",
              },
            ],
          },
          classId: "class:czarnoksieznik",
          level: 25,
          activation: "pasywna",
          grants: [
            {
              kind: "resourceMax",
              resource: "energy",
              amount: 4,
            },
          ],
        },
        {
          id: "talent:czarnoksieznik:25:inwazja",
          kind: "talent",
          name: "Inwazja",
          page: 367,
          pageEnd: 368,
          text: "Czarnoksiężnik przeprowadza rytuał, który otwiera wrota do Wirującej Otchłani. W promieniu wybranym przez Czarnoksiężnika (od 20 j. do 1000 j.) zaczynają pojawiać się Demony. Nie są one bezpośrednio kontrolowane przez Czarnoksiężnika, a ich siła i liczba zależy od Mocy Inwazji (MI), którą czarnoksiężnik generuje w czasie rytuału na wiele sposobów:\n- Ofiary – złożenie w czasie rytuału ofiary z rozumnej istoty posiadającej duszę generuje +10 MI. Nie ma górnego limitu MI, jakie można pozyskać przy pomocy składania ofiar.\n- Źródło Mocy Magicznej – poświęcenie 1 j. Pyłu Magicznego zapewnia +2 MI, 1 Kryształu Magicznego +10 MI, 1 Serca Magii +150 MI. Maksymalna ilość punktów Mocy Inwazji, jaką można pozyskać z tego źródła to 300 MI. Niektóre lokacje, takie jak krzyżowania Żył Magicznych Świata, zapewniają maksymalną liczbę MI z tego źródła.\n- Patronat – zawarcie umowy z potężnym Demonem może wzmocnić siły inwazyjne Jego podwładnymi. Zapewnia od +50 do +200 MI (według oceny Mistrza Gry).\n- Czas – rytuał wymaga odpowiedniego przygotowania. Zapewnia +5 MI za każdą godzinę trwania rytuału, do maksimum +120 MI.\n- Inne – niestandardowe akcje do oceny Mistrza Gry. Czas rzucania „Inwazji” to minimum 1 godzina. Jest to akcja pewna, która wymaga podtrzymania rytuału (mogą występować krótkie przerwy w czasie rzucania, jednak nie mogą one stanowić więcej niż 10% całkowitego czasu rzucania, inaczej rytuału nie udaje się utrzymać).",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Moc Inwazji i siłę niekontrolowanych Demonów ustal według składników i zasad rytuału.",
              },
            ],
          },
          classId: "class:czarnoksieznik",
          level: 25,
          activation: "aktywna",
          refs: ["table:moc_inwazji"],
          mechanicsCurated: {
            cost: [],
            castTime: {
              minutes: 60,
            },
          },
        },
      ],
    },
  ],
};

export default data;

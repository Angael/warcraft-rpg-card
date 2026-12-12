import type { ClassFile } from "../../src/content.ts";

const data: ClassFile = {
  class: {
    id: "class:wojownik",
    kind: "class",
    name: "Wojownik",
    page: 51,
    images: [
      {
        src: "/wiki/images/class/wojownik.avif",
        page: 51,
        width: 609,
        height: 442,
      },
    ],
    emblem: {
      src: "/wiki/images/classEmblem/wojownik.avif",
      page: 252,
      width: 325,
      height: 342,
    },
    text: "Ekwipunek początkowy:\n- miecz dwuręczny lub topór jednoręczny + tarcza (15% blok)\n- kolczuga [lekki pancerz, tułów]\n- 3x Oszczep lub 5x Topór do rzucania\n- prowiant na 5 dni\n\nZdolności:\n- „Gniew” (pasywna)\n- „Heroiczny Cios” (aktywna)\n- „Triumf” (pasywna)\n\nUmiejętności podstawowe: [[Atletyka|skill:atletyka]] (1 i 2), [[Zastraszanie & Przesłuchiwanie|skill:zastraszanie_przesluchiwanie]] (1), +3 PU na wybrane umiejętności podstawowe\n\nUmiejętności bitewne: [[Parada|skill:parada]] (1), [[Wytrzymałość|skill:wytrzymalosc]] (1), [[Sztuki Walki|skill:sztuki_walki]] (1)\n\nUmiejętności zaawansowane:\n\n[[Mistrzostwo Broni Białej|skill:mistrzostwo_broni_bialej]] (1 i 2)",
    fields: {
      "Dostępny typ pancerza": "tkanina, skóra, lekki i płytowy",
      Cechy: "+2 WS, +2 STR, +2 STA lub +2 CHA",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "WS",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STR",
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
        skillId: "skill:atletyka",
        rank: 2,
      },
      {
        kind: "skillRank",
        skillId: "skill:zastraszanie_przesluchiwanie",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:parada",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:wytrzymalosc",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:sztuki_walki",
        rank: 1,
      },
      {
        kind: "skillRank",
        skillId: "skill:mistrzostwo_broni_bialej",
        rank: 2,
      },
      {
        kind: "ability",
        abilityId: "ability:furia:gniew",
      },
      {
        kind: "ability",
        abilityId: "ability:orez:heroiczny_cios",
      },
      {
        kind: "ability",
        abilityId: "ability:orez:triumf",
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
        id: "talentTier:wojownik:10",
        kind: "talentTier",
        name: "Poziom 10",
        page: 260,
        classId: "class:wojownik",
        level: 10,
        text: "",
      },
      talents: [
        {
          id: "talent:wojownik:10:specjalizacja_furia",
          kind: "talent",
          name: "Specjalizacja: Furia",
          page: 260,
          classId: "class:wojownik",
          level: 10,
          activation: "pasywna",
          text: "pozwala na wykupienie zdolności Kręgu III księgi Furii. Zwiększa szansę na sukces wszystkich zdolności typu Furii o 5.",
          combat: {},
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:furia",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:furia",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:wojownik:10:specjalizacja_orez",
          kind: "talent",
          name: "Specjalizacja: Oręż",
          page: 260,
          classId: "class:wojownik",
          level: 10,
          activation: "pasywna",
          text: "pozwala na wykupienie zdolności Kręgu III księgi Oręża. Zwiększa szansę na sukces wszystkich zdolności typu Oręża o 5.",
          combat: {},
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:orez",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:orez",
              amount: 5,
            },
          ],
        },
        {
          id: "talent:wojownik:10:specjalizacja_protekcja",
          kind: "talent",
          name: "Specjalizacja: Protekcja",
          page: 260,
          classId: "class:wojownik",
          level: 10,
          activation: "pasywna",
          text: "pozwala na wykupienie zdolności Kręgu III księgi Protekcji. Zwiększa szansę na sukces wszystkich zdolności typu Protekcji o 5.",
          combat: {},
          grants: [
            {
              kind: "schoolCircle",
              schoolId: "abilitySchool:protekcja",
              circle: 3,
            },
            {
              kind: "schoolChance",
              schoolId: "abilitySchool:protekcja",
              amount: 5,
            },
          ],
        },
      ],
    },
    {
      tier: {
        id: "talentTier:wojownik:15",
        kind: "talentTier",
        name: "Poziom 15",
        page: 260,
        classId: "class:wojownik",
        level: 15,
        text: "",
      },
      talents: [
        {
          id: "talent:wojownik:15:smiala_szarza",
          kind: "talent",
          name: "Śmiała Szarża",
          page: 260,
          classId: "class:wojownik",
          level: 15,
          activation: "pasywna",
          text: "pierwsza szarża wykonana w ciągu walki, ma zasięg zwiększony o 3 j., jak również jest o -15 trudniejsza do zniweczenia reakcją (nie darmowe reakcje).",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Pierwsza Szarża w walce: +3 j. zasięgu i o 15 trudniej ją zniweczyć reakcją inną niż darmowa.",
              },
            ],
          },
        },
        {
          id: "talent:wojownik:15:smoczy_ryk",
          kind: "talent",
          name: "Smoczy ryk",
          page: 260,
          classId: "class:wojownik",
          level: 15,
          activation: "pasywna",
          text: "okrzyki bojowe Wojownika powodują Rozbłysk, który zadaje wszystkim wrogom na polach przyległych do Wojownika 1d4+1/20 CHA obrażeń [[prawdziwych|keyword:prawdziwe]].",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Twoje okrzyki bojowe zadają wrogom na polach przyległych 1d4+1/20 CHA obrażeń prawdziwych.",
              },
            ],
          },
        },
        {
          id: "talent:wojownik:15:utrzymanie_pozycji",
          kind: "talent",
          name: "Utrzymanie Pozycji",
          page: 260,
          classId: "class:wojownik",
          level: 15,
          activation: "pasywna",
          text: "jeśli nie poruszyłeś się w przeciągu tury, zyskujesz do końca kolejnej swojej tury Ochronę (7).",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Tura bez ruchu daje Ochronę (7) do końca twojej kolejnej tury.",
              },
            ],
          },
        },
        {
          id: "talent:wojownik:15:zapas_gniewu",
          kind: "talent",
          name: "Zapas Gniewu",
          page: 260,
          classId: "class:wojownik",
          level: 15,
          activation: "pasywna",
          text: "rozpoczynasz walkę z trzema punktami Gniewu.",
          combat: {
            triggers: [
              {
                on: "fightStart",
                gain: [{ pool: { resource: "rage" }, amount: 3 }],
              },
            ],
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:wojownik:20",
        kind: "talentTier",
        name: "Poziom 20",
        page: 260,
        classId: "class:wojownik",
        level: 20,
        text: "",
      },
      talents: [
        {
          id: "talent:wojownik:20:empatyczny_gniew",
          kind: "talent",
          name: "Empatyczny Gniew",
          page: 260,
          classId: "class:wojownik",
          level: 20,
          activation: "pasywna",
          text: "kiedy jeden z twoich sojuszników umiera bądź traci przytomność, generujesz 3 Gniewu. Efekt może wystąpić maksymalnie raz za sojusznika na godzinę. Możesz użyć 1 punkt Gniewu, by najbliższa (w tej turze) umiejętność Zabezpieczenie Rany („Pierwsza Pomoc & Medycyna”) użyta wobec nieprzytomnego celu była akcją darmową o pewnym sukcesie.",
          combat: {
            triggers: [
              {
                on: "manual",
                label: "Sojusznik padł",
                gain: [{ pool: { resource: "rage" }, amount: 3 }],
              },
            ],
            passive: [
              {
                kind: "reminder",
                note: "Najwyżej raz za sojusznika na godzinę.",
              },
              {
                kind: "reminder",
                note: "Za 1 Gniewu najbliższe w tej turze Zabezpieczenie Rany na nieprzytomnym celu jest darmową akcją o pewnym sukcesie.",
              },
            ],
          },
        },
        {
          id: "talent:wojownik:20:heroiczna_szarza",
          kind: "talent",
          name: "Heroiczna Szarża",
          page: 260,
          classId: "class:wojownik",
          level: 20,
          activation: "pasywna",
          text: "sukces akcji „Szarża” pozwala Ci na zadanie jednego „Heroicznego Ciosu” bez kosztu Gniewu.",
          combat: {
            passive: [
              {
                kind: "abilityNote",
                abilityIds: ["ability:orez:heroiczny_cios"],
                note: "po udanej Szarży 1 Heroiczny Cios bez kosztu Gniewu",
              },
            ],
          },
        },
        {
          id: "talent:wojownik:20:rozbicie_czaszki",
          kind: "talent",
          name: "Rozbicie Czaszki",
          page: 260,
          classId: "class:wojownik",
          level: 20,
          activation: "aktywna",
          text: "uderzasz swojego wroga w głowę, zadając mu 1d12+1/10 STR. Zadanie obrażeń wrogowi przy pomocy tej zdolności generuje 6 punkty Gniewu. Można użyć raz na 4 tury.",
          combat: {
            triggers: [
              {
                on: "hit",
                scope: {
                  kind: "ability",
                  abilityId: "talent:wojownik:20:rozbicie_czaszki",
                },
                gain: [{ pool: { resource: "rage" }, amount: 6 }],
              },
            ],
          },
          fields: {
            Typ: "uderzenie",
            Koszt: "brak",
            "Czas rzucania": "1 tura",
            Szansa: "WS + MBB + 5",
          },
          mechanics: {
            cost: [],
            castTime: {
              turns: 1,
            },
            cooldown: {
              every: 4,
              unit: "turn",
            },
          },
        },
        {
          id: "talent:wojownik:20:triumfalny_okrzyk",
          kind: "talent",
          name: "Triumfalny Okrzyk",
          page: 260,
          classId: "class:wojownik",
          level: 20,
          activation: "aktywna",
          fields: {
            "Czas rzucania": "darmowe",
            Szansa: "pewne",
            Odnowienie: "raz na godzinę",
          },
          text: "możesz sprawić, by twój następny okrzyk, przywrócił Ci ilość punktów Triumfu równą ilości celów (nie więcej niż 4), jakie obejmie. Można użyć jako darmowej akcji pewnej raz na godzinę.",
          combat: {
            pending: [
              {
                need: "trigger",
                note: "Następny okrzyk zwraca po 1 Triumfu za objęty cel, maks. 4.",
              },
            ],
          },
          mechanicsCurated: {
            cost: [],
          },
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:wojownik:25",
        kind: "talentTier",
        name: "Poziom 25",
        page: 260,
        classId: "class:wojownik",
        level: 25,
        text: "",
      },
      talents: [
        {
          id: "talent:wojownik:25:drugi_oddech",
          kind: "talent",
          name: "Drugi oddech",
          page: 260,
          classId: "class:wojownik",
          level: 25,
          activation: "pasywna",
          text: "jeśli nie otrzymałeś obrażeń od końca swojej ostatniej tury, na początku tury przywracasz sobie 2+1/10 STA punktów Życia. Dodatkowo w turze, w której efekt ten przywrócił Ci punkty Życia, zasięg twoich okrzyków jest zwiększony o 2. Nie działa kiedy jesteś nieprzytomny.",
          combat: {
            triggers: [
              {
                on: "manual",
                label: "Początek tury bez obrażeń",
                gain: [{ pool: { resource: "health" }, amount: "2+1/10 STA" }],
              },
            ],
            passive: [
              {
                kind: "reminder",
                note: "Tylko jeśli od końca ostatniej tury nie otrzymałeś obrażeń i jesteś przytomny. W tej turze zasięg okrzyków +2.",
              },
            ],
          },
        },
        {
          id: "talent:wojownik:25:prawdziwy_berserker",
          kind: "talent",
          name: "Prawdziwy Berserker",
          page: 260,
          classId: "class:wojownik",
          level: 25,
          activation: "pasywna",
          text: "będąc w „Trybie Berserkera”, twoje ataki podstawowe zadają dodatkowo 1/20 STR obrażeń, a otrzymanie obrażeń generuje 2 punkty Gniewu (zamiast 1 punktu). Próba wykonania akcji reakcji w tym trybie powoduje spadek szansy na sukces na wszystkie akcje w kolejnej turze o 20.",
          combat: {
            triggers: [
              {
                on: "damageTaken",
                when: [
                  {
                    kind: "effectActive",
                    entryId: "ability:furia:stan_berserkera",
                  },
                ],
                gain: [{ pool: { resource: "rage" }, amount: 1 }],
              },
            ],
            passive: [
              {
                kind: "damage",
                scope: { kind: "basicAttack" },
                amount: "1/20 STR",
                when: [
                  {
                    kind: "effectActive",
                    entryId: "ability:furia:stan_berserkera",
                  },
                ],
              },
              {
                kind: "reminder",
                note: "Próba reakcji w Stanie Berserkera: −20 do szansy sukcesu wszystkich akcji w kolejnej turze.",
                when: [
                  {
                    kind: "effectActive",
                    entryId: "ability:furia:stan_berserkera",
                  },
                ],
              },
            ],
          },
        },
        {
          id: "talent:wojownik:25:smiertelnie_spokojny",
          kind: "talent",
          name: "Śmiertelnie Spokojny",
          page: 260,
          classId: "class:wojownik",
          level: 25,
          activation: "aktywna/pasywna",
          fields: {
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na godzinę",
          },
          text: "w obecnej turze koszt Gniewu wszystkich zdolności wynosi 0. W tej turze nie można używać Heroicznego Ciosu więcej niż raz. Można użyć raz na godzinę, jako darmowej akcji.",
          combat: {
            effect: {
              kind: "buff",
              bonuses: [
                {
                  kind: "reminder",
                  note: "Koszt Gniewu wszystkich zdolności wynosi 0. Heroiczny Cios najwyżej raz.",
                },
              ],
              duration: { turns: 1 },
            },
            pending: [
              {
                need: "buff",
                note: "Koszt Gniewu wszystkich zdolności równy 0 w obecnej turze.",
              },
            ],
            passive: [
              {
                kind: "abilityNote",
                abilityIds: ["ability:orez:heroiczny_cios"],
                note: "w turze Śmiertelnie Spokojnego najwyżej raz",
              },
            ],
          },
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
        {
          id: "talent:wojownik:25:szarze_za_szarzami",
          kind: "talent",
          name: "Szarże za szarżami",
          page: 260,
          classId: "class:wojownik",
          level: 25,
          activation: "aktywna",
          text: "możesz sprawić, by twoja kolejna akcja „szarża” była akcją darmową. Efekt odnawia się po 1 godzinie lub kiedy cel twojej ostatniej „szarży” stracił przytomność bądź umarł. Można aktywować raz na 2 tury.",
          combat: {
            triggers: [
              {
                on: "manual",
                label: "Następna Szarża darmowa",
                startsEffect: true,
              },
            ],
            effect: {
              kind: "buff",
              consumedBy: { kind: "basicAction", actionId: "action:szarza" },
              bonuses: [
                {
                  kind: "castTime",
                  scope: { kind: "basicAction", actionId: "action:szarza" },
                  castTime: { free: true },
                },
              ],
            },
            passive: [
              {
                kind: "reminder",
                note: "Odnawia się po 1 godzinie albo gdy cel ostatniej Szarży stracił przytomność lub zginął. Aktywacja najwyżej raz na 2 tury.",
              },
            ],
          },
          mechanicsCurated: {
            cost: [],
            cooldown: {
              every: 2,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      tier: {
        id: "talentTier:wojownik:5",
        kind: "talentTier",
        name: "Poziom 5",
        page: 260,
        classId: "class:wojownik",
        level: 5,
        text: "",
      },
      talents: [
        {
          id: "talent:wojownik:5:bohaterski_wizerunek",
          kind: "talent",
          name: "Bohaterski Wizerunek",
          page: 260,
          classId: "class:wojownik",
          level: 5,
          activation: "pasywna",
          text: "zwiększa wszystkie Cechy o 2+1/5 poziomu oraz zapewnia +0,5 Pancerza, jeśli postać nie nosi elementu pancerza na Głowie.",
          combat: {
            passive: [
              {
                kind: "stat",
                grant: { kind: "armor", amount: 0.5 },
                when: [
                  { kind: "judged", note: "Postać nie ma pancerza na Głowie." },
                ],
              },
            ],
          },
          grants: [
            { kind: "characteristic", stat: "WS", amount: "2+1/5 poziomu" },
            { kind: "characteristic", stat: "BS", amount: "2+1/5 poziomu" },
            { kind: "characteristic", stat: "STR", amount: "2+1/5 poziomu" },
            { kind: "characteristic", stat: "AGY", amount: "2+1/5 poziomu" },
            { kind: "characteristic", stat: "STA", amount: "2+1/5 poziomu" },
            { kind: "characteristic", stat: "INT", amount: "2+1/5 poziomu" },
            { kind: "characteristic", stat: "SPT", amount: "2+1/5 poziomu" },
            { kind: "characteristic", stat: "CHA", amount: "2+1/5 poziomu" },
            { kind: "characteristic", stat: "PER", amount: "2+1/5 poziomu" },
          ],
        },
        {
          id: "talent:wojownik:5:krzykacz",
          kind: "talent",
          name: "Krzykacz",
          page: 260,
          classId: "class:wojownik",
          level: 5,
          activation: "pasywna",
          text: "otrzymujesz zdolności: Okrzyk Bitewny, Demoralizujący Okrzyk, Prowokujący Okrzyk i Okrzyk Obronny. Jeśli posiadasz którąś z tych zdolności, jej koszt PU zostaje Ci zrefundowany. Zwiększa bazową wartość Triumfu o 1.",
          combat: {},
          grants: [
            {
              kind: "resourceMax",
              resource: "classResource",
              amount: 1,
            },
            {
              kind: "ability",
              abilityId: "ability:orez:okrzyk_bitewny",
            },
            {
              kind: "ability",
              abilityId: "ability:furia:demoralizujacy_okrzyk",
            },
            {
              kind: "ability",
              abilityId: "ability:protekcja:prowokujacy_okrzyk",
            },
            {
              kind: "ability",
              abilityId: "ability:protekcja:okrzyk_obronny",
            },
            {
              kind: "modifyAbility",
              abilityId: "ability:orez:triumf",
              note: "Zwiększa bazową wartość Triumfu o 1.",
            },
          ],
        },
        {
          id: "talent:wojownik:5:straszliwy_okrzyk",
          kind: "talent",
          name: "Straszliwy okrzyk",
          page: 260,
          classId: "class:wojownik",
          level: 5,
          activation: "aktywna",
          fields: {
            Szansa: "pewne",
            Odnowienie: "raz na 4 tury na cel",
          },
          text: "wojownik wywołuje test na [[Strach|keyword:strach_x]] (0) u wybranego celu (nie siebie). Jeśli postać posiądzie umiejętność „Zastraszanie (4)” efekt zamienia się na Strach (10). Można użyć raz na 4 tury na cel.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Odnowienie (raz na 4 tury) liczy się osobno dla każdego celu.",
              },
            ],
          },
          mechanicsCurated: {
            cost: [],
            castTime: {
              turns: 1,
            },
          },
        },
        {
          id: "talent:wojownik:5:tratujaca_szarza",
          kind: "talent",
          name: "Tratująca Szarża",
          page: 260,
          classId: "class:wojownik",
          level: 5,
          activation: "pasywna",
          text: "kiedy wykonujesz akcję „Szarża” w prostej linii do przeciwnika, możesz stratować dzielące was jednostki, zadając im przy tym 1d4 obrażeń [[prawdziwych|keyword:prawdziwe]] (efekt liczy się jako pewne, darmowe uderzenie, które może być zniweczone reakcją, jednak nie można wyprowadzić wobec niego kontrataków i zdolności pokrewnych). Obrażenia efektu rosną o +1d4 na poziomach 10-tym, 15-tym i 20-tym.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Szarża w linii prostej: pewne, darmowe uderzenie w mijane jednostki, 1d4 obrażeń prawdziwych (+1d4 na poziomach 10, 15 i 20), bez kontrataków.",
              },
            ],
          },
        },
      ],
    },
  ],
};

export default data;

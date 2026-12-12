import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:furia",
    kind: "abilitySchool",
    name: "Furia",
    page: 252,
    classId: "class:wojownik",
    text: "",
  },
  abilities: [
    {
      id: "ability:furia:demoralizujacy_okrzyk",
      kind: "ability",
      name: "Demoralizujący Okrzyk",
      page: 252,
      text: "Zmniejsza szansę na sukces kolejnej akcji wrogów w zasięgu o 10.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, okrzyk, klątwa",
        "Czas rzucania": "darmowe",
        Koszt: "1 Triumfu",
        Zasięg: "3+1/20 CHA",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "triumph",
            amount: 1,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "CHA",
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
      id: "ability:furia:gniew",
      kind: "ability",
      name: "Gniew",
      page: 252,
      text: "Energia wojownika zamienia się w Gniew. Poza walką Gniew zawsze wynosi 0. Maksymalna ilość Energii to maksymalna ilość Gniewu. Wojownik generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataków podstawowych, a także na początku każdej tury walki.",
      combat: {
        // Campaign renewal already grants 1 Rage at fight turn start and resets Rage to 0 at fight end.
        triggers: [
          {
            on: "hit",
            scope: { kind: "basicAttack", weapon: "melee" },
            gain: [{ pool: { resource: "rage" }, amount: 1 }],
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:furia:kulturystyka",
      kind: "ability",
      name: "Kulturystyka",
      page: 252,
      text: "Wojownik jest niezrównanym siłaczem. Otrzymuje dodatkowe bonusy zależne od wartości swojej Siły (STR).\n\n- 30 STR: Kiedy wykonujesz rzut na atletykę, możesz wybrać by rzucić 2 razy i skorzystać z lepszego rzutu. Efekt może wystąpić maksymalnie raz na godzinę.\n- 35 STR: Możesz zużyć dodatkowo 2 punkty Kondycji, by twoja akcja „Szarża” zadała podwójne obrażenia przeszkodom, takim jak drzwi czy ściany.\n- 40 STR: Zwiększa Maksymalne Obciążenie Wojownika o 4 j.\n- 45 STR: Możesz używać 2 rzutów i wybierać korzystniejszy, przy każdym rzucie na sukces „Atletyki”, a nie tylko raz na godzinę.",
      circle: 1,
      activation: "pasywna",
      puCost: 0,
      requirements: ["umiejętność podstawowa Atletyka (3)"],
      combat: {
        pending: [
          {
            need: "conditionalBonus",
            note: "Przy 30 STR: wybór lepszego z 2 rzutów Atletyki raz na godzinę; przy 45 STR: w każdym teście Atletyki.",
          },
          {
            need: "conditionalBonus",
            note: "Przy 35 STR można dopłacić 2 Kondycji, by podwoić obrażenia Szarży w przeszkodę.",
          },
          {
            need: "conditionalBonus",
            note: "Przy 40 STR Maksymalne Obciążenie wzrasta o 4 j.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:atletyka",
            rank: 3,
          },
        ],
      ],
    },
    {
      id: "ability:furia:podwojna_satysfakcja",
      kind: "ability",
      name: "Podwójna satysfakcja",
      page: 252,
      text: "Trafienie pojedynczego wroga przy pomocy ataku podstawowego dwa razy w przeciągu tury (wykonane zostały rzuty na obrażenia), powoduje generację dodatkowo 1 punktu Gniewu.",
      combat: {
        triggers: [
          {
            on: "manual",
            label: "Drugie trafienie tego wroga",
            gain: [{ pool: { resource: "rage" }, amount: 1 }],
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:furia:rozplatanie",
      kind: "ability",
      name: "Rozpłatanie",
      page: 252,
      text: "Po trafieniu wroga atakiem podstawowym z 4 stopniami sukcesu możesz zużyć 4 Gniewu (broń dwuręczna)/2 Gniewu (broń jednoręczna), by wykonać darmowy atak podstawowy w jednego wroga graniczącego zarówno z tobą, jak i celem ataku. Dodatkowy atak z tego efektu może aktywować się wyłącznie raz na turę, oraz jego szansa na trafienie i szansa na trafienie krytyczne są przepołowione.",
      combat: {
        ways: [
          {
            id: "jednoreczna",
            label: "Bronią jednoręczną",
            mechanics: { cost: [{ resource: "rage", amount: 2 }] },
          },
          {
            id: "dwureczna",
            label: "Bronią dwuręczną",
            mechanics: { cost: [{ resource: "rage", amount: 4 }] },
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Trafienie atakiem podstawowym z 4 stopniami sukcesu: darmowy atak w sąsiedniego wroga, z połową szansy na trafienie i krytyk; najwyżej raz na turę.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:furia:walka_oburacz",
      kind: "ability",
      name: "Walka oburącz",
      page: 252,
      text: "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Po ataku jednoręczną bronią w zwarciu możesz raz na turę zaatakować drugą bronią.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:furia:grad_ciosow",
      kind: "ability",
      name: "Grad Ciosów",
      page: 253,
      text: "W tej turze możesz wykonać 3 darmowe ataki podstawowe przy użyciu broni [trzymanej w jednej ręce, do walki w zwarciu]. Szansa na trafienie każdego z tych ataków jest mniejsza o 30. Można użyć raz na 4 tury.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "chance",
              scope: { kind: "basicAttack" },
              amount: -30,
              when: [
                { kind: "weapon", weapon: "oneHanded" },
                { kind: "weapon", weapon: "melee" },
                {
                  kind: "judged",
                  note: "Darmowy atak przyznany przez Grad Ciosów.",
                },
              ],
            },
          ],
          duration: { turns: 1 },
        },
        pending: [
          {
            need: "buff",
            note: "Przyznaje 3 darmowe ataki bronią trzymaną w jednej ręce w zwarciu w tej turze; −30 do szansy każdego z tych ataków.",
          },
        ],
      },
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 punkt Przygotowania, 2 Gniewu",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 1,
          },
          {
            resource: "rage",
            amount: 2,
          },
        ],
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
      id: "ability:furia:krwawy_szal",
      kind: "ability",
      name: "Krwawy Szał",
      page: 253,
      text: "Zadajesz sobie [[prawdziwe|keyword:prawdziwe]] obrażenia. Generujesz 1d4 + 1/20 STR punktów Gniewu. Można użyć raz na turę.",
      combat: {
        onFail: "fullCost",
        triggers: [
          {
            on: "use",
            scope: { kind: "ability", abilityId: "ability:furia:krwawy_szal" },
            gain: [{ pool: { resource: "rage" }, amount: "1d4+1/20 STR" }],
          },
        ],
        uses: { per: "turn", count: 1 },
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, [[prawdziwe|keyword:prawdziwe]]",
        "Czas rzucania": "darmowe",
        Koszt: "4 punkty Życia",
        Szansa: "75% (porażka zabiera cały koszt Życia)",
      },
      mechanics: {
        cost: [
          {
            resource: "health",
            amount: 4,
          },
        ],
        castTime: {
          free: true,
        },
        cooldown: {
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:furia:pragnienie_juchy",
      kind: "ability",
      name: "Pragnienie Juchy",
      page: 253,
      text: "Na początku walki wybierasz cel swojej niepohamowanej Furii (pojedynczego wroga). Kiedy zadajesz mu obrażenia lub otrzymujesz je od niego, zyskujesz ładunek „Juchy”. Mając 7 ładunków, możesz je zużyć, generując w ten sposób 2 punkty Gniewu i przywracając sobie 5 punktów Życia. Kiedy cel padnie nieprzytomny lub zginie, możesz przenieść efekt na innego wroga.",
      combat: {
        counters: [{ id: "jucha", name: "Jucha" }],
        triggers: [
          {
            on: "hit",
            when: [
              {
                kind: "judged",
                note: "Zadano obrażenia wrogowi wybranemu jako cel Furii.",
              },
            ],
            gain: [{ pool: { counter: "jucha" }, amount: 1 }],
          },
          {
            on: "damageTaken",
            when: [
              {
                kind: "judged",
                note: "Obrażenia zadał wróg wybrany jako cel Furii.",
              },
            ],
            gain: [{ pool: { counter: "jucha" }, amount: 1 }],
          },
          {
            on: "manual",
            label: "Zużyj 7 Juchy",
            when: [
              { kind: "poolAtLeast", pool: { counter: "jucha" }, amount: 7 },
            ],
            gain: [
              { pool: { counter: "jucha" }, amount: -7 },
              { pool: { resource: "rage" }, amount: 2 },
              { pool: { resource: "health" }, amount: 5 },
            ],
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Na początku walki wybierz cel Furii; gdy padnie nieprzytomny lub zginie, możesz przenieść efekt na innego wroga.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:furia:pragnienie_zmiazdzenia",
      kind: "ability",
      name: "Pragnienie Zmiażdżenia",
      page: 253,
      text: "Kiedy skupiasz swoją furię na celu, nie liczy się czy jest to lekko opancerzony mag czy też olbrzymi smok. Kiedy zużywasz ładunki „Juchy” możesz wybrać, by zamiast otrzymać punkty Gniewu móc z większą łatwością przebijać się przez ciężko uzbrojone cele – dla 4 twoich kolejnych akcji ofensywnych, które zadadzą celowi obrażenia (wykonano rzut na obrażenia), wartość Pancerza celu będzie liczyła się jako 3 (chyba, że wartość Pancerza celu jest mniejsza).",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["poziom 15", "„Pragnienie Juchy”"],
      combat: {
        passive: [
          {
            kind: "abilityNote",
            abilityIds: ["ability:furia:pragnienie_juchy"],
            note: "zamiast 2 Gniewu za 7 Juchy: przez 4 kolejne akcje zadające obrażenia temu celowi licz jego Pancerz najwyżej jako 3",
          },
        ],
      },
      minLevel: 15,
      requirementRules: [
        [
          {
            kind: "level",
            min: 15,
          },
        ],
        [
          {
            kind: "owns",
            entryIds: ["ability:furia:pragnienie_juchy"],
          },
        ],
      ],
    },
    {
      id: "ability:furia:stan_berserkera",
      kind: "ability",
      name: "Stan Berserkera",
      page: 253,
      text: "Za każdym razem, gdy otrzymujesz obrażenia, generujesz 1 punkt Gniewu. Na raz może być aktywny 1 stan.",
      combat: {
        effect: {
          kind: "stance",
          bonuses: [],
          triggers: [
            {
              on: "damageTaken",
              gain: [{ pool: { resource: "rage" }, amount: 1 }],
            },
          ],
        },
      },
      circle: 2,
      activation: "aktywna",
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
      id: "ability:furia:ulepszony_stan_berserkera",
      kind: "ability",
      name: "Ulepszony Stan Berserkera",
      page: 253,
      text: "Zwiększa zasięg ruchów o +1/+1/+2 i Szybkość o +3. Kiedy jesteś w Stanie Berserkera i masz 6 Gniewu lub więcej, twoje ataki podstawowe zadają +1 obrażeń, a na koniec tury regenerujesz 2 punkty Życia.",
      combat: {
        passive: [
          {
            kind: "damage",
            scope: { kind: "basicAttack" },
            amount: 1,
            when: [
              {
                kind: "effectActive",
                entryId: "ability:furia:stan_berserkera",
              },
              { kind: "poolAtLeast", pool: { resource: "rage" }, amount: 6 },
            ],
          },
        ],
        triggers: [
          {
            on: "turnEnd",
            when: [
              {
                kind: "effectActive",
                entryId: "ability:furia:stan_berserkera",
              },
              { kind: "poolAtLeast", pool: { resource: "rage" }, amount: 6 },
            ],
            gain: [{ pool: { resource: "health" }, amount: 2 }],
          },
        ],
      },
      grants: [
        { kind: "movement", movement: 1, charge: 1, run: 2 },
        { kind: "speed", amount: 3 },
      ],
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:furia:uscisk_giganta",
      kind: "ability",
      name: "Uścisk Giganta",
      page: 253,
      text: "Wojownik może używać dwóch broni dwuręcznych, jednak ich przelicznik obrażeń z Siły pozostaje taki, jak przy korzystaniu z broni jednoręcznej (bazowo +1/20 STR). Dla interakcji z innymi efektami i zdolnościami, bronie te liczą się jako jednoręczne (m.in. przy ustalaniu kosztów gniewu niektórych zdolności).",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Dwie bronie dwuręczne liczą się jako jednoręczne, także dla kosztów Gniewu; bazowe skalowanie obrażeń +1/20 STR.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:furia:wielocios",
      kind: "ability",
      name: "Wielocios",
      page: 253,
      text: "Twój kolejny atak podstawowy przy użyciu broni trafia dodatkowe cele będące w zwarciu (1 + 1 dodatkowy cel za każdy poziom sukcesu w rzucie na atak). Maksymalnie można trafić 4 cele. Jeśli postać używa dwóch broni do walki w zwarciu, może przy użyciu tej zdolności objąć naraz obie bronie - koszt Gniewu jest w tym przypadku podwojony.",
      combat: {
        ways: [
          {
            id: "jednoreczna",
            label: "Bronią jednoręczną",
            mechanics: { cost: [{ resource: "rage", amount: 3 }] },
          },
          {
            id: "dwureczna",
            label: "Bronią dwuręczną",
            mechanics: { cost: [{ resource: "rage", amount: 5 }] },
          },
          {
            id: "obie_bronie",
            label: "Obiema broniami do walki w zwarciu",
            mechanics: { cost: [{ resource: "rage", amount: 6 }] },
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku",
        "Czas rzucania": "0,5 tury",
        Koszt: "5 Gniewu (broń dwuręczna)/ 3 Gniewu (broń jednoręczna)",
        Szansa: "pewne",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "rage",
            amount: 5,
          },
        ],
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:furia:gniewne_uderzenia",
      kind: "ability",
      name: "Gniewne Uderzenia",
      page: 254,
      text: "Uderzasz wroga w zwarciu. Jeśli zostanie on trafiony przez tę zdolność [niezależnie czy zniweczy atak czy nie], Wojownik generuje 4 punkty Gniewu. Można użyć raz na 4 tury. Można użyć w turze obok ataku podstawowego.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: ["poziom 15"],
      combat: {
        triggers: [
          {
            on: "success",
            scope: {
              kind: "ability",
              abilityId: "ability:furia:gniewne_uderzenia",
            },
            gain: [{ pool: { resource: "rage" }, amount: 4 }],
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Można użyć w tej samej turze co atak podstawowy.",
          },
        ],
      },
      minLevel: 15,
      fields: {
        Typ: "uderzenie",
        Obrażenia: "1d8+1/20 STR",
        "Czas rzucania": "0,5 tury",
        Koszt: "brak",
        Szansa: "WS+MBB",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
      requirementRules: [
        [
          {
            kind: "level",
            min: 15,
          },
        ],
      ],
    },
    {
      id: "ability:furia:szal_zemsty",
      kind: "ability",
      name: "Szał Zemsty",
      page: 254,
      text: "Kiedy ktoś zada ci obrażenia w zwarciu, możesz wykonać w ten cel darmowy atak podstawowy w swojej najbliższej turze. Atak ten zadaje dodatkowo +1/5 poziomu obrażeń, jednak szansa na jego sukces jest mniejsza o 25. Może się aktywować 1 raz na kolejkę inicjatywy.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Po obrażeniach w zwarciu: darmowy atak podstawowy w sprawcę w najbliższej turze, +1/5 poziomu obrażeń, −25 do sukcesu; najwyżej raz na kolejkę inicjatywy.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
  ],
};

export default data;

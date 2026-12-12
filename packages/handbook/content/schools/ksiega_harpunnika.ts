import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_harpunnika",
    kind: "abilitySchool",
    name: "Księga Harpunnika",
    page: 474,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_harpunnika.avif",
        page: 474,
        width: 483,
        height: 427,
      },
    ],
    text: "",
  },
  abilities: [
    {
      id: "ability:ksiega_harpunnika:poskromienie_wroga",
      kind: "ability",
      name: "Poskromienie Wroga",
      page: 474,
      text: "Harpunnik wykorzystuje swoją determinację, by zwiększyć obrażenia kolejnego ataku podstawowego jaki wyprowadzi z sukcesem we wroga. Koszt zdolności jest zależny od twojej klasy.",
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "damage",
              scope: { kind: "basicAttack" },
              amount: "1d4-1+1/20 PER",
            },
          ],
          triggers: [
            { on: "success", scope: { kind: "basicAttack" }, endsEffect: true },
          ],
        },
        ways: [
          {
            id: "wojownik",
            label: "Wojownik",
            mechanics: { cost: [{ resource: "energy", amount: 3 }] },
          },
          {
            id: "inna_klasa",
            label: "Inna klasa",
            mechanics: { cost: [{ resource: "energy", amount: 4 }] },
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku",
        Obrażenia: "+1d4-1+1/20 PER",
        "Czas rzucania": "darmowy",
        Koszt: "3 Energii (Wojownik)/4 Energii (inna klasa)",
        Szansa: "pewne",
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
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:ksiega_harpunnika:rzut_harpunem",
      kind: "ability",
      name: "Rzut Harpunem",
      page: 474,
      text: "Rzucasz swoim harpunem w cel. Zadajesz mu dotkliwe obrażenia przy trafieniu. Po trafieniu możesz zdecydować czy wyrywasz harpun z celu (zadaje dodatkowe obrażenia i wraca do twojej ręki), czy naprężasz łańcuch i ciągniesz przykuty cel w swoją stronę.\n\nJeśli złapany cel chce wyrwać się z Harpuna, cel i postać wykonują test przeciwstawny na Siłę (d100+STR) – jeśli cel ma więcej stopni sukcesu, uwalnia się on z uścisku. Harpun pozostaje w celu do momentu wyrwania przez rzucającego lub do uwolnienia się przez cel. Cel nie może poruszać się w stronę przeciwną do rzucającego. Można wykonać akcje „przyciągania” 2 razy w ciągu tury.",
      combat: {
        ways: [
          {
            id: "rzut",
            label: "Rzut",
            mechanics: {
              cost: [{ resource: "stamina", amount: 1 }],
              castTime: { turns: 0.5 },
              range: {
                base: 5,
                scale: { characteristic: "STR", add: 1, per: 20 },
              },
            },
          },
          {
            id: "wyrwanie",
            label: "Wyrwanie",
            mechanics: {
              cost: [
                { resource: "rage", amount: 2 },
                { resource: "energy", amount: 1 },
              ],
              castTime: { turns: 0.5 },
              range: null,
            },
          },
          {
            id: "przyciagniecie",
            label: "Przyciągnięcie",
            mechanics: {
              cost: [],
              castTime: { turns: 0.5 },
              range: {
                base: 1,
                scale: { characteristic: "STR", add: 1, per: 20 },
              },
            },
          },
        ],
        pending: [
          {
            need: "scaledCost",
            note: "Rzut kosztuje dodatkowo 1 Kondycji za każdy przeciwstawny rzut na utrzymanie celu.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Wyrwanie i Przyciągnięcie wymagają harpuna wbitego w cel. Przyciągnięcie do 2 razy na turę.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        "Typ (akcja rzutu)": "strzał",
        "Obrażenia wstępne (akcja rzutu)": "równe obrażeniom Harpuna",
        "Czas rzucania (akcja rzutu)": "0,5 tury",
        "Zasięg rzutu (akcja rzutu)": "5+1/20 STR",
        "Koszt (baza) (akcja rzutu)":
          "1 Kondycji (wstępne) + 1 za każdy przeciwstawny rzut na utrzymanie celu",
        "Szansa na trafienie (akcja rzutu)": "60+poziom",
        "Typ (akcja wyrwania)": "Inne",
        "Obrażenia wyrwania (akcja wyrwania)": "1d4+1/20 STR [prawdziwe]",
        "Czas wyrywania (akcja wyrwania)": "0,5 tury",
        "Koszt (wyrwanie) (akcja wyrwania)": "2 Gniewu, 1 Energii",
        "Szansa (akcja wyrwania)": "91%",
        "Typ (akcja przyciągnięcia)": "Inne",
        "Zasięg przyciągnięcia (akcja przyciągnięcia)": "1+1/20 STR",
        "Czas rzucania (akcja przyciągnięcia)": "0,5 tury",
        "Koszt przyciągnięcia (akcja przyciągnięcia)": "brak",
        "Szansa (akcja przyciągnięcia)": "pewne",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "stamina",
            amount: 1,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_harpunnika:duch_wielkiego_morza",
      kind: "ability",
      name: "Duch Wielkiego Morza",
      page: 475,
      text: "Trafienie krytyczne atakiem podstawowym lub trafienie w zakresie trafienia krytycznego „Rzutu Harpunem” („Akcja Rzut” i „Akcja wyrwania”) regenerują 1 punkt Energii harpunnika. Jeśli wartość Energii jest już maksymalna, zwiększona zostaje szansa na kolejny atak podstawowy o +5.",
      circle: 2,
      activation: "pasywna",
      requirements: [
        "nie można wykupić, jeśli wykupiono „Duch Zakazanych Mórz”",
        "umiejętność podstawowa Żegluga & Nawigacja (3)",
      ],
      combat: {
        triggers: [
          {
            on: "crit",
            scope: { kind: "basicAttack" },
            gain: [{ pool: { resource: "energy" }, amount: 1 }],
          },
          {
            on: "crit",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_harpunnika:rzut_harpunem",
            },
            gain: [{ pool: { resource: "energy" }, amount: 1 }],
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Przy pełnej Energii taki krytyk zamiast tego daje +5 do kolejnego ataku podstawowego.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: ["ability:ksiega_harpunnika:duch_zakazanych_morz"],
          },
        ],
        [
          {
            kind: "skill",
            skillId: "skill:zegluga_nawigacja",
            rank: 3,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_harpunnika:duch_zakazanych_morz",
      kind: "ability",
      name: "Duch Zakazanych Mórz",
      page: 475,
      text: "Otrzymujesz dostęp do księgi Magii Uniwersalnej Maga i zyskujesz 2 PU do wykorzystania na zdolności zawarte w tej księdze. Jeśli posiadasz przynajmniej 33 punktów Szaleństwa, zyskujesz dostęp do I Kręgu Księgi Cieni Kapłana, jak również 1 PU do wykorzystania na zdolności z tej Księgi. Przy wyliczaniu szansy na sukces zdolności z tych ksiąg, UM są zwiększone o +20.",
      circle: 2,
      activation: "pasywna",
      requirements: [
        "nie można wykupić, jeśli wykupiono „Duch Wielkiego Morza”",
        "umiejętność podstawowa Żegluga & Nawigacja (3)",
      ],
      combat: {
        pending: [
          {
            need: "conditionalBonus",
            note: "Przy co najmniej 33 Szaleństwa dostęp do Kręgu I Księgi Cieni, 1 PU na nią i +20 UM dla jej zdolności.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: ["ability:ksiega_harpunnika:duch_wielkiego_morza"],
          },
        ],
        [
          {
            kind: "skill",
            skillId: "skill:zegluga_nawigacja",
            rank: 3,
          },
        ],
      ],
      grants: [
        {
          kind: "schoolAccess",
          schoolId: "abilitySchool:magia_uniwersalna",
        },
        {
          kind: "abilityPoints",
          amount: 2,
          schoolIds: ["abilitySchool:magia_uniwersalna"],
        },
        {
          kind: "schoolChance",
          schoolId: "abilitySchool:magia_uniwersalna",
          amount: 20,
        },
      ],
    },
    {
      id: "ability:ksiega_harpunnika:furia_pogromcy",
      kind: "ability",
      name: "Furia Pogromcy",
      page: 475,
      text: "Możesz wejść w stan furii zrównoważonej z ekstremalną koncentracją. W czasie trwania efektu wyprowadzenie ataku podstawowego w cel duży lub większy z sukcesem (wykonano rzut na obrażenia) zwiększa obrażenia kolejnej zdolności o +1/20 STR + 1/20 PER (efekt nie kumuluje się). Efekt trwa 3 tury (wliczając turę rzucenia).",
      circle: 2,
      activation: "aktywna",
      requirements: ["zdolność „Heroiczny Rzut (aktywna)”", "STR + AGY >/= 60"],
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 3 },
          bonuses: [
            {
              kind: "damage",
              scope: { kind: "abilities" },
              amount: "1/20 STR + 1/20 PER",
              when: [
                {
                  kind: "judged",
                  note: "Tylko kolejna zdolność po trafieniu atakiem podstawowym w cel duży lub większy; bez kumulacji.",
                },
              ],
            },
          ],
        },
      },
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowy",
        Koszt: "2 Energii, 2 Gniewu, 4 Kondycji",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "rage",
            amount: 2,
          },
          {
            resource: "stamina",
            amount: 4,
          },
        ],
        castTime: {
          free: true,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:orez:heroiczny_rzut"],
          },
        ],
        [
          {
            kind: "stat",
            stats: ["STR", "AGY"],
            min: 60,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_harpunnika:harpun_i_tarcza",
      kind: "ability",
      name: "Harpun i Tarcza",
      page: 475,
      text: "Wykonanie z sukcesem ataku podstawowego (niezależnie od reakcji celu) zwiększa obrażenia kolejnego „Grzmotnięcia Tarczą” o +1/20 STR. Szansa na trafienie krytyczne wpływa na „Grzmotnięcie Tarczą” sprawiając jednak, że zamiast zadawać 150% obrażeń, przywraca Wojownikowi +1 Energii, jak również zwiększa wartość Pancerza Wojownika o +1 do początku kolejnej tury.",
      circle: 2,
      activation: "pasywna",
      requirements: ["bonus „Upór Pogromcy”, zdolność „Podstawy Obrony”"],
      combat: {
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "damage",
              scope: {
                kind: "ability",
                abilityId: "ability:protekcja:grzmotniecie_tarcza",
              },
              amount: "1/20 STR",
            },
          ],
          consumedBy: {
            kind: "ability",
            abilityId: "ability:protekcja:grzmotniecie_tarcza",
          },
        },
        passive: [
          {
            kind: "critMultiplier",
            scope: {
              kind: "ability",
              abilityId: "ability:protekcja:grzmotniecie_tarcza",
            },
            percent: 100,
          },
          {
            kind: "reminder",
            note: "Krytyk Grzmotnięcia Tarczą: +1 Pancerza do początku kolejnej tury.",
          },
        ],
        triggers: [
          { on: "success", scope: { kind: "basicAttack" }, startsEffect: true },
          {
            on: "crit",
            scope: {
              kind: "ability",
              abilityId: "ability:protekcja:grzmotniecie_tarcza",
            },
            gain: [{ pool: { resource: "energy" }, amount: 1 }],
          },
        ],
      },
      requirementRules: [null],
    },
    {
      id: "ability:ksiega_harpunnika:mistrzowski_rzut",
      kind: "ability",
      name: "Mistrzowski Rzut",
      page: 475,
      text: "” Możesz zwiększyć obrażenia kolejnego „Heroicznego Rzutu” (wykonanego w tej lub kolejnej turze).",
      circle: 1,
      activation: "aktywna",
      requirements: ["zdolność „Heroiczny Rzut", "STR + AGY >/= 60"],
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          bonuses: [
            {
              kind: "damage",
              scope: {
                kind: "ability",
                abilityId: "ability:orez:heroiczny_rzut",
              },
              amount: "1d4-1+1/20 PER",
            },
          ],
          consumedBy: {
            kind: "ability",
            abilityId: "ability:orez:heroiczny_rzut",
          },
        },
      },
      fields: {
        Typ: "wzmocnienie",
        Obrażenia: "+1d4-1+1/20 PER",
        "Czas rzucania": "darmowy",
        Koszt: "2 Energii",
        Szansa: "pewne",
      },
      mechanics: {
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
      requirementRules: [
        null,
        [
          {
            kind: "stat",
            stats: ["STR", "AGY"],
            min: 60,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_harpunnika:utrzymanie_stopy_na_pokladzie",
      kind: "ability",
      name: "Utrzymanie Stopy na Pokładzie",
      page: 475,
      text: "Aktywna: Możesz wykonać darmowy test na „Wytrzymałość”, który sprawia, że trudniej przesunąć Cię z miejsca. Przeciwko kolejnej akcji lub efektowi, który ma Cię odrzucić (w tej lub kolejnej turze), wykonujesz 2 rzuty przeciwstawne i wybierasz korzystniejszą wartość, a jeśli akcja odrzucająca nie zakłada, że można oprzeć się jej efektowi, zyskujesz możliwość wykonania rzutu na „Wytrzymałość”-10 (bez dodatkowej kostki), by oprzeć się jej efektowi.\n\n### Pasywna\nJeśli wróg odrzuca Cię o X jednostek, możesz wybrać, by być odrzuconym o 1d4-1 j. mniej. Efektu tego można użyć maksymalnie raz na turę.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          bonuses: [
            {
              kind: "reminder",
              note: "Przeciw następnemu odrzuceniu: lepszy z 2 rzutów przeciwstawnych lub Wytrzymałość −10, gdy efekt zwykle nie daje rzutu obronnego.",
            },
          ],
        },
        pending: [
          {
            need: "reaction",
            note: "Zużycie wzmocnienia przy pierwszej próbie odrzucenia w tej lub kolejnej turze.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Raz na turę można zmniejszyć odrzucenie przez wroga o 1d4-1 j.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna/pasywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowy",
        Koszt: "1 Energii",
        Szansa: "pewne",
        Odnowienie: "raz na turę",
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
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:ksiega_harpunnika:zasoby_morz",
      kind: "ability",
      name: "Zasoby Mórz",
      page: 475,
      text: "Zyskujesz dodatkowy zasób – Energię lub Gniew (w zależności od obecnie posiadanego zasobu). Jego maksymalna wartość jest równa 6+1/5 SPT. Bazowo twoja Energia jest pełna i na początku każdej tury generujesz 1 punkt Energii. Poza walką Gniew zawsze wynosi 0. Harpunnik generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataków podstawowych, a także na początku każdej tury walki.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Drugi zasób Energia lub Gniew, maks. 6+1/5 SPT. Energia od początku pełna i +1 na początku tury, Gniew 0 poza walką.",
          },
        ],
        triggers: [
          {
            on: "turnStart",
            when: [{ kind: "inFight" }],
            gain: [{ pool: { resource: "rage" }, amount: 1 }],
          },
          {
            on: "hit",
            scope: { kind: "basicAttack", weapon: "melee" },
            gain: [{ pool: { resource: "rage" }, amount: 1 }],
            when: [{ kind: "inFight" }],
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
  ],
};

export default data;

import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:pomsta",
    kind: "abilitySchool",
    name: "Pomsta",
    page: 268,
    classId: "class:paladyn",
    text: "",
  },
  abilities: [
    {
      id: "ability:pomsta:cios_krzyzowca",
      kind: "ability",
      name: "Cios Krzyżowca",
      page: 268,
      text: "Twój kolejny atak podstawowy zadaje dodatkowe obrażenia od Mocy Świętej.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          consumedBy: { kind: "basicAttack" },
          bonuses: [
            {
              kind: "damage",
              scope: { kind: "basicAttack" },
              amount: "1d4+1/20 SPT",
            },
          ],
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku",
        Obrażenia: "1d4+1/20 SPT [Moc Święta]",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Szansa: "UM+15",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:pomsta:egzorcysta",
      kind: "ability",
      name: "Egzorcysta",
      page: 268,
      text: "Możesz używać „Świętego Światła”, „Obdarowania Wiarą” oraz „Oczyszczenia”, by ranić przeciwników Światłości. Zadane obrażenia są równe wartości leczenia zdolności +2. Są to obrażenia [[przebijające|keyword:przebijajace]] typu [Moc Święta]. Można użyć w ten sposób przeciwko: Nieumarłym, Demonom, Istotom Pustki.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Święte Światło, Obdarowanie Wiarą i Oczyszczenie mogą zadać Nieumarłym, Demonom i Istotom Pustki przebijające obrażenia od Mocy Świętej równe leczeniu +2.",
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:pomsta:mlot_osadu",
      kind: "ability",
      name: "Młot Osądu",
      page: 268,
      text: "Rzucasz we wroga młotem z mocy Światłości. Jeśli otrzyma obrażenia, przywracasz sobie 2 punkty Energii. Można użyć raz na 4 tury.",
      combat: {
        triggers: [
          {
            on: "hit",
            scope: { kind: "ability", abilityId: "ability:pomsta:mlot_osadu" },
            gain: [{ pool: { resource: "energy" }, amount: 2 }],
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d6+1/20 (SPT + STR) [Moc Święta]",
        "Czas rzucania": "1 tura",
        Zasięg: "6+1/20 SPT",
        Koszt: "brak",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [],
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
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:pomsta:niebianski_cel",
      kind: "ability",
      name: "Niebiański Cel",
      page: 268,
      text: "Kiedy zdasz test na Odwagę, twój następny atak podstawowy zadaje dodatkowo 1d8 [[prawdziwych|keyword:prawdziwe]] obrażeń.",
      combat: {
        effect: {
          kind: "buff",
          consumedBy: { kind: "basicAttack" },
          bonuses: [
            { kind: "damage", scope: { kind: "basicAttack" }, amount: "1d8" },
            {
              kind: "reminder",
              note: "Po udanym teście Odwagi dodatkowe obrażenia są prawdziwe.",
            },
          ],
        },
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:pomsta:przykladna_nagana",
      kind: "ability",
      name: "Przykładna Nagana",
      page: 268,
      text: "Przepełnia twój cios słusznym gniewem. Jeśli powali/zabije on swój cel, wszyscy pozostali wrogowie w zasięgu 6 j. od celu będą musieli zdać test na Odwagę-10.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 2 },
          consumedBy: { kind: "basicAttack" },
          bonuses: [
            {
              kind: "reminder",
              note: "Po powaleniu lub zabiciu celu pozostali wrogowie do 6 j. od niego wykonują test Odwagi −10.",
            },
          ],
        },
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku, [[strach|keyword:strach_x]] (10)",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Szansa: "pewne",
      },
      mechanics: {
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
    },
    {
      id: "ability:pomsta:swiete_porazenie",
      kind: "ability",
      name: "Święte Porażenie",
      page: 268,
      text: "Strzelasz we wroga pociskiem Świętej Mocy.",
      combat: {},
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d8+1/20 SPT [Moc Święta]",
        "Czas rzucania": "0,5 tury",
        Zasięg: "4+1/10 PER",
        Koszt: "3 Energii",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 4,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:pomsta:swiete_uderzenie",
      kind: "ability",
      name: "Święte Uderzenie",
      page: 268,
      text: "Wyprowadzasz we wroga silne uderzenie, które wzmocnione jest świętym uniesieniem. Wymaga broni dwuręcznej. Jeśli zostanie zablokowane lub zniweczone reakcją, zada połowę obrażeń celowi.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Wymaga broni dwuręcznej. Blok lub inna skuteczna reakcja pozostawia połowę obrażeń.",
          },
        ],
      },
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "uderzenie",
        Obrażenia: "1d12+1/10 CHA [fizyczne]",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Szansa: "WS + MBB + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:pomsta:zapal",
      kind: "ability",
      name: "Zapał",
      page: 268,
      text: "Trafienia krytyczne przywracają 1 punkt Energii.",
      combat: {
        triggers: [
          { on: "crit", gain: [{ pool: { resource: "energy" }, amount: 1 }] },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:pomsta:moc_pomsty",
      kind: "ability",
      name: "Moc Pomsty",
      page: 269,
      text: "Zyskujesz dodatkowy zasób: „Moc Pomsty”, który pozwala ci używać potężnych zdolności niniejszego Kręgu III. Za każdym razem kiedy twój Cios Krzyżowca trafi w cel [nie zostanie sparowany czy zablokowany], zyskujesz 1% szansy na trafienie krytyczne do końca walki [maksymalnie 4%] oraz 1 jednostkę „Mocy Pomsty”. Trafienie krytyczne ataku podstawowego wzmocnionego Ciosem Krzyżowca generuje dodatkowo 2 jednostki „Mocy Pomsty”. Jednostki „Mocy Pomsty” nie resetują się po walce.",
      combat: {
        counters: [
          {
            id: "krytyk",
            name: "Premia do trafienia krytycznego",
            max: 4,
            resetOn: "fightEnd",
          },
        ],
        triggers: [
          {
            on: "hit",
            scope: { kind: "basicAttack" },
            when: [
              {
                kind: "effectActive",
                entryId: "ability:pomsta:cios_krzyzowca",
              },
            ],
            gain: [
              { pool: { resource: "vengeance" }, amount: 1 },
              { pool: { counter: "krytyk" }, amount: 1 },
            ],
          },
          {
            on: "crit",
            scope: { kind: "basicAttack" },
            when: [
              {
                kind: "effectActive",
                entryId: "ability:pomsta:cios_krzyzowca",
              },
            ],
            gain: [{ pool: { resource: "vengeance" }, amount: 2 }],
          },
        ],
        passive: [
          {
            kind: "critRange",
            scope: { kind: "all" },
            amount: 1,
            when: [
              { kind: "poolAtLeast", pool: { counter: "krytyk" }, amount: 1 },
            ],
          },
          {
            kind: "critRange",
            scope: { kind: "all" },
            amount: 1,
            when: [
              { kind: "poolAtLeast", pool: { counter: "krytyk" }, amount: 2 },
            ],
          },
          {
            kind: "critRange",
            scope: { kind: "all" },
            amount: 1,
            when: [
              { kind: "poolAtLeast", pool: { counter: "krytyk" }, amount: 3 },
            ],
          },
          {
            kind: "critRange",
            scope: { kind: "all" },
            amount: 1,
            when: [
              { kind: "poolAtLeast", pool: { counter: "krytyk" }, amount: 4 },
            ],
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:pomsta:nawalnica_swiatla",
      kind: "ability",
      name: "Nawałnica Światła",
      page: 269,
      text: "Burza Światła, która zadaje obrażenia i ogłusza wszystkich wrogów wokół Paladyna.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: ["zdolność „Moc Pomsty”"],
      combat: {},
      fields: {
        Typ: "natychmiastowe, rozbłysk, [[ogłuszenie|keyword:ogluszenie_x]] (20)",
        Obrażenia: "1d12+2+1/10 SPT [Moc Święta]",
        "Czas rzucania": "1 tura",
        Koszt: "6 Mocy Pomsty",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "vengeance",
            amount: 6,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:pomsta:moc_pomsty"],
          },
        ],
      ],
    },
    {
      id: "ability:pomsta:oko_za_oko",
      kind: "ability",
      name: "Oko za oko",
      page: 269,
      text: "Zadajesz wybranemu wrogowi obrażenia [[przebijające|keyword:przebijajace]] równe ilości punktów Życia zadanego Ci przez wrogów w ostatniej turze. Można użyć maksymalnie raz na 4 tury. Obrażenia te nie mogą być większe, niż wartość twojego Ducha (SPT).",
      combat: {},
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "pocisk, [[przebijające|keyword:przebijajace]]",
        "Czas rzucania": "1 tura",
        Koszt: "4 Energii",
        Zasięg: "3+1/20 PER",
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
          base: 3,
          scale: {
            characteristic: "PER",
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
    },
    {
      id: "ability:pomsta:ostrze_sprawiedliwosci",
      kind: "ability",
      name: "Ostrze Sprawiedliwości",
      page: 269,
      text: "Wystrzeliwujesz w wybranego wroga miecz stworzony z czystego światła.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: ["zdolność „Moc Pomsty”"],
      combat: {},
      fields: {
        Typ: "pocisk",
        Obrażenia: "d10+1/15 SPT [Moc Święta]",
        "Czas rzucania": "0,5 tury",
        Zasięg: "4+1/10 PER",
        Koszt: "3 Mocy Pomsty",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "vengeance",
            amount: 3,
          },
        ],
        range: {
          base: 4,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 10,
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
            entryIds: ["ability:pomsta:moc_pomsty"],
          },
        ],
      ],
    },
    {
      id: "ability:pomsta:piesc_sprawiedliwosci",
      kind: "ability",
      name: "Pięść Sprawiedliwości",
      page: 269,
      text: "Uderzasz we wroga mocą Sprawiedliwości. Może zostać [[ogłuszony|keyword:ogluszenie_x]] na 1 turę. Można użyć raz na 5 tur.",
      combat: {},
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "pocisk, [[ogłuszenie|keyword:ogluszenie_x]] (20)",
        "Czas rzucania": "0,5 tury",
        Zasięg: "4 +1/20 PER",
        Koszt: "6 Energii",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
        ],
        range: {
          base: 4,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
        cooldown: {
          every: 5,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:pomsta:psalm_zemsty",
      kind: "ability",
      name: "Psalm Zemsty",
      page: 269,
      text: "Kiedy otrzymujesz obrażenia z rąk wroga, możesz dać się ponieść emocjom i odzyskać trochę Energii.",
      combat: {
        pending: [
          {
            need: "trigger",
            note: "Po obrażeniach od wroga udany Psalm Zemsty przywraca 1d4+2 Energii.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie, reaktywne",
        "Wartość Energii": "1d4+2",
        "Czas rzucania": "darmowe",
        Koszt: "1 Punkt Przygotowania",
        Szansa: "91%",
      },
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:pomsta:wierzchowiec_krzyzowca",
      kind: "ability",
      name: "Wierzchowiec Krzyżowca",
      page: 269,
      text: "Przywołujesz Niebiańskiego Wierzchowca, którego możesz dosiadać. Możesz sam odwołać Wierzchowca – jest to pewna akcja darmowa. Przywołując Wierzchowca można wybrać, aby natychmiast dosiąść Wierzchowca bez wykonywania testu na [[jeździectwo|skill:jezdziectwo]]. Kiedy wierzchowiec zostanie zniszczony, nie można go przywołać do kolejnego wschodu Słońca. Wierzchowiec znika gdy Paladyn utraci przytomność, zaśnie lub zginie.",
      combat: {
        effect: {
          kind: "sustained",
          upkeep: {
            cost: [{ resource: "energy", amount: 1 }],
            at: "turnStart",
          },
          bonuses: [
            {
              kind: "reminder",
              note: "Możesz od razu dosiąść Wierzchowca bez testu. Odwołanie jest darmowe. Znika przy utracie przytomności, śnie lub śmierci.",
            },
          ],
        },
        pending: [
          {
            need: "summon",
            note: "Po zniszczeniu Wierzchowca ponowne przywołanie możliwe od kolejnego wschodu Słońca.",
          },
        ],
      },
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii + 1 Energii w początku kolejnych tur podtrzymania",
        Szansa: "UM + 10",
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
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:pomsta:kontratak",
      kind: "ability",
      name: "Kontratak",
      page: 270,
      text: "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      combat: {
        pending: [
          {
            need: "reaction",
            note: "Po udanej Paradzie opcjonalny darmowy atak podstawowy w parowany cel za 1 Kondycji z −15 do trafienia, bez reakcji celu i bez trafienia krytycznego.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:pomsta:orez_swiatlosci",
      kind: "ability",
      name: "Oręż Światłości",
      page: 270,
      text: "Przyzywasz uświęconą broń, która służy Ci za osłonę. Jeśli do początku kolejnej tury osłona ta nie zostanie zniszczona, przemienia się ona w rząd broni, która zostaje wystrzelona w tej turze. Powstają 4 bronie, które liczą się jako pociski. Pociski wystrzeliwane są w tym samym czasie, jednak cele dla każdego z nich mogą być wybierane niezależnie. Zdolności można użyć raz na godzinę.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: ["zdolność „Moc Pomsty”"],
      combat: {
        ways: [
          {
            id: "oslona",
            label: "Osłona Broni",
            mechanics: {
              cost: [
                { resource: "vengeance", amount: 3 },
                { resource: "energy", amount: 6 },
                { resource: "stamina", amount: 2 },
              ],
              castTime: { turns: 0.5 },
            },
          },
          {
            id: "ostrzal",
            label: "Ostrzał",
            mechanics: {
              cost: [],
              castTime: { turns: 0.5 },
              cooldown: null,
              range: {
                base: 4,
                scale: { characteristic: "PER", add: 1, per: 10 },
              },
            },
            bonuses: [
              {
                kind: "reminder",
                note: "Tylko jeśli Osłona przetrwała do początku kolejnej tury. Wykonaj 4 osobne rzuty na UM.",
              },
            ],
          },
        ],
        pending: [
          {
            need: "buff",
            note: "Osłona (1/10 SPT)d4 + 8 odblokowuje Ostrzał, jeśli przetrwa do początku kolejnej tury.",
          },
        ],
      },
      fields: {
        "Etap 1": "Osłona Broni",
        "Typ (Etap 1)": "wzmocnienie, osłona",
        "Osłona (Etap 1)": "(1/10 SPT)d4 + 8",
        "Czas rzucania (Etap 1)": "0,5 tury",
        "Koszt (Etap 1)": "3 Mocy Pomsty, 6 Energii, 2 Kondycji",
        "Szansa (Etap 1)": "pewne",
        "Etap 2": "Ostrzał",
        "Typ (Etap 2)": "pocisk",
        "Obrażenia (Etap 2)": "d8+1/20 SPT [za 1 pocisk] [Moc Święta]",
        "Czas rzucania (Etap 2)": "0,5 tury",
        "Zasięg (Etap 2)": "4+1/10 PER",
        "Koszt (Etap 2)": "brak",
        "Szansa (Etap 2)":
          "UM [4 rzuty – każdy osobny na trafienie dla poszczególnych pocisków]",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "vengeance",
            amount: 3,
          },
          {
            resource: "energy",
            amount: 6,
          },
          {
            resource: "stamina",
            amount: 2,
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
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:pomsta:moc_pomsty"],
          },
        ],
      ],
    },
    {
      id: "ability:pomsta:prawdziwy_krzyzowiec",
      kind: "ability",
      name: "Prawdziwy Krzyżowiec",
      page: 270,
      text: "Zdolność „Cios Krzyżowca” staje się pewną akcją darmową. Jeśli atak wzmocniony „Ciosem Krzyżowca” chybi lub zostanie sparowany/uniknięty/zablokowany, cios nie zużywa się, a przechodzi na kolejny atak. „Cios Krzyżowca” może utrzymać się tak maksymalnie przez 1 minutę.",
      combat: {
        pending: [
          {
            need: "modifiesOther",
            note: "Cios Krzyżowca staje się pewny. Po chybieniu, Paradzie, Uniku lub Bloku przechodzi na kolejny atak przez maksymalnie 1 minutę.",
          },
        ],
      },
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:pomsta:cios_krzyzowca",
          ops: [{ op: "setCastTime", castTime: { free: true } }],
        },
      ],
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:pomsta:uswiecony_gniew",
      kind: "ability",
      name: "Uświęcony Gniew",
      page: 270,
      text: "Kiedy jeden z twoich sprzymierzeńców traci przytomność, zyskujesz natychmiastowo (od razu po turze istoty, która pozbawiła go przytomności) dodatkową turę. Może się aktywować raz na godzinę za pojedynczego sojusznika.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Po utracie przytomności przez sojusznika otrzymujesz dodatkową turę po turze sprawcy. Raz na godzinę na każdego sojusznika.",
          },
        ],
      },
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
  ],
};

export default data;

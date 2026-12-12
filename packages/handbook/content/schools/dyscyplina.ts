import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:dyscyplina",
    kind: "abilitySchool",
    name: "Dyscyplina",
    page: 297,
    parentId: "class:kaplan",
    text: "",
    classId: "class:kaplan",
  },
  abilities: [
    {
      id: "ability:dyscyplina:blogoslawiona_gorliwosc",
      kind: "ability",
      name: "Błogosławiona Gorliwość",
      page: 297,
      text: "Skupiasz energię swojej wiary, by twoja następna zdolność, jaką użyjesz w tej turze miała czas rzucania skrócony o 0,5 tury, a jej zasięg użycia (o ile nie jest to zdolność typu „Uderzenie”) zostaje zwiększony o 3 j.",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 1 },
          consumedBy: { kind: "abilities" },
          noManualExit: true,
          bonuses: [
            {
              kind: "reminder",
              note: "Następna zdolność w tej turze: czas rzucania krótszy o 0,5 tury, zasięg +3 j. (poza zasięgiem Uderzeń).",
            },
          ],
        },
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "1 Energii + 1 Punkt Przygotowania",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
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
      id: "ability:dyscyplina:duchowe_przewodzenie",
      kind: "ability",
      name: "Duchowe Przewodzenie",
      page: 297,
      text: "Kiedy twój sojusznik wykonuje test na sukces umiejętności podstawowej, o której próbie podjęcia wiesz, możesz go dotknąć i pobłogosławić, zwiększając jego szansę na sukces o 10. Można użyć nie częściej niż raz na minutę.",
      activation: "aktywna",
      fields: {
        Zasięg: "dotyk",
      },
      circle: 1,
      requirements: ["CHA >= 30"],
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Pobłogosław sojusznika dotykiem: +10 do testu znanej ci próby umiejętności podstawowej. Najwyżej raz na minutę.",
          },
        ],
      },
      puCost: 0,
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        cooldown: {
          every: 1,
          unit: "minute",
        },
      },
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["CHA"],
            min: 30,
          },
        ],
      ],
    },
    {
      id: "ability:dyscyplina:krzyz_plomieni",
      kind: "ability",
      name: "Krzyż Płomieni",
      page: 297,
      text: "Zadaje obrażenia na planie Krzyża o wymiarach 3x3. Kapłan przywraca sobie 1d(liczba zranionych wrogów) punktów Energii.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Odzyskaj 1d(liczba zranionych wrogów) Energii.",
          },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]]",
        Obrażenia: "1d4+1/10 SPT [Moc Święta]",
        Zasięg: "8",
        Koszt: "3 Energii",
        "Czas rzucania": "1 tura",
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
          base: 8,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:dyscyplina:podstawy_korzystania_z_rozdzek_i_kosturow",
      kind: "ability",
      name: "Podstawy korzystania z różdżek i kosturów",
      page: 297,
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
      id: "ability:dyscyplina:pokuta",
      kind: "ability",
      name: "Pokuta",
      page: 297,
      text: "Kapłan skupia Siłę swojej Woli, zadając wrogowi obrażenia pociskiem Świętej Mocy. Możesz też użyć na sojuszniku, by przywrócić mu ilość Życia równą obrażeniom zdolności. Można użyć raz na 3 tury.",
      combat: {
        ways: [
          {
            id: "obrazenia",
            label: "Zrań wroga",
            mechanics: { cost: [{ resource: "energy", amount: 3 }] },
          },
          {
            id: "leczenie",
            label: "Ulecz sojusznika",
            mechanics: { cost: [{ resource: "energy", amount: 3 }] },
          },
        ],
      },
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[pocisk|keyword:pocisk]], grad (3)",
        Obrażenia: "1d6+1/20 SPT [Moc Święta]",
        Zasięg: "8",
        Koszt: "3 Energii",
        "Czas rzucania": "1 Tura",
        Szansa: "UM + 5",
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
        },
        castTime: {
          turns: 1,
        },
        cooldown: {
          every: 3,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:dyscyplina:samodyscyplina",
      kind: "ability",
      name: "Samodyscyplina",
      page: 297,
      text: "Zwiększa Odwagę o 10. Zdanie testu na odwagę przywraca 1d4 punkty Energii.",
      combat: {
        triggers: [
          {
            on: "manual",
            label: "Zdany test Odwagi",
            gain: [{ pool: { resource: "energy" }, amount: "1d4" }],
          },
        ],
      },
      activation: "pasywna",
      circle: 1,
      grants: [{ kind: "derivedStat", stat: "courage", amount: 10 }],
    },
    {
      id: "ability:dyscyplina:slowo_mocy_tarcza",
      kind: "ability",
      name: "Słowo Mocy: Tarcza",
      page: 297,
      text: "Obejmujesz sojusznika Boską opieką. Zapewniasz mu [[osłonę|keyword:oslona]], która pochłonie przychodzące obrażenia. Utrzymuje się przez 3 tury (licząc od kolejnej tury Kapłana, do końca ostatniej tury).",
      combat: {},
      activation: "aktywna",
      circle: 1,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[osłona|keyword:oslona]]",
        Wartość: "1d8+1+1/10 SPT",
        Zasięg: "10",
        Koszt: "3 Energii",
        "Czas rzucania": "1 Tura",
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
          base: 10,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:dyscyplina:znak_pokutnika",
      kind: "ability",
      name: "Znak Pokutnika",
      page: 297,
      text: "Objęcie sojusznika działaniem zdolności „Słowa Mocy: Tarcza”, „Słowa Mocy: Bariera” i „Świętego Słowa: Blask” zapewnia ładunek Znaku Pokutnika na celu, który utrzymuje się przez 2 tury (licząc od kolejnej tury Kapłana, do końca ostatniej tury). Kiedy zadajesz obrażenia wybranemu wrogowi przy pomocy „Pokuty”, przywracasz Życie wszystkim celom objętym „Znakiem Pokutnika” o wartość 2+1/20 SPT za każde uderzenie „Pokuty”.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Tarcza, Bariera i Blask oznaczają sojusznika na 2 tury od kolejnej tury Kapłana. Każde trafienie Pokutą leczy wszystkich oznaczonych o 2+1/20 SPT.",
          },
        ],
      },
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:dyscyplina:odnowienie",
      kind: "ability",
      name: "Odnowienie",
      page: 298,
      text: "Kiedy ty lub sojusznik objęty „Słowem Mocy: Tarcza” lub „Słowem Mocy: Bariera” rozpoczynacie turę, regenerujecie 1d4 punkty Życia.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Sojusznik z Tarczą lub Barierą odzyskuje 1d4 Życia na początku własnej tury.",
          },
        ],
        pending: [
          {
            need: "trigger",
            note: "Posiadacz z aktywnym Słowem Mocy: Tarcza lub Bariera odzyskuje 1d4 Życia na początku swojej tury.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:dyscyplina:schizma",
      kind: "ability",
      name: "Schizma",
      page: 298,
      text: "W ciągu swojej tury, możesz wykonać jeden typ akcji więcej niż 1 raz. Wykonanie akcji określonego typu zmniejsza szansę na sukces akcji określonego typu o 10 (kara nie dotyczy akcji darmowych tego typu) do początku kolejnej tury Kapłana. Przebywanie w odległości do 3 j. od sojusznika zmniejsza koszt Energii zdolności leczącej lub zapewniającej [[osłonę|keyword:oslona]] wyprowadzonej w niego o 1 (wartość kosztu nie może spaść poniżej 1 punktu Energii).",
      combat: {
        passive: [
          {
            kind: "cost",
            scope: { kind: "abilities" },
            resource: "energy",
            amount: -1,
            when: [
              {
                kind: "judged",
                note: "Leczenie lub Osłona dla sojusznika do 3 j., jeśli koszt wynosi co najmniej 2 Energii.",
              },
            ],
          },
          {
            kind: "reminder",
            note: "Możesz powtórzyć jeden typ akcji w turze; potem ten typ ma −10 do sukcesu do początku następnej tury (bez akcji darmowych).",
          },
        ],
      },
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:dyscyplina:slowo_mocy_bariera",
      kind: "ability",
      name: "Słowo Mocy: Bariera",
      page: 298,
      text: "Otaczasz sojuszników na obszarze tarczą mocy, które zapewnia im [[osłonę|keyword:oslona]]. Osłona utrzymuje się 3 tury (licząc od kolejnej tury każdego celu, do końca ostatniej tury).",
      combat: {},
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], obszarowe (5), [[osłona|keyword:oslona]]",
        Wartość: "1d6+1+1/20 SPT",
        Zasięg: "10",
        Koszt: "6 Energii",
        "Czas rzucania": "1 tura",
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
          base: 10,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:dyscyplina:slowo_mocy_hart",
      kind: "ability",
      name: "Słowo Mocy: Hart",
      page: 298,
      text: "Zwiększasz maksymalne Życie wszystkich sojuszników na obszarze o 2+1/20 SPT na okres 10 minut.",
      combat: {},
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "wzmocnienie, obszarowe (5)",
        Zasięg: "10",
        Koszt: "4 Energii",
        "Czas rzucania": "1 tura",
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
          base: 10,
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:dyscyplina:slowo_mocy_nagana",
      kind: "ability",
      name: "Słowo Mocy: Nagana",
      page: 298,
      text: "Wzmacniasz swoją kolejną „Pokutę” lub „Porażenie”. Zadadzą one dodatkowe obrażenia i przebiją cel, zadając obrażenia wrogowi znajdującemu się za nim. Można użyć raz na turę.",
      combat: {
        ways: [
          {
            id: "pokuta",
            label: "Wzmocnij Pokutę",
            mechanics: { cost: [{ resource: "energy", amount: 4 }] },
          },
          {
            id: "porazenie",
            label: "Wzmocnij Porażenie",
            mechanics: { cost: [{ resource: "energy", amount: 2 }] },
          },
        ],
        effect: {
          kind: "buff",
          bonuses: [
            {
              kind: "damage",
              scope: {
                kind: "ability",
                abilityId: "ability:dyscyplina:pokuta",
              },
              amount: "1+1/20 SPT",
              when: [{ kind: "judged", note: "Wybrano wzmocnienie Pokuty." }],
            },
            {
              kind: "damage",
              scope: {
                kind: "ability",
                abilityId: "ability:swiatlo_kaplana:porazenie",
              },
              amount: "1+1/20 SPT",
              when: [
                { kind: "judged", note: "Wybrano wzmocnienie Porażenia." },
              ],
            },
            {
              kind: "reminder",
              note: "Wybrana zdolność przebija cel i zadaje obrażenia wrogowi za nim.",
            },
          ],
        },
        pending: [
          {
            need: "buff",
            note: "Wzmocnienie i zużycie efektu przypisane do następnej zdolności wybranej przy użyciu: Pokuty albo Porażenia.",
          },
        ],
      },
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "wzmocnienie, przeszycie (1)",
        "Obrażenia dodatkowe": "1+1/20 SPT",
        "Czas rzucania": "darmowe",
        Koszt: "4 Energii (Pokuta) / 2 Energii (Porażenie)",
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
          free: true,
        },
        cooldown: {
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:dyscyplina:umocnienie",
      kind: "ability",
      name: "Umocnienie",
      page: 298,
      text: "Jeśli wszystkie 3 pociski „Pokuty” trafią w cel, otrzyma on dodatkowo 1d6 obrażeń [[prawdziwych|keyword:prawdziwe]], a wszystkie cele objęte „Znakiem Pokutnika” otrzymają dodatkowo 2 punkty Energii.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Jeżeli wszystkie 3 pociski Pokuty trafią cel, otrzyma on 1d6 prawdziwych obrażeń, a cele ze Znakiem Pokutnika odzyskają 2 Energii.",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:dyscyplina:wieksza_pokuta",
      kind: "ability",
      name: "Większa Pokuta",
      page: 298,
      text: "Obrażenia zdolności „Pokuta” rosną do 1d8+1/20 SPT.\n\n### Awanse (6)\n\nObrażenie zdolności „Pokuta” rosną do 1d10+1/20 SPT.",
      combat: {
        passive: [
          {
            kind: "abilityNote",
            abilityIds: ["ability:dyscyplina:pokuta"],
            note: "obrażenia rosną do 1d8+1/20 SPT, od Awansów (6) do 1d10+1/20 SPT",
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 0,
    },
    {
      id: "ability:dyscyplina:zarzut",
      kind: "ability",
      name: "Zarzut",
      page: 298,
      text: "Zadajesz wrogowi dotkliwe obrażenia i zmniejszasz Jego szanse na sukces wszystkich akcji w kolejnej turze o 15. Można użyć raz na 4 tury.",
      combat: {},
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[klątwa|keyword:klatwa_x]] (1)",
        Obrażenia: "1d10+1/10 CHA [Moc Święta]",
        Zasięg: "8",
        Koszt: "4 Energii",
        "Czas rzucania": "1 tura",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 8,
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
      id: "ability:dyscyplina:kontrola_nad_soba",
      kind: "ability",
      name: "Kontrola nad sobą",
      page: 299,
      text: "Gdy zniszczona zostanie [[osłona|keyword:oslona]] zapewniona przez „Słowo Mocy: Tarcza” lub „Słowo Mocy: Bariera”, Kapłan odzyskuje ładunek „Kontroli” (maksymalnie 5). Kiedy Kapłan posiądzie 5 ładunków „Kontroli”, będzie mógł je zużyć, by przerzucić swój dowolny rzut.",
      combat: {
        counters: [{ id: "kontrola", name: "Kontrola", max: 5 }],
        triggers: [
          {
            on: "manual",
            label: "Zniszczona Osłona Tarczy lub Bariery",
            gain: [{ pool: { counter: "kontrola" }, amount: 1 }],
          },
          {
            on: "manual",
            label: "Przerzut za 5 Kontroli",
            when: [
              { kind: "poolAtLeast", pool: { counter: "kontrola" }, amount: 5 },
            ],
            gain: [{ pool: { counter: "kontrola" }, amount: -5 }],
          },
        ],
      },
      activation: "pasywna",
      circle: 3,
      puCost: 1,
    },
    {
      id: "ability:dyscyplina:sila_ducha",
      kind: "ability",
      name: "Siła Ducha",
      page: 299,
      text: "Zbierasz wokół sojusznika (lub siebie) moc magiczną, która na początku jego najbliższej tury uwolni się i odepchnie wszystkie pobliskie istoty [duże lub mniejsze] o 1d4+1/20 SPT jednostek od celu zdolności. Można użyć raz na 4 tury. Efekt tej zdolności nie generuje wobec odrzuconych celów ataków okazji.",
      combat: {
        effect: {
          kind: "buff",
          target: "any",
          noManualExit: true,
          triggers: [
            {
              on: "turnStart",
              endsEffect: true,
            },
          ],
          bonuses: [
            {
              kind: "reminder",
              note: "Na początku najbliższej tury celu odsuń sąsiednie istoty duże lub mniejsze o 1d4+1/20 SPT j., bez ataków okazji.",
            },
          ],
        },
      },
      activation: "aktywna",
      circle: 3,
      puCost: 1,
      fields: {
        Typ: "wzmocnienie",
        Zasięg: "10",
        Koszt: "3 Energii",
        "Czas rzucania": "0,5 tury",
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
          base: 10,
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
      id: "ability:dyscyplina:slowo_mocy_zapal",
      kind: "ability",
      name: "Słowo Mocy: Zapał",
      page: 299,
      text: "Przepełniasz cel uświęconą motywacją, a jego ruchy zostają przyspieszone. Cel zyskuje na czas działania zdolności dodatkowe 0,5 tury na turę.",
      combat: {
        effect: {
          kind: "buff",
          target: "any",
          duration: {
            turns: 3,
          },
          noManualExit: true,
          bonuses: [],
        },
        pending: [
          {
            need: "buff",
            note: "Cel zyskuje dodatkowe 0,5 tury na turę przez 3 tury.",
          },
        ],
      },
      activation: "aktywna",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "wzmocnienie",
        Zasięg: "6",
        Koszt: "6 Energii",
        "Czas rzucania": "1 tura",
        "Czas działania": "3 tury",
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
          base: 6,
        },
        castTime: {
          turns: 1,
        },
      },
    },
  ],
};

export default data;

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
      puCost: 0,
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
      activation: "pasywna",
      circle: 1,
      grants: [
        {
          kind: "skillChance",
          skillId: "skill:parada",
          amount: 5,
          when: { gear: "staff" },
        },
        {
          kind: "skillChance",
          skillId: "skill:unik",
          amount: 5,
          when: { gear: "staff" },
        },
      ],
    },
    {
      id: "ability:dyscyplina:pokuta",
      kind: "ability",
      name: "Pokuta",
      page: 297,
      text: "Kapłan skupia Siłę swojej Woli, zadając wrogowi obrażenia pociskiem Świętej Mocy. Możesz też użyć na sojuszniku, by przywrócić mu ilość Życia równą obrażeniom zdolności. Można użyć raz na 3 tury.",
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
      text: "Objęcie sojusznika działaniem zdolności „Słowa Mocy: Tarcza”, „Słowa Mocy: Bariera” i „Świętego Słowa: Blask” zapewnia ładunek Znaku Pokutnika na celu, który utrzymuje się przez 2 tury (licząc od kolejnej tury Kapłana, do końca ostatniej tury).\n\nKiedy zadajesz obrażenia wybranemu wrogowi przy pomocy „Pokuty”, przywracasz Życie wszystkim celom objętym „Znakiem Pokutnika” o wartość 2+1/20 SPT za każde uderzenie „Pokuty”.",
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:dyscyplina:odnowienie",
      kind: "ability",
      name: "Odnowienie",
      page: 298,
      text: "Kiedy ty lub sojusznik objęty „Słowem Mocy: Tarcza” lub „Słowem Mocy: Bariera” rozpoczynacie turę, regenerujecie 1d4 punkty Życia.",
      activation: "pasywna",
      circle: 3,
      puCost: 2,
    },
    {
      id: "ability:dyscyplina:schizma",
      kind: "ability",
      name: "Schizma",
      page: 298,
      text: "W ciągu swojej tury, możesz wykonać jeden typ akcji więcej niż 1 raz. Wykonanie akcji określonego typu zmniejsza szansę na sukces akcji określonego typu o 10 (kara nie dotyczy akcji darmowych tego typu) do początku kolejnej tury Kapłana.\n\nPrzebywanie w odległości do 3 j. od sojusznika zmniejsza koszt Energii zdolności leczącej lub zapewniającej [[osłonę|keyword:oslona]] wyprowadzonej w niego o 1 (wartość kosztu nie może spaść poniżej 1 punktu Energii).",
      activation: "pasywna",
      circle: 2,
    },
    {
      id: "ability:dyscyplina:slowo_mocy_bariera",
      kind: "ability",
      name: "Słowo Mocy: Bariera",
      page: 298,
      text: "Otaczasz sojuszników na obszarze tarczą mocy, które zapewnia im [[osłonę|keyword:oslona]]. Osłona utrzymuje się 3 tury (licząc od kolejnej tury każdego celu, do końca ostatniej tury).",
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
      activation: "aktywna",
      circle: 2,
      fields: {
        Typ: "wzmocnienie, przeszycie (1)",
        "Obrażenia dodatkowe": "1+1/20 SPT",
        "Czas rzucania": "darmowe",
        Koszt: "4 Energii (Pokuta) / 2 Energii (Porażenie)",
        Szansa: "UM + 10",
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
      activation: "pasywna",
      circle: 3,
      puCost: 0,
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:dyscyplina:pokuta",
          ops: [{ op: "setValue", value: "damage", formula: "1d8+1/20 SPT" }],
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:dyscyplina:pokuta",
          ops: [{ op: "setValue", value: "damage", formula: "1d10+1/20 SPT" }],
          when: { advances: 6 },
        },
      ],
    },
    {
      id: "ability:dyscyplina:zarzut",
      kind: "ability",
      name: "Zarzut",
      page: 298,
      text: "Zadajesz wrogowi dotkliwe obrażenia i zmniejszasz Jego szanse na sukces wszystkich akcji w kolejnej turze o 15. Można użyć raz na 4 tury.",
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

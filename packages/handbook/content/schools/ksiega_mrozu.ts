import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_mrozu",
    kind: "abilitySchool",
    name: "Księga Mrozu",
    page: 376,
    text: "",
    classId: "class:mag",
  },
  abilities: [
    {
      id: "ability:ksiega_mrozu:lodowy_pocisk",
      kind: "ability",
      name: "Lodowy Pocisk",
      page: 376,
      text: "Pocisk chłodu, który przy trafieniu zadaje obrażenia i [[spowalnia|keyword:spowolnienie_x_y]] cel.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "pocisk, spowolnienie (1,2)",
        Obrażenia: "1d8+1/10 INT [Lód]",
        "Czas rzucania": "1 tura",
        Koszt: "1 Energii",
        Zasięg: "7+1/20 INT",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 7,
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
      id: "ability:ksiega_mrozu:zamarzniecie",
      kind: "ability",
      name: "Zamarznięcie",
      page: 376,
      text: "Mag używając swojej mocy sprawia, że woda na danym obszarze zamarza. Maksymalnie może zamrozić 1/5 obszar do 1/5 INT j.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, obszarowe (do 1/5 INT)",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Zasięg: "10+1/20 INT",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 10,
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
      id: "ability:ksiega_mrozu:lodowe_sople",
      kind: "ability",
      name: "Lodowe Sople",
      page: 376,
      text: "Za każdym razem, gdy uda Ci się rzucić zaklęcie Księgi Mrozu, zyskujesz 1 ładunek „Lodowych Sopli” (do maksymalnie pięciu sopli, znikające po minucie poza walką).\n\nKiedy zbierzesz pięć ładunków, możesz aktywować Lodowe Sople, jako darmową akcję, by wystrzelić w wybranego wroga wszystkie 5 sopli. Wystrzelenie lodowych sopli nie generuje dodatkowego ładunku lodowych sopli.",
      circle: 1,
      activation: "pasywna/aktywna",
      fields: {
        Typ: "pocisk, grad (5)",
        Obrażenia: "1d4+1/10 INT [Lód]",
        "Czas rzucania": "darmowa",
        Koszt: "brak",
        Zasięg: "7+1/20 INT",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [],
        range: {
          base: 7,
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
      id: "ability:ksiega_mrozu:nova_mrozu",
      kind: "ability",
      name: "Nova Mrozu",
      page: 376,
      text: "Uwalniasz [[rozbłysk|keyword:rozblysk]] mroźnej Energii, który powoduje [[spętanie|keyword:spetanie]] wszystkich istot znajdujących się na obszarze 3 j. wokół Maga. Otrzymanie obrażeń przez spętany cel przerywa efekt. Przez następną turę (po ukończeniu efektu spętania) cel jest dodatkowo [[spowolniony|keyword:spowolnienie_x_y]].",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, spętanie (1), spowolnienie (1,2)",
        "Zasięg efektu": "3 j.",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Szansa: "UM + 20",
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
      id: "ability:ksiega_mrozu:rozbicie_zamrozenia",
      kind: "ability",
      name: "Rozbicie Zamrożenia",
      page: 376,
      text: "Pochłania efekty [[spowolnienia|keyword:spowolnienie_x_y]] nałożone na wrogów przez moc Maga i zadaje im [[prawdziwe|keyword:prawdziwe]] obrażenia. Można użyć maksymalnie raz na turę.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, prawdziwe",
        Obrażenia: "1d4+1/20 INT [Lód]",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii",
        Zasięg: "10+1/20 INT",
        Szansa: "UM + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 20,
          },
        },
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
      id: "ability:ksiega_mrozu:podmuch_zimna",
      kind: "ability",
      name: "Podmuch Zimna",
      page: 376,
      text: "Zadajesz obrażenia wszystkim celom w stożku i spowalniasz ich.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, stożek, spowolnienie (2,1)",
        Obrażenia: "1d8+1/10 INT [Lód]",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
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
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:ksiega_mrozu:wzmocnione_spowolnienie",
      kind: "ability",
      name: "Wzmocnione spowolnienie",
      page: 377,
      text: "Wszystkie efekty [[spowolnienia|keyword:spowolnienie_x_y]], jakie nakładasz, trwają o 1 turę dłużej.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_mrozu:zamiec",
      kind: "ability",
      name: "Zamieć",
      page: 377,
      text: "Mag przywołuje z niebios lodowe kolce, które spadają na wrogów. Dodatkowo towarzyszy im mroźny wiatr, który [[spowalnia|keyword:spowolnienie_x_y]] wrogów. Efekt samoistnie podtrzymuje się w kolejnej turze.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "pocisk, obszarowe (4), spowolnienie (2,1), efekt powtórny (1)",
        Obrażenia: "1d4+1/10 INT [Lód]",
        "Czas rzucania": "1 tura",
        Koszt: "5 Energii",
        Zasięg: "7+1/20 INT",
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
          base: 7,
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
      id: "ability:ksiega_mrozu:lodowa_lanca",
      kind: "ability",
      name: "Lodowa Lanca",
      page: 377,
      text: "Tworzysz i wystrzeliwujesz lancę, która zadaje obrażenia wrogowi i celowi za nim. Efekt [[przeszycia|keyword:przeszycie_x]] jest niwelowany, jeśli pierwszy cel zablokuje Lancę blokiem. Mag może jej używać również jako broni do walki wręcz (dwuręczna).",
      circle: 2,
      activation: "aktywna",
      fields: {
        Obrażenia: "1d12+1/10 INT [Lód]",
        Typ: "pocisk, przeszycie (1)",
        "Czas rzucania": "1 tura",
        Koszt: "3 Energii",
        Zasięg: "12+1/20 INT",
        Szansa: "UM",
        "Obrażenia broni wręcz":
          "1d6+1/10 INT+1/10 STR; +1/10 INT do reakcji „Parady”",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 12,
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
      id: "ability:ksiega_mrozu:lodowa_tarcza",
      kind: "ability",
      name: "Lodowa Tarcza",
      page: 377,
      text: "Mag otacza się lodową powłoką. Zapewnia ona dodatkowy pancerz, jak i [[spowalnia|keyword:spowolnienie_x_y]] każdego kto zaatakuje go w zwarciu (trafienie).",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "stan, reaktywne, spowolnienie (2,2)",
        Pancerz: "+1",
        "Czas rzucania": "1 tura",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
      },
      grants: [
        {
          kind: "armor",
          amount: 1,
          when: { activeStance: "ability:ksiega_mrozu:lodowa_tarcza" },
        },
      ],
    },
    {
      id: "ability:ksiega_mrozu:zlodowacenie",
      kind: "ability",
      name: "Zlodowacenie",
      page: 377,
      text: "Istoty [[spowolnione|keyword:spowolnienie_x_y]] [X,Y] przez twoje zdolności z Księgi Mrozu mają szansę na unik zmniejszoną o pięciokrotność wartości X (X x 5).",
      circle: 3,
      activation: "pasywna",
      puCost: 0,
    },
    {
      id: "ability:ksiega_mrozu:pierscien_lodu",
      kind: "ability",
      name: "Pierścień Lodu",
      page: 377,
      text: "Tworzysz na ziemi magiczny krąg przepełniony magią lodu. Zadaje dotkliwe obrażenia oraz powoduje [[spętanie|keyword:spetanie]] istot stojących na jego obrzeżach, jednak nie w środku.\n\nCele zajmujące więcej niż 1 pole otrzymują dodatkowo 50% obrażeń za każde nadliczbowe pole kręgu, które zajmują. Pojedyncza istota może otrzymać maksymalnie 200% obrażeń.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "natychmiastowe, pierścień (3), spętanie, spowolnienie (2,1)",
        Obrażenia: "1d10+4+1/10 INT [Lód]",
        "Czas rzucania": "1 tura",
        Koszt: "9 Energii",
        Zasięg: "10+1/10 INT",
        Szansa: "UM – 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 9,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "INT",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_mrozu:lodowa_kula",
      kind: "ability",
      name: "Lodowa Kula",
      page: 377,
      text: "Tworzysz na niezajętej pozycji w zasięgu Lodową Kulę. Utrzymuje się ona 3 tury, jest rozmiaru małego.\n\nNa końcu każdej tury zadaje 1 punkt obrażeń na obszarze rozbłysku wokół siebie. Generuje Magowi 1 ładunek „Lodowych Sopli” za każdy zraniony cel.\n\nKula może się przemieszczać [począwszy od kolejnej tury od przywołania] o 3 j. na turę – nie przenika ona przez przeszkody czy istoty. Można użyć raz na 10 tur.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "przywołanie, natychmiastowe, prawdziwe",
        "Czas rzucania": "darmowe",
        "Czas działania": "3 tury",
        Koszt: "5 Energii",
        Zasięg: "10+1/10 PER",
        Szansa: "UM +10",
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
          scale: {
            characteristic: "PER",
            add: 1,
            per: 10,
          },
        },
        castTime: {
          free: true,
        },
        cooldown: {
          every: 10,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:ksiega_mrozu:lodowy_blok",
      kind: "ability",
      name: "Lodowy Blok",
      page: 378,
      text: "Kiedy jesteś atakowany, zamiast wykonywać Unik lub Paradę, możesz zamknąć się w lodzie, co zapewnia potężną osłonę. Istota pozostaje zamrożona (przez co nie może wykonywać większości akcji) do momentu zniszczenia osłony lub do momentu rozmrożenia się, co zajmuje 0,5 tury i liczy się jako pewna akcja „Inne”. W czasie zamrożenia, zdolności typu „stan” nie działają, jednak nie zostają przerwane. Zdolności można użyć również jako akcji o czasie rzucania 0,5 tury.\n\nEfekt może być użyty dopiero po 3 turach od wyjścia ze stanu zamrożenia, by nie doprowadzić do hipotermii – jeśli używany jest częściej, użycie powoduje otrzymanie przez Maga 3d6+6 [[prawdziwych|keyword:prawdziwe]] obrażeń.\n\nBędąc zamrożonym istota widzi i słyszy otaczający świat w ograniczonym stopniu – kara -30 do testów na „Spostrzegawczość”. Istota pozostająca zamrożona przez dłuższy czas zaczyna cierpieć na efekty hipotermii (o ile jest istotą żywą) – efekty zależne od czasu:\n\n- Dłużej niż minuta – po rozmrożeniu postać zyskuje karę -10 na sukces wszystkich akcji na godzinę.\n- Dłużej niż godzina – do końca dnia zmniejsza wartość Maksymalnego Życia istoty o 25%. Postać zyskuje do końca dnia karę -10 na sukces wszystkich akcji.\n- Dłużej niż 6 godzin – metabolizm postaci zaczyna spowalniać: kara do „Spostrzegawczości” rośnie do -45. Może podejmować próbę wyjścia z „Zamrożenia jedynie raz na godzinę”, jednak by akcja powiodła się Mag musi zdać test na „Wytrzymałość” (każda kolejna próba nakłada karę -10 do sukcesu, jednak szansa nie może być mniejsza niż 10%). Po wyjściu z zamrożenia efekty jak przy wyjściu po godzinie.\n- Dłużej niż dzień – postać wchodzi w stan zbliżony do hibernacji. Nie może sama próbować wyjść z efektu zamrożenia. Nieodpowiednie wydobycie istoty z efektu może zakończyć się dotkliwym urazem lub nawet jej śmiercią. Efekty po wyjściu zależne od czasu i okoliczności – oceniane przez Mistrza Gry.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "reakcja / wzmocnienie, osłona Osłona: 15+INT",
        Koszt: "3 Energii",
        Szansa: "UM",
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
      id: "ability:ksiega_mrozu:zywiolak_mrozu",
      kind: "ability",
      name: "Żywiołak Mrozu",
      page: 378,
      text: "Mistrz magii chłodu przywołuje potężnego Żywiołaka, który od teraz walczyć będzie u Jego boku przez ograniczony czas. Żywiołak ma dostęp do zdolności „Lodowy pocisk”. Można kontrolować maksymalnie 1 Żywiołaka.\n\nJeśli nie kontrolujesz w danej chwili Żywiołaka, trafienie wroga „Lodowym soplem” zmniejsza koszt następnego użycia Żywiołaka Mrozu o 1 Energii. Kiedy „Kula Lodu” lub [[atak podstawowy|keyword:atak_podstawowy]] Żywiołaka zadają wrogowi obrażenia, generuje Magowi 1 ładunek „Lodowych Sopli”.",
      summons: [
        {
          text: "potężnego Żywiołaka",
          creatures: ["creature:zywiolak_mrozu_przywolany"],
        },
      ],
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "1 tura",
        Koszt: "10 Energii",
        Zasięg: "3+1/20 INT",
        Szansa: "UM – 10",
        "Czas przywołania": "10 minut",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 10,
          },
        ],
        range: {
          base: 3,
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
      id: "ability:ksiega_mrozu:lodowe_wlocznie",
      kind: "ability",
      name: "Lodowe Włócznie",
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:ksiega_mrozu:lodowe_sople",
          ops: [{ op: "setValue", value: "damage", formula: "1d6+1/10 INT" }],
          when: { advances: 5 },
        },
      ],
      page: 378,
      text: "Jeśli wróg zostanie trafiony przez przynajmniej 3 pociski wystrzelone przez „Lodowe Sople” w przeciągu jednej tury, generujesz automatycznie 2 ładunki „Lodowych Sopli”, a w kolejnej turze twoje zdolności zadadzą obrażenia zwiększone o 1/20 INT.\n\n### Awanse (5)\n\npodnosi wartość obrażeń „Lodowych Sopli” do 1d6+1/10 INT (zamiast 1d4+1/10 INT).",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:ksiega_mrozu:lodowe_pociski",
      puDiscount: {
        boughtId: "ability:ksiega_mocy_tajemnych:tajemne_pociski",
        amount: 1,
      },
      kind: "ability",
      name: "Lodowe pociski",
      page: 378,
      text: "Mag wystrzeliwuje w cel trzy magiczne pociski. Jeśli przynajmniej 2 pociski sięgnęły celu [rzut na obrażenia został wykonany], przywraca 2 punkt Energii. Jeśli wszystkie 3 trafiły w cel [wykonano rzut na obrażenia], generujesz dodatkowo 1 ładunek „Lodowych Sopli”.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      requirements: [
        "jeśli wykupiono „Tajemne pociski (aktywna)”, koszt wykupienia zdolności jest obniżony o 1 PU",
      ],
      fields: {
        Typ: "pocisk, grad (3), spowolnienie (1,1)",
        Obrażenia: "1d8-1+1/20 INT [Lód]",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii",
        Zasięg: "10+1/20 INT",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 10,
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
      requirementRules: [null],
    },
  ],
};

export default data;

import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:dzikosc",
    kind: "abilitySchool",
    name: "Dzikość",
    page: 321,
    parentId: "class:druid",
    text: "",
    classId: "class:druid",
  },
  abilities: [
    {
      id: "ability:dzikosc:forma_kota",
      kind: "ability",
      name: "Forma Kota",
      grants: [
        {
          kind: "movement",
          movement: 0,
          charge: 0,
          run: 1,
          when: { active: "ability:dzikosc:forma_kota" },
        },
      ],
      page: 321,
      text: "Przemienia Druida w postać drapieżnego Kota, który jest niezwykle niebezpieczny. Powrót do postaci bazowej zabiera 0,5 tury.\n\nMożna wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[transformacja|keyword:transformacja]]",
        "Czas rzucania": "1 tura",
        Koszt: "brak",
        Szansa: "pewne",
        Życie: "forma bazowa",
        Obrażenia: "1d10+1/15 AGY [fizyczne]",
        "Zasięg ruchów": "+0/+0/+1",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:dzikosc:forma_niedzwiedzia",
      kind: "ability",
      name: "Forma Niedźwiedzia",
      grants: [
        {
          kind: "armor",
          amount: 2,
          when: { active: "ability:dzikosc:forma_niedzwiedzia" },
        },
        {
          kind: "resourceMax",
          resource: "health",
          amount: 2,
          when: { active: "ability:dzikosc:forma_niedzwiedzia" },
        },
        {
          kind: "movement",
          movement: -1,
          charge: 1,
          run: 1,
          when: { active: "ability:dzikosc:forma_niedzwiedzia" },
        },
      ],
      page: 321,
      text: "Przemienia Druida w postać potężnego Niedźwiedzia, który jest niezwykle wytrzymały. Powrót do postaci bazowej zabiera 0,5 tury.\n\nMożna wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[transformacja|keyword:transformacja]]",
        "Czas rzucania": "1 tura",
        Koszt: "brak",
        Szansa: "pewne",
        Życie: "forma bazowa + 2",
        "Dodatkowy pancerz": "+2",
        Obrażenia: "1d6+1/15 STR [fizyczne]",
        "Zasięg ruchów": "-1/+1/+1",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:dzikosc:forma_wrony",
      kind: "ability",
      name: "Forma Wrony",
      grants: [
        {
          kind: "movement",
          movement: -1,
          charge: 0,
          run: 0,
          when: { active: "ability:dzikosc:forma_wrony", situation: "land" },
        },
        {
          kind: "movement",
          movement: 0,
          charge: 0,
          run: 1,
          when: { situation: "air", active: "ability:dzikosc:forma_wrony" },
        },
      ],
      page: 321,
      text: "Przemienia Druida w postać skrzydlatej wrony, który jest w stanie latać. Zasięg lotu na turę jest równy zasięgowi Biegu+1. Za każdą turę zakończoną w locie Druid zużywa 1 punkt Kondycji. Powrót do postaci bazowej zabiera 0,5 tury.\n\nNie można wykonywać zdolności i rozmawiać. Można używać umiejętności nie wymagających mowy. Nie można używać broni ani innych przedmiotów z ekwipunku. Rozmiar Wrony to 1/2 rozmiaru pierwotnego Druida. Można przenosić przedmioty o masie do 1+1/20 STR jednostek.\n\n### Awanse (3)\n\nPostać przywykła do lotów na większe odległości. W sytuacjach poza walką, koszt Kondycji utrzymania się w locie spada do 1 na minutę.\n\n### Awanse (6)\n\nW sytuacjach poza walką koszt Kondycji utrzymania się w locie spada do 1 na godzinę.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[transformacja|keyword:transformacja]]",
        "Czas rzucania": "1 tura",
        Koszt: "brak",
        Szansa: "pewne",
        Życie: "forma bazowa",
        Obrażenia: "1d4+1/20 AGY",
        "Zasięg ruchów": "-/-/+1 (w powietrzu) / -1/-/- (na lądzie)",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:dzikosc:wejscie_w_cienie",
      kind: "ability",
      name: "Wejście w cienie",
      grants: [
        {
          kind: "skillChance",
          skillId: "skill:ukrycie",
          amount: 10,
          when: { active: "ability:dzikosc:forma_kota" },
        },
      ],
      page: 321,
      text: "Będąc w formie Kota zwiększa szansę na sukces akcji „Ukrycie” o 10. Pierwszy atak podstawowy po wyjściu z ukrycia zadaje dodatkowo 2 obrażenia.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:dzikosc:mowca_zwierzat",
      kind: "ability",
      name: "Mówca zwierząt",
      page: 322,
      text: "Bliskie obcowanie ze zwierzętami pozwala Ci nie tylko przybrać ich formę, ale też zrozumieć ich języki. Możesz użyć na sobie mocy natury, by przez wybrany przez Ciebie okres czasu rozumieć mowę napotkanych zwierząt kręgowych.\n\nW tym okresie nie posiadasz jednak bazowej regeneracji Energii. Zwierzęta będą udzielać Ci informacji według swojej własnej inteligencji, wiedzy, jak również okoliczności, lecz ich wstępne nastawienie będzie w większości przypadków pozytywne.",
      circle: 1,
      activation: "aktywna",
      puCost: 0,
      requirements: [
        "nie można wykupić, jeśli wykupiono „Astrologia” i „Zielone usta”",
        "wykupione przynajmniej 2 różne zwierzęce formy",
      ],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: [
              "ability:rownowaga:astrologia",
              "ability:odnowienie:zielone_usta",
            ],
          },
        ],
        null,
      ],
    },
    {
      id: "ability:dzikosc:forma_jelenia",
      kind: "ability",
      name: "Forma Jelenia",
      grants: [
        {
          kind: "movement",
          movement: 5,
          charge: 8,
          run: 13,
          fixed: true,
          when: { active: "ability:dzikosc:forma_jelenia" },
        },
      ],
      page: 322,
      images: [
        {
          src: "/wiki/images/ability/dzikosc_forma_jelenia.avif",
          page: 322,
          width: 488,
          height: 488,
        },
      ],
      text: "Przemieniasz się w szybkiego Jelenia, który sprawnie przemieszcza się po polu walki, a jeszcze skuteczniej w czasie długich podróży. Powrót do postaci bazowej zabiera 0,5 tury.\n\nNie można używać zdolności. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.\n\nForma Jelenia (Podróżna):\n- Udźwig jeźdźca – </= średni\n- Zasięg Ruchów – 5/8/13\n- Udźwig sprzętu – +4 j.\n\nInne efekty:\n- „Potężna Szarża” (pasywna) – bonus obrażeń od [[Szarży|keyword:ruch]] wynosi 1d4+1/10 AGY (zamiast standardowego modyfikatora obrażeń)\n- „Stały rozmiar” (pasywna) – istota liczy się jako duża (niezależnie od pierwotnego rozmiaru Druida).\n- „Forma podróżna” (pasywna) – jeśli zasięgi ruchów postaci są równe lub większe zasięgom ruchów tej transformacji, podczas przemiany postać zyskuje zamiast ich bonus do zasięgów ruchu o wartości +1/+2/+4.\n\nWszystkie juki i przedmioty znajdujące się na udźwigu Druida w tej formie spadają na ziemię, kiedy ten wychodzi z tej formy. Jeśli Druid wychodzi z tej formy, kiedy inna istota dosiada go, istota dosiadająca musi wykonać test na Akrobatykę – jeśli nie zda zostaje powalony na ziemię i otrzymuje 1d4 obrażeń [[prawdziwych|keyword:prawdziwe]].",
      circle: 1,
      activation: "aktywna",
      puCost: 0,
      requirements: ["umiejętność podstawowa „Jeździectwo (1)”, STA >= 30"],
      fields: {
        Typ: "[[transformacja|keyword:transformacja]]",
        "Czas rzucania": "1 tura",
        Koszt: "brak",
        Szansa: "pewne",
        Obrażenia: "1d6+1/20 STA [fizyczne]",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:jezdziectwo",
            rank: 1,
          },
          {
            kind: "stat",
            stats: ["STA"],
            min: 30,
          },
        ],
      ],
    },
    {
      id: "ability:dzikosc:dzikosc",
      kind: "ability",
      name: "Dzikość",
      page: 322,
      text: "Zadaje obrażenia magiczne równe atakowi podstawowemu w obecnej formie. Użycie wymaga przebywania w Formie Kota lub Formie Niedźwiedzia.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pocisk|keyword:pocisk]]",
        Obrażenia: "równe atakowi podstawowemu [natura]",
        Koszt: "3 Energii",
        "Czas rzucania": "0,5 tury",
        Zasięg: "3",
        Szansa: "WS + MBB",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        range: {
          base: 3,
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:dzikosc:pazur",
      kind: "ability",
      name: "Pazur",
      grants: [
        {
          kind: "armor",
          amount: 1,
          per: { of: "STA", every: 20 },
          when: { active: "ability:dzikosc:pazur" },
        },
      ],
      page: 322,
      text: "Zwiększasz wartość [[Pancerza|keyword:pancerz]] oraz wzmacniasz kolejny atak podstawowy do końca swojej kolejnej tury. Zdolności można użyć tylko podczas przebywania w jednej ze Zwierzęcych Form.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]], wzmocnienie ataku",
        "Dodatkowe obrażenia": "1+1/20 AGY [fizyczne]",
        "Dodatkowy pancerz": "1+1/20 STA",
        Koszt: "2 Energii",
        "Czas rzucania": "0,5 tury",
        Szansa: "WS + MBB + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:dzikosc:forma_morsa",
      kind: "ability",
      name: "Forma Morsa",
      grants: [
        {
          kind: "armor",
          amount: 1,
          when: { active: "ability:dzikosc:forma_morsa" },
        },
        {
          kind: "movement",
          movement: -1,
          charge: -2,
          run: -3,
          when: { active: "ability:dzikosc:forma_morsa", situation: "land" },
        },
        {
          kind: "movement",
          movement: 2,
          charge: 3,
          run: 5,
          when: { situation: "water", active: "ability:dzikosc:forma_morsa" },
        },
      ],
      page: 323,
      text: "Przemienia Druida w postać grubego morsa, który jest w stanie zwinnie poruszać się pod wodą, jak również wstrzymać oddech na godzinę. Powrót do postaci bazowej zabiera 1 turę.\n\nNie można wykonywać zdolności. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[transformacja|keyword:transformacja]]",
        "Czas rzucania": "1 tura",
        Koszt: "brak",
        Szansa: "pewne",
        Życie: "forma bazowa",
        "Dodatkowy pancerz": "+1",
        Obrażenia: "brak",
        "Zasięg ruchów": "+2/+3/+5 (w wodzie) / -1/-2/-3 (na lądzie)",
      },
      mechanics: {
        cost: [],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:dzikosc:dziki_ryk",
      kind: "ability",
      name: "Dziki ryk",
      page: 323,
      text: "Zwiększasz obrażenia zadawane przez kolejny atak podstawowy swój oraz twoich sojuszników w zasięgu. Użycie wymaga przebywania w jednej ze Zwierzęcych Form. Można użyć raz na 4 tury.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[okrzyk|keyword:okrzyk]]",
        Bonus: "1+1/20 AGY",
        Zasięg: "5+1/20 CHA",
        "Czas rzucania": "darmowe",
        Koszt: "5 Energii",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 5,
          scale: {
            characteristic: "CHA",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:dzikosc:zelaznokora_skora",
      kind: "ability",
      name: "Żelaznokora skóra",
      page: 323,
      text: "Otrzymanie obrażeń (w formie Kota lub Niedźwiedzia) zwiększa wartość [[pancerza|keyword:pancerz]] do początku kolejnej tury Druida o 1 [kumuluje się maksymalnie do 2].",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:dzikosc:tarcza_zywej_kory",
      kind: "ability",
      name: "Tarcza Żywej Kory",
      page: 323,
      text: "Otaczasz się [[osłoną|keyword:oslona]] z żywej kory. Otrzymujesz [[osłonę|keyword:oslona]] utrzymującą się przez maksymalnie 2 kolejne tury. Zdolności tej można użyć w turze obok innej zdolności. Można użyć tylko w zwierzęcej formie.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]], [[osłona|keyword:oslona]]",
        Osłona: "1d6+1/20 SPT",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Szansa: "UM+15",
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
      id: "ability:dzikosc:zamaszysty_cios",
      kind: "ability",
      name: "Zamaszysty cios",
      page: 323,
      text: "Twój kolejny atak podstawowy zada obrażenia dodatkowym celom będącym w zwarciu (jednemu za każde dwa stopnie sukcesu). Użycie wymaga przebywania w Formie Kota lub Formie Niedźwiedzia.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]] ataku",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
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
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:dzikosc:prowokujacy_ryk",
      kind: "ability",
      name: "Prowokujący Ryk",
      page: 323,
      text: "Wydajesz z siebie [[okrzyk|keyword:okrzyk]], który prowokuje wrogów wokół Ciebie.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[okrzyk|keyword:okrzyk]], prowokacja (2)",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Zasięg: "3+1/20 CHA",
        Szansa: "CHA+25",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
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
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:dzikosc:jednosc_z_natura",
      kind: "ability",
      name: "Jedność z naturą",
      page: 323,
      text: "Zapewnia 1 punkt [[Odporności na Magię|keyword:odpornosc_na_magie]]. Ataki podstawowe pod postacią Kota zadają teraz: obrażenia broni [bazowe] +1d4+1/10 AGY. Zwiększa bonus za [[pancerz|keyword:pancerz]] z postaci Niedźwiedzia z 2 do 3, oraz bonus Życia do +5, a także obrażenia od ataku podstawowego do 1d10+1/10 STR.\n\n### Awanse (3)\n\npostać może użyć zdolności „Zamaszysty Cios” jako akcji darmowej, jednak z kosztem zwiększonym do 2 punktów Energii i 1 punktu Kondycji.",
      circle: 3,
      activation: "pasywna",
      puCost: 3,
      grants: [
        { kind: "derivedStat", stat: "resistance", amount: 1 },
        {
          kind: "armor",
          amount: 1,
          when: { active: "ability:dzikosc:forma_niedzwiedzia" },
        },
        {
          kind: "resourceMax",
          resource: "health",
          amount: 3,
          when: { active: "ability:dzikosc:forma_niedzwiedzia" },
        },
      ],
    },
    {
      id: "ability:dzikosc:mocarne_uderzenie",
      kind: "ability",
      name: "Mocarne Uderzenie",
      page: 324,
      text: "Doskakujesz do wroga i wyprowadzasz w niego silne uderzenie, które zadaje mu dotkliwe obrażenia. Zdolność ta może zadawać obrażenia krytyczne, a szansa na nie jest zwiększona o +10%. W przypadku trafienia cel musi wykonać test na [[Ogłuszenie|keyword:ogluszenie_x]] (10) – w przypadku porażki na zdanie tego testu [o ile jest duży lub mniejszy], zostaje on odrzucony o 1 j. do tyłu (+1 j. za każde 2 stopnie porażki na teście).\n\nMożna użyć raz na 4 tury. Wymaga przebywania w formie Kota lub Niedźwiedzia.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "uderzenie, [[ogłuszenie|keyword:ogluszenie_x]] [1]",
        Obrażenia: "atak podstawowy + 1/15 STA [fizyczne]",
        Koszt: "5 Energii",
        "Zasięg doskoku": "2+1/10 AGY",
        "Czas rzucania": "0,5 tury",
        Szansa: "WS + MBB - 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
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
      id: "ability:dzikosc:znak_klow_i_pazurow",
      kind: "ability",
      name: "Znak Kłów i Pazurów",
      page: 324,
      text: "Na początku walki wybierasz cel (nie siebie). Jego obrażenia od ataku podstawowego rosną o 1/20 AGY druida.",
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:dzikosc:dzika_furia",
      kind: "ability",
      name: "Dzika Furia",
      page: 324,
      text: "Skaczesz pomiędzy celami będącymi w zasięgu, zadając każdemu z nich ataki podstawowe. Można zaatakować w ten sposób maksymalnie 3+1/10 AGY celów. Wymaga przebywania w formie Kota lub Niedźwiedzia.\n\nSkoki nie generują ataków okazji. Zasięg skoku liczy się do celu najbliższego ataku (pierwszy atak od siebie, kolejne od poprzedniego celu). Można doskakiwać do celów obok których nie ma wolnego pola, o ile pozostaje nad nim przestrzeń, zdolna pomieścić użytkownika. Ostatni cel zdolności musi mieć obok siebie wolne pole.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "uderzenie, [[translokacja|keyword:translokacja]]",
        Obrażenia: "atak podstawowy [fizyczne]",
        Koszt: "5 Energii",
        "Zasięg skoku":
          "2+1/10 AGY (Forma Kota) lub 2+1/15 AGY (Forma Niedźwiedzia)",
        "Czas rzucania": "1 tura",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:dzikosc:dzika_regeneracja",
      kind: "ability",
      name: "Dzika Regeneracja",
      page: 324,
      text: "Regenerujesz 10% swojego maksymalnego Życia [zaokrąglane do góry] na początku 3 kolejnych tur. Nie kumuluje się.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[wzmocnienie|keyword:wzmocnienie]]",
        Koszt: "6 Energii",
        "Czas rzucania": "darmowe",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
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

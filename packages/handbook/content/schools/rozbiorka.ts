import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:rozbiorka",
    kind: "abilitySchool",
    name: "Rozbiórka",
    page: 387,
    parentId: "class:majster",
    text: "",
    classId: "class:majster",
  },
  abilities: [
    {
      id: "ability:rozbiorka:smykalka_do_materialow_wybuchowych",
      kind: "ability",
      name: "Smykałka do materiałów wybuchowych",
      page: 387,
      text: "Kiedy postać używa wytworzonego przez siebie materiały wybuchowego (Projekty „Granat”, „Bomba Miedziowa”, „Mina Pełzająca”, „Boom-bot” oraz część projektów zapewnianych przez tę Księgę – zaznaczone w opisie zdolności), dodaje do obrażeń tych przedmiotów dodatkowo +1/15 INT.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:rozbiorka:genialny_strzal",
      kind: "ability",
      name: "Genialny Strzał",
      page: 387,
      text: "Wystrzeliwujesz we wroga pocisk niesiony nie tylko celnym okiem, ale też i dokładnymi wyliczeniami. Może zostać użyte tylko jeśli postać korzysta z kuszy lub strzelby. Zdolność może zadawać obrażenia krytyczne. Akcja „Celowanie” może wpłynąć na tą zdolność tak samo, jak na [[strzał podstawowy|keyword:strzal_podstawowy]].",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "strzał",
        Obrażenia:
          "1d6+1/15 INT (broń jednoręczna) / 1d8+1/10 INT (broń dwuręczna)",
        "Czas rzucania": "0,5 tury",
        Zasięg: "6+1/10 INT",
        Koszt: "2 Energii",
        Szansa: "BS + MBS + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "INT",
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
      id: "ability:rozbiorka:pole_minowe",
      kind: "ability",
      name: "Pole Minowe",
      page: 387,
      text: "Przygotowujesz pole min [liczy się jako materiał wybuchowy], które zadają obrażenia istotom, które w nie wchodzą. Za każde pole objęte zdolnością, które istota (inna niż używający zdolności Majster) pokonuje, wykonuje rzut (d100) – w przypadku wartości równych lub większych niż 51 natrafia na ukrytą minę, która zadaje mu obrażenia [[natychmiastowe|keyword:natychmiastowe]] i [[spowalnia|keyword:spowolnienie_x_y]].\n\nJeśli wrogowie byli świadkami utworzenia „Pola Minowego”, będą go świadomi. Jeśli nie byli świadkami jego rozstawienia, kiedy zbliżają się na co najmniej 3 jednostki od jego granicy wykonują darmowy rzut na „Spostrzegawczość”-10 – jeśli zdadzą, są świadomi zagrożenia i jego granic.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "Inne, natychmiastowe, obszarowe (7), spowolnienie (1,1)",
        Obrażenia: "1d6+1/20 INT [fizyczne]",
        "Czas rzucania": "1 tura",
        Zasięg: "4+1/20 INT",
        Koszt: "4 Energii, 1 Złom",
        Szansa: "„Majsterkowanie”+1/5 INT + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
          {
            resource: "scrap",
            amount: 1,
          },
        ],
        range: {
          base: 4,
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
      id: "ability:rozbiorka:energia_naboju",
      kind: "ability",
      name: "Energia Naboju",
      page: 387,
      text: "Wzmacniasz kolejny [[strzał podstawowy|keyword:strzal_podstawowy]], by zadał on bardziej dotkliwe obrażenia. Można użyć, by wzmocnić kolejną zdolność „Genialny Strzał” zamiast strzału podstawowego.\n\nKażda użyta zdolność aktywna z Ksiąg Majstra i każde użycie przedmiotu zużywalnego z Księgi Technologii (w ciągu nie więcej niż 1 minuty) zmniejsza koszt następnego użycia tej zdolności o 1 punkt Energii.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie strzału",
        Obrażenia: "1d4+1 [fizyczne]",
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
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:rozbiorka:mechanizm_stacja_z_uzbrojeniem",
      kind: "ability",
      name: "Mechanizm: Stacja z uzbrojeniem",
      page: 387,
      text: "Postać rozstawia maszynę, która wzmacnia potencjał ofensywny sojuszników Majstra. Mechanizm ma 20 punktów Życia, 4 punkty Pancerza i ma rozmiar „średni”.\n\nPo upływie czasu działania Mechanizmu kończy się zasilanie efektu (mechanizm przestaje działać), jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki mechanizm nie został zniszczony, Majster odzyskuje 1 punkt Złomu.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "przywołanie",
        "Czas rzucania": "0,5 tury",
        Zasięg: "3 j.",
        Koszt: "2 Energii, 1 Złom",
        Szansa: "Majsterkowanie + 15",
        "Czas działania": "5 tur",
        Efekt:
          "Na koniec tury Majstra, Mechanizm może wzmocnić obrażenia następnej akcji ofensywnej celu (nie Majstra) o +1d4 [typ tożsamy z głównym typem wzmacnianej instancji obrażeń]. Jeśli wzmacniana akcja ofensywna ma typ „obszarowe”, „grad” lub „obrażenia w czasie”, bonus do obrażeń wynosi +1 (zamiast +1d4).",
        "Szansa na aktywację efektu": "67%",
        "Zasięg efektu": "3+1/20 INT",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "scrap",
            amount: 1,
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
      id: "ability:rozbiorka:niszczycielskie_eksplozje",
      kind: "ability",
      name: "Niszczycielskie Eksplozje",
      page: 388,
      text: "Materiały wybuchowe wytworzone i użyte przez postać (Projekty „Granat”, „Bomba Miedziowa”, „Mina Pełzająca”, „Boom-bot” oraz część projektów zapewnianych przez tą Księgę) mogą zadawać obrażenia krytyczne (150%) w przypadku rzutu na trafienie w zakresie [[trafienia krytycznego|keyword:trafienie_krytyczne]].\n\nW przypadku materiałów wybuchowych detonowanych w inny sposób niż rzut, postać wykonuje osobny test d100, by zdeterminować trafienie krytyczne (rzut ten nie wpływa na potencjalne efekty pewnej porażki czy efekty tabeli pecha).",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:rozbiorka:zmysl_dewastacji",
      kind: "ability",
      name: "Zmysł Dewastacji",
      page: 388,
      text: "Postać skupia swoje zdolności obliczeniowe na określeniu optymalnego procesu zniszczenia wroga. Postać wybiera wroga w zasięgu zdolności.\n\nJeśli do końca obecnej tury postać zada mu obrażenia strzałem podstawowym lub zdolnością „Genialny Strzał”, może ona wykonać w ten cel do końca trwania obecnej tury rzut granatem/bombą pomimo, że jest to również akcja typu „strzał”. Można spróbować użyć zdolności maksymalnie 1 raz na 4 tury.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii",
        Zasięg: "6+1/10 PER",
        Szansa: "INT+30",
        Odnowienie: "raz na 4 tury",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 6,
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
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:rozbiorka:miny_przeciwpancerne",
      kind: "ability",
      name: "Miny przeciwpancerne",
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:rozbiorka:pole_minowe",
          ops: [{ op: "addValue", value: "damage", formula: "2" }],
          when: { advances: 5 },
        },
      ],
      page: 388,
      text: "„Pole minowe” i „Projekt: Mina Pełzająca” zadają obrażenia [[przebijające|keyword:przebijajace]].\n\n### Awanse (5)\n\n[[Pole minowe|ability:rozbiorka:pole_minowe]] zadaje obrażenia zwiększone o 2. Zwiększa zasięg zakopywania Miny Pełzającej o 2.",
      circle: 2,
      activation: "pasywna",
      requirements: ["poziom 8; INT + AGY >/= 60"],
      minLevel: 8,
      requirementRules: [
        [
          {
            kind: "level",
            min: 8,
          },
          {
            kind: "stat",
            stats: ["INT", "AGY"],
            min: 60,
          },
        ],
      ],
    },
    {
      id: "ability:rozbiorka:miny_sterowane",
      kind: "ability",
      name: "Miny sterowane",
      page: 388,
      text: "Pasywna: Zwiększasz zasięg ruchów Miny Pełzającej o +1/-/-.\n\nAktywna: Możesz wywołać aktywację do 1+1/20 INT zakopanych Min Pełzających w zasięgu do 10 j. Aktywowane Miny natychmiast wykonują 2 akcje „Ruch” w kierunku wskazanego celu w zasięgu 10 j. (od Majstra).\n\nMajster wykonuje rzut za każdą aktywowaną minę osobno, a niepowodzenie w rzucie powoduje natychmiastowy wybuch Miny bez przemieszczenia.",
      circle: 2,
      activation: "pasywna/aktywna",
      requirements: ["Zdolność „Projekt: Mina Pełzająca”"],
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Szansa: '"Majsterkowanie"+10',
        Zasięg: "10 j.",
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
        },
        castTime: {
          turns: 0.5,
        },
      },
      requirementRules: [null],
    },
    {
      id: "ability:rozbiorka:obszarowa_rozbiorka",
      kind: "ability",
      name: "Obszarowa rozbiórka",
      page: 388,
      text: "Następny rzut granatem (Projekt: Granat) w tej lub kolejnej turze postaci staje się akcją obszarowe (5).",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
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
    },
    {
      id: "ability:rozbiorka:plan_wyburzenia",
      kind: "ability",
      name: "Plan Wyburzenia",
      page: 388,
      text: "Postać analizuje dokładnie słabości swojego przeciwnika. Wykonaj przeciwstawny rzut: test na Inteligencję z bonusem +8 za każdy wykupiony poziom umiejętności „Majsterkowanie” przeciwko Wytrzymałości lub Koncentracji celu (reakcja celu o większej szansie)– jeśli osiągniesz sukces akcje ofensywne Twoje i wszystkich Twoich sojuszników ignorują 1 punkt Pancerza celu na okres równy 1 turze za każdy stopień sukces w przeciwstawnym teście.\n\nEfekt może zostać oczyszczony, jednak by oczyszczenie się powiodło, istota oczyszczająca musi zdać test przeciwstawny równy szansie na sukces zdolności wywołującej oczyszczenie (jeśli akcja oczyszczenia nie zakłada testu na sukces, postać powinna wykonać rzut na UM) przeciwko Inteligencji Majstra – w przypadku przewagi Majstra, efekt nie zostaje oczyszczony. [[Większe oczyszczenie|keyword:wieksze_oczyszczenie]] automatycznie znosi efekt tej zdolności.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, klątwa",
        "Czas rzucania": "0,5 tury",
        Zasięg: "6+1/10 INT",
        Koszt: "4 Energii",
        Szansa: "test przeciwstawny",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "INT",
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
      id: "ability:rozbiorka:ekspert_od_materialow_wybuchowych",
      kind: "ability",
      name: "Ekspert od materiałów wybuchowych",
      page: 389,
      text: "Pasywna: bonus obrażeń zapewniany przez zdolność „Smykałka do materiałów wybuchowych” wzrasta do +1/10 INT. Szansa na trafienie krytyczne postaci wzrasta o +1/15 INT.\n\nPierwsze użycie Punktu Przygotowania w ciągu dnia, by przygotować granaty, bomby i projekty z Księgi Rozbiórki ma 10+INT % szansy, by nie pobrać kosztu Punktu Przygotowania i mieć czas skrócony o -15 minut.\n\nAktywna: postać skupia zasoby swojego intelektu, by dokonać jeszcze potężniejszej eksplozji. Bonusy (zarówno do obrażeń jak i szansy do [[trafienia krytycznego|keyword:trafienie_krytyczne]]) tej zdolności zostają podwojone dla najbliższego granatu/bomby (w tej lub kolejnej turze). Efektu można użyć nie częściej niż raz na 3 tury.\n\nW przypadku porażki na rzucie na szansę na sukces tej zdolności, postać detonuje losowy granat/bombę którą posiada przy sobie, otrzymując od niej obrażenia (jeśli rzut był w zakresie 98-100, obrażenia rosną do 150%).",
      circle: 3,
      activation: "pasywna/aktywna",
      requirements: [
        "zdolność „Smykałka do materiałów wybuchowych”, INT >/= 50",
      ],
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "5 Energii",
        Szansa: "pewne",
      },
      puCost: 0,
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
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
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:rozbiorka:smykalka_do_materialow_wybuchowych"],
          },
          {
            kind: "stat",
            stats: ["INT"],
            min: 50,
          },
        ],
      ],
      grants: [
        {
          kind: "derivedStat",
          stat: "criticalChance",
          amount: 0,
          per: { of: "INT", every: 15 },
        },
      ],
    },
    {
      id: "ability:rozbiorka:ladunek_krytyczny",
      kind: "ability",
      name: "Ładunek krytyczny",
      page: 389,
      text: "Jeśli materiał wybuchowy wytworzony i używany przez postać trafi w zakresie połowy szansy na [[trafienie krytyczne|keyword:trafienie_krytyczne]] / rzut d100 bomby detonowanej w inny sposób jest w tym zakresie, obrażenia krytyczne wzrastają do 200% (zamiast 150%).",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: ["zdolność „Niszczycielskie Eksplozje”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:rozbiorka:niszczycielskie_eksplozje"],
          },
        ],
      ],
    },
    {
      id: "ability:rozbiorka:satysfakcja_ze_zniszczenia",
      kind: "ability",
      name: "Satysfakcja ze zniszczenia",
      page: 389,
      text: "Kiedy materiał wybuchowy wytworzony i używany przez postać zada obrażenia przynajmniej 1 celowi swoją swoim wybuchem, Majster regeneruje 1 punkt Energii. Jeśli granat lub bomba zadały obrażenia krytyczne, wartość przywróconej Energii wzrasta o dodatkowe +1.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:rozbiorka:taktyka_ostrzalu",
      kind: "ability",
      name: "Taktyka Ostrzału",
      page: 389,
      text: "Postać może wydać dodatkowe punkty Energii, by zwiększyć kość obrażeń „Genialnego Strzału”. Za 1 dodatkowy punkt Energii może zwiększyć koszt obrażeń do 1d8 (broń jednoręczna) / 1d10 (broń dwuręczna), a za 2 dodatkowe punkty Energii do 1d10 (broń jednoręczna) i 1d12 (broń dwuręczna).",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["zdolność „Genialny Strzał”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:rozbiorka:genialny_strzal"],
          },
        ],
      ],
    },
    {
      id: "ability:rozbiorka:arsenal",
      kind: "ability",
      name: "Arsenał",
      page: 389,
      text: "Bonus do obrażeń zapewniany przez „Mechanizm: Stacja z uzbrojeniem” jest zwiększony do 1d4+1/20 INT lub do +1/20 INT w przypadku akcji typu „grad”, „obrażenia w czasie” lub „obszarowe”.\n- Awanse (3): Zwiększa szansę na aktywację efektu „Mechanizmu: Stacja z uzbrojeniem” o +5. Jeśli rzut na szansę aktywacji został wykonany z przynajmniej 2 nadliczbowymi stopniami sukcesu, efekt stacji może objąć dodatkowy cel.\n- Awanse (6): Zwiększa szansę na aktywację efektu „Mechanizmu: Stacja z uzbrojeniem” o +5. Od teraz efekt mechanizmu może objąć 1 dodatkowego sojusznika (w tym samego Majstra) za każde 2 nadliczbowe stopnie sukcesu osiągnięte podczas rzutu na sukces aktywacji.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: [
        "INT + BS >/= 70; zdolność „Mechanizm: Stacja z uzbrojeniem”",
      ],
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["INT", "BS"],
            min: 70,
          },
          {
            kind: "owns",
            entryIds: ["ability:rozbiorka:mechanizm_stacja_z_uzbrojeniem"],
          },
        ],
      ],
    },
    {
      id: "ability:rozbiorka:specyfikacja_broni_karabin_snajperski",
      kind: "ability",
      name: "Specyfikacja broni: karabin snajperski",
      page: 389,
      text: "Kiedy postać używa dwuręcznej broni zasięgowej, zasięg jej strzału rośnie o +2 j.\n\nKiedy postać używa akcji „Celowanie”, może ona dopłacić 2 punkty Energii, by zwiększyła ona obrażenia kolejnego strzału podstawowego o +1d4, jak również [[zasięg strzału|keyword:zasieg_strzalu]] o dodatkowe +2 j. [dopłacenie Energii w taki sposób liczy się jako użycie zdolności Majstra na potrzeby innych efektów].",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: [
        "nie można wykupić, jeśli wykupiono „Specyfikacja broni: karabin maszynowy”",
      ],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: [
              "ability:rozbiorka:specyfikacja_broni_karabin_maszynowy",
            ],
          },
        ],
      ],
    },
    {
      id: "ability:rozbiorka:specyfikacja_broni_karabin_maszynowy",
      kind: "ability",
      name: "Specyfikacja broni: karabin maszynowy",
      page: 389,
      text: "Kiedy postać używa broni zasięgowej (dwuręcznej lub jednoręcznej), zyskuje bonusy jeśli znajduje się dostatecznie blisko celu. Jeśli dystans dzielący ją od celu strzału podstawowego lub zdolności „Genialny Strzał” jest równy lub mniejszy niż 3+1/20 INT j., obrażenia tych akcji ofensywnych wzrastają o +1, a ich szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] o +3%.\n\nKażda trafiona akcja typu strzał (wykonano rzut na obrażenia) zapewnia ładunek „Salwy Maszynowej” – kiedy postać uzyska 3 ładunki tego efektu, może zużyć je i wydać 2 punkty Energii, by móc wyprowadzić dodatkowy darmowy [[strzał podstawowy|keyword:strzal_podstawowy]] w zasięgu 3+1/20 INT. Postać może posiadać maksymalnie 3 ładunki „Salwy Maszynowej”. Postać traci wszystkie ładunki w ciągu 1 minuty poza walką.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: [
        "nie można wykupić, jeśli wykupiono „Specyfikacja broni: karabin snajperski”",
      ],
      requirementRules: [
        [
          {
            kind: "excludes",
            entryIds: [
              "ability:rozbiorka:specyfikacja_broni_karabin_snajperski",
            ],
          },
        ],
      ],
    },
    {
      id: "ability:rozbiorka:ladunek_improwizowany",
      kind: "ability",
      name: "Ładunek Improwizowany",
      page: 390,
      text: "Możesz stworzyć na prędce „Projekt: Granat”, korzystając z twoich wolnych zasobów.\n\nTak stworzony granat korzysta z wszelkich bonusów, jednak jest bardziej niestabilny - przy rzucie, wynik 92-100 powoduje wybuch w ręce. Za dopłatą 1 Energii, możesz stworzyć Boom-bota zamiast Granatu. Przy niepowodzeniu, nie pobiera Punktu Przygotowania.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Złomu, 1 Energii, 1 Punkt przygotowania",
        Szansa: '"Majsterkowanie"+5',
      },
      mechanics: {
        cost: [
          {
            resource: "scrap",
            amount: 1,
          },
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
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:rozbiorka:profesjonalne_miny",
      kind: "ability",
      name: "Profesjonalne Miny",
      page: 390,
      text: "Zwiększa życie Miny Pełzającej o +3. Waga Miny Pełzającej zmniejsza się do 2 j.",
      circle: 3,
      activation: "pasywna",
      requirements: ["zdolność „Projekt: Mina Pełzająca”"],
      puCost: 0,
      requirementRules: [null],
    },
  ],
};

export default data;

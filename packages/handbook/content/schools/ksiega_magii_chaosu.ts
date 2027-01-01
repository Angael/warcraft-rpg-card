import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_magii_chaosu",
    kind: "abilitySchool",
    name: "Księga Magii Chaosu",
    page: 410,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_magii_chaosu.avif",
        page: 410,
        width: 521,
        height: 530,
      },
    ],
    text: "",
  },
  abilities: [
    {
      id: "ability:ksiega_magii_chaosu:wypalone_oczy",
      kind: "ability",
      name: "Wypalone Oczy",
      page: 410,
      text: "[[Wizje Legionu|talent:czarnoksieznik:20:wizje_legionu]] otworzyły Ci umysł, lecz pozbawiły wzroku. Nauczyłeś się jednak kontrolować Energię Fel, by móc spoglądać na świat za pomocą magii.\n\nTwoja bazowa Percepcja (PER) spada o 15. Za każdy wykupiony poziom umiejętności „Wyczucie Aury”, twoja Percepcja rośnie o 10. Zyskujesz widzenie w Całkowitej Ciemności na 20 j., ale nie rozpoznajesz kolorów – cały świat postrzegasz w odcieniach zieleni.",
      circle: 1,
      activation: "pasywna",
      grants: [
        { kind: "characteristic", stat: "PER", amount: -15 },
        {
          kind: "characteristic",
          stat: "PER",
          amount: 0,
          per: { of: "skill:wyczucie_aury", every: 1, times: 10 },
        },
      ],
    },
    {
      id: "ability:ksiega_magii_chaosu:slad_duszy",
      kind: "ability",
      name: "Ślad Duszy",
      page: 410,
      text: "Ataki i zdolności Łowcy Demonów ranią też duszę celu. Pozostawia po sobie ślad niczym krwawienia, który jest w stanie wyczuć Łowca Demonów, nawet z odległości wielu kilometrów.\n\nTropienie celu, który był przez Ciebie zraniony w okresie do 7 dni staje się łatwiejsze. Szansa na sukces umiejętności rośnie o 1/2 SPT, lub SPT jeśli cel był demonem.",
      circle: 1,
      activation: "pasywna",
      puCost: 0,
      requirements: [
        "SPT >= 30, umiejętność podstawowa „Sztuka Przetrwania (2)”",
      ],
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["SPT"],
            min: 30,
          },
          {
            kind: "skill",
            skillId: "skill:sztuka_przetrwania",
            rank: 2,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_magii_chaosu:walka_oburacz",
      kind: "ability",
      name: "Walka oburącz",
      page: 410,
      text: "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce (jako akcja darmowa, do końca tury). Dodatkowy atak może wystąpić maksymalnie raz na turę.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_magii_chaosu:aura_plomieni",
      kind: "ability",
      name: "Aura Płomieni",
      page: 410,
      text: "Otaczasz się Aurą Płomieni, która na koniec tury zadaje obrażenia [[prawdziwe|keyword:prawdziwe]] wszystkim istotom wokół Ciebie.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie, prawdziwe, rozbłysk, podtrzymywane (5)",
        Obrażenia: "1/20 INT [Fel]",
        "Czas rzucania": "0,5 tury (aktywacja); darmowa (podtrzymanie)",
        Koszt:
          "2 Energii (aktywacja) +1 Energii na początku każdej tury (podtrzymanie)",
        Szansa:
          "UM + 10 (aktywacja), UM + 20 (na początku każdej tury – podtrzymanie)",
      },
    },
    {
      id: "ability:ksiega_magii_chaosu:wzmocnienie_postrzegania",
      kind: "ability",
      name: "Wzmocnienie Postrzegania",
      page: 410,
      text: "Wypuszczasz w otaczające Cię środowisko Falę Fel, polepszając twój „wzrok” wobec wszystkich obiektów i istot w zasięgu jej wpływu. Do końca tury, twoja szansa na trafienie wrogów przy pomocy [[ataku podstawowego|keyword:atak_podstawowy]] jest większa o 10+1/10 INT.\n\nNiepowodzenie na rzucie pochłania cały koszt Energii. Można używać by wykryć Ukryte cele w zasięgu. Można użyć raz na turę.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "1 Energii",
        Zasięg: "10+1/10 INT",
        Szansa: "UM + 5",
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
            per: 10,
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
      id: "ability:ksiega_magii_chaosu:wieczne_lowy",
      kind: "ability",
      name: "Wieczne Łowy",
      grants: [{ kind: "talentTree", tree: "class:lowca_demonow" }],
      page: 410,
      text: "Daje dostęp do Drzewka talentów Łowcy Demonów. Gracz sam wybiera, z którego z Drzewek (swojego czy Łowcy Demonów) talent wybierze na danym poziomie.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_magii_chaosu:ostrza_wyrzeczen",
      kind: "ability",
      name: "Ostrza Wyrzeczeń",
      page: 411,
      text: "Bonus ataku do broni dwuręcznych zmienia się na 1/10 STA, a jednoręcznych na 1/20 AGY (zamiast poprzedniego modyfikatora do obrażeń z cechy). Rzucenie zdolności sprawia, że twój kolejny skuteczny [[atak podstawowy|keyword:atak_podstawowy]] (zadano obrażenia) zada dodatkowo 1d4-1+1/20 INT obrażeń [nie kumuluje się].",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_magii_chaosu:szarza_nienawisci",
      kind: "ability",
      name: "Szarża Nienawiści",
      page: 411,
      text: "Podczas wykonywania „Szarży”, masz możliwość użyć jednej zdolności (o czasie rzucania 0,5 tury) jako akcji darmowej z podwojonym kosztem Energii. Szansa na sukces tej zdolności, spada o 20.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_magii_chaosu:klatwa_slabosci",
      kind: "ability",
      name: "Klątwa Słabości",
      page: 411,
      text: "Osłabiasz wroga swoją magią. W najbliższej turze, wszystkie jego obrażenia będą zmniejszone o 1+1/5 poziomu. Można objąć jeden cel nie częściej niż raz na 4 tury.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Zasięg: "10+1/20 PER",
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
          base: 10,
          scale: {
            characteristic: "PER",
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
      id: "ability:ksiega_magii_chaosu:mrok_z_wnetrza",
      kind: "ability",
      name: "Mrok z Wnętrza",
      page: 411,
      text: "Łowca Demonów zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:\n- [[Mistrzostwo Zniszczenia|talent:czarnoksieznik:10:mistrzostwo_zniszczenia]] – zwiększa szansę na [[trafienie krytyczne|keyword:trafienie_krytyczne]] postaci o 3%, a jej Inteligencję (INT) o +4. Kiedy użyjesz z sukcesem zdolność typu „Pocisk” lub „Natychmiastowe” możesz dopłacić 2 punkty Energii i 1 Kondycji, by zwiększyć jej obrażenia o 1d4.\n- [[Mistrzostwo Cierpienia|talent:czarnoksieznik:10:mistrzostwo_cierpienia]] – zwiększa maksymalne Życie postaci o 10. Cele objęte twoją „Agonią” lub „Zepsuciem” zadają Ci obrażenia zmniejszone o 1 punkt (ze wszystkich źródeł) [jeśli cel jest objęty obydwoma efektami, wartość otrzymywanych obrażeń jest zmniejszona o 2].\n- [[Postrach Wirującej Otchłani|talent:lowca_demonow:10:postrach_wirujacej_otchlani]] – zwiększa Walkę Wręcz (WS) postaci o +3, a jej [[Umiejętności Magiczne (UM)|keyword:umiejetnosci_magiczne]] o +5. Na początku walki możesz wydać 3 punkty Energii, by zwiększyć swoją [[Szybkość|keyword:szybkosc]] na czas jej trwania o +4.\n- [[Strzelec wyborowy|talent:lowca:10:strzelec_wyborowy]] – zwiększa Strzelectwo (BS) postaci o 4. Trafienie krytyczne strzału podstawowego skraca czas użycia kolejnej akcji „Celowanie” o 0,5 tury [skrócenie czasu użycia kumuluje się].\n- [[Mistrz Przetrwania|talent:lowca:10:mistrz_przetrwania]] – zwiększa Zręczność (AGY) postaci o 3. [[Utrata przytomności|rule:utrata_przytomnosci]] lub śmierć celu twojego [[ataku podstawowego|keyword:atak_podstawowy]] w twojej turze pozwala wykonać natychmiastową, darmową akcję „Szarża” w cel w zasięgu, o koszcie Kondycji zwiększonym o 3.\n- [[Władca Bestii|talent:lowca:10:wladca_bestii]] – zwiększa maksymalne Życie zwierzęcego towarzysza o 5. Po akcji „Szarża” lub „Bieg”, towarzysz otrzymuje dodatkową reakcję do wykorzystania do swojej następnej tury.",
      circle: 2,
      activation: "pasywna",
      grants: [
        {
          kind: "characteristic",
          stat: "INT",
          amount: 4,
          when: {
            has: "talent:czarnoksieznik:10:mistrzostwo_zniszczenia",
          },
        },
        {
          kind: "resourceMax",
          resource: "health",
          amount: 10,
          when: {
            has: "talent:czarnoksieznik:10:mistrzostwo_cierpienia",
          },
        },
        {
          kind: "characteristic",
          stat: "WS",
          amount: 3,
          when: {
            has: "talent:lowca_demonow:10:postrach_wirujacej_otchlani",
          },
        },
        {
          kind: "characteristic",
          stat: "BS",
          amount: 4,
          when: {
            has: "talent:lowca:10:strzelec_wyborowy",
          },
        },
        {
          kind: "characteristic",
          stat: "AGY",
          amount: 3,
          when: {
            has: "talent:lowca:10:mistrz_przetrwania",
          },
        },
        {
          kind: "derivedStat",
          stat: "criticalChance",
          amount: 3,
          when: { has: "talent:czarnoksieznik:10:mistrzostwo_zniszczenia" },
        },
        {
          kind: "derivedStat",
          stat: "magicSkills",
          amount: 5,
          when: { has: "talent:lowca_demonow:10:postrach_wirujacej_otchlani" },
        },
      ],
      requirements: ["poziom 10"],
      minLevel: 10,
      requirementRules: [
        [
          {
            kind: "level",
            min: 10,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_magii_chaosu:esencja_demona",
      kind: "ability",
      name: "Esencja Demona",
      grants: [
        {
          kind: "derivedStat",
          stat: "criticalChance",
          amount: 2,
          when: {
            active: "pathOption:czarnoksieznik:lowca_demonow:22:forma_demona",
            has: "talent:czarnoksieznik:10:mistrzostwo_zniszczenia",
          },
        },
        {
          kind: "modifySchool",
          books: "all",
          ops: [{ op: "addValue", value: "damage", formula: "2" }],
          when: {
            active: "pathOption:czarnoksieznik:lowca_demonow:22:forma_demona",
            has: "talent:czarnoksieznik:10:mistrzostwo_zniszczenia",
          },
        },
      ],
      page: 411,
      text: "„Forma Demona” zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:\n- [[Mistrzostwo Zniszczenia|talent:czarnoksieznik:10:mistrzostwo_zniszczenia]] – kiedy znajdujesz się w „Formie Demona”, obrażenia wszystkich twoich zdolności rosną o +2, a twoja szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] rośnie o +2%.\n- [[Mistrzostwo Cierpienia|talent:czarnoksieznik:10:mistrzostwo_cierpienia]] – „Forma Demona” zapewnia +1d4 Pancerza (zamiast +1), a koszt Kondycji wejścia w nią zostaje usunięty.\n- [[Postrach Wirującej Otchłani|talent:lowca_demonow:10:postrach_wirujacej_otchlani]] – kiedy znajdujesz się w „Formie Demona” wykonanie akcji „Ruch”, „Szarża” lub „Bieg” zapewnia dodatkową reakcję do początku następnej tury.\n- [[Strzelec wyborowy|talent:lowca:10:strzelec_wyborowy]] – kiedy znajdujesz się w „Formie Demona”, zasięg i obrażenia twojego strzału podstawowego wzrastają o 2.\n- [[Mistrz Przetrwania|talent:lowca:10:mistrz_przetrwania]] – kiedy znajdujesz się w „Formie Demona” i używasz dwóch broni jednoręcznych, użycie „Ciosu Mangusty” nakłada [[wzmocnienie|keyword:wzmocnienie]] jednocześnie na obie bronie. Jeśli używasz broni dwuręcznej, zwiększa bonus do obrażeń „Ciosu Mangusty” do +1/8 AGY.\n- [[Władca Bestii|talent:lowca:10:wladca_bestii]] – kiedy twój towarzysz znajduje się w „Zwierzęcej Formie Demona”, zyskuje 2 Pancerza, a jego zasięg ruchów zwiększa się o +1/+2/+2.",
      circle: 2,
      activation: "pasywna",
      puCost: 0,
      requirements: ["poziom 22, „Mrok z Wnętrza”"],
      minLevel: 22,
      requirementRules: [
        [
          {
            kind: "level",
            min: 22,
          },
          {
            kind: "owns",
            entryIds: ["ability:ksiega_magii_chaosu:mrok_z_wnetrza"],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_magii_chaosu:promien_zaglady",
      kind: "ability",
      name: "Promień Zagłady",
      page: 412,
      text: "Wystrzeliwujesz promień Fel, który zadaje obrażenia wszystkim w linii. W pierwszej turze zbierasz w sobie Energię, natomiast w kolejnych turach zadajesz wszystkim celom w ustalonej przez Ciebie wcześniej linii dotkliwe obrażenia.\n\nIstoty duże i większe, przez które promień przechodzi na wylot otrzymują 150% obrażeń. Przemieszczenie się przerywa efekt podtrzymania.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "pocisk, przeszycie, podtrzymywane (2)",
        Obrażenia: "1d12+1+1/10 INT [Fel]",
        Zasięg: "5+1/20 PER",
        "Czas rzucania":
          "0,5 tury (przygotowanie) / 1 tura (aktywacja i podtrzymywanie)",
        Koszt: "4 Energii (aktywacja) / 3 Energii (podtrzymywanie)",
        Szansa: "UM (aktywacja), UM+10 (podtrzymywanie)",
      },
      mechanics: {
        range: {
          base: 5,
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
      },
    },
    {
      id: "ability:ksiega_magii_chaosu:nova_spaczenia",
      kind: "ability",
      name: "Nova Spaczenia",
      grants: [
        {
          kind: "armor",
          amount: 1,
          when: { active: "ability:ksiega_magii_chaosu:nova_spaczenia" },
        },
      ],
      page: 412,
      text: "Zbierasz wokół siebie Energię Fel, która zwiększa twój Pancerz o 1 do początku następnej tury. Na początku twojej następnej tury Upadła Magia uwalnia się i zadaje obrażenia wszystkim istotom wokół ciebie.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie, natychmiastowe, rozbłysk",
        Obrażenia: "1d8+1/20 INT [Fel]",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Szansa: "UM + 10",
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
      id: "ability:ksiega_magii_chaosu:wola_lamiaca_przeznaczenie",
      kind: "ability",
      name: "Wola Łamiąca Przeznaczenie",
      grants: [{ kind: "destinyPoints", amount: 1, when: { advances: 5 } }],
      page: 412,
      text: "Kiedy używasz punktu przeznaczenia, rzucasz na nowy wynik 2 razy i wybierasz korzystniejszy rezultat.\n\n### Awanse (5)\n\nZyskujesz dodatkowy Punkt Przeznaczenia.",
      circle: 2,
      activation: "pasywna",
      requirements: ["poziom 7"],
      minLevel: 7,
      requirementRules: [
        [
          {
            kind: "level",
            min: 7,
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_magii_chaosu:serce_demona",
      kind: "ability",
      name: "Serce Demona",
      page: 412,
      text: "W twojej Piersi płonie ogień Fel. Za każdym razem, kiedy otrzymujesz obrażenia, żywi się on twoim Życiem.\n\nJeśli w ciągu walki utraciłeś 20 punktów Życia, wyzwalasz wokół siebie wybuch, który zadaje 1d6 [[prawdziwych|keyword:prawdziwe]] obrażeń wszystkim sąsiadom ([[rozbłysk|keyword:rozblysk]]) i regenerujesz 1d4-1 punktów Energii. Efekt może aktywować się wielokrotnie w ciągu walki.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:ksiega_magii_chaosu:demoniczny_ped",
      kind: "ability",
      name: "Demoniczny Pęd",
      page: 412,
      text: "Kolejna akcja „Bieg” (w tej turze) wymaga jedynie 0,5 tury. Można użyć raz na turę. Kolejny [[atak podstawowy|keyword:atak_podstawowy]] po wykonaniu tej akcji „Bieg” zyskuje bonusy jednakowe, jak te zapewniane przez Szarżę.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii, 1 punkt Kondycji",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
          {
            resource: "stamina",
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
      id: "ability:ksiega_magii_chaosu:ostrzal_spaczonej_magii",
      kind: "ability",
      name: "Ostrzał Spaczonej Magii",
      page: 412,
      text: "Wystrzeliwujesz w cel serię pocisków z energii Fel. Jeśli co najmniej 3 z nich zadadzą obrażenia celowi (wykonano rzut na obrażenia), możesz wyprowadzić w ten cel darmowy atak podstawowy (w tej lub następnej turze).\n\nZa każdym razem, kiedy zadajesz obrażenia [[atakiem podstawowym|keyword:atak_podstawowy]] (wykonano rzut na obrażenia), zmniejsza koszt Energii kolejnego „Ostrzału Spaczonej Magii” o 1 (efekt resetuje się po minucie poza walką).",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "pocisk, grad (4)",
        Obrażenia: "1d8+1/10 INT",
        "Czas rzucania": "0,5 tury",
        Koszt: "10 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 10,
          },
        ],
        range: {
          base: 10,
          scale: {
            characteristic: "PER",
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
      id: "ability:ksiega_magii_chaosu:ciecia_chaosu",
      kind: "ability",
      name: "Cięcia Chaosu",
      page: 413,
      text: "Skaczesz pomiędzy celami będącymi w zasięgu, wykonując w każdego z nich ataki podstawowe (osobny rzut na trafienie za każdy atak). Można zaatakować w ten sposób maksymalnie 1+1/10 AGY celów. Nie można skoczyć ponownie do tego samego celu podczas jednego użycia.\n\nSkoki nie generują ataków okazji. Zasięg skoku liczy się do celu najbliższego ataku (pierwszy atak od siebie, kolejne od poprzedniego celu). Można doskakiwać do celów obok których nie ma wolnego pola, o ile pozostaje nad nim przestrzeń, zdolna pomieścić użytkownika. Ostatni cel zdolności musi mieć obok siebie wolne pole.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "uderzenie, translokacja",
        Obrażenia: "równe atakowi podstawowemu [fizyczne]",
        Koszt: "7 Energii (broń dwuręczna), 4 (broń jednoręczna)",
        "Zasięg skoku": "2+1/10 AGY",
        "Czas rzucania": "1 tura",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_magii_chaosu:demoniczny_skok",
      kind: "ability",
      name: "Demoniczny Skok",
      page: 413,
      text: "Pasywna: zwiększa zasięg „Skoku w dal” o 1/15 AGY, a „Skoku wzwyż” o 1/20 AGY.\n\nAktywna: Postać skacze, po czym spada na ziemię w innym miejscu, zadając obrażenia wszystkim celom na obszarze rozbłysku w miejscu lądowania (można uniknąć). Demoniczny Skok nie generuje ataków okazji.",
      circle: 3,
      activation: "pasywna/aktywna",
      puCost: 1,
      requirements: [
        "AGY >= 30, umiejętność podstawowa „Akrobatyka (3)” lub „Atletyka (3)”",
      ],
      fields: {
        Typ: "Translokacja, rozbłysk",
        Obrażenia: "1d8+1/20 INT [fizyczne]",
        Zasięg: "3+1/10 AGY",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii, 2 Kondycji",
        Szansa: "umiejętność „Atletyka”+10 lub „Akrobatyka”+10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "stamina",
            amount: 2,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "AGY",
            add: 1,
            per: 10,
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

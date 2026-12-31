import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:fortyfikacja",
    kind: "abilitySchool",
    name: "Fortyfikacja",
    page: 395,
    parentId: "class:majster",
    text: "",
    classId: "class:majster",
  },
  abilities: [
    {
      id: "ability:fortyfikacja:cios_techniczny",
      kind: "ability",
      name: "Cios Techniczny",
      page: 395,
      text: "Postać wyprowadza dokładne [[uderzenie|keyword:uderzenie]] we wroga w zwarciu. Obrażenia zdolności rosną o +1 za każdy nadliczbowy stopień sukcesu osiągnięty w rzucie na szansę zdolności.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "uderzenie",
        Obrażenia: "obrażenia ataku podstawowego + 1",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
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
      id: "ability:fortyfikacja:podstawy_obrony",
      kind: "ability",
      name: "Podstawy obrony",
      page: 395,
      text: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:fortyfikacja:pole_prowokujace",
      kind: "ability",
      name: "Pole Prowokujące",
      page: 395,
      text: "Postać otacza się aurą technologicznego pola, które sprawia, że wrogowie będą preferować ją za cel swoich ataków. Każda istota w zasięgu w momencie użycia zostaje sprowokowana. Efekt aktywuje się dodatkowo na początku kolejnej tury Majstra.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, prowokacja (1), efekt powtórny (1)",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Zasięg: "3+1/20 INT",
        Szansa: "Majsterkowanie + 10",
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
      id: "ability:fortyfikacja:mechanizm_stacja_fortyfikacji",
      kind: "ability",
      name: "Mechanizm: Stacja fortyfikacji",
      page: 395,
      text: "Postać rozstawia maszynę, która wzmacnia możliwości defensywne sojuszników w zasięgu (włączając Majstra). Mechanizm ma 20 punktów Życia, 4 punkty Pancerza i ma rozmiar „średni”.\n\nPo upływie czasu działania Mechanizmu kończy się zasilanie efektu stacji (mechanizm przestaje działać), jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki mechanizm nie został zniszczony, Majster odzyskuje 1 punkt Złomu.",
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
          "zwiększa wartość Pancerza sojuszników w zasięgu o +1 do początku następnej tury Majstra.",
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
      id: "ability:fortyfikacja:ekspertyza_w_tworzeniu_barykad",
      kind: "ability",
      name: "Ekspertyza w tworzeniu barykad",
      page: 395,
      text: "„Projekt: Rozkładana Barykada” tworzony przez Majstra wymaga kosztu części zredukowanego do 5 srebra (zamiast 30 srebra). Czas budowy Rozkładanej Barykady zostaje skrócony do 1 godziny, a czas naprawy do 30 minut. Waga Rozkładanej Barykady stworzonej przez Majstra jest zredukowana o -2 j..",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:fortyfikacja:ekspertyza_obrony",
      kind: "ability",
      name: "Ekspertyza obrony",
      page: 395,
      text: "Postać może czerpać korzyści z dzierżenia dwóch tarcz, by zwiększyć swoje możliwości defensywne – kiedy postać wykonuje akcję „blok”, a szanse na sukces bloku tarcz różnią się, postać wybiera z której tarczy korzysta. Tarcza dzierżona przez Majstra staje się bronią jednoręczną o obrażeniach 1d4+1/20 INT.\n\nJeśli postać nie przemieściła się w ciągu tury lub zakończyła turę na polu przyległym do Rozkładanej Barykady, a dzierży 2 tarcze, jej szansa na blok do końca kolejnej tury wzrasta do wartości średniej z obu tarcz z bonusem +5%.\n\nPostać dzierżąca 2 tarcze liczy się dla sojuszników chroniących się za nią, jako „Rozstawiana Barykada”, zapewniając im strefę ochrony od strzałów i pocisków, jak również umożliwia korzystanie z innych efektów wymagających znajdowania się za Barykadą.",
      circle: 2,
      activation: "pasywna",
      requirements: ["zdolność „Podstawy obrony”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:fortyfikacja:podstawy_obrony"],
          },
        ],
      ],
    },
    {
      id: "ability:fortyfikacja:ufortyfikowane_stacje",
      kind: "ability",
      name: "Ufortyfikowane stacje",
      page: 396,
      text: "Mechanizmy z Ksiąg Majstra zyskują dodatkowo +5 punktów Życia.\n\nKiedy Mechanizm ma otrzymać obrażenia od akcji ofensywnej, która ma objąć więcej niż 1 cel, Majster może wykonać jako darmowa reakcja o koszcie 1 Energii rzut na „Majsterkowanie” z karą -10 – jeśli Majster osiągnie sukces, Mechanizm otrzymuje tylko połowę obrażeń od akcji ofensywnej. Efekt darmowej reakcji może się aktywować nie częściej niż raz na turę na każdy z aktywnych Mechanizmów.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:fortyfikacja:barykada_kuloodporna",
      kind: "ability",
      name: "Barykada kuloodporna",
      page: 396,
      text: "Kiedy sprzymierzona postać znajdująca się na polu przyległym do Rozkładanej Barykady wykonuje „Unik” przeciwko akcji typu „strzał” lub „pocisk”, może wybrać by zamiast przemieścić się na inne pole, móc pozostać na zajmowanym polu.\n\nPostać znajdująca się w strefie ochrony Rozkładanej Barykady może wybrać, by użyć „Uniku” jako darmowej reakcji, jednak szansa na sukces takiego użycia „Uniku” jest zredukowany o -20 (jednak nie więcej niż do połowy standardowej szansy na sukces tej reakcji).",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:fortyfikacja:generacja_pedu",
      kind: "ability",
      name: "Generacja Pędu",
      page: 396,
      text: "Ataki podstawowe wyprowadzone przy użyciu broni dwuręcznej do walki w zwarciu zadają od teraz obrażenia równe 1d12+1/10 STR.\n\nKiedy postać trafia [[atakiem podstawowym|keyword:atak_podstawowy]] lub „Ciosem Technicznym” z wykorzystaniem broni dwuręcznej (wykonano rzut na obrażenia), może wydać 2 punkty Energii, by skrócić czas rzucania kolejnej zdolności typu pocisk lub [[natychmiastowe|keyword:natychmiastowe]] o 0,5 tury.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:fortyfikacja:wojna_okopowa",
      kind: "ability",
      name: "Wojna okopowa",
      grants: [
        {
          kind: "derivedStat",
          stat: "shotDamage",
          amount: 1,
          when: { situation: "barricade" },
        },
        {
          kind: "modifySchool",
          books: "all",
          ofType: "strzał",
          ops: [
            { op: "addRange", amount: 1 },
            { op: "addValue", value: "damage", formula: "1" },
          ],
          when: { situation: "barricade" },
        },
        {
          kind: "modifySchool",
          books: "all",
          ofType: "pocisk",
          ops: [
            { op: "addRange", amount: 1 },
            { op: "addValue", value: "damage", formula: "1" },
          ],
          when: { situation: "barricade" },
        },
      ],
      page: 396,
      text: "Kiedy Majster znajduje się na polu przyległym do Rozkładanej Barykady, zasięg jego strzału podstawowego i zdolności typu „strzał” i „pocisk” wzrasta o +1, a ich obrażenia o +1.\n\nKiedy postać wykonuje akcję „Celowanie” na polu przyległym do „Rozkładanej Barykady” może zapłacić 1 punkt Kondycji, by wykonać ją jako akcję darmową, która zwiększa dodatkowo szansę na [[trafienie krytyczne|keyword:trafienie_krytyczne]] kolejnego strzału podstawowego o +2 %.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:fortyfikacja:technologia_opancerzenia",
      kind: "ability",
      name: "Technologia opancerzenia",
      page: 396,
      text: "Postać zyskuje możliwość korzystania z pancerzy lekkich. Zwiększa Maksymalne Życie postaci o +1/5 INT.",
      circle: 3,
      activation: "pasywna",
      requirements: ["STR + STA >/= 50; umiejętność „Wytrzymałość (2)”"],
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["STR", "STA"],
            min: 50,
          },
          {
            kind: "skill",
            skillId: "skill:wytrzymalosc",
            rank: 2,
          },
        ],
      ],
      grants: [
        {
          kind: "resourceMax",
          resource: "health",
          amount: 0,
          per: { of: "INT", every: 5 },
        },
      ],
    },
    {
      id: "ability:fortyfikacja:przelamanie_defensywy",
      kind: "ability",
      name: "Przełamanie defensywy",
      grants: [
        {
          kind: "abilityChance",
          amount: 0,
          abilityId: "ability:fortyfikacja:cios_techniczny",
          per: { of: "INT", every: 5 },
          when: { advances: 4 },
        },
      ],
      page: 396,
      text: "Jeśli wróg zniweczył „Cios Techniczny” Majstra przy pomocy „Parady” lub „bloku”, Majster ma szansę przełamać się przez część defensywny celu.\n\nJeśli rzut na szansę na sukces zdolności osiągnął więcej stopni sukcesu niż wrogi rzut na „Paradę”/„blok”, wróg otrzymuje połowę standardowych obrażeń od tej akcji ofensywnej (zamiast całkowicie negować obrażenia od tej akcji ofensywnej).\n\n### Awanse (4)\n\nzwiększa szansę na sukces „Ciosu Technicznego” o +1/5 INT.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["zdolność „Cios Techniczny”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:fortyfikacja:cios_techniczny"],
          },
        ],
      ],
    },
    {
      id: "ability:fortyfikacja:projekt_mech_plecak",
      kind: "ability",
      name: "Projekt: Mech-Plecak",
      page: 396,
      text: "Postać konstruuje wyjątkowe urządzenie, które może przyczepić do swoich pleców. Wytworzenie tego Mechanizmu wymaga 3 godzin czasu i 4 j. Złomu. Mechanizm waży bazowo 2 j..\n\nPrzy wytworzeniu postać może określić plan ogólny Mech-Plecaka (wybierz 1 z poniższych):\n- Mechaniczne ramiona – postać zyskuje 2 mechaniczne ramiona (najczęściej zakończone masywnymi szczypcami), które liczą się jako bronie jednoręczne do walki w zwarciu. Obrażenia ataku podstawowego ramieniem wynoszą 1d8+1/15 INT. Po zaatakowaniu celu w walce wręcz [[atakiem podstawowym|keyword:atak_podstawowy]], postać może wykonać dodatkowy atak podstawowy jednym z mechanicznych ramion.\n- Platforma strzelnicza – postać zyskuje dostęp do mechanizmu, do którego jest w stanie przytwierdzić broń zasięgową i móc z niej strzelać tak, jakby była trzymana w ręce Majstra. Broń zapewnia bonusy do cech i efektów tak, jak przedmioty ze standardowego ekwipunku postaci, a zasięg jej strzału podstawowego jest zwiększony o +1/20 INT.\n- Urządzenia zakłócające – plecak generuje zakłócenia wokół postaci, jak również jest w stanie wytworzyć pole kamuflażu. Postać zyskuje efekt Ochrona (10), jak również bonus do Ukrycia o wartości +5+1/5 INT. Kiedy postać staje się celem akcji ofensywnej typu „Strzał” lub „Pocisk”, a nie posiada już dostępnej reakcji pozwalającej wykonać „Unik”, postać może zapłacić 3 punkty Energii, by móc wykonać w danej turze nadliczbową reakcję. Efekt może nastąpić maksymalnie raz na turę, nie częściej niż 1/20 INT razy na minutę.\n\n### Awanse (4)\n\nkiedy postać otrzymuje obrażenia, które miałyby sprowadzić, że straciłaby przytomność, może aktywować mechanizm wbudowany w Mech-Plecak, by otrzymać Osłonę o wartości (1+1/15 INT)d4 + 10, która utrzymuje się do początku kolejnej tury Majstra. Aktywacja tego efektu jest darmową reakcją, która doprowadza do całkowitego zniszczenia Mech-Plecaka.",
      circle: 3,
      activation: "pasywna",
      puCost: 3,
      requirements: ["STR + STA >/= 65"],
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["STR", "STA"],
            min: 65,
          },
        ],
      ],
    },
    {
      id: "ability:fortyfikacja:energia_w_defensywie",
      kind: "ability",
      name: "Energia w defensywie",
      page: 397,
      text: "Po sukcesie akcji „blok” postać może wybrać, by zregenerować 1 punkt Energii lub 1 punkt Kondycji.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:fortyfikacja:tryby_generatora_personalnego",
      kind: "ability",
      name: "Tryby generatora personalnego",
      grants: [
        {
          kind: "movement",
          movement: 1,
          charge: 2,
          run: 3,
          when: { share: { of: "energy", from: [1, 1] } },
        },
        {
          kind: "derivedStat",
          stat: "meleeDamage",
          amount: 0,
          per: { of: "STA", every: 20 },
          when: { share: { of: "energy", from: [67, 100] } },
        },
        {
          kind: "derivedStat",
          stat: "meleeHit",
          amount: -10,
          when: { share: { of: "energy", upTo: [33, 100] } },
        },
        {
          kind: "derivedStat",
          stat: "shotHit",
          amount: -10,
          when: { share: { of: "energy", upTo: [33, 100] } },
        },
        {
          kind: "derivedStat",
          stat: "throwHit",
          amount: -10,
          when: { share: { of: "energy", upTo: [33, 100] } },
        },
        {
          kind: "derivedStat",
          stat: "criticalChance",
          amount: -5,
          when: { share: { of: "energy", upTo: [33, 100] } },
        },
      ],
      page: 397,
      text: "Postać zyskuje bonusy zależne od aktualnego poziomu Energii:\n- Poziom Energii 100%: zwiększa zasięg ruchów postaci o +1/+2/+3; postać jest odporna na efekt „spowolnienie”; postać zyskuje +10 bonusu do testów na „Wytrzymałość” w celu przeciwdziałania „Ogłuszeniu”.\n- Poziom Energii 67% i wyższy: zwiększa obrażenia ataku podstawowego postaci o +1/20 STA; zwiększa wartość osłony „Bariery Energii” o +1/20 SPT; obrażenia, zasięg i szansa na [[trafienie krytyczne|keyword:trafienie_krytyczne]] zdolności „Genialny Strzał” rosną o +1/15 SPT.\n- Poziom Energii pomiędzy wyższy niż 33% i niższy niż 67%: redukuje koszt „Genialnego Strzału” i „Ciosu Technicznego” o 1 punkt Energii, jak również zwiększa ich szansę na sukces o +5. Szansa na aktywację efektów Mechanizmów z Ksiąg Majstra wzrasta o +5%.\n- Poziom Energii 33% i niższy: na koniec tury postać regeneruje 1d4+1 punkt Energii; szansa na sukces [[ataków podstawowych|keyword:atak_podstawowy]], strzałów podstawowych i wszystkich zdolności jest mniejsza o -10, a szansa na trafienie krytyczne postaci o -5%.",
      circle: 3,
      activation: "pasywna",
      puCost: 4,
    },
    {
      id: "ability:fortyfikacja:zasieki",
      kind: "ability",
      name: "Zasieki",
      page: 397,
      text: "Kiedy wróg wchodzi na pole przyległe do Rozstawianej Barykady stworzonej przez Majstra, musi wykonać on darmowy rzut na „Unik” (nie wywołujący przemieszczenia) – jeśli nie zda, otrzymuje [[natychmiastowe|keyword:natychmiastowe]] obrażenia [[prawdziwe|keyword:prawdziwe]] o wartości 1d4-1+1/5 poziomu Majstra.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:fortyfikacja:uderzenie_pneumatyczne",
      kind: "ability",
      name: "Uderzenie Pneumatyczne",
      page: 397,
      text: "Postać wyprowadza potężne [[uderzenie|keyword:uderzenie]], zadając obrażenia fizyczne głównemu celowi w zasięgu [[ataku podstawowego|keyword:atak_podstawowy]], jak również wszystkim wrogom na obszarze rozbłysku wokół Majstra (obrażenia dla głównego celu nie kumulują się).\n\nGłówny cel musi wykonać rzut na [[Wytrzymałość|skill:wytrzymalosc]] – jeśli go nie zda, zostanie [[ogłuszony|keyword:ogluszenie_x]]. Można użyć nie częściej niż raz na 4 tury.",
      circle: 3,
      puCost: 2,
      fields: {
        Typ: "uderzenie, ogłuszenie (0), rozbłysk",
        "Obrażenia (główny cel)":
          "2d6+1/10 STR+1/15 INT (broń dwuręczna) / 2d4+1/20 STR+1/15 INT (broń jednoręczna)",
        Obrażenia: "(obszar rozbłysku): 2d4+1/15 INT",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii, 3 Kondycji",
        Szansa: "WS + MBB",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
          {
            resource: "stamina",
            amount: 3,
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
  ],
};

export default data;

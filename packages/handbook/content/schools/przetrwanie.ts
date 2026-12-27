import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:przetrwanie",
    kind: "abilitySchool",
    name: "Przetrwanie",
    page: 275,
    parentId: "class:lowca",
    text: "",
    classId: "class:lowca",
  },
  abilities: [
    {
      id: "ability:przetrwanie:cios_mangusty",
      kind: "ability",
      name: "Cios Mangusty",
      page: 275,
      text: "Wzmacniasz swój kolejny atak podstawowy. Zada on dodatkowe obrażenia, a jego trafienie krytyczne przywraca 1d4+1 punktów Energii.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku",
        Obrażenia: "+ 1/10 AGY [fizyczne]",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:przetrwanie:wyczucie_zagrozenia",
      kind: "ability",
      name: "Wyczucie Zagrożenia",
      page: 275,
      text: "Zwiększa szansę na test na Spostrzegawczość o 10.",
      circle: 1,
      activation: "pasywna",
      grants: [
        { kind: "skillChance", skillId: "skill:spostrzegawczosc", amount: 10 },
      ],
    },
    {
      id: "ability:przetrwanie:aspekt_malpy",
      kind: "ability",
      name: "Aspekt Małpy",
      page: 275,
      text: "Zapewnia jedną (1) dodatkową akcję [[reakcji|keyword:reakcja_2]] na turę.",
      circle: 1,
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
      grants: [
        {
          kind: "derivedStat",
          stat: "reactions",
          amount: 1,
          when: { activeStance: "ability:przetrwanie:aspekt_malpy" },
        },
      ],
    },
    {
      id: "ability:przetrwanie:ognista_pulapka",
      kind: "ability",
      name: "Ognista pułapka",
      page: 275,
      text: "Umieszczasz na polu pułapkę, która wybucha i zadaje obrażenia gdy znajduje się nad nią cel. Każda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 2 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "[[pułapka|keyword:pulapka]], [[natychmiastowe|keyword:natychmiastowe]]",
        Obrażenia: "1d10+4 [Ogień]",
        "Czas rzucania": "0,5 tury",
        "Czas wykonania": "15 minut",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:przetrwanie:wyposazenie_partyzanckie",
      kind: "ability",
      name: "Wyposażenie partyzanckie",
      page: 275,
      text: "Użycie rzutu, strzału podstawowego bronią miotaną lub zmiany broni zapewnia +3% szansy na trafienie krytyczne do początku kolejnej tury.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:przetrwanie:odzyskanie_sil",
      kind: "ability",
      name: "Odzyskanie Sił",
      page: 275,
      text: "Postać poświęca czas i skupienie na wyleczenie swoich ran. Można użyć raz na 4 tury.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Wartość leczenia": "1d6+1/20 STA",
        "Czas rzucania": "1 tura",
        Koszt: "3 Energii",
        Szansa: "umiejętność „Sztuka przetrwania”",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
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
      id: "ability:przetrwanie:aspekt_zolwia",
      kind: "ability",
      name: "Aspekt Żółwia",
      page: 275,
      text: "Zapewnia trzy (3) dodatkowe akcje [[reakcji|keyword:reakcja_2]] na turę, jak również zwiększa wartość Pancerza postaci o +1. Podnosi szansę na sukces „Wytrzymałości” i „Koncentracji” o 10. W czasie działania aspektu postać nie może atakować ani używać zdolności (poza tymi typu „stan”) czy umiejętności.",
      circle: 1,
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
      grants: [
        {
          kind: "armor",
          amount: 1,
          when: { activeStance: "ability:przetrwanie:aspekt_zolwia" },
        },
        {
          kind: "skillChance",
          skillId: "skill:wytrzymalosc",
          amount: 10,
          when: { activeStance: "ability:przetrwanie:aspekt_zolwia" },
        },
        {
          kind: "skillChance",
          skillId: "skill:koncentracja",
          amount: 10,
          when: { activeStance: "ability:przetrwanie:aspekt_zolwia" },
        },
        {
          kind: "derivedStat",
          stat: "reactions",
          amount: 3,
          when: { activeStance: "ability:przetrwanie:aspekt_zolwia" },
        },
      ],
    },
    {
      id: "ability:przetrwanie:pulapki_miotane",
      kind: "ability",
      name: "Pułapki Miotane",
      page: 275,
      text: "Możesz wykonywać rzuty stworzonymi przez siebie pułapkami. Zasięg rzutu to 5+1/20 STR. Rzut pułapką liczy się jako typu „Pocisk”. Szansa na rzut równa jest BS + MBB.\n\nW przypadku chybienia celu pułapka spada na losowe pole przyległe do niego (rzut 1d8 – od „godziny 12”, zgodnie z ruchem wskazówek zegara, co 45°) – tak umieszona pułapka jest automatycznie uznana za wykrytą przez każdego kto był świadkiem rzutu, natomiast wobec istot, które nie były jego świadkiem, szansa na sukces „Spostrzegawczości” w celu jej wykrycia jest zwiększona o +15.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:przetrwanie:zaprzestanie_walki",
      kind: "ability",
      name: "Zaprzestanie walki",
      page: 276,
      text: "Odskakujesz do tyłu od wroga, nie generując Ataków Okazji. Porażka w tym teście przemieszcza postać, jednak wrogowie mogą wykonywać Ataki Okazji.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[translokacja|keyword:translokacja]]",
        "Czas rzucania": "0,5 tury",
        Zasięg: "4+1/20 AGY",
        Koszt: "1 Energii",
        Szansa: "Unik + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 1,
          },
        ],
        range: {
          base: 4,
          scale: {
            characteristic: "AGY",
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
      id: "ability:przetrwanie:pokrojenie",
      kind: "ability",
      name: "Pokrojenie",
      page: 276,
      text: "Pasywna: Wyprowadzony atak podstawowy (niezależnie od zniweczenia [[reakcją|keyword:reakcja_2]]) daje ładunek „Pokrojenia”. Możesz posiadać maksymalnie 8 ładunków „Pokrojenia”. Ładunki resetują się po minucie poza walką.\n\nAktywna: Możesz zużyć 4 ładunki „Pokrojenia”, by twój kolejny atak podstawowy zadał również obrażenia wrogom, którzy graniczą zarówno z tobą, jak i celem ataku. Dodatkowi przeciwnicy nie mogą próbować go zniweczyć reakcją.",
      circle: 2,
      activation: "pasywna/aktywna",
      fields: {
        Typ: "wzmocnienie ataku",
        "Czas rzucania": "darmowe",
        Koszt: "darmowe",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:przetrwanie:zamrazajaca_pulapka",
      kind: "ability",
      name: "Zamrażająca pułapka",
      page: 276,
      text: "Umieszczasz na polu pułapkę, która aktywuje się, zadaje obrażenia i wywołuje [[spętanie|keyword:spetanie]] celu na 1 turę, gdy ten znajduje się nad nią. Każda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 2 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "[[pułapka|keyword:pulapka]], [[natychmiastowe|keyword:natychmiastowe]], [[spętanie|keyword:spetanie]], [[prawdziwe|keyword:prawdziwe]]",
        Obrażenia: "1d4+2 [Lód]",
        "Czas rzucania": "0,5 tury",
        "Czas wykonania": "15 minut",
        Szansa: "pewne",
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:przetrwanie:elastyczna_taktyka",
      kind: "ability",
      name: "Elastyczna Taktyka",
      page: 276,
      text: "Łowca może w pewnych warunkach skrócić czas rzucania zdolności typu „Stan” z ksiąg i drzewka talentów Łowcy do 0,5 tury (zamiast 1 tury). Aby było to możliwe, postać musi spełniać warunek zależny od Aspektu:\n\n- Aspekt Sokoła – w odległości 10-1/10 PER j. nie znajduje się żadna wroga istota;\n- Aspekt Małpy – 2 lub więcej wrogów znajduje się w zwarciu z postacią;\n- Aspekt Żółwia – obecne Życie postaci mniejsze lub równe 50% Maksymalnego Życia;\n- Aspekt Geparda – postać lub Zwierzęcy Towarzysz znajdują się pod wpływem [[spowolnienia|keyword:spowolnienie_x_y]] lub [[spętania|keyword:spetanie]];\n- Aspekt Żelaznego Jastrzębia – suma Strzlectwa (BS) i Percepcji (PER) postaci większe lub równe 90.",
      circle: 2,
      activation: "pasywna",
      requirements: [
        "posiadanie co najmniej 3 zdolności lub talentów typu „Stan”",
      ],
      puCost: 0,
      requirementRules: [null],
    },
    {
      id: "ability:przetrwanie:pulapki_bezpieczenstwa",
      kind: "ability",
      name: "Pułapki bezpieczeństwa",
      page: 276,
      text: "Możesz wykonać sieć zabezpieczeń wokół obecnej pozycji. Wymaga to użycia co najmniej 6 pułapek.\n\nIstota która będzie chciała wkroczyć na tą pozycję będzie musiała zdać przeciwstawny test: swoja „Spostrzegawczość” przeciwko „Sztuce Przetrwania” Łowcy. Jeśli nie zda, wpada w jedną z pułapek i informuje Łowcę o swoim położeniu. Każda dodatkowa rozstawiona pułapka zwiększa szansę Łowcy przy przeciwstawnym teście o 10.\n\nNiewykorzystane pułapki Łowca może zebrać przed opuszczeniem lokacji. Lokacja powinna być naturalnie predysponowana do zabezpieczenia: jaskinia, kanion, wąwóz, strome wzgórze, budynek itp.",
      circle: 3,
      activation: "pasywna",
      requirements: [
        "umiejętność podstawowa „Sztuka Przetrwania (4)”, PER >= 30",
      ],
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "skill",
            skillId: "skill:sztuka_przetrwania",
            rank: 4,
          },
          {
            kind: "stat",
            stats: ["PER"],
            min: 30,
          },
        ],
      ],
    },
    {
      id: "ability:przetrwanie:cios_drapieznika",
      kind: "ability",
      name: "Cios Drapieżnika",
      page: 276,
      text: "Zwiększa obrażenia kolejnego ataku podstawowego do 150%. Można użyć raz na 4 tury jako darmowej akcji. Bonus może się mnożyć z bonusem zapewnianym przez trafienie krytyczne i inne modyfikatory. Efekt nie działa na atak wykonany w ramach akcji „Szarża”.",
      circle: 3,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii",
        Szansa: "pewne",
        Odnowienie: "raz na 4 tury",
      },
      puCost: 2,
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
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
      id: "ability:przetrwanie:uderzenie_raptora",
      kind: "ability",
      name: "Uderzenie Raptora",
      page: 277,
      text: "Silne uderzenie, które jest niemożliwe do zablokowania lub zniweczenia [[reakcją|keyword:reakcja_2]]. Można użyć raz na turę. Trafienie [rzut na obrażenia] celu atakiem wzmocnionym „Ciosem Mangusty” zmniejsza koszt użycia tej zdolności o 1 Energii.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "uderzenie",
        Obrażenia: "obrażenia broni z odpowiednim modyfikatorem [fizyczne]",
        "Czas rzucania": "darmowe",
        Koszt: "5 Energii",
        Szansa: "WS + MBB + 10",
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
        cooldown: {
          every: 1,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:przetrwanie:jadowita_pulapka",
      kind: "ability",
      name: "Jadowita Pułapka",
      page: 277,
      text: "Umieszczasz na polu pułapkę, która wybucha i zatruwa cel, gdy ten znajduje się nad nią. Cel otrzymuje obrażenia [[prawdziwe|keyword:prawdziwe]] w momencie aktywacji, jak również na początku swoich kolejnych 3 tur.\n\nKażda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 4 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      requirements: ["zdolność „Ognista Pułapka”"],
      fields: {
        Typ: "[[pułapka|keyword:pulapka]], [[natychmiastowe|keyword:natychmiastowe]], obrażenia w czasie (3), [[prawdziwe|keyword:prawdziwe]]",
        "Obrażenia (pierwotne)": "1d6+1/5 poziomu [Natura]",
        "Obrażenia (w czasie)": "1d4+1/5 poziomu [Natura]",
        "Czas rzucania": "0,5 tury",
        "Czas wykonania": "30 minut",
        Szansa: "pewne",
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:przetrwanie:ognista_pulapka"],
          },
        ],
      ],
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:przetrwanie:furia_mangusty",
      kind: "ability",
      name: "Furia Mangusty",
      page: 277,
      text: "Zadanie obrażeń wrogowi przy pomocy ataku wzmocnionego „Ciosu Mangusty” zwiększa bonus do obrażeń zapewnianych przez kolejne „Ciosy Mangusty” o 3. Kumuluje się maksymalnie 3 razy, a następnie po zadaniu obrażeń Ciosem, bonus się resetuje. Ładunki znikają w ciągu 1 minuty bez walki.",
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:przetrwanie:kontratak",
      kind: "ability",
      name: "Kontratak",
      page: 277,
      text: "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych [[reakcji|keyword:reakcja_2]], oraz nie może zadać on obrażeń krytycznych.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:przetrwanie:mistrz_pulapek_miotanych",
      kind: "ability",
      name: "Mistrz Pułapek Miotanych",
      page: 277,
      text: "Zwiększa szansę na sukces rzutu pułapką o +10. Jeśli rzut wykonano przynajmniej z 3 stopniami sukcesu, obrażenia pułapki przy trafieniu celu rosną o +1d4 (wzrost obrażeń nie dotyczy obrażeń w czasie).\n\n### Awanse (3)\n\nzwiększa zasięg rzutu pułapką o +2 j.\n\n### Awanse (6)\n\nzwiększa szansę na sukces rzutu pułapką o dodatkowe +5. Rzuty wykonane z przynajmniej 5 stopniami sukcesu zadają dodatkowo +1d4 obrażeń (wzrost obrażeń nie dotyczy obrażeń w czasie).",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: ["zdolność „Pułapki Miotane”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:przetrwanie:pulapki_miotane"],
          },
        ],
      ],
    },
    {
      id: "ability:przetrwanie:sztuka_praktycznych_pulapek",
      kind: "ability",
      name: "Sztuka Praktycznych Pułapek",
      page: 277,
      text: "Zapewnia postaci dodatkowe bonusy do pułapek za posiadane poziomy „Sztuki Przetrwania”.\n\nJeśli postać posiada „Sztukę Przetrwania (3)”, obrażenia jej pułapek rosną o +2 (+1 jeśli obrażenia w czasie).\n\nJeśli postać posiada „Sztukę Przetrwania (4)”, jej pułapki mają 50% szansy na aktywację i dosięgnięcie swoim efektem wroga, którzy znajdzie się w zasięgu 1,5 j. od pułapki. Nie dotyczy pułapek rzucanych.\n\nJeśli postać posiada „Sztukę Przetrwania (5)”, powyższy efekt staje się pewny.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
  ],
};

export default data;

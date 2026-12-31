import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_ognia",
    kind: "abilitySchool",
    name: "Księga Ognia",
    page: 373,
    text: "",
    classId: "class:mag",
  },
  abilities: [
    {
      id: "ability:ksiega_ognia:kula_ognia",
      kind: "ability",
      name: "Kula Ognia",
      page: 373,
      text: "Wystrzeliwujesz we wroga [[pocisk ognia|ability:ogien:pocisk_ognia]].",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d12+1/10 INT [Ogień]",
        "Czas rzucania": "1 tura",
        Koszt: "2 Energii",
        Zasięg: "12+1/20 PER",
        Szansa: "UM + 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 12,
          scale: {
            characteristic: "PER",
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
      id: "ability:ksiega_ognia:podpalenie",
      kind: "ability",
      name: "Podpalenie",
      page: 373,
      text: "Podpalasz ogniem wroga. Otrzymuje obrażenia w momencie rzucenia zdolności, jak również na początku 2 swoich kolejnych tur.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowy, obrażenia w czasie (2)",
        Obrażenia: "1d4+1+1/20 INT [Ogień]",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Zasięg: "12+1/20 PER",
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
          base: 12,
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
      id: "ability:ksiega_ognia:ognisty_cios",
      kind: "ability",
      name: "Ognisty Cios",
      page: 373,
      text: "Otaczasz swoją broń płomieniami. Zwiększają one obrażenia kolejnego [[ataku podstawowego|keyword:atak_podstawowy]] i sprawi, że jego trafiony cel musi wykonać rzut na [[Wytrzymałość|skill:wytrzymalosc]] – jeśli nie zda, zostanie odrzucony o 1d4 jednostki [odrzucenie działa na istoty rozmiaru: duży lub mniejsze].\n\nJeśli wzmocnioną bronią jest „Lodowa Lanca”, trafiony cios spowoduje dodatkowo [[spowolnienie|keyword:spowolnienie_x_y]] celu [2,2].",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie ataku, spowolnienie (2,2)",
        "Obrażenia dodatkowe": "+1d4+1/20 INT [Ogień]",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Szansa: "UM + 10",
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
      id: "ability:ksiega_ognia:plomienne_ostrze",
      kind: "ability",
      name: "Płomienne Ostrze",
      page: 373,
      text: "Po przemieszczeniu się o przynajmniej 5 j., twój kolejny [[atak podstawowy|keyword:atak_podstawowy]] zada dodatkowo 1+1/20 INT obrażeń [nie kumuluje się]. Bonus utrzymuje się do 3 tur.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_ognia:wypalenie_rany",
      kind: "ability",
      name: "Wypalenie rany",
      page: 373,
      text: "Zamykasz rany celu mocą ognia i przywracasz mu część Życia.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe Leczenie: 1d4+1/20 INT",
        "Czas rzucania": "0,5 tury",
        Koszt: "1 Energii",
        Zasięg: "5+1/20 INT",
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
          base: 5,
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
      id: "ability:ksiega_ognia:spopielenie",
      kind: "ability",
      name: "Spopielenie",
      page: 373,
      text: "Cel wybucha od środka. Otrzymuje obrażenia [[przebijające|keyword:przebijajace]].",
      circle: 2,
      activation: "aktywna",
      fields: {
        Obrażenia: "1d8+1/20 INT [Ogień]",
        Typ: "natychmiastowe, przebijające",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Zasięg: "5+1/20 PER",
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
          base: 5,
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
      id: "ability:ksiega_ognia:ognista_tarcza",
      kind: "ability",
      name: "Ognista Tarcza",
      page: 374,
      text: "Pierwsze obrażenia od wroga, jaki otrzymasz w danej turze, spowodują wystrzelenie w atakującego Ognistego Pocisku (o ile jest w zasięgu).",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "stan, pocisk, reaktywne",
        Obrażenia: "1d6+1/20 INT obrażeń",
        "Czas rzucania": "1 tura",
        "Zasięg (Ognistego Pocisku)": "10",
        "Szansa (aktywacji stanu)": "pewne",
        "Szansa (Ognistego Pocisku)": "UM+10",
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_ognia:uderzenie_plomieni",
      kind: "ability",
      name: "Uderzenie Płomieni",
      page: 374,
      text: "Cały obszar staje w morzu płomieni. Możesz zmniejszyć obszar o 1, jednak razem z tym zmniejszasz szansę na sukces zdolności o 5. Możesz zmniejszyć maksymalnie 3 razy (do obszaru 4).",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, obszarowe (7)",
        Obrażenia: "1d10+1/10 INT [Ogień]",
        "Czas rzucania": "1 tura",
        Koszt: "7 Energii",
        Zasięg: "10+1/20 PER",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 7,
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
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_ognia:runa_ognia",
      kind: "ability",
      name: "Runa Ognia",
      page: 374,
      text: "Tworzysz na ziemi (1 pole) ognistą pułapkę. Kiedy jakikolwiek cel (poza samym Magiem) wejdzie w to pole, Runa wybuchnie i zada dotkliwe obrażenia celowi i wszystkim jego sąsiadom. Runa utrzymuje się przez 10 tur. (licząc od kolejnej tury maga, do końca ostatniej tury).",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, pułapka",
        Obrażenia: "1d10+1/10 INT [Ogień]",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Szansa: "UM + 5",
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
      id: "ability:ksiega_ognia:pirowybuch",
      kind: "ability",
      name: "Pirowybuch",
      page: 374,
      text: "Pirowybuch to najpotężniejszy pocisk magiczny, jaki większość Magów jest w stanie wytworzyć. Tajniki tego zaklęcia są przekazywane tylko doświadczonym adeptom sztuki magicznej, gdyż moc, jaką daje Magowi to zaklęcie jest niewyobrażalna.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "pocisk",
        Obrażenia: "1d10+5+1/5 INT [Ogień]",
        "Czas rzucania": "1 tura",
        Koszt: "6 Energii",
        Zasięg: "15+1/10 PER",
        Szansa: "UM – 10",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
        ],
        range: {
          base: 15,
          scale: {
            characteristic: "PER",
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
      id: "ability:ksiega_ognia:nagrzewanie",
      kind: "ability",
      name: "Nagrzewanie",
      grants: [
        {
          kind: "derivedStat",
          stat: "criticalChance",
          amount: 10,
          when: { active: "ability:ksiega_ognia:nagrzewanie" },
        },
      ],
      page: 374,
      text: "Rzuty w zakresie [[trafienia krytycznego|keyword:trafienie_krytyczne]] przy rzucaniu zdolności zwiększają Inicjatywę Maga do końca obecnej walki o 1, oraz dają Magowi ładunek „Nagrzania”. Kiedy masz 3 ładunki możesz je zużyć, zwiększyć swoją szansę na trafienie krytyczne o 10% na 3 kolejne tury. Efekt ten nie kumuluje się.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:ksiega_ognia:deszcz_meteorow",
      kind: "ability",
      name: "Deszcz Meteorów",
      page: 374,
      text: "Na początku kolejnej tury maga, na obszarze wycentrowanym na nim, spadną z niebios ogniste głazy. Każda istota w obszarze otrzyma dotkliwe obrażenia, oraz może zostać [[ogłuszona|keyword:ogluszenie_x]].\n\nMag może wpływać na trajektorię meteorytów, aby uchronić do 1/10 INT istot przed trafieniem (w tym siebie), wykonując za każdą z nich test na UM-15. Deszcz można podtrzymać kolejną turę kosztem połowy energii oraz nie zużywając punktu przygotowania, jednak próba uchronienia każdego z pól staje się wtedy trudniejsza o 15.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "pocisk, obszarowe (9), podtrzymywane (1), ogłuszenie (-10)",
        Obrażenia: "1d10+4+1/10 INT",
        "Czas rzucania": "1 tura",
        Koszt:
          "6 Energii, 1 Punkt Przygotowania (aktywacja) / 3 Energii (podtrzymywanie)",
        Szansa: "UM-15",
      },
      mechanics: {
        castTime: {
          turns: 1,
        },
      },
    },
    {
      id: "ability:ksiega_ognia:ostrze_zywego_ognia",
      kind: "ability",
      name: "Ostrze Żywego Ognia",
      page: 374,
      text: "Dodatkowe obrażenia zapewniane przez „Płomienne Ostrze” wzrastają do 1d4+1/20 INT (zamiast 1+1/20 INT).",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
      requirements: ["zdolność „Płomienne Ostrze”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_ognia:plomienne_ostrze"],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_ognia:piromania",
      kind: "ability",
      name: "Piromania",
      page: 375,
      text: "[[Trafienia krytyczne|keyword:trafienie_krytyczne]] wpływają teraz na zdolności Księgi Ognia, a twoja szansa na trafienie krytyczne rośnie o 4%.\n\nZamiast zwiększać obrażenia, powodują jednak możliwość objęcia celów, które otrzymały od zdolności obrażenia zdolnością „Podpalenie” (akcja pewna, darmowa i bez kosztu Energii). Pierwotne obrażenia „Podpalenia” rzuconego dzięki „Piromanii” kumulują się z obrażeniami zdolności, która wywołała „Piromanię”, dzięki czemu nie przechodzą powtórnie przez Pancerz czy [[Odporność na Magię|keyword:odpornosc_na_magie]].\n- Awanse (4): zwiększa obrażenia zdolności „Podpalenie” do 2d4+1+1/20 INT (zamiast 1d4+1+1/20 INT).\n- Awanse (8): zwiększa obrażenia zdolności „Podpalenie” do 2d4+1+1/15 INT (zamiast 2d4+1+1/20 INT).",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: ["zdolność „Podpalenie”"],
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_ognia:podpalenie"],
          },
        ],
      ],
      grants: [
        { kind: "derivedStat", stat: "criticalChance", amount: 4 },
        {
          kind: "modifyAbility",
          abilityId: "ability:ksiega_ognia:podpalenie",
          ops: [{ op: "setValue", value: "damage", formula: "2d4+1+1/20 INT" }],
          when: { advances: 4 },
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:ksiega_ognia:podpalenie",
          ops: [{ op: "setValue", value: "damage", formula: "2d4+1+1/15 INT" }],
          when: { advances: 8 },
        },
      ],
    },
    {
      id: "ability:ksiega_ognia:ogniste_pociski",
      puDiscount: {
        boughtId: "ability:ksiega_mocy_tajemnych:tajemne_pociski",
        amount: 1,
      },
      kind: "ability",
      name: "Ogniste pociski",
      page: 375,
      text: "Mag wystrzeliwuje w cel pięć magicznych pocisków Jeśli przynajmniej 3 pociski sięgnęły celu [rzut na obrażenia został wykonany], przywraca 3 punkty Energii.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      requirements: [
        "jeśli wykupiono „Tajemne pociski (aktywna)” koszt wykupienia zdolności jest obniżony o 1 PU",
      ],
      fields: {
        Typ: "pocisk, grad (5)",
        Obrażenia: "1d6+1/20 INT",
        "Czas rzucania": "1 tura",
        Koszt: "3 Energii",
        Zasięg: "10+1/20 INT",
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
    {
      id: "ability:ksiega_ognia:przyzwanie_feniksa",
      kind: "ability",
      name: "Przyzwanie Feniksa",
      page: 375,
      text: "Posyłasz w niebo Ognistego Feniksa. W momencie przywołania wykona on lot od Ciebie na wskazaną pozycję w zasięgu, obejmując wszystkie cele w linii [szerokość 2 j.] zdolnością „Podpalenie”",
      summons: [
        {
          text: "Ognistego Feniksa",
          creatures: ["creature:feniks_przywolany"],
        },
      ],
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "przywołanie, pocisk",
        "Czas rzucania": "1 tura",
        "Czas przywołania": "6 tur",
        Koszt: "7 Energii + 1 Punkt Przygotowania",
        Zasięg: "10",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 7,
          },
          {
            resource: "preparation",
            amount: 1,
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
      id: "ability:ksiega_ognia:plomien_feniksa",
      kind: "ability",
      name: "Płomień Feniksa",
      page: 375,
      text: "Mag otacza się płaszczem płomieni. Otrzymuje bonus +2 do Odporności na Magię.\n\nNa początku dwóch kolejnych tur tracisz po 1 punkt Odporności na Magię i możesz wystrzelić w cel w zasięgu [[pocisk ognia|ability:ogien:pocisk_ognia]] (jako akcja darmowa), który zada obrażenia przy trafieniu celu. Jeśli pocisk ten trafi cel (wykonano rzut na obrażenia), wybucha i może trafić swoimi odłamkami w 2 inne cele w zasięgu do 3 j. od pierwotnego celu zdolności (odłamki zadają obrażenia [[natychmiastowe|keyword:natychmiastowe]] [[prawdziwe|keyword:prawdziwe]]).\n\nZdolności tej można użyć jedynie raz na 3 tury. Jeśli w tej lub poprzedniej turze wyprowadziłeś trafienie krytyczne lub rzuciłeś na sukces zdolności w zakresie [[trafienia krytycznego|keyword:trafienie_krytyczne]] [niezależnie czy wykonano rzut na obrażenia], możesz użyć tej zdolności obok innej zdolności w turze [niezależnie od ograniczeń akcji na turę].",
      circle: 3,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie, pocisk, natychmiastowe",
        "Czas rzucania": "0,5 tury",
        Koszt: "5 Energii",
        "Szansa (główna zdolność)": "pewne",
        "Obrażenia (pierwotny pocisk)": "1d8+1/10 INT [Ogień]",
        "Obrażenia (odłamek)": "1d4+1 [Ogień, prawdziwe]",
        "Zasięg (pocisk)": "10+1/20 PER",
        "Szansa (pocisk)": "UM+ 5",
        Odnowienie: "raz na 3 tury",
      },
      puCost: 2,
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
          every: 3,
          unit: "turn",
        },
      },
    },
  ],
};

export default data;

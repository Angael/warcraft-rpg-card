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
      combat: {},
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
      combat: {},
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
      text: "Otaczasz swoją broń płomieniami. Zwiększają one obrażenia kolejnego [[ataku podstawowego|keyword:atak_podstawowy]] i sprawi, że jego trafiony cel musi wykonać rzut na [[Wytrzymałość|skill:wytrzymalosc]] – jeśli nie zda, zostanie odrzucony o 1d4 jednostki [odrzucenie działa na istoty rozmiaru: duży lub mniejsze]. Jeśli wzmocnioną bronią jest „Lodowa Lanca”, trafiony cios spowoduje dodatkowo [[spowolnienie|keyword:spowolnienie_x_y]] celu [2,2].",
      combat: {
        effect: {
          kind: "buff",
          consumedBy: { kind: "basicAttack" },
          bonuses: [
            {
              kind: "damage",
              scope: { kind: "basicAttack" },
              amount: "1d4+1/20 INT",
            },
            {
              kind: "reminder",
              note: "Trafiony cel (duży lub mniejszy) bez udanego testu Wytrzymałości zostaje odrzucony o 1d4 j. Lodowa Lanca dodatkowo spowalnia trafiony cel (2,2).",
            },
          ],
          duration: { turns: 2 },
        },
      },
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
      combat: {
        passive: [
          {
            kind: "damage",
            scope: { kind: "basicAttack" },
            amount: "1+1/20 INT",
            when: [
              {
                kind: "judged",
                note: "Kolejny atak podstawowy po przemieszczeniu się o przynajmniej 5 j.; bonus nie kumuluje się i utrzymuje się do 3 tur.",
              },
            ],
          },
        ],
      },
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:ksiega_ognia:wypalenie_rany",
      kind: "ability",
      name: "Wypalenie rany",
      page: 373,
      text: "Zamykasz rany celu mocą ognia i przywracasz mu część Życia.",
      combat: {},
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
      combat: {},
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
      combat: {
        effect: {
          kind: "stance",
          bonuses: [
            {
              kind: "reminder",
              note: "Po pierwszych obrażeniach od wroga w turze wystrzel w niego Ognisty Pocisk (zasięg 10 j., UM+10, 1d6+1/20 INT obrażeń).",
            },
          ],
        },
      },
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
      mechanicsCurated: {
        cost: [],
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
      combat: {
        ways: [
          { id: "obszar_7", label: "Obszar 7" },
          {
            id: "obszar_6",
            label: "Obszar 6",
            bonuses: [
              {
                kind: "chance",
                scope: {
                  kind: "ability",
                  abilityId: "ability:ksiega_ognia:uderzenie_plomieni",
                },
                amount: -5,
              },
            ],
          },
          {
            id: "obszar_5",
            label: "Obszar 5",
            bonuses: [
              {
                kind: "chance",
                scope: {
                  kind: "ability",
                  abilityId: "ability:ksiega_ognia:uderzenie_plomieni",
                },
                amount: -10,
              },
            ],
          },
          {
            id: "obszar_4",
            label: "Obszar 4",
            bonuses: [
              {
                kind: "chance",
                scope: {
                  kind: "ability",
                  abilityId: "ability:ksiega_ognia:uderzenie_plomieni",
                },
                amount: -15,
              },
            ],
          },
        ],
      },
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
      combat: {},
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
      combat: {},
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
      page: 374,
      text: "Rzuty w zakresie [[trafienia krytycznego|keyword:trafienie_krytyczne]] przy rzucaniu zdolności zwiększają Inicjatywę Maga do końca obecnej walki o 1, oraz dają Magowi ładunek „Nagrzania”. Kiedy masz 3 ładunki możesz je zużyć, zwiększyć swoją szansę na trafienie krytyczne o 10% na 3 kolejne tury. Efekt ten nie kumuluje się.",
      combat: {
        counters: [{ id: "nagrzanie", name: "Nagrzanie" }],
        triggers: [
          {
            on: "crit",
            scope: { kind: "abilities" },
            gain: [{ pool: { counter: "nagrzanie" }, amount: 1 }],
          },
        ],
        pending: [
          {
            need: "trigger",
            note: "Każdy rzut na zdolność w zakresie trafienia krytycznego zwiększa Inicjatywę o 1 do końca walki.",
          },
          {
            need: "counter",
            note: "Aktywacja niekumulującego się efektu kosztuje 3 ładunki Nagrzania.",
          },
        ],
        effect: {
          kind: "buff",
          duration: { turns: 3 },
          bonuses: [{ kind: "critRange", scope: { kind: "all" }, amount: 10 }],
        },
      },
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:ksiega_ognia:deszcz_meteorow",
      kind: "ability",
      name: "Deszcz Meteorów",
      page: 374,
      text: "Na początku kolejnej tury maga, na obszarze wycentrowanym na nim, spadną z niebios ogniste głazy. Każda istota w obszarze otrzyma dotkliwe obrażenia, oraz może zostać [[ogłuszona|keyword:ogluszenie_x]]. Mag może wpływać na trajektorię meteorytów, aby uchronić do 1/10 INT istot przed trafieniem (w tym siebie), wykonując za każdą z nich test na UM-15. Deszcz można podtrzymać kolejną turę kosztem połowy energii oraz nie zużywając punktu przygotowania, jednak próba uchronienia każdego z pól staje się wtedy trudniejsza o 15.",
      combat: {
        effect: {
          kind: "sustained",
          duration: { turns: 2 },
          upkeep: {
            cost: [{ resource: "energy", amount: 3 }],
            at: "turnStart",
          },
          bonuses: [
            {
              kind: "chance",
              scope: {
                kind: "reaction",
                skillIds: ["skill:unik", "skill:parada"],
              },
              amount: -10,
            },
            {
              kind: "reminder",
              note: "Na początku kolejnej tury spadają meteoryty. Próba ocalenia każdej z maksymalnie 1/10 INT istot ma szansę UM−15, a przy podtrzymaniu jest trudniejsza o 15.",
            },
          ],
        },
      },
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
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 6,
          },
          {
            resource: "preparation",
            amount: 1,
          },
        ],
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
      combat: {
        pending: [
          {
            need: "modifiesOther",
            note: "Podnosi dodatkowe obrażenia Płomiennego Ostrza z 1+1/20 INT do 1d4+1/20 INT.",
          },
        ],
      },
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
      text: "[[Trafienia krytyczne|keyword:trafienie_krytyczne]] wpływają teraz na zdolności Księgi Ognia, a twoja szansa na trafienie krytyczne rośnie o 4%. Zamiast zwiększać obrażenia, powodują jednak możliwość objęcia celów, które otrzymały od zdolności obrażenia zdolnością „Podpalenie” (akcja pewna, darmowa i bez kosztu Energii). Pierwotne obrażenia „Podpalenia” rzuconego dzięki „Piromanii” kumulują się z obrażeniami zdolności, która wywołała „Piromanię”, dzięki czemu nie przechodzą powtórnie przez Pancerz czy [[Odporność na Magię|keyword:odpornosc_na_magie]].\n- Awanse (4): zwiększa obrażenia zdolności „Podpalenie” do 2d4+1+1/20 INT (zamiast 1d4+1+1/20 INT).\n- Awanse (8): zwiększa obrażenia zdolności „Podpalenie” do 2d4+1+1/15 INT (zamiast 2d4+1+1/20 INT).",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
      requirements: ["zdolność „Podpalenie”"],
      combat: {
        passive: [
          {
            kind: "critRange",
            scope: { kind: "school", schoolId: "abilitySchool:ksiega_ognia" },
            amount: 4,
          },
          {
            kind: "critMultiplier",
            scope: { kind: "school", schoolId: "abilitySchool:ksiega_ognia" },
            percent: 100,
          },
          {
            kind: "reminder",
            note: "Przy krytyku Księgi Ognia możesz nałożyć Podpalenie za darmo na cele, które otrzymały obrażenia. Pierwotne obrażenia sumują się przed Pancerzem i Odpornością na Magię.",
          },
        ],
        pending: [
          {
            need: "modifiesOther",
            note: "Podpalenie po 4 awansach zadaje 2d4+1+1/20 INT obrażeń, po 8 awansach 2d4+1+1/15 INT.",
          },
        ],
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:ksiega_ognia:podpalenie"],
          },
        ],
      ],
    },
    {
      id: "ability:ksiega_ognia:ogniste_pociski",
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
      combat: {
        triggers: [
          {
            on: "success",
            scope: {
              kind: "ability",
              abilityId: "ability:ksiega_ognia:ogniste_pociski",
            },
            gain: [{ pool: { resource: "energy" }, amount: 3 }],
            when: [
              {
                kind: "judged",
                note: "Wykonano rzut na obrażenia przynajmniej 3 pocisków z tej salwy.",
              },
            ],
          },
        ],
      },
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
      combat: {
        pending: [
          {
            need: "summon",
            note: "Ognisty Feniks pozostaje przywołany przez 6 tur.",
          },
        ],
      },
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
      text: "Mag otacza się płaszczem płomieni. Otrzymuje bonus +2 do Odporności na Magię. Na początku dwóch kolejnych tur tracisz po 1 punkt Odporności na Magię i możesz wystrzelić w cel w zasięgu [[pocisk ognia|ability:ogien:pocisk_ognia]] (jako akcja darmowa), który zada obrażenia przy trafieniu celu. Jeśli pocisk ten trafi cel (wykonano rzut na obrażenia), wybucha i może trafić swoimi odłamkami w 2 inne cele w zasięgu do 3 j. od pierwotnego celu zdolności (odłamki zadają obrażenia [[natychmiastowe|keyword:natychmiastowe]] [[prawdziwe|keyword:prawdziwe]]).\n\nZdolności tej można użyć jedynie raz na 3 tury. Jeśli w tej lub poprzedniej turze wyprowadziłeś trafienie krytyczne lub rzuciłeś na sukces zdolności w zakresie [[trafienia krytycznego|keyword:trafienie_krytyczne]] [niezależnie czy wykonano rzut na obrażenia], możesz użyć tej zdolności obok innej zdolności w turze [niezależnie od ograniczeń akcji na turę].",
      combat: {
        effect: {
          kind: "buff",
          duration: { turns: 3 },
          bonuses: [
            {
              kind: "reminder",
              note: "Na początku każdej z 2 kolejnych tur możesz wystrzelić darmowy pocisk ognia. Po trafieniu odłamki mogą trafić 2 inne cele w promieniu 3 j.",
            },
          ],
        },
        pending: [
          {
            need: "buff",
            note: "+2 Odporności na Magię przy rzuceniu, następnie −1 na początku każdej z 2 kolejnych tur.",
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Po rzucie w zakresie krytycznym w tej lub poprzedniej turze można użyć Płomienia Feniksa obok innej zdolności.",
          },
        ],
      },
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

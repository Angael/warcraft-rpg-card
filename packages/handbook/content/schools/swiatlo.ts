import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:swiatlo",
    kind: "abilitySchool",
    name: "Światło",
    page: 261,
    classId: "class:paladyn",
    text: "",
  },
  abilities: [
    {
      id: "ability:swiatlo:nauki_milosierdzia",
      kind: "ability",
      name: "Nauki Miłosierdzia",
      page: 261,
      text: "Na stałe zwiększa wartość Ducha (SPT) Paladyna o 6 i Charyzmy (CHA) o 6. Zmniejsza obrażenia zadawane przez twoje ataki podstawowe i strzały podstawowe o 2 [nie dotyczy ataków i strzałów wyprowadzanych w Demony, Istoty Pustki i Nieumarłych].",
      circle: 1,
      activation: "pasywna",
      grants: [
        { kind: "characteristic", stat: "SPT", amount: 6 },
        { kind: "characteristic", stat: "CHA", amount: 6 },
      ],
    },
    {
      id: "ability:swiatlo:obdarowanie_wiara",
      kind: "ability",
      name: "Obdarowanie Wiarą",
      page: 261,
      text: "Potężne zaklęcie leczące, które przywraca Życie, wymaga jednak dłuższego skupienia. Zwiększa szansę na sukces kolejnej akcji ofensywnej celu o +10.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Wartość leczenia": "1d10+1+1/10 CHA",
        "Czas rzucania": "1,5 tury",
        Koszt: "3 Energii",
        Zasięg: "8+1/20 PER",
        Szansa: "UM + 20",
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
          scale: {
            characteristic: "PER",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 1.5,
        },
      },
    },
    {
      id: "ability:swiatlo:oczyszczenie",
      kind: "ability",
      name: "Oczyszczenie",
      page: 261,
      text: "Usuwa 1 wybrany negatywny efekt ze sprzymierzonego celu i przywraca mu niewielką ilość życia.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe, oczyszczenie",
        "Wartość leczenia": "1d4+1/20 SPT",
        "Czas rzucania": "0,5 tury",
        Koszt: "3 Energii",
        Zasięg: "8+1/20 SPT",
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
          base: 8,
          scale: {
            characteristic: "SPT",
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
      id: "ability:swiatlo:swiete_swiatlo",
      kind: "ability",
      name: "Święte Światło",
      page: 261,
      text: "Leczysz wybranego sojusznika lub siebie Świętą Mocą.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Wartość leczenia": "1d6+1/10 CHA",
        "Czas rzucania": "1 tura",
        Koszt: "3 Energii",
        Zasięg: "8+1/20 PER",
        Szansa: "UM + 20",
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
      id: "ability:swiatlo:szerzenie_slowa",
      kind: "ability",
      name: "Szerzenie Słowa",
      page: 261,
      text: "Wyrzucenie wartości krytycznej podczas rzutu na sukces zdolności leczącej, powoduje zwrócenie jej kosztu Energii i sprawia, że zdolność ta przywróci dodatkowo +1 Życia celowi.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:swiatlo:napelnienie_swiatlem",
      kind: "ability",
      name: "Napełnienie Światłem",
      page: 262,
      text: "Uleczenie sojusznika zwiększa szansę na sukces jego kolejnej akcji o 10.",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:swiatlo:swiatlo_meczennikow",
      kind: "ability",
      name: "Światło Męczenników",
      page: 262,
      text: "Przekazujesz część swojego Życia celowi. Jest to akcja darmowa. Można użyć maksymalnie raz na turę.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "natychmiastowe",
        "Wartość leczenia": "2+1/20 SPT",
        "Czas rzucania": "darmowe",
        Koszt: "2+1/20 SPT Życia",
        Zasięg: "6+1/20 SPT",
        Szansa: "UM + 10",
      },
      mechanics: {
        range: {
          base: 6,
          scale: {
            characteristic: "SPT",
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
      id: "ability:swiatlo:swiatlosc_mym_obronca",
      kind: "ability",
      name: "Światłość mym Obrońcą!",
      page: 262,
      text: "Kiedy nie zdasz testu na „Odwagę”, możesz wykonać ponowny rzut. Efekt może wystąpić nie częściej niż raz na godzinę.",
      circle: 1,
      activation: "pasywna",
      puCost: 0,
      requirements: ["SPT >= 30, poziom: 5"],
      minLevel: 5,
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["SPT"],
            min: 30,
          },
          {
            kind: "level",
            min: 5,
          },
        ],
      ],
    },
    {
      id: "ability:swiatlo:swieta_ochrona",
      kind: "ability",
      name: "Święta Ochrona",
      page: 262,
      text: "Otacza Cię niemal niezniszczalna osłona Świętej Światłości. Można użyć raz na godzinę. Otrzymujesz potężną osłonę, która utrzymuje się do początku twojej kolejnej tury (osłona nie może być przedłużona przez efekty przedmiotów czy innych zdolności).\n\nWrogowie, którzy mimo tego chcieliby Cię zaatakować, muszą najpierw zdać darmowy test na [[Koncentrację|skill:koncentracja]] z karą -20 – jeśli nie zda, nie może wybrać Cię za cel swoich akcji ofensywnych dopóki jesteś objęty osłoną z tej zdolności.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie, osłona",
        "Wartość osłony": "2x(SPT+CHA)+100",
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
        cooldown: {
          every: 1,
          unit: "hour",
        },
      },
    },
    {
      id: "ability:swiatlo:swietliste_znaki",
      kind: "ability",
      name: "Świetliste Znaki",
      page: 262,
      text: "Zdolności leczące Paladyna zwiększają wartość Pancerza uleczonego celu o +1 na jedną turę [nie kumuluje się].",
      circle: 2,
      activation: "pasywna",
    },
    {
      id: "ability:swiatlo:swiety_wstrzas",
      kind: "ability",
      name: "Święty Wstrząs",
      page: 262,
      text: "Szybko koncentrujesz moc Światłości. Możesz użyć by uzdrowić sojusznika lub zadać wybranemu wrogu obrażenia [[prawdziwe|keyword:prawdziwe]]. Można użyć raz na turę. Wyrzucenie wartości krytycznej przy rzucie na sukces zdolności leczącej sprawia, że możesz rzucić jeden „Święty Wstrząs” bez kosztu Energii.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "natychmiastowe, [[prawdziwe|keyword:prawdziwe]]",
        "Wartość leczenia / obrażeń": "1d4+1 [Moc Święta]",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii",
        Zasięg: "6+1/20 SPT",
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
          base: 6,
          scale: {
            characteristic: "SPT",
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
      id: "ability:swiatlo:zbawienie",
      kind: "ability",
      name: "Zbawienie",
      page: 262,
      text: "Modlisz się do Świętego Światła i do Jego nieskończonej Łaski. Zdolność ma 2 zastosowania:\n\n- Wskrzeszenie – istota, która zmarła do 3 dni temu, ma możliwość powrotu do Życia [jeśli jej dusza jest do tego chętna]. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Regularne modlitwy w miejscu kultu lub chłodzenie zwłok może przedłużyć okres 3 dni do maksymalnie 7 dni. Aby wykonać Wskrzeszenie, należy poświęcić Światłu 1 Kryształ Magiczny.\n- Uświęcenie – pieczętujesz światłem zwłoki zmarłej istoty [niezależnie od okresu jaki upłynął od jej śmierci]. Istota ta nie będzie mogła zostać ożywiona jako nieumarły przez następny rok. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "natychmiastowe, dotyk",
        "Czas rzucania": "10 minut / 3 tury",
        Koszt: "8 Energii",
        Szansa: "pewne / 3x rzut na UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
          },
        ],
      },
    },
    {
      id: "ability:swiatlo:latarnia_swiatlosci",
      kind: "ability",
      name: "Latarnia Światłości",
      page: 263,
      text: "Na początku walki wybierasz cel. Kiedy leczysz innego sojusznika, Latarnia Światłości przywraca swojemu celowi połowę wartości Życia jakie wyleczyłeś. Celem Latarni może zostać sam Paladyn.",
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
    {
      id: "ability:swiatlo:nakladanie_rak",
      kind: "ability",
      name: "Nakładanie Rąk",
      page: 263,
      text: "Leczysz wybranego sojusznika za wartość swojego maksymalnego Życia. Nadmiar przechodzi w formę osłony. Osłona utrzymuje się przez 5 tur. (licząc od kolejnej tury Paladyna, do końca ostatniej tury). Można użyć raz godzinę.",
      circle: 3,
      activation: "aktywna",
      puCost: 3,
      fields: {
        Typ: "natychmiastowe, osłona",
        "Wartość leczenia": "maksymalne Życie rzucającego",
        "Czas rzucania": "1 tura",
        Koszt: "8 Energii",
        Zasięg: "6+1/20 SPT",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 8,
          },
        ],
        range: {
          base: 6,
          scale: {
            characteristic: "SPT",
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
      id: "ability:swiatlo:oczyszczajaca_laska",
      kind: "ability",
      name: "Oczyszczająca Łaska",
      page: 263,
      text: "### Pasywna\n\nzdolność „Oczyszczenie” zdejmuje teraz z celu do 2 wybranych negatywnych efektów magicznych.\n\n### Aktywna\n\nPrzeprowadzasz rytuał zdejmujący potężne klątwy i mroczną magię z celu. Przeprowadzenie rytuału wymaga 2 jednostek Pyłu Magicznego.\n\nW czasie wykonywania obrzędu wykonujesz 3 rzuty przeciwstawne na UM z rzucającym klątwę [rzut za każde 10 minut ukończonego rytuału]. Jeśli Paladyn wygra 2 z tych rzutów, cel zostaje oczyszczony z większej klątwy.\n\nCel rytuału musi być chętny lub unieruchomiony, jak również musi być przytomny. Po zakończeniu obrzędu, Paladyn wie zazwyczaj czy udało mu się zdjąć klątwę.",
      circle: 3,
      activation: "pasywna/aktywna",
      puCost: 1,
      requirements: ["zdolność „Oczyszczenie”, SPT >/= 40, poziom: 14"],
      minLevel: 14,
      fields: {
        Typ: "natychmiastowe, większe oczyszczenie",
        "Czas rzucania": "30 minut",
        Koszt: "2 Punkty Przygotowania",
        Zasięg: "2 j.",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 2,
          },
        ],
        range: {
          base: 2,
        },
        castTime: {
          minutes: 30,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:swiatlo:oczyszczenie"],
          },
          {
            kind: "stat",
            stats: ["SPT"],
            min: 40,
          },
          {
            kind: "level",
            min: 14,
          },
        ],
      ],
    },
    {
      id: "ability:swiatlo:swiatlo_poranka",
      kind: "ability",
      name: "Światło Poranka",
      page: 263,
      text: "Uzdrawiasz wszystkie istoty w stożku.",
      circle: 3,
      activation: "aktywna",
      puCost: 1,
      fields: {
        Typ: "natychmiastowe, stożek",
        "Wartość leczenia": "1d6+1/20 CHA",
        "Czas rzucania": "0,5 tury",
        Koszt: "4 Energii",
        Szansa: "UM",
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
      id: "ability:swiatlo:swiete_uniesienie",
      kind: "ability",
      name: "Święte Uniesienie",
      page: 263,
      text: "Na 3 tury [wliczając turę użycia], zwiększa zakres krytyczny dla twoich zdolności leczących o 30. Można użyć raz godzinę. Niepowodzenie w rzucie na sukces pozwala na powtórzenie rzutu w kolejnych turach.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "4 Energii",
        Szansa: "UM",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 4,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:swiatlo:uswiecone_modlitwy",
      kind: "ability",
      name: "Uświęcone Modlitwy",
      grants: [
        {
          kind: "modifyAbility",
          abilityId: "ability:swiatlo:swiete_swiatlo",
          ops: [{ op: "setCastTime", castTime: { turns: 0.5 } }],
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:swiatlo:obdarowanie_wiara",
          ops: [{ op: "setCastTime", castTime: { turns: 1 } }],
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:swiatlo:obdarowanie_wiara",
          ops: [
            { op: "setValue", value: "healing", formula: "1d12+2+1/10 CHA" },
          ],
          when: { advances: 5 },
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:swiatlo:swiete_swiatlo",
          ops: [{ op: "addRange", amount: 2 }],
          when: { advances: 5 },
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:swiatlo:obdarowanie_wiara",
          ops: [
            { op: "setValue", value: "healing", formula: "1d20+2+1/10 CHA" },
          ],
          when: { advances: 10 },
        },
        {
          kind: "modifyAbility",
          abilityId: "ability:swiatlo:swiete_swiatlo",
          ops: [{ op: "addRange", amount: 2 }],
          when: { advances: 10 },
        },
      ],
      page: 263,
      text: "Skraca czas rzucania „Świętego Światła” do 0,5 tury i „Obdarowania Wiarą” do 1 tury.\n\n### Awanse (5)\n\nZwiększa wartość uzdrowienia z „Obdarowania Wiarą” do 1d12+2+1/10 CHA. Zwiększa zasięg „Świętego Światła” do 10+1/20 PER.\n\n### Awanse (10)\n\nZwiększa wartość uzdrowienia z „Obdarowania Wiarą” do 1d20+2+1/10 CHA. Zwiększa zasięg „Świętego Światła” do 12+1/20 PER.",
      circle: 3,
      activation: "pasywna",
      puCost: 3,
    },
  ],
};

export default data;

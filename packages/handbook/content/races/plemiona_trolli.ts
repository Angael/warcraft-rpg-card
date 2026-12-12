import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:plemiona_trolli",
    kind: "race",
    name: "Plemiona Trolli",
    page: 31,
    images: [
      {
        src: "/wiki/images/origin/plemiona_trolli_trolle_amani.avif",
        page: 31,
        width: 539,
        height: 528,
      },
    ],
    text: "### Prawowici Władcy Świata\n\nTrolle to starożytna rasa, która zamieszkuje niemal wszystkie rejony Azeroth. Od lodowych pustkowi, przez bujne dżungle, po rozpalone pustynie, ich narody zdominowały każdy ekosystem. Niegdyś Imperium Trolli rządziło niemal całym Światem – być może nadchodzi czas, by odzyskali swoje prawowite dziedzictwo.",
    fields: {
      Rozmiar: "średni [2,0-2,5 m]",
      Języki: "wspólny, zandali",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+2 AGY",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 2,
      },
      {
        kind: "ability",
        abilityId: "ability:plemiona_trolli:trollowa_regeneracja",
      },
    ],
  },
  abilities: [
    {
      id: "ability:plemiona_trolli:trollowa_regeneracja",
      kind: "ability",
      name: "Trollowa regeneracja",
      page: 31,
      text: "jeśli troll jest ranny, a nie otrzymał obrażeń w ciągu tej i ostatniej tury, na końcu tury przywraca sobie 1d4-1 punkty [[Życia|keyword:zycie]] (1d2-1 jeśli troll jest nieprzytomny).",
      combat: {
        triggers: [
          {
            on: "manual",
            label: "Koniec tury bez obrażeń",
            gain: [{ pool: { resource: "health" }, amount: "1d4-1" }],
          },
        ],
        passive: [
          {
            kind: "reminder",
            note: "Tylko gdy jesteś ranny i nie otrzymałeś obrażeń w tej ani ostatniej turze, na końcu tury. Nieprzytomny: 1d2-1 zamiast 1d4-1.",
          },
        ],
      },
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:plemiona_trolli:trolle_drakkari",
        kind: "origin",
        name: "Trolle Drakkari",
        page: 31,
        images: [
          {
            src: "/wiki/images/origin/plemiona_trolli_trolle_drakkari.avif",
            page: 31,
            width: 558,
            height: 468,
          },
        ],
        text: "Trolle Drakkari trwały przez tysiąclecia na lodowych połaciach Northrendu. Toczyli wojny z Nerubianami czy Vrykulami, lecz nie mogło się to równać z Inwazją Nieumarłych, która przetoczyła się ostatnio po ich ziemiach. W obliczu zniszczeń trolle zwróciły się przeciwko własnym bóstwom i ukradły im moc. Drakkari przegrały wojnę mimo to, lecz teraz pozbawione są opieki Loa. Czy ich królestwu uda się kiedyś odnaleźć odkupienie?",
        fields: {
          "Cechy rasowe": "+3 STA, +3 CHA, -3 SPT",
          Otrzymuje: "„Sztuka Przetrwania (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STA",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "CHA",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "SPT",
            amount: -3,
          },
          {
            kind: "skillRank",
            skillId: "skill:sztuka_przetrwania",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:plemiona_trolli_trolle_drakkari:upor_polnocy",
          },
        ],
      },
      abilities: [
        {
          id: "ability:plemiona_trolli_trolle_drakkari:upor_polnocy",
          kind: "ability",
          name: "Upór Północy",
          page: 31,
          text: "kiedy obecna wartość [[Życia|keyword:zycie]] Trolla spadnie do 1/3 wartości maksymalnej, jego generacja Energii / Gniewu na początku tury wzrasta o 1.",
          combat: {
            passive: [
              {
                kind: "renewal",
                resource: "energy",
                amount: 1,
                when: [
                  {
                    kind: "healthBelowPercent",
                    percent: 33.333333333333336,
                  },
                ],
              },
              {
                kind: "renewal",
                resource: "rage",
                amount: 1,
                when: [
                  {
                    kind: "healthBelowPercent",
                    percent: 33.333333333333336,
                  },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:plemiona_trolli:trolle_amani",
        kind: "origin",
        name: "Trolle Amani",
        page: 31,
        images: [
          {
            src: "/wiki/images/origin/plemiona_trolli_trolle_amani.avif",
            page: 31,
            width: 539,
            height: 528,
          },
        ],
        text: "### Leśne Trolle Stanowią Odwiecznych Wrogów Wysokich\n\nElfów. Podczas Inwazji Orków, Amani dołączyli do ich siły, by razem pokonać ludzi i elfów. Obecnie to dumne plemię zostało samo, bez sprzymierzeńców. Amani jednak przetrwają i odnajdą swoją zemstę. Pomścić Zul’Jina!",
        fields: {
          "Cechy rasowe": "+3 PER",
          Otrzymuje: "„Akrobatyka (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "PER",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:akrobatyka",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:plemiona_trolli_trolle_amani:pomscic_zul_jina",
          },
        ],
      },
      abilities: [
        {
          id: "ability:plemiona_trolli_trolle_amani:pomscic_zul_jina",
          kind: "ability",
          name: "Pomścić Zul’Jina!",
          page: 31,
          text: "Ty i sojusznicy w promieniu 10 j. możecie wykonać w obecnej / najbliższej turze 1 akcję „Ruch” jako akcję darmową. Dodatkowo po wykonaniu tego ruchu, szansa na sukces kolejnej reakcji rośnie o 10. Można użyć raz na godzinę.",
          combat: {
            effect: {
              kind: "buff",
              duration: { turns: 2 },
              bonuses: [
                {
                  kind: "castTime",
                  scope: { kind: "basicAction", actionId: "action:ruch" },
                  castTime: { free: true },
                },
                {
                  kind: "reminder",
                  note: "Działa na sojuszników do 10 j.: 1 darmowy Ruch w obecnej lub najbliższej turze, a po nim +10 do sukcesu następnej reakcji.",
                },
                {
                  kind: "reminder",
                  note: "Po tym Ruchu +10 do sukcesu kolejnej reakcji.",
                },
              ],
              consumedBy: { kind: "basicAction", actionId: "action:ruch" },
              noManualExit: true,
              target: "ally",
            },
          },
          activation: "aktywna",
          mechanicsCurated: {
            cost: [],
          },
          mechanics: {
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:plemiona_trolli:trolle_gurubashi",
        kind: "origin",
        name: "Trolle Gurubashi",
        page: 31,
        text: "Zamieszkujące południe Wschodnich Królestw dżunglowe Trolle są znane z wyjątkowej brutalności i barbarzyństwa. Ich kapłani parają się mrocznymi rytuałami. Ich społeczność jest obecnie podzielona na liczne plemiona.",
        fields: {
          "Cechy rasowe": "+3 STR, +3 STA, -3 INT",
          Otrzymuje: "„Atletyka (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STR",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "STA",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "INT",
            amount: -3,
          },
          {
            kind: "skillRank",
            skillId: "skill:atletyka",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:plemiona_trolli_trolle_gurubashi:berserker",
          },
        ],
      },
      abilities: [
        {
          id: "ability:plemiona_trolli_trolle_gurubashi:berserker",
          kind: "ability",
          name: "Berserker",
          page: 31,
          text: "kiedy obecna wartość życia Trolla jest poniżej 1/3 wartości maksymalnej, może otrzymać on dodatkowo 0,5 tury w obecnej turze. Efekt może być aktywowany nie częściej niż 1 raz na godzinę.",
          combat: {
            pending: [
              {
                need: "buff",
                note: "Raz na godzinę, poniżej 1/3 Życia, możesz zyskać +0,5 tury w obecnej turze.",
              },
            ],
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:plemiona_trolli:trolle_farraki",
        kind: "origin",
        name: "Trolle Farraki",
        page: 31,
        images: [
          {
            src: "/wiki/images/origin/plemiona_trolli_trolle_farraki.avif",
            page: 31,
            width: 542,
            height: 332,
          },
        ],
        text: "Trolle z plemienia Furii Piasku to prawdziwi mistrzowie przetrwania. Zbudowali swoje państwo na Tanaris – największej pustyni na całym Azeroth. Mimo wielu wojen ze straszliwymi Aquirami i ekstremalnych warunków, ich cywilizacja trwa od tysiącleci.",
        fields: {
          "Cechy rasowe": "+3 SPT, +2 STA, -2 PER",
          Otrzymuje: "„Przeszukiwanie (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "SPT",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "STA",
            amount: 2,
          },
          {
            kind: "characteristic",
            stat: "PER",
            amount: -2,
          },
          {
            kind: "skillRank",
            skillId: "skill:przeszukiwanie",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:plemiona_trolli_trolle_farraki:bogowie_piaskow",
          },
          {
            kind: "ability",
            abilityId: "ability:plemiona_trolli_trolle_farraki:eraka_no_kimbul",
          },
          {
            kind: "ability",
            abilityId:
              "ability:plemiona_trolli_trolle_farraki:elortha_no_shadra",
          },
          {
            kind: "ability",
            abilityId:
              "ability:plemiona_trolli_trolle_farraki:ueetay_no_mueh_zala",
          },
        ],
      },
      abilities: [
        {
          id: "ability:plemiona_trolli_trolle_farraki:bogowie_piaskow",
          kind: "ability",
          name: "Bogowie Piasków",
          page: 31,
          text: "wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:",
          combat: {},
        },
        {
          id: "ability:plemiona_trolli_trolle_farraki:eraka_no_kimbul",
          kind: "ability",
          name: "Eraka no Kimbul",
          page: 31,
          text: "zwiększa Odwagę o 20. Raz na 5 tur możesz wywołać u wybranego wroga w promieniu 3 j. test na Strach (0). Jest to darmowa akcja „Inna”.",
          combat: {},
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Zasięg: "3 j.",
            Odnowienie: "raz na 5 tur",
          },
          mechanics: {
            range: {
              base: 3,
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 5,
              unit: "turn",
            },
          },
          grants: [{ kind: "derivedStat", stat: "courage", amount: 20 }],
        },
        {
          id: "ability:plemiona_trolli_trolle_farraki:elortha_no_shadra",
          kind: "ability",
          name: "Elortha no Shadra",
          page: 31,
          text: "zwiększa szansę na sukces umiejętności „Spostrzegawczość” o 10. Raz na 5 tur możesz wyciszyć istotę w promieniu do 10 j. Jest to pewna akcja darmowa typu „Inne”.",
          combat: {},
          grants: [
            {
              kind: "skillChance",
              skillId: "skill:spostrzegawczosc",
              amount: 10,
            },
          ],
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Zasięg: "10 j.",
            Szansa: "pewne",
            Odnowienie: "raz na 5 tur",
          },
          mechanics: {
            range: {
              base: 10,
            },
            castTime: {
              free: true,
            },
            cooldown: {
              every: 5,
              unit: "turn",
            },
          },
        },
        {
          id: "ability:plemiona_trolli_trolle_farraki:ueetay_no_mueh_zala",
          kind: "ability",
          name: "Ueetay no Mueh'Zala",
          page: 31,
          text: "kiedy wróg w promieniu 10 j. traci przytomność lub umiera, regenerujesz 1 Energii / Gniewu. Może wystąpić maksymalnie raz za wroga.",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Odzyskaj 1 Energii / Gniewu, gdy wróg do 10 j. umrze lub straci przytomność, maksymalnie raz za wroga.",
              },
            ],
          },
        },
      ],
    },
  ],
};

export default data;

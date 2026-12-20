import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:orkowie",
    kind: "race",
    name: "Orkowie",
    page: 28,
    images: [
      {
        src: "/wiki/images/origin/orkowie_orkowie_hordy.avif",
        page: 28,
        width: 858,
        height: 854,
      },
    ],
    text: "### Plemiona Draenoru\n\nOrkowie wywodzą się ze świata o nazwie Draenor. Tworzyli społeczeństwo pełne szacunku do duchów natury i przodków, które podzielone było na liczne klany.\n\n### Pakt Mannorotha\n\nDraenor został odnaleziony przez siły Legionu. Demony oszukały orkowych liderów, obiecując im siłę i dostatek dla wszystkich plemion. Większość Orków wypiła krew potężnego Mannorotha, poddając się mu tym samym nieświadomie w niewolę. W zamian za siłę, stali się pionkami w planach Władców Legionu.\n\n### Niewola i Wojny\n\n### Armia Zniewolonych Orków Wyruszyła przez Mroczny\n\nPortal do obcego świata. Rozpoczęła się wielka inwazja. To właśnie by ją powstrzymać, zawarte zostało Przymierze.\n\n- +12 Odwagi",
    fields: {
      Rozmiar: "średni [1,6-2,0 m]",
      Języki: "wspólny, orczy",
      "Cechy rasowe": "+2 STR",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STR",
        amount: 2,
      },
      {
        kind: "ability",
        abilityId: "ability:orkowie:szal_bitewny",
      },
    ],
  },
  abilities: [
    {
      id: "ability:orkowie:szal_bitewny",
      kind: "ability",
      name: "Szał bitewny",
      page: 28,
      text: "otrzymanie obrażeń zwiększa szansę na trafienie krytyczne do najbliższego końca twojej tury o 5% (może się kumulować do 2 ładunków).",
      combat: {
        counters: [
          {
            id: "szal",
            name: "Szał bitewny",
            max: 2,
            resetOn: "fightEnd",
          },
        ],
        triggers: [
          {
            on: "damageTaken",
            gain: [
              {
                pool: {
                  counter: "szal",
                },
                amount: 1,
              },
            ],
          },
          {
            on: "turnEnd",
            gain: [
              {
                pool: {
                  counter: "szal",
                },
                amount: -2,
              },
            ],
          },
        ],
        passive: [
          {
            kind: "critRange",
            scope: {
              kind: "all",
            },
            amount: 5,
            when: [
              {
                kind: "poolAtLeast",
                pool: {
                  counter: "szal",
                },
                amount: 1,
              },
            ],
          },
          {
            kind: "critRange",
            scope: {
              kind: "all",
            },
            amount: 5,
            when: [
              {
                kind: "poolAtLeast",
                pool: {
                  counter: "szal",
                },
                amount: 2,
              },
            ],
          },
        ],
      },
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:orkowie:orkowie_maghar",
        kind: "origin",
        name: "Orkowie Mag’har",
        page: 28,
        images: [
          {
            src: "/wiki/images/origin/orkowie_orkowie_maghar.avif",
            page: 28,
            width: 550,
            height: 521,
          },
        ],
        text: "Nie wszyscy Orkowie wpadli w sidła Legionu i wypili demoniczną krew. Zachowali oni naturalny kolor skóry, kultywują swoje pradawne, szamanistyczne tradycje i kult Przodków. Są skupieni na walce o przetrwanie w co raz to mniej gościnnym świecie, jednak nigdy nie zapominają o honorze i treningu w świętych, rytualnych walkach.",
        fields: {
          Przynależność: "Horda lub Neutralne",
          "Cechy rasowe": "+3 SPT",
          Otrzymuje: "„Sztuka Przetrwania (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "SPT",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:sztuka_przetrwania",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:orkowie_orkowie_maghar:ochrona_przodkow",
          },
        ],
      },
      abilities: [
        {
          id: "ability:orkowie_orkowie_maghar:ochrona_przodkow",
          kind: "ability",
          name: "Ochrona Przodków",
          page: 28,
          text: "prosisz przodków o pomoc. Generujesz 1d6+2 punktów Energii / Gniewu i zwiększasz swoją Odporność na Magię o 5 do początku swojej kolejnej tury. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne”.",
          combat: {
            effect: {
              kind: "buff",
              bonuses: [
                {
                  kind: "stat",
                  grant: {
                    kind: "derivedStat",
                    stat: "magicResistance",
                    amount: 5,
                  },
                },
              ],
              noManualExit: true,
              triggers: [{ on: "turnStart", endsEffect: true }],
            },
            triggers: [
              {
                on: "use",
                scope: {
                  kind: "ability",
                  abilityId: "ability:orkowie_orkowie_maghar:ochrona_przodkow",
                },
                gain: [
                  {
                    pool: { resource: "energy" },
                    amount: "1d6+2",
                    or: [{ resource: "rage" }],
                  },
                ],
              },
            ],
            passive: [{ kind: "reminder", note: "Można użyć raz na godzinę." }],
          },
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Szansa: "pewne",
          },
          mechanics: {
            castTime: {
              free: true,
            },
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
        id: "origin:orkowie:spaczeni_orkowie",
        kind: "origin",
        name: "Spaczeni Orkowie",
        page: 28,
        images: [
          {
            src: "/wiki/images/origin/orkowie_spaczeni_orkowie.avif",
            page: 28,
            width: 590,
            height: 493,
          },
        ],
        text: "Niektórym Orkom nie wystarczyła siła paktu Mannorotha – pragnąc coraz więcej mocy, poczęli regularnie pić krew demonów. Są teraz silniejsi, szybsi i bystrzejsi, lecz ich ciała zostały wykrzywione przez niestabilne moce na obraz demonów. Zaprzedali swoją duszę w zamian za potęgę.",
        fields: {
          Przynależność: "Neutralne",
          "Cechy rasowe": "+2 STR, +2 INT, +2 AGY, -2 SPT",
          Otrzymuje: "„Zastraszanie & Przesłuchiwanie (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STR",
            amount: 2,
          },
          {
            kind: "characteristic",
            stat: "INT",
            amount: 2,
          },
          {
            kind: "characteristic",
            stat: "AGY",
            amount: 2,
          },
          {
            kind: "characteristic",
            stat: "SPT",
            amount: -2,
          },
          {
            kind: "skillRank",
            skillId: "skill:zastraszanie_przesluchiwanie",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:orkowie_spaczeni_orkowie:buzujaca_krew",
          },
        ],
      },
      abilities: [
        {
          id: "ability:orkowie_spaczeni_orkowie:buzujaca_krew",
          kind: "ability",
          name: "Buzująca Krew",
          page: 28,
          text: "kiedy otrzymujesz obrażenia, generujesz 1 punkt Energii / Gniewu. Może zadziałać maksymalnie raz na turę.",
          combat: {
            triggers: [
              {
                on: "damageTaken",
                perTurn: 1,
                gain: [
                  {
                    pool: {
                      resource: "energy",
                    },
                    amount: 1,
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
        id: "origin:orkowie:orkowie_hordy",
        kind: "origin",
        name: "Orkowie Hordy",
        page: 28,
        images: [
          {
            src: "/wiki/images/origin/orkowie_orkowie_hordy.avif",
            page: 28,
            width: 858,
            height: 854,
          },
        ],
        text: "Po przegranych wojnach, Orkowie byli zniewoleni, resztę swoich dni mieli spędzić w specjalnych obozach. Młody Ork o imieniu Thrall zjednoczył grupy Orków chowające się po lasach i uwolnił współbraci z obozów. Następnie poprowadził ich przez Ocean, do odległej krainy Kalimdor, gdzie Orkowie założyli swój nowy dom. Powstała Nowa Horda, Horda pełna honoru i dumy.",
        fields: {
          Przynależność: "Horda",
          "Cechy rasowe": "+3 STA",
          Otrzymuje: "„Atletyka (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STA",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:atletyka",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:orkowie_orkowie_hordy:lok_tar_ogar",
          },
        ],
      },
      abilities: [
        {
          id: "ability:orkowie_orkowie_hordy:lok_tar_ogar",
          kind: "ability",
          name: "Lok’tar Ogar!",
          page: 28,
          text: "zwiększasz szansę na sukces kolejnej akcji swojej i sojuszników o 10. Do końca swoich kolejnych tur otrzymujecie odporność na efekty kontroli tłumu. Jest to darmowa, pewna akcja „Inne”. Można użyć raz na godzinę. Można użyć jako reakcji.",
          combat: {
            effect: {
              kind: "buff",
              bonuses: [
                { kind: "chance", scope: { kind: "all" }, amount: 10 },
                {
                  kind: "reminder",
                  note: "Działa na sojuszników: +10 do sukcesu kolejnej akcji i odporność na kontrolę tłumu do końca ich kolejnych tur.",
                },
                {
                  kind: "reminder",
                  note: "Odporność na kontrolę tłumu trwa do końca twojej kolejnej tury, także po wykorzystaniu premii do sukcesu.",
                },
              ],
              consumedBy: { kind: "all" },
              noManualExit: true,
              target: "ally",
            },
            ways: [
              {
                id: "akcja",
                label: "Akcja darmowa",
                mechanics: { castTime: { free: true } },
              },
              {
                id: "reakcja",
                label: "Reakcja",
                mechanics: { castTime: { free: true } },
              },
            ],
          },
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Szansa: "pewne",
          },
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "hour",
            },
          },
        },
      ],
    },
  ],
};

export default data;

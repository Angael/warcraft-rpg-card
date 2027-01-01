import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:krasnoludy",
    kind: "race",
    name: "Krasnoludy",
    page: 22,
    images: [
      {
        src: "/wiki/images/origin/krasnoludy_klan_miedziobrodych.avif",
        page: 22,
        width: 567,
        height: 571,
      },
    ],
    text: "### Dzieci Tytanów\nSami Tytani stworzyli Krasnoludy, by Ci pomagali im kształtować wczesny Świat. Początkowo byli stworzeniami ze skały i metalu, lecz po tysiącleciach ich skóra stała się delikatna, a ich władza nad ziemią przeminęła.\n\nKrasnoludy to potężna, dumna rasa, która włada znaczną częścią powierzchni Wschodnich Królestw. Rzadko opuszcza ona swoje fortece, lecz gdy bitwa wzywa, podnoszą się by bronić swoich przyjaciół i sojuszników z niezrównaną odwagą i męstwem.\n\n### Trzy Klany\nSpołeczność Krasnoludów dzieli się na trzy główne klany: Miedziobrodych, Czarnorytnych i Dzikie Młoty. Różnią się one kulturą, tradycjami czy wierzeniami. Niegdyś były w stanie ciągłych konfliktów, obecnie jednak są rządzone wspólnie przez Radę Trzech Młotów.",
    fields: {
      Rozmiar: "średni [1,15 - 1,4 m]",
      Języki: "wspólny, krasnoludzki",
      Przynależność: "Przymierze",
      "Cechy rasowe": "+4 STA, -2 AGY",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STA",
        amount: 4,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: -2,
      },
      {
        kind: "ability",
        abilityId: "ability:krasnoludy:pragnienie_odkryc",
      },
      {
        kind: "ability",
        abilityId: "ability:krasnoludy:mocarna_glowa",
      },
    ],
  },
  abilities: [
    {
      id: "ability:krasnoludy:pragnienie_odkryc",
      kind: "ability",
      name: "Pragnienie odkryć",
      page: 22,
      text: "za każdy przedmiot magiczny, z którego w danej chwili korzysta Krasnolud, jego Duch (SPT) i Żywotność (STA) wzrastają o 1.",
      grants: [
        {
          kind: "characteristic",
          stat: "SPT",
          amount: 0,
          per: { of: "magicalItems", every: 1 },
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 0,
          per: { of: "magicalItems", every: 1 },
        },
      ],
    },
    {
      id: "ability:krasnoludy:mocarna_glowa",
      kind: "ability",
      name: "Mocarna Głowa",
      page: 22,
      text: "przy wykonywaniu testów na wpływ alkoholu, rzucasz 2 razy i wybierasz wynik.",
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:krasnoludy:klan_dzikiego_mlota",
        kind: "origin",
        name: "Klan Dzikiego Młota",
        page: 22,
        images: [
          {
            src: "/wiki/images/origin/krasnoludy_klan_dzikiego_mlota.avif",
            page: 22,
            width: 592,
            height: 502,
          },
        ],
        text: "Krasnoludy z klanu Dzikiego Młota słyną z niesłychanej zaciekłości i niezłomności. Głęboko cenią Naturę i wielką estymą darzą filozofie szamańskie. Znani są z niezwykłej więzi łączącej ich z majestatycznymi gryfami – nie traktują ich jak wierzchowce, a jako równych sobie przyjaciół, z którymi się wychowują i dorastają.",
        fields: {
          "Cechy rasowe": "+3 AGY",
          Otrzymuje: "„Jeździectwo (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "AGY",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:jezdziectwo",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:krasnoludy_klan_dzikiego_mlota:tatuaze_burzy",
          },
        ],
      },
      abilities: [
        {
          id: "ability:krasnoludy_klan_dzikiego_mlota:tatuaze_burzy",
          kind: "ability",
          name: "Tatuaże Burzy",
          grants: [
            {
              kind: "derivedStat",
              stat: "criticalChance",
              amount: 4,
              when: { share: { of: "health", below: [1, 3] } },
            },
            {
              kind: "movement",
              movement: 1,
              charge: 1,
              run: 2,
              when: { share: { of: "health", below: [1, 3] } },
            },
          ],
          page: 22,
          text: "kiedy posiadasz mniej niż 1/3 swojego maksymalnego [[Życia|keyword:zycie]], twoja szansa na trafienie krytyczne rośnie o 4%, a zasięg ruchu o +1/+1/+2.",
        },
      ],
    },
    {
      origin: {
        id: "origin:krasnoludy:klan_czarnorytnych",
        kind: "origin",
        name: "Klan Czarnorytnych",
        page: 22,
        images: [
          {
            src: "/wiki/images/origin/krasnoludy_klan_czarnorytnych.avif",
            page: 22,
            width: 517,
            height: 555,
          },
        ],
        text: "Przez wiele dziesięcioleci, Klan Czarnorytnych musiał służyć przerażającemu Władcy Ognia. Niewola nigdy nie złamała jednak ducha walki odważnych Krasnoludów. Teraz, kiedy Mroczna Kuźnia stała się wolna spod tyranii Ragnarosa, nastał czas by lud ten ponownie odnalazł swoje miejsce na Świecie.",
        fields: {
          "Cechy rasowe": "+3 PER",
          Otrzymuje: "„Majsterkowanie (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "PER",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:majsterkowanie",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:krasnoludy_klan_czarnorytnych:ognista_krew",
          },
        ],
      },
      abilities: [
        {
          id: "ability:krasnoludy_klan_czarnorytnych:ognista_krew",
          kind: "ability",
          name: "Ognista Krew",
          page: 22,
          text: "zyskujesz możliwość oczyszczenia jednego z negatywnych efektów magicznych, którym jesteś objęty. Jeśli Ci się to uda, regenerujesz 3 punkty [[Życia|keyword:zycie]]. Jest to pewna akcja darmowa „Inne” o koszcie 3 punktów Energii / Gniewu. Można użyć raz na turę.",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Koszt: "3 Energii / Gniewu",
            Szansa: "pewne",
          },
          mechanics: {
            castTime: {
              free: true,
            },
            cooldown: {
              every: 1,
              unit: "turn",
            },
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:krasnoludy:klan_miedziobrodych",
        kind: "origin",
        name: "Klan Miedziobrodych",
        page: 22,
        images: [
          {
            src: "/wiki/images/origin/krasnoludy_klan_miedziobrodych.avif",
            page: 22,
            width: 567,
            height: 571,
          },
        ],
        text: "Dumny klan, który ma swoją siedzibę w starożytnej fortecy Żelaznej Kuźni. Są znani jako niezrównani sojusznicy, którzy nigdy nie łamią danego słowa. Wysoko cenią swój honor, swoją Krasnoludzką dumę. Są bliskimi sprzymierzeńcami Ludzi ze Stormwind i Gnomów.",
        fields: {
          "Cechy rasowe": "+3 STR",
          Otrzymuje: "„Majsterkowanie (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STR",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:majsterkowanie",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId:
              "ability:krasnoludy_klan_miedziobrodych:forma_z_kamienia",
          },
        ],
      },
      abilities: [
        {
          id: "ability:krasnoludy_klan_miedziobrodych:forma_z_kamienia",
          kind: "ability",
          name: "Forma z kamienia",
          grants: [
            {
              kind: "armor",
              amount: 5,
              when: {
                active:
                  "ability:krasnoludy_klan_miedziobrodych:forma_z_kamienia",
              },
            },
          ],
          page: 22,
          text: "zwiększa [[Pancerz|keyword:pancerz]] krasnoluda o 5. Działa do początku następnej tury krasnoluda. Aktywacja „Formy z kamienia” usuwa z krasnoluda 1 negatywny (wybrany) efekt. Można użyć raz na godzinę, jako darmowej akcji „Inne”.",
          activation: "aktywna",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Odnowienie: "raz na godzinę",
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

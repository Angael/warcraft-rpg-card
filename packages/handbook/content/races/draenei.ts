import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:draenei",
    kind: "race",
    name: "Draenei",
    page: 25,
    images: [
      {
        src: "/wiki/images/origin/draenei_draenei_z_exodaru.avif",
        page: 25,
        width: 599,
        height: 380,
      },
    ],
    text: "### Eredarowie & Argus\nEredarowie są starożytną rasą, która zrodziła się na odległej planecie o nazwie Argus. Przez tysiące lat, ich cywilizacja rozwijała się w pokoju i dobrobycie. Opanowali oni niemal do perfekcji tajniki magii i wszelkiego rzemiosła. Rządzeni byli przez trójkę najmądrzejszych Eredarów: Velena, Archimonda i Kil’Jaedena, którzy tworzyli Triumwirat. Ich dobrobyt miał być wkrótce jednak zakłócony – ich moc została bowiem dostrzeżona przez samego Sargerasa, Upadłego Tytana i stwórcę Legionu.\n\n### Sargeras & Wygnani\nSargeras ukazał się przywódcom Eredarów. Proponował im moc, wiedzę i dostatek, jakiego nie mogli sobie wyobrazić. Archimond i Kil’Jaeden zostali uwiedzeni przez obietnice boskiej istoty i jej chwałę – zamierzali postępować zgodnie z wszystkimi jej poleceniami. Velen jako jedyny miał wątpliwości. Podczas gdy medytował, objawiło mu się Naaru, istota stworzona z czystego Światła. Ostrzegła przywódcę o złych zamiarach Sargerasa i umożliwiła mu ucieczkę z rąk Tytana. Ona i jej podobne byty, miały przybyć na Argus w okrętach z magii i kryształu, by zabrać w gwiazdy tych, którzy oprą się pokusom. Velen i Ci, którzy mu zaufali, udali się na banicję i przyjęli miano Draenei, co oznacza „Wygnani”.",
    fields: {
      Rozmiar: "duży [1,9-2,5 m]",
      Języki: "wspólny, draenei",
      "Cechy rasowe": "+2 SPT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "SPT",
        amount: 2,
      },
      {
        kind: "ability",
        abilityId: "ability:draenei:meczenski_zywot",
      },
    ],
  },
  abilities: [
    {
      id: "ability:draenei:meczenski_zywot",
      kind: "ability",
      name: "Męczeński Żywot",
      page: 25,
      text: "otrzymanie obrażeń (z rąk wroga) generuje Ci 1 punkt Energii (lub Gniewu). Może zadziałać maksymalnie 2 razy na turę.",
      combat: {
        triggers: [
          {
            on: "damageTaken",
            perTurn: 2,
            when: [
              {
                kind: "judged",
                note: "Jeśli obrażenia zadał wróg, zyskujesz 1 Energii lub Gniewu, maksymalnie 2 razy na turę.",
              },
            ],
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
  origins: [
    {
      origin: {
        id: "origin:draenei:draenei_z_exodaru",
        kind: "origin",
        name: "Draenei z Exodaru",
        page: 25,
        images: [
          {
            src: "/wiki/images/origin/draenei_draenei_z_exodaru.avif",
            page: 25,
            width: 599,
            height: 380,
          },
        ],
        text: "Velen podróżował wśród gwiazd przez wiele tysiącleci. W tym czasie odnalazł wiele żyznych światów, jednak tym, na którym Draenei zawitali na najdłużej okazała się planeta Draenor. Jej mieszkańcami byli pokojowi, plemienni Orkowie, prymitywne Ogry i zadufane w sobie Arakkoa. Kiedy jednak Legion ponownie odnalazł Draenei i spaczył Orków, by Ci im służyli, Velen musiał znowu ratować się ucieczką. Ponownie wyruszyli w długą drogę, tym razem znajdując planetę zwaną Azeroth.",
        fields: {
          Przynależność: "Przymierze",
          "Cechy rasowe": "+3 STA",
          Otrzymuje: "„Mistycyzm (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STA",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:mistycyzm",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:draenei_draenei_z_exodaru:dar_naaru",
          },
        ],
      },
      abilities: [
        {
          id: "ability:draenei_draenei_z_exodaru:dar_naaru",
          kind: "ability",
          name: "Dar Naaru",
          page: 25,
          text: "przywraca celowi w zasięgu 10 j. 1d6+2 [[Życia|keyword:zycie]]. Można użyć trzy razy na dzień, raz na dwie tury, jako darmowej, pewnej akcji „Inne”.",
          combat: {
            pending: [
              {
                need: "usesPerDay",
                note: "Maksymalnie 3 użycia na dzień.",
              },
            ],
          },
          activation: "aktywna",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Zasięg: "10 j.",
            Szansa: "pewne",
            Odnowienie: "raz na 2 tury, 3 razy na dzień",
          },
          mechanicsCurated: {
            cost: [],
            cooldown: {
              every: 2,
              unit: "turn",
            },
          },
          mechanics: {
            range: {
              base: 10,
            },
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:draenei:armia_swiatlosci",
        kind: "origin",
        name: "Armia Światłości",
        page: 25,
        images: [
          {
            src: "/wiki/images/origin/draenei_armia_swiatlosci.avif",
            page: 25,
            width: 607,
            height: 385,
          },
        ],
        text: "W dniu ucieczki Draenei z Argus, ku gwiazdom ruszyło wiele kryształowych okrętów. Większość podążyła za Prorokiem Velenem, by odnaleźć gdzieś wśród światła obcych słońc swój nowy dom. Część jednak zdecydowała się obrać drogę zemsty, drogę wojny. Przez tysiąclecia prowadzili oni walki partyzanckie przeciwko Legionowi, tytułując się Armią Światłości. Nie spoczną, póki zło nie zostanie całkowicie wykorzenione.",
        fields: {
          Przynależność: "Przymierze",
          "Cechy rasowe": "+3 STA, +2 SPT, -2 INT",
          Otrzymuje: "„Przekonywanie & Dyplomacja (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STA",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "SPT",
            amount: 2,
          },
          {
            kind: "characteristic",
            stat: "INT",
            amount: -2,
          },
          {
            kind: "skillRank",
            skillId: "skill:przekonywanie_dyplomacja",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:draenei_armia_swiatlosci:gniew_naaru",
          },
        ],
      },
      abilities: [
        {
          id: "ability:draenei_armia_swiatlosci:gniew_naaru",
          kind: "ability",
          name: "Gniew Naaru",
          page: 25,
          text: "zadajesz celowi w zasięgu 10 j. 1d6+2 punktów natychmiastowych obrażeń [[przebijających|keyword:przebijajace]]. Można użyć trzy razy na dzień, raz na dwie tury, jako darmowej, pewnej akcji „Inne”.",
          combat: {
            pending: [
              {
                need: "usesPerDay",
                note: "Maksymalnie 3 użycia na dzień.",
              },
            ],
          },
          activation: "aktywna",
          fields: {
            Typ: "Inne",
            "Czas rzucania": "darmowe",
            Zasięg: "10 j.",
            Szansa: "pewne",
            Odnowienie: "raz na 2 tury, 3 razy na dzień",
          },
          mechanicsCurated: {
            cost: [],
            cooldown: {
              every: 2,
              unit: "turn",
            },
          },
          mechanics: {
            range: {
              base: 10,
            },
            castTime: {
              free: true,
            },
          },
        },
      ],
    },
    {
      origin: {
        id: "origin:draenei:zlamani",
        kind: "origin",
        name: "Złamani",
        page: 25,
        images: [
          {
            src: "/wiki/images/origin/draenei_zlamani.avif",
            page: 25,
            width: 596,
            height: 477,
          },
        ],
        text: "Ci Draenei, którym nie udało się opuścić Draenoru, musieli uciekać się do szukania schronień w niedostępnych lasach i moczarach. Wraz z upływem czasu, niestabilna energia Fel wywierała coraz większy wpływ na ich ciała. Z czasem Światło przestało słuchać ich modlitw, a ciała stały się zmutowanymi korpusami. Mimo, że zostali „złamani”, Draenei nie zamierzają się poddać, dopóki tli się jeszcze w ich sercach choćby niewielka nadzieja.\n\n- +1 Odporności na Magię",
        fields: {
          Przynależność: "Neutralne",
          "Cechy rasowe": "+3 AGY, +3 PER, -3 CHA",
          Otrzymuje: "„Ukrycie (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "AGY",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "PER",
            amount: 3,
          },
          {
            kind: "characteristic",
            stat: "CHA",
            amount: -3,
          },
          {
            kind: "skillRank",
            skillId: "skill:ukrycie",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:draenei_zlamani:sciezka_przez_cienie",
          },
        ],
      },
      abilities: [
        {
          id: "ability:draenei_zlamani:sciezka_przez_cienie",
          kind: "ability",
          name: "Ścieżka przez Cienie",
          page: 25,
          text: "Złamany ma możliwość wejścia w magiczne Ukrycie. Szansa na sukces równa „Ukrycie”+20, czas rzucania: darmowe, koszt: 2 Energii. Ukrycie utrzymuje się 10 minut. Można użyć trzy razy dziennie, nie częściej niż raz na godzinę.",
          combat: {
            effect: {
              kind: "buff",
              duration: {
                minutes: 10,
              },
              bonuses: [
                {
                  kind: "reminder",
                  note: "Jesteś w magicznym Ukryciu.",
                },
              ],
            },
            pending: [
              {
                need: "usesPerDay",
                note: "Maksymalnie 3 użycia na dzień.",
              },
            ],
          },
          activation: "aktywna",
          fields: {
            "Czas rzucania": "darmowe",
            Koszt: "2 Energii",
            Szansa: "„Ukrycie”+20",
            Odnowienie: "raz na godzinę, 3 razy dziennie",
          },
          mechanicsCurated: {
            cooldown: {
              every: 1,
              unit: "hour",
            },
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
      ],
    },
  ],
};

export default data;

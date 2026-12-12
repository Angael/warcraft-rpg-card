import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:vrykule",
    kind: "race",
    name: "Vrykule",
    page: 46,
    images: [
      {
        src: "/wiki/images/origin/vrykule_nadmorskie_klany.avif",
        page: 46,
        width: 600,
        height: 586,
      },
    ],
    text: "### Olbrzymy z Północy\n\nVrykule to rasa przerażających pół-olbrzymów wywodząca się z terytoriów niegościnnej Północnej Grani. Ich tajemniczą, wojowniczą kulturę przenika dążenie do śmierci w boju, by zasłużyć na trafienie do Sal Męstwa. Wiele Klanów lubuje się w tresurze straszliwych proto-smoków.",
    fields: {
      Rozmiar: "duży [3,3-4,1 m]",
      "Cechy rasowe": "+2 STR, +2 STA, -2 SPT",
      Języki: "wspólny, vrykul",
      Przynależność: "Neutralne",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STR",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: -2,
      },
      {
        kind: "ability",
        abilityId: "ability:vrykule:heroiczna_saga",
      },
    ],
  },
  abilities: [
    {
      id: "ability:vrykule:heroiczna_saga",
      kind: "ability",
      name: "Heroiczna Saga",
      page: 46,
      text: "użycie akcji „Trybu Heroicznego” zwiększa współczynnik doświadczenia postaci do początku następnej sesji o 25% (efekt nie kumuluje się). Na początku każdej sesji postać ma szansę zregenerować jeden ze zniszczonych Punktów Przeznaczenia równą 10+1/2 poziomu %.",
      combat: {
        pending: [
          {
            need: "trigger",
            note: "Akcja Trybu Heroicznego: +25% doświadczenia do początku następnej sesji, bez kumulacji. Na początku sesji 10+1/2 poziomu % szansy na odzyskanie 1 zniszczonego Punktu Przeznaczenia.",
          },
        ],
      },
    },
  ],
  origins: [
    {
      origin: {
        id: "origin:vrykule:klany_burzowych_szczytow",
        kind: "origin",
        name: "Klany Burzowych Szczytów",
        page: 46,
        images: [
          {
            src: "/wiki/images/origin/vrykule_klany_burzowych_szczytow.avif",
            page: 46,
            width: 557,
            height: 514,
          },
        ],
        text: "Klany Vrykuli zamieszkujące na dalekiej północy Północnej Grani zdają się być dotknięte przez burzę i mróz. Od południowych krewnych odróżnia je skóra o błękitnych odcieniach, jak również niemal fanatyczne oddanie swoim bóstwom. Wiele z tych klanów cechuje matriarchalne społeczeństwo i silniejsze skupienie wokół praw i tradycji.",
        fields: {
          "Cechy rasowe": "+5 SPT, -2 AGY",
          Otrzymuje: "„Mistycyzm (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "SPT",
            amount: 5,
          },
          {
            kind: "characteristic",
            stat: "AGY",
            amount: -2,
          },
          {
            kind: "skillRank",
            skillId: "skill:mistycyzm",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:vrykule_klany_burzowych_szczytow:gniew_thorima",
          },
        ],
      },
      abilities: [
        {
          id: "ability:vrykule_klany_burzowych_szczytow:gniew_thorima",
          kind: "ability",
          name: "Gniew Thorima",
          page: 46,
          text: "pierwsza instancja obrażeń zadana danemu wrogowi w ciągu godziny zostaje zwiększona o 1d4+1 punktów obrażeń [Błyskawica].",
          combat: {
            passive: [
              {
                kind: "damage",
                scope: { kind: "all" },
                amount: "1d4+1",
                when: [
                  {
                    kind: "judged",
                    note: "Pierwsze obrażenia zadane danemu wrogowi w ciągu godziny (Błyskawica).",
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
        id: "origin:vrykule:ymirjar",
        kind: "origin",
        name: "Ymirjar",
        page: 46,
        images: [
          {
            src: "/wiki/images/origin/vrykule_ymirjar.avif",
            page: 46,
            width: 557,
            height: 539,
          },
        ],
        text: "Mimo surowej i nieustępliwej natury, niektóre klany poddały się panowaniu Króla Lisza. Ich członkowie poczęli czcić go jako Boga Śmierci, a jego nienaturalne „dary” stały się uznawane za błogosławieństwa.",
        fields: {
          "Cechy rasowe": "+5 STA, -2 CHA",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "STA",
            amount: 5,
          },
          {
            kind: "characteristic",
            stat: "CHA",
            amount: -2,
          },
          {
            kind: "ability",
            abilityId: "ability:vrykule_ymirjar:wola_nieumarlego",
          },
          {
            kind: "ability",
            abilityId: "ability:vrykule_ymirjar:przegnily_umysl",
          },
        ],
      },
      abilities: [
        {
          id: "ability:vrykule_ymirjar:wola_nieumarlego",
          kind: "ability",
          name: "Wola Nieumarłego",
          page: 46,
          text: "kiedy Nieumarły używa Punktu Przeznaczenia, przywraca sobie (1+1/5 poziomu) d4 brakujących punktów [[Życia|keyword:zycie]]. Jeśli postać wykonuje przerzut wyniku testu na „Koncentrację” i nie zda, wynik liczy się jako jeden stopień sukcesu.\n- Istota jest Nieumarła. Otrzymuje „Wytrzymałość (1)”",
          combat: {
            passive: [
              {
                kind: "reminder",
                note: "Nieudany przerzut testu Koncentracji liczy się jako 1 stopień sukcesu.",
              },
            ],
            triggers: [
              {
                on: "manual",
                label: "Użyty Punkt Przeznaczenia",
                gain: [
                  { pool: { resource: "health" }, amount: "(1+1/5 poziomu)d4" },
                ],
              },
            ],
          },
          grants: [
            {
              kind: "skillRank",
              skillId: "skill:wytrzymalosc",
              rank: 1,
            },
          ],
        },
        {
          id: "ability:vrykule_ymirjar:przegnily_umysl",
          kind: "ability",
          name: "Przegniły Umysł",
          page: 46,
          text: "podnosi wartość Progu Obłędu o 25.",
          combat: {},
          grants: [
            { kind: "derivedStat", stat: "insanityThreshold", amount: 25 },
          ],
        },
      ],
    },
    {
      origin: {
        id: "origin:vrykule:nadmorskie_klany",
        kind: "origin",
        name: "Nadmorskie Klany",
        page: 46,
        images: [
          {
            src: "/wiki/images/origin/vrykule_nadmorskie_klany.avif",
            page: 46,
            width: 600,
            height: 586,
          },
        ],
        text: "Większość Vrykuli prowadzi żywot wojowników i łupieżców. Na swoich długich okrętach napadają odległe wybrzeża, grabiąc ich bogactwa, a następnie znikając wśród morza. Największa część populacji Vrykuli zamieszkuje południowo-wschodnie rejony Północnej Grani, jednak osiedla tej rasy odnaleźć można też m.in. na Złamanych Wyspach, okolicach Kul’Tirasu, a nawet na wyspach Mórz Południowych. Żaden statek ani wioska, nie mogą się czuć całkowicie bezpieczne.",
        fields: {
          "Cechy rasowe": "+3 PER",
          Otrzymuje: "„Żegluga & Nawigacja (1)”",
        },
        grants: [
          {
            kind: "characteristic",
            stat: "PER",
            amount: 3,
          },
          {
            kind: "skillRank",
            skillId: "skill:zegluga_nawigacja",
            rank: 1,
          },
          {
            kind: "ability",
            abilityId: "ability:vrykule_nadmorskie_klany:atak_lupiezcy",
          },
        ],
      },
      abilities: [
        {
          id: "ability:vrykule_nadmorskie_klany:atak_lupiezcy",
          kind: "ability",
          name: "Atak Łupieżcy",
          page: 46,
          text: "postać posiada dodatkowy zasób „Łupienie”(maksymalnie 20 ładunków). Postać zaczyna walkę z ilością ładunków równą ilości widzianych przez siebie wrogów w zasięgu do 25 j. Jeśli w ciągu tury postać wykonała rzut na obrażenia, zyskuje na jej koniec dodatkowy 1 ładunek. Za koszt 5 ładunków, postać może wzmocnić jedną ze swoich akcji ofensywnych (nie obszarowe, nie grad), by zwiększyć jej obrażenia o 1d4. Po ukończonej walce, szansa na sukces „Przeszukiwania” w zamiarze ograbienia celu tego ataku rośnie o 10, a ilość znalezionych monet lub podobnych dóbr niemagicznych może być większa nawet o 20%.",
          combat: {
            counters: [{ id: "lupienie", name: "Łupienie", max: 20 }],
            triggers: [
              {
                on: "turnEnd",
                when: [
                  {
                    kind: "judged",
                    note: "Jeśli w tej turze wykonałeś rzut na obrażenia, zyskaj 1 ładunek Łupienia.",
                  },
                ],
                gain: [{ pool: { counter: "lupienie" }, amount: 1 }],
              },
              {
                on: "manual",
                label: "Wzmocnij atak (5 Łupienia)",
                when: [
                  {
                    kind: "poolAtLeast",
                    pool: { counter: "lupienie" },
                    amount: 5,
                  },
                ],
                gain: [{ pool: { counter: "lupienie" }, amount: -5 }],
              },
            ],
            passive: [
              {
                kind: "reminder",
                note: "Na początku walki ustaw Łupienie na liczbę widocznych wrogów do 25 j.",
              },
              {
                kind: "stat",
                grant: {
                  kind: "skillChance",
                  skillId: "skill:przeszukiwanie",
                  amount: 10,
                },
                when: [
                  {
                    kind: "judged",
                    note: "Po walce przy ograbianiu celu wzmocnionej akcji. Możesz znaleźć do 20% więcej monet lub podobnych dóbr niemagicznych.",
                  },
                ],
              },
              {
                kind: "reminder",
                note: "Wzmocniona akcja ofensywna (nie obszarowa, nie grad) zadaje +1d4 obrażeń.",
              },
            ],
          },
        },
      ],
    },
  ],
};

export default data;

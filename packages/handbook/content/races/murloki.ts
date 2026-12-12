import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:murloki",
    kind: "race",
    name: "Murloki",
    page: 40,
    images: [
      {
        src: "/wiki/images/race/murloki.avif",
        page: 40,
        width: 572,
        height: 373,
      },
      {
        src: "/wiki/images/race/murloki_02.avif",
        page: 40,
        width: 1128,
        height: 477,
      },
    ],
    text: "### Władcy Wszystkich Mórz i Sadzawek\n\nMurloki to rasa dwunożnych istot wodno-lądowych, które spotkać można praktycznie wszędzie, gdzie jest woda. Zamieszkują głębiny oceanów, jak również wybrzeża, mokradła, okolice rzek i jezior. Mówi się, że Murloki zamieszkiwały Azeroth na długo przed pojawieniem się Trolli. Są uważane przez większość ras za głupie, lecz przepełnia je pewna ukryta na pozór bystrość.\n\n### Murloki w Swoim Środowisku\n\nMurloki żyją w bardzo gęsto zaludnionych wioskach. Ich cykl reprodukcyjny jest dość szybki, dzięki czemu mimo znacznej śmiertelności [ze strony drapieżników, jak i poszukiwaczy przygód i wściekłych chłopów], są w stanie dominować w wodnych ekosystemach. Mimo, że dźwięki wydawane przez Murloki przypominają nieartykułowalne odgłosy, w rzeczywistości rasa ta porozumiewa się w Nerglish, czyli „niższym” językiem mórz i oceanów.",
    fields: {
      Rozmiar: "mały [0,7-0,9 m]",
      Języki: "nerglish, wspólny (?)",
      Przynależność: "Neutralne",
      "Cechy rasowe": "-2 do wszystkich cech",
      Otrzymuje: "„Unik (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "WS",
        amount: -2,
      },
      {
        kind: "characteristic",
        stat: "BS",
        amount: -2,
      },
      {
        kind: "characteristic",
        stat: "STR",
        amount: -2,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: -2,
      },
      {
        kind: "characteristic",
        stat: "STA",
        amount: -2,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: -2,
      },
      {
        kind: "characteristic",
        stat: "SPT",
        amount: -2,
      },
      {
        kind: "characteristic",
        stat: "CHA",
        amount: -2,
      },
      {
        kind: "characteristic",
        stat: "PER",
        amount: -2,
      },
      {
        kind: "skillRank",
        skillId: "skill:unik",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:murloki:sluz",
      },
      {
        kind: "ability",
        abilityId: "ability:murloki:jak_ryba_w_wodzie",
      },
      {
        kind: "ability",
        abilityId: "ability:murloki:dlugim_marszem_zycie_jest",
      },
    ],
  },
  abilities: [
    {
      id: "ability:murloki:sluz",
      kind: "ability",
      name: "Śluz",
      page: 40,
      text: "kiedy Murlok otrzymuje obrażenia [nie w czasie], istoty wokół niego zostają spowolnione [1,1]. Efekt ten nie kumuluje się.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Po otrzymaniu obrażeń innych niż w czasie spowolnij otaczające istoty (1,1), bez kumulacji.",
          },
        ],
      },
    },
    {
      id: "ability:murloki:jak_ryba_w_wodzie",
      kind: "ability",
      name: "Jak ryba w wodzie",
      page: 40,
      text: "Murlok rozpoczyna grę z umiejętnością podstawową „Pływanie (3)”. Zwiększa zasięg ruchu w wodzie o +1/+1/+3. Murlok może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
      combat: {
        passive: [
          {
            kind: "stat",
            grant: {
              kind: "movement",
              movement: 1,
              charge: 1,
              run: 3,
            },
            when: [
              {
                kind: "judged",
                note: "Podczas ruchu w wodzie.",
              },
            ],
          },
        ],
      },
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:plywanie",
          rank: 3,
        },
      ],
    },
    {
      id: "ability:murloki:dlugim_marszem_zycie_jest",
      kind: "ability",
      name: "Długim marszem Życie jest",
      page: 40,
      text: "Murlok rozpoczyna grę, jako młody osobnik. Co poziom, wzrost Murloka rośnie dodatkowo o 0,09 metra. Z biegiem czasu dorasta i zdobywa dodatkowe umiejętności:\n- Poziom 3: Dorastanie – istota staje się średnia, a więc wzrasta jej życie, lecz staje się łatwiejsza do trafienia. Otrzymuje dodatkowo +2 AGY i +2 STA.\n- Poziom 7: Gotowość do Reprodukcji (aktywna) – Murlok może złożyć Jajko. Musi o nie dbać przez 1 dzień. Po tym okresie, Jajko wykluwa się. Nowonarodzony Murlok będzie towarzyszył rodzicowi przez 7 dni, jako jego „Towarzysz”. Po tym czasie, może usamodzielnić się i opuścić swojego opiekuna lub pozostać z nim dalej. Jeśli w czasie wychowywania, opiekun zginie, młody osobnik przejmuje po nim schedę. Nie możesz złożyć kolejnego jajka, póki towarzyszy Ci Nowonarodzony.\n- Poziom 11: Rola Społeczna – wybierz jedną z poniższych ról społecznych, jaką pełnić będziesz:\n- Murlok Grabieżca – zwiększa statystyki: +4 WS, +4 STR, +2 AGY, +2 STA. Zwiększa zasięg Szarży o 1 j. Jeśli masz przy sobie przedmiot: sieć, możesz zarzucić ją przy wykonaniu akcji „Szarża” z sukcesem krytycznym. Jako akcję darmową, możesz wykonać rzut, o szansie na sukces 60+poziom. Rzut może być wykonany w cel szarży lub inny cel w zasięgu 5+1/20 STR. Przy trafieniu siecią celu, otrzymuje 1d6+1/20 STR + 1/20 AGY obrażeń i zostaje spętany na okres 1 tury.\n- Murlok Brzegowiec – zwiększa statystyki: +2 WS lub +2 BS, +4 PER, +4 AGY, +2 SPT. Ataki i strzały podst. z 4 stopniami sukcesu obejmują cel „śluzem”.\n- Murlok Wyrocznia - zwiększa statystyki: +4 SPT, +4 INT, +4 CHA. Zyskujesz możliwość zaczerpnięcia z naturalnego związku z wodą, by przywrócić sobie i 2 wybranych istotom w promieniu 5 j. Energię, o wartości 1d4 punktów. Akcja zajmuje 0,5 tury, jest pewna i liczy się jako typ „Inne”. Można użyć raz na 4 tury.\n- Poziom 18: Nadmurlok – rozmiar zwiększa się do rozmiaru: duży, a więc bonus do [[Życia|keyword:zycie]] zapewniany przez rozmiar rośnie, ale cel jest łatwiejszy do trafienia. Zwiększa spowolnienie zapewniane przez „Śluz” do [2,2]. Dodatkowo, zapewnia +4 STA i +4 do innej, wybranej cechy i 0,25 metra wzrostu.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Grabieżca: możesz rzucić sieć jako darmową akcję po krytycznej Szarży, jeśli masz ją przy sobie.",
          },
          {
            kind: "reminder",
            note: "Brzegowiec: podstawowy atak lub strzał z 4 stopniami sukcesu nakłada Śluz.",
          },
          { kind: "reminder", note: "Od poziomu 18 Śluz spowalnia (2,2)." },
        ],
        pending: [
          {
            need: "passive",
            note: "Na poziomie 3 zmiana rozmiaru na średni, na poziomie 18 na duży, z odpowiednią zmianą Życia.",
          },
          {
            need: "trigger",
            note: "Wyrocznia: raz na 4 tury odzyskujesz 1d4 Energii jako pewną akcję typu „Inne” za 0,5 tury.",
          },
          {
            need: "passive",
            note: "Grabieżca: +1 j. do zasięgu samej Szarży; Nadmurlok wybiera inną Cechę niż STA do bonusu +4.",
          },
        ],
      },
      grants: [
        {
          kind: "characteristic",
          stat: "AGY",
          amount: 2,
          when: {
            level: 3,
          },
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 2,
          when: {
            level: 3,
          },
        },
        {
          kind: "choice",
          id: "rola_spoleczna",
          when: {
            level: 11,
          },
          options: [
            {
              id: "grabiezca",
              label: "Murlok Grabieżca",
              grants: [
                {
                  kind: "characteristic",
                  stat: "WS",
                  amount: 4,
                },
                {
                  kind: "characteristic",
                  stat: "STR",
                  amount: 4,
                },
                {
                  kind: "characteristic",
                  stat: "AGY",
                  amount: 2,
                },
                {
                  kind: "characteristic",
                  stat: "STA",
                  amount: 2,
                },
              ],
            },
            {
              id: "brzegowiec",
              label: "Murlok Brzegowiec",
              grants: [
                {
                  kind: "characteristic",
                  stat: "PER",
                  amount: 4,
                },
                {
                  kind: "characteristic",
                  stat: "AGY",
                  amount: 4,
                },
                {
                  kind: "characteristic",
                  stat: "SPT",
                  amount: 2,
                },
              ],
            },
            {
              id: "wyrocznia",
              label: "Murlok Wyrocznia",
              grants: [
                {
                  kind: "characteristic",
                  stat: "SPT",
                  amount: 4,
                },
                {
                  kind: "characteristic",
                  stat: "INT",
                  amount: 4,
                },
                {
                  kind: "characteristic",
                  stat: "CHA",
                  amount: 4,
                },
              ],
            },
          ],
        },
        {
          kind: "choice",
          id: "cecha_brzegowca",
          when: {
            level: 11,
            pick: {
              key: "ability:murloki:dlugim_marszem_zycie_jest/rola_spoleczna",
              option: "brzegowiec",
            },
          },
          options: [
            {
              id: "ws",
              grants: [
                {
                  kind: "characteristic",
                  stat: "WS",
                  amount: 2,
                },
              ],
            },
            {
              id: "bs",
              grants: [
                {
                  kind: "characteristic",
                  stat: "BS",
                  amount: 2,
                },
              ],
            },
          ],
        },
        {
          kind: "characteristic",
          stat: "STA",
          amount: 4,
          when: {
            level: 18,
          },
        },
      ],
      mechanicsCurated: {
        cooldown: null,
      },
      mechanics: {
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
  ],
  origins: [],
};

export default data;

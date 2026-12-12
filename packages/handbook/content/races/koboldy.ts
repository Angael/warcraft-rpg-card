import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:koboldy",
    kind: "race",
    name: "Koboldy",
    page: 48,
    images: [
      {
        src: "/wiki/images/race/koboldy.avif",
        page: 48,
        width: 594,
        height: 465,
      },
    ],
    text: "### Mieszkańcy Podziemi\n\nKoboldy to pospolita rasa, którą spotkać można na niemal każdym lądzie Azeroth. Zamieszkują jaskinie, czasem całe ich sieci, tworząc przy tym podziemnie „królestwa”. Czasami, Większość Koboldów lęka się powierzchni i jej mieszkańców, dlatego nawet jeśli muszą opuścić podziemne domeny, rzadko zapuszczają się daleko od wejścia do nich. Są natomiast terytorialne, więc gdy inne rasy drążą w skałach swoje korytarze i kopalnie, mogą stać się one celem ataku masy podobnych do szczurów istot.\n\nKoboldy lękają się Ciemności. Cześć oddają Świecuni, która chroni ich od mroku podziemia. Świecunia towarzyszy każdemu Koboldowi, gdyż Ci dzierżą je na swoich głowach.",
    fields: {
      Rozmiar: "mały [1-1,3 m]",
      Języki: "wspólny",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+3 STA, +2 PER, +2 STR, -2 INT",
      Otrzymuje: "„Spostrzegawczość (1)”",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STA",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "PER",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "STR",
        amount: 2,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: -2,
      },
      {
        kind: "skillRank",
        skillId: "skill:spostrzegawczosc",
        rank: 1,
      },
      {
        kind: "ability",
        abilityId: "ability:koboldy:swiecunia",
      },
      {
        kind: "ability",
        abilityId: "ability:koboldy:lek_przed_ciemnoscia",
      },
    ],
  },
  abilities: [
    {
      id: "ability:koboldy:swiecunia",
      kind: "ability",
      name: "Świecunia",
      page: 48,
      text: "Kobold nie rozstaje się ze swoją Świecunią. Zawsze ma ją na swojej głowie. Kobold musi poświęcić przynajmniej 15 minut dzienne, na zaopatrzenie ją woskowiną ze swoich uszu. Jeśli Świecunia pali się, Kobold zyskuje 10 Odwagi. Na poziomie 1-wszym poznajesz 2 zdolności 1-wszego Kręgu z Księgi Ognia Maga, ale może z nich korzystać tylko, jeśli Świecunia się pali. Świecunia oświetla dodatkowo ciemności, stanowiąc punkt światła. Jeśli nie posiadasz zasobu Energii, wynosi ona 6+1/5 poziomu.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "Bez zasobu Energii jej wartość wynosi 6+1/5 poziomu.",
          },
          {
            need: "passive",
            note: "Na poziomie 1 wybór 2 zdolności Kręgu I Księgi Ognia, dostępnych przy płonącej Świecuni.",
          },
        ],
        passive: [
          { kind: "reminder", note: "Płonąca Świecunia daje +10 Odwagi." },
        ],
      },
    },
    {
      id: "ability:koboldy:lek_przed_ciemnoscia",
      kind: "ability",
      name: "Lęk przed Ciemnością",
      page: 48,
      text: "Świecunia Kobolda ma 10 punktów „stabilności”. Jeśli płonie, na początku każdej tury odzyskuje 1 punkt. Kiedy Kobold otrzymuje obrażenia [nie w czasie, nie własne], Świecunia traci 1 punkt. Utrata przytomności powoduje utratę 4 punktów. Kiedy Świecunia zgaśnie, potrzeba 1 tury by ją rozpalić. Rozpalona od nowa Świecunia ma 6 punktów stabilności.\n\nKobold otrzymuje modyfikatory, zależne od „stabilności” Świecuni: stabilność od 7 do 10: + 5% szansy na sukces akcji ofensywnych.; stabilność o wartościach od 3 do 6: +1/+1/+2 Ruchu; stabilność od 0 do 2: -10 Odwagi, a na początku każdej tury Kobold musi zdać test na Odwagę – jeśli nie zda, ucieka w panice (efekt „Strach”).",
      combat: {
        counters: [
          {
            id: "stabilnosc",
            name: "Stabilność Świecuni",
            max: 10,
          },
        ],
        triggers: [
          {
            on: "turnStart",
            when: [
              {
                kind: "poolAtLeast",
                pool: {
                  counter: "stabilnosc",
                },
                amount: 1,
              },
            ],
            gain: [
              {
                pool: {
                  counter: "stabilnosc",
                },
                amount: 1,
              },
            ],
          },
          {
            on: "damageTaken",
            when: [
              {
                kind: "judged",
                note: "Jeśli obrażenia nie są własne ani zadawane w czasie, Świecunia traci 1 stabilności.",
              },
            ],
            gain: [
              {
                pool: {
                  counter: "stabilnosc",
                },
                amount: -1,
              },
            ],
          },
        ],
        pending: [
          {
            need: "counter",
            note: "Świecunia zaczyna z 10 stabilności, traci 4 przy utracie przytomności i wraca do 6 po rozpaleniu (1 tura).",
          },
          {
            need: "conditionalBonus",
            note: "Stabilność 7–10: +5% do akcji ofensywnych; 3–6: +1/+1/+2 do ruchu; 0–2: -10 Odwagi i test na Odwagę na początku tury, z efektem „Strach” przy porażce.",
          },
        ],
      },
    },
  ],
  origins: [],
};

export default data;

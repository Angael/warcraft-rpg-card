import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:tolvir",
    kind: "race",
    name: "Tol’Vir",
    page: 39,
    images: [
      {
        src: "/wiki/images/race/tolvir.avif",
        page: 39,
        width: 592,
        height: 747,
      },
    ],
    text: "### Słudzy Tytanicznego Opiekuna\n\nKamienni Tol’virowie powstali w Kuźni Woli jako jedna z ras służących tytanom. Ruszyli z opiekunem Ra na południe z zadaniem strzeżenia Kuźni Stworzenia, gdzie z biegiem lat, zaadaptowali się do pustynnych warunków i stworzyli swoją własną kulturę. Część Tol’virów z upływem mileniów dotknięta została klątwą ciała. Dlatego też, Tol’viry z klanu Neferset sprzymierzyły się ze Śmiercioskrzydłym, który obiecał przywrócić ich kamienne ciała. W odpowiedzi, organiczny klan Ramkahen rozgromił ich za zbrodnie przeciw tytanom. Chociaż Opiekun Ra zapadł w głęboki stupor, pozostają mu wierni, czekając na jego powrót. Czczą słońce, przewodzeni przez kolejne generacje faraonów i kapłanów słońca, zwalczając przeciwników sił porządku.",
    fields: {
      Rozmiar: "duży [2,1-2,7 m]",
      Języki: "wspólny, tytaniczny",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+3 STR, +2 INT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STR",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: 2,
      },
      {
        kind: "ability",
        abilityId: "ability:tolvir:istota_czteronozna",
      },
      {
        kind: "ability",
        abilityId: "ability:tolvir:kraina_stworcow",
      },
      {
        kind: "ability",
        abilityId: "ability:tolvir:tytaniczni_straznicy",
      },
      {
        kind: "ability",
        abilityId: "ability:tolvir:na_cztery_lapy",
      },
      {
        kind: "ability",
        abilityId: "ability:tolvir:dary_wielkiego_ra",
      },
    ],
  },
  abilities: [
    {
      id: "ability:tolvir:istota_czteronozna",
      kind: "ability",
      name: "Istota czteronożna",
      page: 39,
      text: "istota wykorzystuje do przemieszczania się cztery kończyny dolne. Zyskuje efekty z suplementu istoty czworonożnej. Zasięgi skoków postaci wzrastają o 2.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Na schodach prędkość ruchu jest o połowę mniejsza (zaokrąglaj w górę). Przy wspinaczce modyfikator Atletyki ustala Mistrz Gry.",
          },
        ],
        pending: [
          {
            need: "passive",
            note: "Suplement istoty czworonożnej daje +3 do maksymalnego Obciążenia i +2 Kondycji.",
          },
        ],
      },
      grants: [
        { kind: "derivedStat", stat: "longJump", amount: 2 },
        { kind: "derivedStat", stat: "highJump", amount: 2 },
      ],
    },
    {
      id: "ability:tolvir:kraina_stworcow",
      kind: "ability",
      name: "Kraina Stwórców",
      page: 39,
      text: "za każdy przedmiot magiczny, z którego w danej chwili korzysta Tol’vir, jego Duch (SPT) i Zręczność (AGY) wzrastają o 1.",
      combat: {
        pending: [
          {
            need: "passive",
            note: "+1 SPT i +1 AGY za każdy używany przedmiot magiczny.",
          },
        ],
      },
    },
    {
      id: "ability:tolvir:tytaniczni_straznicy",
      kind: "ability",
      name: "Tytaniczni strażnicy",
      page: 39,
      text: "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko istotom pustki.",
      combat: {
        passive: [
          {
            kind: "chance",
            scope: { kind: "all" },
            amount: 5,
            when: [
              {
                kind: "judged",
                note: "Akcja ofensywna przeciwko istocie Pustki.",
              },
            ],
          },
        ],
      },
    },
    {
      id: "ability:tolvir:na_cztery_lapy",
      kind: "ability",
      name: "Na cztery łapy",
      page: 39,
      text: "powstanie z [[Powalenia|keyword:powalenie]] jest akcją darmową. Obrażenia od upadku zmniejszają się o 1/10\n\n",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Wstajesz z Powalenia za darmo. Obrażenia od upadku zmniejszają się o 1/10 AGY.",
          },
        ],
      },
    },
    {
      id: "ability:tolvir:dary_wielkiego_ra",
      kind: "ability",
      name: "Dary Wielkiego Ra",
      page: 39,
      text: "przed zachodem słońca, szansa na sukces „Koncentracji” i „Odwagi” wzrasta o 5.",
      combat: {
        passive: [
          {
            kind: "stat",
            grant: {
              kind: "skillChance",
              skillId: "skill:koncentracja",
              amount: 5,
            },
            when: [{ kind: "judged", note: "Przed zachodem słońca." }],
          },
          {
            kind: "reminder",
            note: "+5 do szansy na sukces Odwagi.",
            when: [{ kind: "judged", note: "Przed zachodem słońca." }],
          },
        ],
      },
    },
  ],
  origins: [],
};

export default data;

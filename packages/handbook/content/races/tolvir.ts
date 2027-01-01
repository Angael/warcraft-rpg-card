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
    text: "### Słudzy Tytanicznego Opiekuna\n\nKamienni Tol’virowie powstali w Kuźni Woli jako jedna z ras służących tytanom. Ruszyli z opiekunem Ra na południe z zadaniem strzeżenia Kuźni Stworzenia, gdzie z biegiem lat, zaadaptowali się do pustynnych warunków i stworzyli swoją własną kulturę.\n\nCzęść Tol’virów z upływem mileniów dotknięta została klątwą ciała. Dlatego też, Tol’viry z klanu Neferset sprzymierzyły się ze Śmiercioskrzydłym, który obiecał przywrócić ich kamienne ciała. W odpowiedzi, organiczny klan Ramkahen rozgromił ich za zbrodnie przeciw tytanom.\n\nChociaż Opiekun Ra zapadł w głęboki stupor, pozostają mu wierni, czekając na jego powrót. Czczą słońce, przewodzeni przez kolejne generacje faraonów i kapłanów słońca, zwalczając przeciwników sił porządku.",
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
    },
    {
      id: "ability:tolvir:kraina_stworcow",
      kind: "ability",
      name: "Kraina Stwórców",
      page: 39,
      text: "za każdy przedmiot magiczny, z którego w danej chwili korzysta Tol’vir, jego Duch (SPT) i Zręczność (AGY) wzrastają o 1.",
      grants: [
        {
          kind: "characteristic",
          stat: "SPT",
          amount: 0,
          per: { of: "magicalItems", every: 1 },
        },
        {
          kind: "characteristic",
          stat: "AGY",
          amount: 0,
          per: { of: "magicalItems", every: 1 },
        },
      ],
    },
    {
      id: "ability:tolvir:tytaniczni_straznicy",
      kind: "ability",
      name: "Tytaniczni strażnicy",
      page: 39,
      text: "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko istotom pustki.",
    },
    {
      id: "ability:tolvir:na_cztery_lapy",
      kind: "ability",
      name: "Na cztery łapy",
      page: 39,
      text: "powstanie z [[Powalenia|keyword:powalenie]] jest akcją darmową. Obrażenia od upadku zmniejszają się o 1/10\n\n",
    },
    {
      id: "ability:tolvir:dary_wielkiego_ra",
      kind: "ability",
      name: "Dary Wielkiego Ra",
      grants: [
        {
          kind: "skillChance",
          skillId: "skill:koncentracja",
          amount: 5,
          when: { situation: "daylight" },
        },
        {
          kind: "derivedStat",
          stat: "courage",
          amount: 5,
          when: { situation: "daylight" },
        },
      ],
      page: 39,
      text: "przed zachodem słońca, szansa na sukces „Koncentracji” i „Odwagi” wzrasta o 5.",
    },
  ],
  origins: [],
};

export default data;

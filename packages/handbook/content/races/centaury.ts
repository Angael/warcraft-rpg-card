import type { RaceFile } from "../../src/content.ts";

const data: RaceFile = {
  race: {
    id: "race:centaury",
    kind: "race",
    name: "Centaury",
    page: 47,
    images: [
      {
        src: "/wiki/images/race/centaury.avif",
        page: 47,
        width: 623,
        height: 528,
      },
    ],
    text: "### Koczowniczy Łupieżcy\n\nPustkowia i stepy środkowego Kalimdoru są domem dla przerażających Centaurów – koczowniczego ludu najeźdźców. Centaury cenią sobie siłę i przebiegłość. Eksploatują tereny ze zwierzyny, napadają obecne tam ludy, a następnie podążają dalej swoją trasą grabieży. Wojna jest powołaniem Centaurów – prowadzą ciągłe walki z Taurenami, Kolcobestiami, Harpiami czy nawet innymi klanami własnego ludu. Konflikty i ciągłe walki panują nieraz nawet w obrębie jednego klanu, dlatego Khanowie [liderzy Klanu] otaczają się gronem zaufanych i silnych wojowników, którzy poprzez przemoc i strach umacniają autorytet Khana. Wierzenie tego ludu mogą różnić się znacząco w zależności od klanu. Wiele z nich wyznaje pokrętne, pełne przemocy formy szamanizmu, lecz powszechny jest także kult mrocznych mocy – spaczonych Żywiołaków, a nawet Demonów czy dziwnych istot drzemiących we wnętrzu ziemi.",
    fields: {
      Rozmiar: "duży [2,0-2,6 m]",
      Języki: "wspólny",
      Przynależność: "Neutralne",
      "Cechy rasowe": "+3 STR, +4 AGY, -2 INT",
    },
    grants: [
      {
        kind: "characteristic",
        stat: "STR",
        amount: 3,
      },
      {
        kind: "characteristic",
        stat: "AGY",
        amount: 4,
      },
      {
        kind: "characteristic",
        stat: "INT",
        amount: -2,
      },
      {
        kind: "ability",
        abilityId: "ability:centaury:atak_kopytami",
      },
      {
        kind: "ability",
        abilityId: "ability:centaury:istota_czteronozna",
      },
      {
        kind: "ability",
        abilityId: "ability:centaury:konska_predkosc",
      },
      {
        kind: "ability",
        abilityId: "ability:centaury:walka_zaczepna",
      },
      {
        kind: "ability",
        abilityId: "ability:centaury:stepowy_lupiezca",
      },
    ],
  },
  abilities: [
    {
      id: "ability:centaury:atak_kopytami",
      kind: "ability",
      name: "Atak kopytami",
      page: 47,
      text: "Centaur może poświęcić 0,5 tury by wyprowadzić specjalną akcję typu „Atak” przy pomocy swoich kopyt [może zadawać obrażenia krytyczne]. Zadaje on obrażenia o wartości 1d4+1/20 STA i szansie na sukces równej WS+MBB+10. Atak ten możesz wykonać jako akcję darmową, po zakończeniu ruchu przy pomocy „Szarży” lub „Biegu”.",
      combat: {
        ways: [
          {
            id: "zwykly",
            label: "Atak kopytami",
            mechanics: {
              castTime: {
                turns: 0.5,
              },
            },
          },
          {
            id: "po_ruchu",
            label: "Po Szarży lub Biegu",
            mechanics: {
              castTime: {
                free: true,
              },
            },
          },
        ],
      },
      fields: {
        Typ: "Atak",
        "Czas rzucania": "0,5 tury [po „Szarży” lub „Biegu”: darmowe]",
        Szansa: "WS+MBB+10",
      },
    },
    {
      id: "ability:centaury:istota_czteronozna",
      kind: "ability",
      name: "Istota czteronożna",
      page: 47,
      text: "istota wykorzystuje do przemieszczania się czterech kończyn dolnych. Zyskuje efekty z suplementu istoty czworonożnej. Prędkość podróży Centaura [niebitewna] wynosić może do 12+1/20 STA + 1/20 AGY km/h.",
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
    },
    {
      id: "ability:centaury:konska_predkosc",
      kind: "ability",
      name: "Końska Prędkość",
      page: 47,
      text: "zwiększa zasięg ruchów o +1/+1/+3.",
      combat: {},
      grants: [
        {
          kind: "movement",
          movement: 1,
          charge: 1,
          run: 3,
        },
      ],
    },
    {
      id: "ability:centaury:walka_zaczepna",
      kind: "ability",
      name: "Walka zaczepna",
      page: 47,
      text: "istota otrzymuje zdolność „Heroiczny rzut” z księgi Oręża Wojownika. Pierwszy wykonany w ciągu godziny „Heroiczny rzut” nie pobiera kosztu w Punkcie Przygotowania.",
      combat: {
        pending: [
          {
            need: "conditionalBonus",
            note: "Pierwszy Heroiczny rzut w ciągu godziny nie kosztuje 1 Punktu Przygotowania.",
          },
        ],
      },
      grants: [
        {
          kind: "ability",
          abilityId: "ability:orez:heroiczny_rzut",
        },
      ],
    },
    {
      id: "ability:centaury:stepowy_lupiezca",
      kind: "ability",
      name: "Stepowy Łupieżca",
      page: 47,
      text: "otrzymuje „Przeszukiwanie (1)”. Raz na dzień możesz przerzucić wartość rzutu na tą umiejętność bez użycia Punktu Przeznaczenia.",
      combat: {
        pending: [
          {
            need: "custom",
            note: "Raz na dzień możesz przerzucić Przeszukiwanie bez wydania Punktu Przeznaczenia.",
          },
        ],
      },
      fields: {
        Odnowienie: "raz na dzień",
      },
      grants: [
        {
          kind: "skillRank",
          skillId: "skill:przeszukiwanie",
          rank: 1,
        },
      ],
      mechanics: {
        cooldown: {
          every: 1,
          unit: "day",
        },
      },
    },
  ],
  origins: [],
};

export default data;

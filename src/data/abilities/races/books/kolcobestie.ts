import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_KOLCOBESTIE_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Atak kopytami",
        description:
          "Centaur może poświęcić 0,5 tury by wyprowadzić specjalną akcję typu „Atak” przy pomocy swoich kopyt [może zadawać obrażenia krytyczne]. Zadaje on obrażenia o wartości 1d4+1/20 STA i szansie na sukces równej WS+MBB+10. Atak ten możesz wykonać jako akcję darmową, po zakończeniu ruchu przy pomocy „Szarży” lub „Biegu”.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Istota czteronożna",
        description:
          "istota wykorzystuje do przemieszczania się czterech kończyn dolnych. Zyskuje efekty z suplementu istoty czworonożnej. Prędkość podróży Centaura [niebitewna] wynosić może do 12+1/20 STA + 1/20 AGY km/h.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Końska Prędkość",
        description: "zwiększa zasięg ruchów o +1/+1/+3.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Walka zaczepna",
        description:
          "istota otrzymuje zdolność „Heroiczny rzut” z księgi Oręża Wojownika. Pierwszy wykonany w ciągu godziny „Heroiczny rzut” nie pobiera kosztu w Punkcie Przygotowania.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Stepowy Łupieżca",
        description:
          "otrzymuje „Przeszukiwanie (1)”. Raz na dzień możesz przerzucić wartość rzutu na tą umiejętność bez użycia Punktu Przeznaczenia.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Przetrwanie na Pustkowiach",
        description:
          "gdy Kolcobestia otrzymuje umiejętność podstawową z rasy lub klasy, może wybrać by zamiast tego zrefundować jej koszt PU. PU z tych umiejętności mogą zostać wykorzystane do zakupienia jedynie innych umiejętności podstawowych. Dodatkowo, rasa ta otrzymuje +2 PU przeznaczone do wydania na umiejętności.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dar Agamaggana",
        description:
          "zwiększa Odporność na Magię o 1. Kiedy istota ma poniżej 1/3 maksymalnego Życia, jej szansa na sukces akcji ofensywnych rośnie o 5.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Kolce",
        description:
          "Kolcobestia może poświęcić 0,5 tury, by wyprowadzić w cel zasięgu 6 j. specjalny strzał podstawowy jednym ze swoich kolców. Strzał zadaje przy trafieniu 1d6+1/20 STA obrażeń. Szansa na trafienie strzału to 60+poziom. Kiedy jesteś trafiony akcją ofensywną, którą możesz „Uniknąć” lub „Parować”, możesz zamiast tego zużyć reakcję, by wystrzelić w istotę atakującą [o ile jest w zasięgu] jeden z Kolców. Akcja wroga i wystrzelenie kolca dzieją się równolegle i w razie trafień efekty obu tych akcji wchodzą w życie.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  };

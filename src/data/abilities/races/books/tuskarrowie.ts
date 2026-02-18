import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_TUSKARROWIE_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Przetrwanie w Chłodzie",
        description:
          "co piąty poziom otrzymuje 2 żywotności (STA) [poziomy: 5, 10, 15, 20, 25].",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Łowy w Śnieżycy",
        description:
          "jeśli wróg znajduje się w odległości do 4 j., szansa na trafienie strzałem podstawowym lub rzucenie w niego zaklęcia (poza obszarowymi) zwiększa się o 5, jak również ich obrażenia rosną o 1.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Znamienici Wielorybnicy",
        description:
          "pierwszy atak podstawowy w turze zadaje obrażenia zwiększone o 2, jeśli jest wymierzony w cel duży lub większy.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dusza podróżnika",
        description:
          "za każde 2 jednostki maksymalnego obciążenia zwiększa Ducha (SPT) o 1.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Wielki apetyt",
        description:
          "jeśli nie jesteś głodny, w pierwszych 4 turach walki [w których twoja energia nie jest równa wartości maksymalnej] regeneracja Energii zwiększa się o 1. Pandaren musi spożywać 1,5x standardowych dziennych porcji prowiantu dziennie.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  };

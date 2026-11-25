import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_ZARODNIKOWCE_BOOK: RaceAbilityBook = {
  baseAbilities: [
    {
      name: "Magia Zarodników",
      description:
        "zyskujesz dostęp do Wielkiej Księgi Grzybów. Otrzymujesz zdolność „Zgrzybiały Osobnik” z tej księgi, nawet jeśli nie spełniasz warunków, jednak Awanse liczą się dopiero od poziomu 8-mego postaci. Nie możesz wykupić zdolności „Grzyb z Wnętrza” tej księgi. Jeśli nie masz zasobu Energii, otrzymujesz go: wynosi 5+1/5 poziomu.",
      isPassive: true,
      puCost: null,
      krag: null,
      school: null,
    },
    {
      name: "Znajomość botaniki",
      description:
        "zyskujesz zdolność „Herbalizm” z Księgi Tajemnic Alchemicznych.",
      isPassive: true,
      puCost: null,
      krag: null,
      school: null,
    },
    {
      name: "Rozsianie zarodników",
      description:
        "za 0,5 tury wyzwalasz falę usypiających zarodników. Wszystkie istoty w rozbłysku muszą wykonać test na „Uśpienie (0)”. Możesz użyć tego efektu raz na 10 tur, maksymalnie 3 razy dziennie.",
      isPassive: false,
      puCost: null,
      krag: null,
      school: null,
    },
  ],
  origins: [],
};

import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_TORTOLLANIE_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Pancerna Skorupa",
        description:
          "otrzymanie obrażeń (z rąk wroga) daje ładunek „Utwardzenia”. Po zebraniu 6 ładunków, możesz je zużyć, by zwiększyć swój Pancerz o 1 do początku swojej następnej tury. Ładunki resetują się po 10-minutowym okresie bez walki.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Mistrzowie zwojów",
        description:
          "Tortollanin zyskuje dostęp do unikatowej Księgi Inskrypcji. Może wybrać za darmo 2 zwoje 1 Kręgu.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Żółw dotarł do wody!",
        description:
          "Tortollanie mogą oddychać pod wodą. Czują się w niej jak w domu. Otrzymują umiejętność „Pływanie (2)”",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  };

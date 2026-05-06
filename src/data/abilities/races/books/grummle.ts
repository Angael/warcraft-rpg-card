import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_GRUMMLE_BOOK: RaceAbilityBook = {
  baseAbilities: [
    {
      name: "Farcik",
      description:
        "Grummle ma przy sobie „Farciki” – są to bliskie jego sercu drobne przedmioty, które wedle przesądów dają szczęście. Rozpoczynasz grę z 1 Farcikiem. Ważą one 0,05 j. Każdego dnia masz 10% szans na znalezienie swoim węchem kolejnego, do maksymalnie 3. Podczas użycia Punktu Przeznaczenia możesz rzucić 3 kośćmi i wybrać 1 z wyników – efektu można użyć raz za każdy posiadany przy sobie Farcik.",
      isPassive: true,
      puCost: null,
      krag: null,
      school: null,
    },
    {
      name: "Grummlo-plecak",
      description:
        "obciążenie Grummla zwiększa się o 3+1/5 poziomu. Możesz skrócić akcję „Użycie Przedmiotu” o 0,5 tury kosztem 1 Kondycji. Każdy posiadany Farcik zapewnia 1 użycie efektu dziennie.",
      isPassive: true,
      puCost: null,
      krag: null,
      school: null,
    },
  ],
  origins: [],
};

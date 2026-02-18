import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_TROLLE_ZANDALARI_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Trollowa regeneracja",
        description:
          "jeśli troll jest ranny, a nie otrzymał obrażeń w ciągu tej i ostatniej tury, na końcu tury przywraca sobie 1d4-1 punktów Życia (1d2-1 jeśli troll jest nieprzytomny).",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Kraina Bogów",
        description:
          "otrzymujesz „Mistycyzm (1)”. Wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  };

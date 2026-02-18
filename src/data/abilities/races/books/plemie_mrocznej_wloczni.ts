import { sharedSkills } from "@/data/abilities/shared";
import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_PLEMIE_MROCZNEJ_WLOCZNI_BOOK: RaceAbilityBook = {
    baseAbilities: [
      sharedSkills.trollowaRegeneracja,
      {
        name: "Patroni Łowców Cieni",
        description:
          "wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Czas to pieniądz",
        description:
          "zwiększa Szybkość o 4. W pierwszej turze walki, zyskujesz dodatkowo 0,5 tury, a zadawane obrażenia rosną o 1. Nie zyskujesz tego bonusu w turze zaskoczenia. Efekt może aktywować się raz na godzinę.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Niewyparzona Gęba",
        description:
          "co piąty poziom otrzymujesz 2 punkty Charyzmy (CHA) [poziomy: 5, 10, 15, 20, 25].",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Inżynieria Goblinów",
        description:
          "zyskujesz dostęp do Księgi Technologii. Otrzymujesz za darmo zdolność „Majster” oraz 3 PU do wydania na projekty z tejże Księgi.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  };

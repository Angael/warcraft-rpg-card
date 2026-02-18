import { sharedSkills } from "@/data/abilities/shared";
import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_PLEMIONA_TROLLI_BOOK: RaceAbilityBook = {
    baseAbilities: [sharedSkills.trollowaRegeneracja],
    origins: [
      {
        originName: "TROLLE DRAKKARI",
        abilities: [
          {
            name: "Upór Północy",
            description:
              "kiedy obecna wartość Życia Trolla spadnie do 1/3 wartości maksymalnej, jego generacja Energii / Gniewu na początku tury wzrasta o 1.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "TROLLE AMANI",
        abilities: [
          {
            name: "Pomścić Zul’Jina! (aktywna)",
            description:
              "Ty i sojusznicy w promieniu 10 j. możecie wykonać w obecnej / najbliższej turze 1 akcję „Ruch” jako akcję darmową. Dodatkowo po wykonaniu tego ruchu, szansa na sukces kolejnej reakcji rośnie o 10. Można użyć raz na godzinę.",
            isPassive: false,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "TROLLE GURUBASHI",
        abilities: [
          {
            name: "Berserker",
            description:
              "kiedy obecna wartość życia Trolla jest poniżej 1/3 wartości maksymalnej, może otrzymać on dodatkowo 0,5 tury w obecnej turze. Efekt może być aktywowany nie częściej niż 1 raz na godzinę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "TROLLE FARRAKI",
        abilities: [
          {
            name: "Bogowie Piasków",
            description:
              "wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

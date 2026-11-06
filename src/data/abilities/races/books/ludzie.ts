import type { RaceAbilityBook } from "@/data/abilities/races/types";
import { sharedSkills } from "@/data/abilities/shared";

export const RACE_LUDZIE_BOOK: RaceAbilityBook = {
  baseAbilities: [
    sharedSkills.determinacja,
    {
      name: "Wzajemna nienawiść",
      description:
        "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych przeciwko Orkom.",
      isPassive: true,
      puCost: null,
      krag: null,
      school: null,
    },
  ],
  origins: [
    {
      originName: "KRÓLESTWO STORMWIND",
      abilities: [
        {
          name: "Za Przymierze! (aktywna)",
          description:
            "zwiększasz szansę na sukces kolejnej akcji swojej i sojuszników w ich najbliższej turze o 10 oraz wartość pierwszych zadanych przez nich i siebie obrażeń o 2. Można użyć raz na godzinę, jako akcji darmowej „Inne”.",
          isPassive: false,
          puCost: null,
          krag: null,
          school: null,
        },
      ],
    },
    {
      originName: "KRÓLESTWO KUL’TIRAS",
      abilities: [
        {
          name: "Walka w Sztormach",
          description:
            "na początku tury masz 25% szansy na zignorowanie wybranego efektu spowolnienia, spętania, wyciszenia i ogłuszenia jakim jesteś objęty.",
          isPassive: true,
          puCost: null,
          krag: null,
          school: null,
        },
      ],
    },
    {
      originName: "UPADŁE KRÓLESTWA",
      abilities: [
        {
          name: "Silni Duchem",
          description:
            "kiedy twoje Życie spadnie do 1/3 maksymalnej wartości lub niżej, odzyskujesz 1d6+2 Energii / Gniewu i zyskujesz 1 punkt Odporności na Magię do końca walki. Efekt może aktywować się nie częściej niż raz na godzinę.",
          isPassive: true,
          puCost: null,
          krag: null,
          school: null,
        },
        {
          name: "Zemsta",
          description:
            "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych przeciwko Nieumarłym.",
          isPassive: true,
          puCost: null,
          krag: null,
          school: null,
        },
      ],
    },
  ],
};

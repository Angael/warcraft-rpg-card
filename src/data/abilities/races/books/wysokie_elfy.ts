import { sharedSkills } from "@/data/abilities/shared";
import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_WYSOKIE_ELFY_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Magiczne Zmysły",
        description:
          "co piąty poziom otrzymujesz dodatkowo 2 Percepcji (PER)[poziomy: 5, 10, 15, 20, 25].",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      sharedSkills.magiaWZylach,
    ],
    origins: [
      {
        originName: "Origin 1",
        abilities: [
          {
            name: "Pakt Upadku",
            description:
              "Krwawy elf kradnie celowi część siły życiowej. Zadaje celowi 1d6+2 prawdziwych obrażeń i przywraca sobie Energię o tej samej wartości. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne” o zasięgu 10 j.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "Origin 2",
        abilities: [
          {
            name: "Światło Studni",
            description:
              "przywracasz sobie i wybranemu celowi 1d4+1 Życia. Regenerujesz tyle samo Energii. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne” o zasięgu 10 jednostek.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "BONUSY DODATKOWE",
        abilities: [
          {
            name: "Tajemna Czystość",
            description:
              "trafienie krytyczne lub rzucenie zdolności w zakresie trafienia krytycznego regeneruje 1 punkt Energii. Może przywrócić maksymalnie 1 punkt Energii na turę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

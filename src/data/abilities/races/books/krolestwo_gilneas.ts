import { sharedSkills } from "@/data/abilities/shared";
import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_KROLESTWO_GILNEAS_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Widmo Wilka",
        description:
          "na początku tury, Bohater ma 25 szansy na oczyszczenie 1 negatywnego (wybranego) efektu magicznego, którym jest objęty.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Niestygnący gniew",
        description:
          "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Nieumarłym.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "LUDZIE Z GILNEAS",
        abilities: [sharedSkills.determinacja],
      },
      {
        originName: "WORGENI",
        abilities: [
          {
            name: "Forma Wilka",
            description:
              "przeklęty człowiek może zmieniać swoją formę w Worgena. W tej postaci zasięg jego Szarży i Biegu jest zwiększony o 1, a jego szansa na trafienie krytyczne rośnie o 3%. Jeśli jego ręce są wolne, mogą liczyć się jako naturalne bronie jednoręczne (zwarcie), które zadają 1d6+1/20 AGY obrażeń przy trafieniu. Transformacja jest darmową, pewną akcją. Powrót do formy Człowieka zajmuje 0,5 tury i jest pewną akcją typu „Inne”.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Klątwa Wilka",
            description:
              "tej istoty nie można wskrzesić jako nieumarłego. Zwiększa szansę na sukces akcji ofensywnych przeciwko Nieumarłym o 5.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

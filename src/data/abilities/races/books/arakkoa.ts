import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_ARAKKOA_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Szybka nauka",
        description:
          "przy awansie na poziomy: 2, 4, 6 i 8 otrzymujesz dodatkowy Punkt Umiejętności.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Poliglota",
        description:
          "kiedy jesteś świadkiem rozmowy w języku, którego nie znasz, możesz wykonać rzut na INT+20. Jeśli go zdasz, rozumiesz ogólny przekaz konwersacji.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "WYSOCY ARAKKOA",
        abilities: [
          {
            name: "Dzieci Niebios",
            description:
              "Arakkoa ma zdolność lotu. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji [m.in. bitewnych].",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "PRZEKLĘTY ARAKKOA",
        abilities: [
          {
            name: "Życie w cieniach",
            description:
              "Arakkoa rozpoczynają grę z umiejętnością „Ukrycie (2)”. Po wyjściu z Ukrycia, Arakkoa zyskuje 1 dodatkową akcję reakcji do początku swojej kolejnej tury.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

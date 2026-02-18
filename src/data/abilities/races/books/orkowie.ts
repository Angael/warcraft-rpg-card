import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_ORKOWIE_BOOK: RaceAbilityBook = {
    baseAbilities: [],
    origins: [
      {
        originName: "ORKOWIE MAG’HAR",
        abilities: [
          {
            name: "Ochrona Przodków",
            description:
              "prosisz przodków o pomoc. Generujesz 1d6+2 punktów Energii / Gniewu i zwiększasz swoją Odporność na Magię o 5 do początku swojej kolejnej tury. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne”.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Szał bitewny",
            description:
              "otrzymanie obrażeń zwiększa szansę na trafienie krytyczne do najbliższego końca twojej tury o 5% (może się kumulować do 2 ładunków).",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "ORKOWIE HORDY",
        abilities: [
          {
            name: "Lok’tar Ogar!",
            description:
              "zwiększasz szansę na sukces kolejnej akcji swojej i sojuszników o 10. Do końca swoich kolejnych tur otrzymujecie odporność na efekty kontroli tłumu. Jest to darmowa, pewna akcja „Inne”. Można użyć raz na godzinę. Można użyć jako reakcji.",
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
            name: "Buzująca Krew",
            description:
              "kiedy otrzymujesz obrażenia, generujesz 1 punkt Energii / Gniewu. Może zadziałać maksymalnie raz na turę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

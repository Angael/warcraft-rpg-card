import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_AQIR_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Wysłannik Przedwiecznych Bogów",
        description:
          "zwiększa Odporność na Magię o 1. Jeśli masz przynajmniej 33 Szaleństwa, uzyskujesz dodatkowo 4 Szybkości.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dzieci Pustki",
        description: "podnosi wartość Progu Obłędu o 25.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "MANTYDZI",
        abilities: [
          {
            name: "Metamorfoza",
            description:
              "na poziomie 8-mym możesz wybrać jedną metamorfozę z tabeli. Możesz wybrać dodatkową metamorfozę na poziomach 16-tym i 24-tym.",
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
            name: "Pajęczyna Śmierci",
            description:
              "będąc w odległości 2 j., możesz owinąć cel w lepki kokon. Otrzymuje on 1d6+2 prawdziwych obrażeń i zostaje Spętany na 1 turę. Otrzymanie obrażeń przez cel przerwie Spętanie. Po skończeniu efektu Spętania, cel zostaje spowolniony (1,3). Można użyć raz na godzinę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

import { sharedSkills } from "@/data/abilities/shared";
import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_NOCNE_ELFY_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Dzieci Gwiazd",
        description:
          "co piąty poziom otrzymujesz dodatkowo 2 Ducha (SPT)[poziomy: 5, 10, 15, 20, 25].",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Pamięć Wojny Starożytnych",
        description:
          "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Demonom.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "KALDOREI",
        abilities: [
          {
            name: "Nocni łowcy",
            description:
              "zwiększa szansę na trafienie krytyczne Nocnego Elfa o 2% (4% podczas starć odbywających się po zachodzie Słońca).",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Nocne Istoty",
            description:
              "po zachodzie Słońca, szansa na sukces akcji „Unik”, „Parada” i „Ukrycie” rośnie o 5.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "WYSOKO URODZENI",
        abilities: [
          {
            name: "Sztuczki",
            description:
              "otrzymujesz dostęp do Księgi Magii Uniwersalnej Maga i otrzymujesz 3 PU do wydania na zdolności z tejże księgi. Jeśli posiadałeś już do niej dostęp, zamiast tego zyskujesz 2 PU do wydania na zdolności z tejże księgi. Otrzymujesz dodatkowe 1 PU na poziomie 5, 10, 15, 20 i 25.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          sharedSkills.magiaWZylach,
        ],
      },
    ],
  };

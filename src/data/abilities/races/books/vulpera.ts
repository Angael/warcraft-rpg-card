import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_VULPERA_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Lis Pustyni",
        description: "zwiększa zasięg ruchów o +1/+1/+3.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Wszystko się upchnie",
        description:
          "zwiększa Maksymalne Obciążenie o 4 j. Może przystosować swojego wierzchowca, by zwiększyć jego Udźwig Sprzętu o 25%.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Mistrzowie Przetrwania",
        description:
          "rozpoczyna z umiejętnością „Sztuka Przetrwania (3)”. Rzuty na „Sztukę Przetrwania” mogą się odbywać przy korzystaniu ze Zręczności albo Percepcji (zamiast Żywotności) Jeśli istota poświęci na odpoczynek przynajmniej 10 minut, otrzymuje dodatkowe maksymalne punkty Życia o wartości 1 + 1/5 poziomu + 1/20 AGY [nie kumulują się]. Zanikają one po 3 godzinach bez odpoczynku.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  };

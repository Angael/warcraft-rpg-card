import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_OGRY_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Maczuga od kołyski",
        description:
          "rozpoczyna z umiejętnością zaawansowaną „Mistrzostwo Broni Białej (1)”. Jeśli już posiadasz [z roli], zamiast tego „MBB (2)”. Jeśli również posiadasz, zyskujesz umiejętność „MBB (3)”.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "OGRZY MAGOWIE",
        abilities: [
          {
            name: "Głowa do Magii",
            description:
              "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz [z roli], zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "MOK’NATHAL",
        abilities: [
          {
            name: "Szał bitewny",
            description:
              "otrzymanie obrażeń zwiększa szansę na trafienie krytyczne do końca twojej najbliższej tury o 5% (może się kumulować do 3 ładunków).",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "OGRY WOJOWNICY",
        abilities: [
          {
            name: "Chodzące Mięśnie",
            description:
              "co piąty poziom otrzymujesz 2 punkty Siły (STR)[poziomy: 5, 10, 15, 20, 25].",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Potężne Grzmotnięcie",
            description:
              "raz na 4 tury masz możliwość wzmocnić swój kolejny atak podstawowy w tej turze. Jeśli trafi cel, zada mu dodatkowo 1d4 obrażeń i odrzuci cel o 1d4 j. do tyłu [o ile jest duży lub mniejszy]. Jest to darmowa, pewna akcja „Inne” .",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

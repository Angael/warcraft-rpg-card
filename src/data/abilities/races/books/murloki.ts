import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_MURLOKI_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Śluz",
        description:
          "kiedy Murlok otrzymuje obrażenia [nie w czasie], istoty wokół niego zostają spowolnione [1,1]. Efekt ten nie kumuluje się.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Jak ryba w wodzie",
        description:
          "Murlok rozpoczyna grę z umiejętnością podstawową „Pływanie (3)”. Zwiększa zasięg ruchu w wodzie o +1/+1/+3. Murlok może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Długim marszem Życie jest",
        description:
          "Murlok rozpoczyna grę, jako młody osobnik. Co poziom, wzrost Murloka rośnie dodatkowo o 0,09 metra. Z biegiem czasu dorasta i zdobywa dodatkowe umiejętności:",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  };

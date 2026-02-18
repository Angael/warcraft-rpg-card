import { sharedSkills } from "@/data/abilities/shared";
import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_NAGI_BOOK: RaceAbilityBook = {
    baseAbilities: [],
    origins: [
      {
        originName: "Origin 1",
        abilities: [
          sharedSkills.wezoweCialo,
          sharedSkills.magiaWZylach,
          {
            name: "Blask Azshary",
            description:
              "Charyzma postaci rośnie o 1+1/10 INT. Raz na minutę możesz przywrócić celowi w zasięgu do 5+1/10 INT j. Energię o wartości 1d4+1/20 CHA (akcja pewna typu „Inne” o czasie rzucania 0,5 tury).",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Czarodzieła",
            description:
              "istota otrzymuje dostęp do Czarodzieła. Na początku walki wybierz jedno z nich, a aktywuje się w jej trakcie.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Postrach Wód",
            description:
              "Naga rozpoczyna grę z umiejętnością podstawową „Pływanie (4)”. Zwiększa zasięg ruchu w wodzie o +0/+1/+2. Postać może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "SYRENA",
        abilities: [
          sharedSkills.wezoweCialo,
          {
            name: "Siła Nazjatar",
            description:
              "wraz z biegiem lat Myrmidoni stają się potężniejsi. Na poziomach 5, 10, 15, 20 i 25 zyskują +1 STR i +1 STA, jak również rosną o 0,25 m długości. Na poziomie 10-tym wybierz jeden z poniższych efektów: o Czempion – zapewnia +2% szansy na trafienie krytyczne, kiedy postać posługuje się bronią dwuręczną do walki w zwarciu. Trafienie krytyczne zapewnia 1 bonusu do obrażeń kolejnemu atakowi podstawowemu; o Zwiadowca – zapewnia 2 PU na umiejętności podstawowe. Każdy poziom „Sztuki Przetrwania” zapewnia +1 BS, i +1 PER; o Naga Anomalia – postać zyskuje 1 wybraną Mutację, jak również +2 do wybranej Cechy. Na poziomie 20-tym istota staje się duża.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

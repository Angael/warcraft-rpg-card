import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_GNOMY_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Mistrzowie Ucieczki",
        description:
          "Gnom może zużyć 2 punkty Energii / Gniewu i 1 Kondycji, by w tej turze nie wywoływać ataków okazji.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Inżynieria Gnomów",
        description:
          "zyskujesz dostęp do Księgi Technologii. Otrzymujesz za darmo zdolność „Majster” oraz 3 PU do wydania na projekty z tejże Księgi.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "GNOMY GNOMEREGANU",
        abilities: [
          {
            name: "Błyskotliwość",
            description:
              "zwiększa Współczynnik Doświadczenia o 10%. Gnom rozpoczyna z dodatkowym Punktem Umiejętności.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Spełniony Geniusz",
            description:
              "po osiągnięciu poziomu 20-tego, Gnom otrzymuje 1 dodatkowy PU, a jego Inteligencja (INT) i Charyzma (CHA) rosną o 2.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "GNOMY MECHAGONU",
        abilities: [
          {
            name: "Analiza Bitewna",
            description:
              "jako darmową akcję możesz rozpocząć skanowanie wybranego celu. Możesz skanować na raz tylko jeden cel. Przez cały ten czas musisz widzieć cel. Po upływie 5 tur [30 sekund] szansa na sukces wszystkich akcji ofensywnych wymierzonych w ten cel wzrasta o 5, a zadawane mu obrażenia rosną o 1. Możesz wtedy zacząć skanować kolejny cel. Analiza celu utrzymuje się 10 minut. Możesz mieć zeskanowane na raz do 3 istot. Jeśli zeskanowany cel wejdzie w Ukrycie, nadal możesz go atakować, jednak z karą -20 na sukces. Dodatkowo, wszelkie testy na „Spostrzegawczość” lub „Przeszukiwanie” wobec zeskanowanego celu mają szanse na sukcez zwiększoną o 15.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

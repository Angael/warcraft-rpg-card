import { sharedSkills } from "@/data/abilities/shared";
import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_VRYKULE_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Heroiczna Saga",
        description:
          "użycie akcji „Trybu Heroicznego” zwiększa współczynnik doświadczenia postaci do początku następnej sesji o 25% (efekt nie kumuluje się). Na początku każdej sesji postać ma szansę zregenerować jeden ze zniszczonych Punktów Przeznaczenia równą 10+1/2 poziomu %.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "KLANY BURZOWYCH SZCZYTÓW",
        abilities: [
          {
            name: "Gniew Thorima",
            description:
              "pierwsza instancja obrażeń zadana danemu wrogowi w ciągu godziny zostaje zwiększona o 1d4+1 punktów obrażeń [Błyskawica].",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "NADMORSKIE KLANY",
        abilities: [
          {
            name: "Atak Łupieżcy",
            description:
              "postać posiada dodatkowy zasób „Łupienie”(maksymalnie 20 ładunków). Postać zaczyna walkę z ilością ładunków równą ilości widzianych przez siebie wrogów w zasięgu do 25 j. Jeśli w ciągu tury postać wykonała rzut na obrażenia, zyskuje na jej koniec dodatkowy 1 ładunek. Za koszt 5 ładunków, postać może wzmocnić jedną ze swoich akcji ofensywnych (nie obszarowe, nie grad), by zwiększyć jej obrażenia o 1d4. Po ukończonej walce, szansa na sukces „Przeszukiwania” w zamiarze ograbienia celu tego ataku rośnie o 10, a ilość znalezionych monet lub podobnych dóbr niemagicznych może być większa nawet o 20%.",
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
          sharedSkills.wolaNieumarlego,
          {
            name: "Przegniły Umysł",
            description: "podnosi wartość Progu Obłędu o 25.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_KRASNOLUDY_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Pragnienie odkryć",
        description:
          "za każdy przedmiot magiczny, z którego w danej chwili korzysta Krasnolud, jego Duch (SPT) i Żywotność (STA) wzrastają o 1.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Mocarna Głowa",
        description:
          "przy wykonywaniu testów na wpływ alkoholu, rzucasz 2 razy i wybierasz wynik.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "KLAN DZIKIEGO MŁOTA",
        abilities: [
          {
            name: "Tatuaże Burzy",
            description:
              "kiedy posiadasz mniej niż 1/3 swojego maksymalnego Życia, twoja szansa na trafienie krytyczne rośnie o 4%, a zasięg ruchu o +1/+1/+2.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "KLAN CZARNORYTNYCH",
        abilities: [
          {
            name: "Ognista Krew",
            description:
              "zyskujesz możliwość oczyszczenia jednego z negatywnych efektów magicznych, którym jesteś objęty. Jeśli Ci się to uda, regenerujesz 3 punkty Życia. Jest to pewna akcja darmowa „Inne” o koszcie 3 punktów Energii / Gniewu. Można użyć raz na turę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "KLAN MIEDZIOBRODYCH",
        abilities: [
          {
            name: "Forma z kamienia (aktywna)",
            description:
              "zwiększa Pancerz krasnoluda o 5. Działa do początku następnej tury krasnoluda. Aktywacja „Formy z kamienia” usuwa z krasnoluda 1 negatywny (wybrany) efekt. Można użyć raz na godzinę, jako darmowej akcji „Inne”.",
            isPassive: false,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

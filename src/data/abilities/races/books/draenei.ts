import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_DRAENEI_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Męczeński Żywot",
        description:
          "otrzymanie obrażeń (z rąk wroga) generuje Ci 1 punkt Energii (lub Gniewu). Może zadziałać maksymalnie 2 razy na turę.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "ARMIA ŚWIATŁOŚCI",
        abilities: [
          {
            name: "Gniew Naaru (aktywna)",
            description:
              "zadajesz celowi 1d6+2 punktów natychmiastowych obrażeń przebijających. Można użyć trzy razy na dzień – darmowa, pewna akcja „Inne”. Można użyć maksymalnie raz na dwie tury.",
            isPassive: false,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "ZŁAMANI",
        abilities: [
          {
            name: "Ścieżka przez Cienie (aktywna)",
            description:
              "Złamany ma możliwość wejścia w magiczne Ukrycie. Szansa na sukces równa „Ukrycie”+20, czas rzucania: darmowe, koszt: 2 Energii. Ukrycie utrzymuje się 10 minut. Można użyć trzy razy dziennie, nie częściej niż raz na godzinę.",
            isPassive: false,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "DRAENEI Z EXODARU",
        abilities: [
          {
            name: "Dar Naaru (aktywna)",
            description:
              "przywraca celowi 1d6+2 Życia. Można użyć trzy razy na dzień, jako darmowej, pewnej akcji „Inne”. Można użyć raz na dwie tury.",
            isPassive: false,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

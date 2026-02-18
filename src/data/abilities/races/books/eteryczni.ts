import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_ETERYCZNI_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Ciało z Energii",
        description:
          "Eteryczni nie mają ciała; składają się z czystej magii i bandaży trzymających ich kształt w ryzach. Zyskują następujące cechy: o Początkowe Życie Eterycznego zmniejsza się o 10. Otrzymuje za to dodatkowe Życie o wartości 1/3 SPT. Jeśli nie posiadasz zasobu Energii (np. z powodu zdolności), co piąty poziom otrzymujesz +2 SPT [poziomy: 5, 10, 15, 20, 25]. o Nie możesz stać się Nieumarłym. Nie musisz oddychać ani spać. Musisz spożywać posiłki i pić. o Możesz dostosowywać kształt i rozmiar swojego ciała (+- 40 cm).",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Technomancja",
        description:
          "otrzymujesz oba bonusy poziomu 16 ze ścieżki „Zaklinacza Bojowego”. Jeśli zyskasz te bonusy na późniejszym etapie gry (ze ścieżki), zamiast tego otrzymasz +3 do dwóch wybranych cech i 1 PU.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Międzygwiezdni Handlarze",
        description:
          "możesz zidentyfikować jeden magiczny przedmiot w zasięgu 15 j. w 1 turę (maksymalnie poziomu Artefakt). Efektu można użyć 2 razy na dzień.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  };

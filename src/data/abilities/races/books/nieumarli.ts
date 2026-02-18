import { sharedSkills } from "@/data/abilities/shared";
import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_NIEUMARLI_BOOK: RaceAbilityBook = {
    baseAbilities: [
      sharedSkills.wolaNieumarlego,
      {
        name: "Przegniły Umysł",
        description:
          "podnosi wartość Progu Obłędu o 25. PORZUCENI: UMARŁE ELFY Kiedy Król Lisz zaatakował Quel’Thalas, wiele Wysokich Elfów straciło życie. Obecnie, razem z nieumarłymi ludźmi z Lordaeronu, stanowią „Porzuconych”.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "Origin 1",
        abilities: [
          {
            name: "Krzyk Banshee",
            description:
              "wydajesz przeraźliwy krzyk. Wszyscy wrogowie w promieniu 10 j. otrzymają 1d4 prawdziwych obrażeń, a ich szansa na sukces kolejnej akcji spadnie o 15. Można wykonać raz na godzinę, jako darmową, pewną akcję [typ: Inne].",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "SAN’LAYN",
        abilities: [sharedSkills.determinacja],
      },
      {
        originName: "BONUSY DODATKOWE",
        abilities: [
          {
            name: "Nieczysta Regeneracja",
            description:
              "kiedy wartość Życia istoty spadnie poniżej 1/3 maksymalnej wartości, na początku czterech kolejnych tur przywróci sobie 1d4 punktów Życia. Może się aktywować raz na godzinę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

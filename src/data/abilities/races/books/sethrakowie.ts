import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_SETHRAKOWIE_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Dzieci Loa Błyskawic",
        description:
          "jeśli w przeciągu tury zużyłeś 3 punkty Energii / Gniewu lub więcej, zyskujesz na jej koniec 1 ładunek „Napięcia”. Kiedy zbierzesz 3 ładunki, możesz je zużyć, by wywołać u istot na obszarze (4) test na Ogłuszenie (0). Jest to akcja darmowa „Inne” o zasięgu rzucania równym 4+1/15 SPT+1/20 STA. Ładunki nie są przenoszone między walkami.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Toksyna",
        description:
          "trafienia krytyczne zatruwają wroga. Będzie on otrzymywał na początku swojej tury 1 punkt prawdziwych obrażeń przez okres 4 tur. Kolejne trafienia krytyczne odświeżają ten efekt.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [],
  };

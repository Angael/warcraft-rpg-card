import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_SAUROKOWIE_BOOK: RaceAbilityBook = {
  baseAbilities: [
    {
      name: "Lud Brutali",
      description:
        "zyskujesz zasób „Brutalności”, której możesz posiadać od 0 do 7. Zaczynasz walkę z 3 ładunkami „Brutalności”. Jeśli zadałeś wrogowi obrażenia w swojej turze, na jej koniec otrzymujesz 1 ładunek, natomiast jeśli nie zadałeś obrażeń, tracisz 1 ładunek. Postać posiada modyfikatory zależne od posiadanej Brutalności: 0-1: -5% szansy na sukces akcji ofensywnych, -4% na trafienie krytyczne; 2-5: +3% na trafienie krytyczne; 6-7: +5% szansy na sukces akcji ofensywnych, +4% na trafienie krytyczne.",
      isPassive: true,
      puCost: null,
      krag: null,
      school: null,
    },
    {
      name: "Zasadzka",
      description:
        "pierwsza akcja ofensywna wykonana z Ukrycia lub w turze zaskoczenia zadaje obrażenia zwiększone o 3. (1 dla zdolności obszarowych i „grad”).",
      isPassive: true,
      puCost: null,
      krag: null,
      school: null,
    },
  ],
  origins: [],
};

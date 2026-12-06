import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_NIFFENI_BOOK: RaceAbilityBook = {
  baseAbilities: [
    {
      name: "Ślepe jak krety",
      description:
        "istota otrzymuje karę -15 do wszystkich testów opartych wyłącznie na zmyśle wzroku. Istota staje się odporna na wszystkie efekty oślepienia (np. „Oślepiające Światło” Paladyna czy „Święte Słowo: Blask” Kapłana).",
      isPassive: true,
      puCost: null,
      krag: null,
      school: null,
    },
    {
      name: "Twórca tuneli",
      description:
        "istota jest w stanie wykonywać stabilne tunele przy pomocy silnych łap. Czas wykonania tunelu zależy od kilku czynników (według tabeli).",
      isPassive: true,
      puCost: null,
      krag: null,
      school: null,
    },
    {
      name: "Rzut smrodkiem",
      description:
        "istota może wykonać w cel rzut posiadanym w ekwipunku wyjątkowo śmierdzącym obiektem – akcja może się liczyć jako akcja „strzał” lub „inne”. Trafiony staje się wyjątkowo śmierdzący, otrzymując na 2+1/20 poziomu (Niffena) tury karę do sukcesu akcji o wartości -10+1/5 poziomu (Niffena). Efekt nie może być oczyszczony. Dodatkowo ślad zapachu utrzymuje się na celu, zapewniając Niffenowi bonus +20 do testów na „Sztukę Przetrwania” i „Spostrzegawczość” w celu tropienia i wykrycia celu na okres 1 dnia (lub krócej, jeśli cel się umyje – ocenia Mistrz Gry).\n\nTyp: strzał\nCzas rzucania: 0,5 tury\nZasięg: 6+1/20 STR\nSzansa: 60+poziom",
      isPassive: false,
      puCost: null,
      krag: null,
      school: null,
    },
  ],
  origins: [],
};

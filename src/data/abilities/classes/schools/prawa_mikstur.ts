import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_PRAWA_MIKSTUR = {
  id: ABILITY_SCHOOL_ID.prawa_mikstur,
  name: "Prawa Mikstur",
  abilities: {
    herbalizm: {
      id: "school:prawa_mikstur:herbalizm",
      name: "Herbalizm",
      description: `Umożliwia poszukiwanie dzikich roślin potrzebnych do tworzenia mikstur. Poszukiwanie trwa godzinę oraz zużywa 1 punkt przygotowania. Na końcu poszukiwania należy wykonać rzut na pomyślność poszukiwań, który zdeterminuje rodzaj oraz ilość znalezionych roślin.

Rodzaj roślin, jakie jest szansa zdobyć w trakcie poszukiwania, determinuje się poprzez porównanie wyniku rzutu na pomyślność poszukiwań z pospolitością każdej z roślin – wynik mniejszy lub równy pospolitości danej rośliny oznacza, że jest możliwość jej znalezienia. Można znaleźć tylko 1 rodzaj rośliny na każdym poszukiwaniu. O rodzaju poszukiwanej rośliny można zdecydować po wykonaniu rzutu na pomyślność poszukiwań. Spis roślin znajduje się na końcu tej księgi, za Kręgiem III.

Ilość znalezionych roślin determinowana jest przez ilość stopni sukcesu otrzymanych poprzez policzenie stopni sukcesu rzutu na pomyślność poszukiwań, używając pospolitości poszukiwanej rośliny jako progu. Za każdy stopień sukcesu znajdujesz 1 roślinę tego gatunku. Przykład: Alchemik Grog wyruszył uzupełnić swoje zapasy lisiego kwiatu. Grog spędził godzinę w lesie poszukując tej rośliny, po czym wykonał rzut na pomyślność poszukiwań którego wynikiem było 37. Z wynikiem 37, Grog nie był w stanie znaleźć żadnego lisiego kwiatu ponieważ rzut był wyższy od pospolitości rośliny – 25. Grog zdecydował się, na zerwanie rośliny o większej pospolitości – zioła pokoju. Grog policzył, że wynik 37 zapewnia mu 3 stopnie sukcesu względem progu pospolitości zioła pokoju (60) i wrócił do domu z 3 kwiatami tego gatunku. Powinniśmy wyobrażać sobie Groga szczęśliwym – lepsze ziele w garści, niż kwiat na polu.`,
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    specyficzne_wywary: {
      id: "school:prawa_mikstur:specyficzne_wywary",
      name: "Specyficzne Wywary",
      description: `[Brak kosztu PU; Wymagania: Poziom 5]
Umożliwia tworzenie mikstur z tabeli mikstur specyficznych. Są to mikstury które nie wymagają większej wprawy alchemicznej, za to niemal zawsze tworzone są z rzadkich lub trudno dostępnych roślin`,
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    doswiadczenie_polowe: {
      id: "school:prawa_mikstur:doswiadczenie_polowe",
      name: "Doświadczenie Polowe",
      description: `[Brak kosztu PU; Wymagania: umiejętność podstawowa: „Sztuka Przetrwania (2)”]
Liczne wyprawy po składniki alchemiczne pozwalają na łatwiejszą identyfikację potrzebnych roślin. Alchemik zagłębia się w tajniki zielarstwa poprzez serię zadań pozwalających na bardziej skuteczne poszukiwania, w zależności od ilości Punktów Przygotowania poświęconych na szukanie roślin.`,
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
  },
} satisfies AbilitySchoolDefinition;

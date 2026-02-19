import type { PathAbilityDefinition } from "@/data/abilities/paths/types";

export const PATH_TRUCICIEL_ABILITIES = {
  trwale_trucizny: {
    id: "path:lotr:truciciel:trwale_trucizny",
    name: "Trwałe Trucizny",
    description:
      "Trucizny wyprodukowane przez „Trucizny na Bronie” nie przestają działać już po okresie 1 minuty, a zamiast tego utrzymują się przez godzinę – limit ataków/strzałów nie zmienia się.",
    isPassive: true,
    puCost: 0,
  },
  zestaw_malego_alchemika: {
    id: "path:lotr:truciciel:zestaw_malego_alchemika",
    name: "Zestaw Małego Alchemika",
    description:
      "Otrzymujesz dodatkową pulę Punktów Przygotowania o wartości 1+1/20 INT. Pula ta może być wykorzystana jedynie na wytwarzanie trucizn i w ramach „Herbalizmu”.",
    isPassive: true,
    puCost: 0,
  },
  dodatkowe_mikstury_1: {
    id: "path:lotr:truciciel:dodatkowe_mikstury_1",
    name: "Dodatkowe mikstury (1. poziom)",
    description: "Otrzymujesz +2 wybrane mikstury pierwszego poziomu.",
    isPassive: true,
    puCost: 0,
  },
  dlugotrwale_trucizny: {
    id: "path:lotr:truciciel:dlugotrwale_trucizny",
    name: "Długotrwałe Trucizny",
    description:
      "Od teraz efekt „Trucizny na Bronie” obejmuje 10 ataków podstawowych bronią do walki wręcz lub 10 sztuk amunicji.",
    isPassive: true,
    puCost: 0,
  },
  wytrwaly_zielarz: {
    id: "path:lotr:truciciel:wytrwaly_zielarz",
    name: "Wytrwały Zielarz",
    description:
      "Dodatkowo możesz poznać 1 wybraną miksturę 1-wszego poziomu i 1 miksturę 2-giego poziomu.",
    isPassive: true,
    puCost: 0,
  },
  lepsze_trucizny: {
    id: "path:lotr:truciciel:lepsze_trucizny",
    name: "Lepsze Trucizny",
    description:
      "Trucizny jakie wykonujesz są potężniejsze. Ich siła rośnie: Przeciwkrzepliwa obniża dodatkowo Odporność na Magię celu o 1/20 INT; Dezorientacji obniża szansę na sukces akcji i reakcji celu o 5+1/10 INT (zamiast 5); Martwicza obrażenia rosną do 1+1/15 INT; Niestabilnej Magii: jeśli cel otrzymał w czasie 1 tury 2 ataki/strzały podstawowe z broni wzmocnionej tą trucizną, cel otrzyma dodatkowo 1d4 obrażeń prawdziwych [Magia Tajemna].",
    isPassive: true,
    puCost: 0,
  },
  prawdziwy_alchemik: {
    id: "path:lotr:truciciel:prawdziwy_alchemik",
    name: "Prawdziwy Alchemik",
    description:
      "Otrzymujesz dostęp do 3-ciego Kręgu Księgi Tajemnic Alchemicznych. Otrzymujesz 3 PU do wydania na zawartość tejże Księgi.",
    isPassive: true,
    puCost: 0,
  },
  zatruta_precyzja: {
    id: "path:lotr:truciciel:zatruta_precyzja",
    name: "Zatruta Precyzja",
    description:
      "Ataki i strzały podstawowe, które objęte są efektem jednej z trucizn, zyskują +2% szansy na trafienie krytyczne.",
    isPassive: true,
    puCost: 0,
  },
  dodatkowe_mikstury_2_3: {
    id: "path:lotr:truciciel:dodatkowe_mikstury_2_3",
    name: "Dodatkowe mikstury (2. i 3. poziom)",
    description:
      "Otrzymujesz +2 wybrane mikstury drugiego poziomu oraz +1 wybraną miksturę trzeciego poziomu (nawet jeśli nie wybrano „Prawdziwy Alchemik”).",
    isPassive: true,
    puCost: 0,
  },
  przygotowany_truciciel: {
    id: "path:lotr:truciciel:przygotowany_truciciel",
    name: "Przygotowany Truciciel",
    description:
      "Podwaja pulę Punktów Przygotowania zapewnianą przez „Zestaw Małego Alchemika”. Na początku walki możesz zużyć 1 Punkt Przygotowania, by zatruć do 4 broni (swoich lub sojuszników w zasięgu do 10 j.) dowolnymi truciznami. Zdolność ta nie pobiera trucizn z twojego ekwipunku. Zdolności można użyć raz na dzień.",
    isPassive: true,
    puCost: 0,
  },
  niesamowity_konsument: {
    id: "path:lotr:truciciel:niesamowity_konsument",
    name: "Niesamowity Konsument",
    description:
      "Otrzymujesz talent „Częsty Konsument” (jeśli już go posiadasz, otrzymujesz zamiast tego +2 PU). Bonus 50% do skuteczności przywracania Życia i Energii obejmuje też każdą istotę, która pije stworzone przez Ciebie Mikstury.",
    isPassive: true,
    puCost: 0,
  },
} satisfies Record<string, PathAbilityDefinition>;

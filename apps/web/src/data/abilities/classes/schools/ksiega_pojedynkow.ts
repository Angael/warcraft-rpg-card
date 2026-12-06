import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_POJEDYNKOW = {
  id: ABILITY_SCHOOL_ID.ksiega_pojedynkow,
  name: "Księga Pojedynków",
  abilities: {
    temperament: {
      id: "school:ksiega_pojedynkow:temperament",
      name: "Temperament",
      description:
        "Postać zyskuje dodatkowy zasób – Gniew. Zwadźca generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataku podstawowego. Maksymalna ilość Gniewu to 6. Poza walką Gniew zawsze wynosi 0.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    natarcie: {
      id: "school:ksiega_pojedynkow:natarcie",
      name: "Natarcie",
      description: `Zwadźca doskakuje do przodu, wykonując atak w jednego z przeciwników.

Typ: uderzenie, translokacja
Obrażenia: równe obrażeniom ataku podstawowego
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Zasięg: 2+1/20 AGY
Szansa: WS + MBB`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    walecznosc: {
      id: "school:ksiega_pojedynkow:walecznosc",
      name: "Waleczność",
      description: `Zwadźca wykorzystuje swoją determinację, by wyprowadzić szybki atak we wroga.

Typ: uderzenie
Obrażenia: 1d8+1/20 AGY
Czas rzucania: darmowy
Koszt: 3 Gniewu
Szansa: WS + MBB + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    wytracenie_z_rownowagi: {
      id: "school:ksiega_pojedynkow:wytracenie_z_rownowagi",
      name: "Wytrącenie z równowagi",
      description: `Wzmacniasz twój kolejny atak podstawowy. Jeśli trafi cel (wykonano rzut na obrażenia), jego szansa na trafienie Łotra będzie obniżona o 10.

Typ: wzmocnienie ataku
Czas rzucania: darmowy
Koszt: 2 Energii, 1 Gniewu
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ksiega_pojedynkow_walka_oburacz: {
      id: "school:ksiega_pojedynkow:ksiega_pojedynkow_walka_oburacz",
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać atak podstawowy bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    ksiega_pojedynkow_samodyscyplina: {
      id: "school:ksiega_pojedynkow:ksiega_pojedynkow_samodyscyplina",
      name: "Samodyscyplina",
      description: `Zwadźca koncentruje się na swojej sile przeżycia, aby odzyskać część sił witalnych.

Typ: natychmiastowe
Leczenie: 1d4+1/20 STA
Czas rzucania: 0,5 tury
Koszt: 2 Energii, 2 Gniewu
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pozycja_bojowa: {
      id: "school:ksiega_pojedynkow:pozycja_bojowa",
      name: "Pozycja Bojowa",
      description: `Ataki podstawowe Łotra generują 1 punkt Gniewu więcej.

Typ: stan
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    pozycja_obronna: {
      id: "school:ksiega_pojedynkow:pozycja_obronna",
      name: "Pozycja Obronna",
      description: `Otrzymujesz dodatkową akcję reakcji na turę.

Typ: stan
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    cios_w_gardlo: {
      id: "school:ksiega_pojedynkow:cios_w_gardlo",
      name: "Cios w gardło",
      description: `Twój kolejny atak podstawowy wyciszy trafiony cel, a w przypadku trafienia krytycznego dodatkowo nałoży on efekt Ogłuszenie (0). Po sukcesie tej zdolności nie może być ona użyta na celu ponownie przez 4 tury.

Typ: wzmocnienie ataku, Wyciszenie (1), Ogłuszenie (0)
Czas rzucania: 0,5 tury
Koszt: 3 Energii/Gniewu
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    w_slaby_punkt: {
      id: "school:ksiega_pojedynkow:w_slaby_punkt",
      name: "W słaby punkt",
      description: `Łotr wyprowadza atak, aby zaatakować punkt witalny. Uderzenie to może zadać obrażenia krytyczne, które liczą się dla niego jako 200%. Przy zadaniu obrażeń, generuje 1 punkt Gniewu, a 2 punkty przy trafieniu krytycznym.

Typ: uderzenie
Obrażenia: 1d12 + 1/15 AGY
Czas rzucania: 0,5 tury
Koszt 3 Gniewu
Szansa WS + MBB + 5`,
      requirements: ["umiejętność podstawowa „Pierwsza pomoc & Medycyna (2)”"],
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    rytm_walki: {
      id: "school:ksiega_pojedynkow:rytm_walki",
      name: "Rytm Walki",
      description: `Zwadźca wczuwa się w rytm walki, zdobywając na okres 3 tur (wliczając turę rzucania) bonusy: +5 szansy na trafienie ataku podstawowego, +3% szansy na trafienie krytyczne.

Typ: wzmocnienie
Czas rzucania: darmowe
Czas trwania 3 tury
Koszt: 4 Energii i 4 Gniewu
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    bron_na_kazda_okazje: {
      id: "school:ksiega_pojedynkow:bron_na_kazda_okazje",
      name: "Broń na każdą okazję",
      description:
        "Liczne przygody nauczyły Cię, że różne bronie są dobre na różne okazje. Waga każdej broni znajdującej się na twoim wyposażeniu jest przez ciebie odczuwana jako jedynie połowa wartości realnej. Wymiana broni staje się akcją darmową, którą wykonać możesz maksymalnie raz na turę.",
      requirements: [
        "umiejętności podstawowe „Atletyka (3)”, „Kuglarstwo (3)”",
      ],
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    ekspercka_walka_oburacz: {
      id: "school:ksiega_pojedynkow:ekspercka_walka_oburacz",
      name: "Ekspercka Walka Oburącz",
      description:
        "Kiedy postać korzystająca z dwóch broni jednoręcznych do walki wręcz ma wyprowadzić Kontratak, może dopłacić dodatkowo 1 Kondycji i Gniewu, by móc również wykonać atak podstawowy bronią trzymaną w drugiej ręce. Ten dodatkowy atak jest objęty wszystkimi modyfikatorami standardowymi dla zdolności „Kontratak”. Efekt można aktywować nie częściej niż raz na turę.",
      requirements: ["zdolności „Walka oburącz”, „Kontratak”"],
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    finta: {
      id: "school:ksiega_pojedynkow:finta",
      name: "Finta",
      description:
        "Postać może wybrać, by nie wyprowadzać dodatkowego ataku z „Walki Oburącz” lub „Szybkiego Ataku”, by zyskać do początku kolejnej tury bonus +1 do Pancerza, zapewnić sobie Ochronę (10), jak również zwiększyć szansę na sukces ataków okazji i ataków ze zdolności „Kontratak” o +5.",
      requirements: ["zdolność „Walka Oburącz” lub „Szybki Atak”"],
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    ksiega_pojedynkow_zamaszysty_cios: {
      id: "school:ksiega_pojedynkow:ksiega_pojedynkow_zamaszysty_cios",
      name: "Zamaszysty Cios",
      description: `Zwadźca wyprowadza serię ciosów w przeciwnika i 2 wybranych wrogów, którzy sąsiadują zarówno z celem, jak i samym Łotrem. Wykonuje osoby rzut na trafienie dla każdego z celów. Cel, który otrzyma obrażenia od tej zdolności, będzie doświadczał kary o wartości -15 do szansy na sukces ataków podstawowych i zdolności typu „uderzenie” wyprowadzanych w Zwadźcę.

Typ: wzmocnienie ataku
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

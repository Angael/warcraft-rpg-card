import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_SMOCZY_SLUZEBNICY_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Moc Aspektów",
        description:
          "wybierz Smocze Stado z tabeli, a otrzymasz jego błogosławieństwo postaci. Otrzymujesz tożsame błogosławieństwa na poziomach 8-mym, 15-tym i 23-cim.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
      {
        name: "Dziedzictwo Porządku",
        description:
          "zwiększa szansę na sukces Koncentracji o 5. Kiedy postać ma otrzymać Szaleństwo pierwszy raz w ciągu dnia, redukuje jego ilość o 1d4.",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "DRAKONIDZI",
        abilities: [
          {
            name: "Smocze Łuski",
            description:
              "istota otrzymuje 15/+5 szansy na „blok”. Istota posiada 15 szansy na „blok” nawet kiedy jest ogłuszona i nieprzytomna. Po udanym „bloku” kolejne obrażenia zadane przez istotę (ma być wykonany rzut) wzrastają o 2 (1 jeśli „grad” lub „obszarowe”).",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "DRACTHYR",
        abilities: [
          {
            name: "Smocze Skrzydła",
            description:
              "istota ma zdolność lotu. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji [m.in. bitewnych]. Istota nie może zatrzymać się w powietrzu.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "SMOCZE POMIOTY",
        abilities: [
          {
            name: "Drakoniczna Wiedza",
            description:
              "kiedy postać ma wykonać test, może wybrać by wykonać rzut 2 razy i wybrać wynik. Efekt może nastąpić 3 razy dziennie.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Istota czteronożna",
            description:
              "istota wykorzystuje do przemieszczania się czterech kończyn dolnych. Zyskuje efekty z suplementu istoty czworonożnej.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

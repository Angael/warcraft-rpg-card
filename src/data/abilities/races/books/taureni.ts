import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_TAURENI_BOOK: RaceAbilityBook = {
    baseAbilities: [
      {
        name: "Długa Wędrówka",
        description:
          "co piąty poziom otrzymujesz 2 Żywotności (STA)[poziomy: 5, 10, 15, 20, 25].",
        isPassive: true,
        puCost: null,
        krag: null,
        school: null,
      },
    ],
    origins: [
      {
        originName: "TAURENI WYSOKOGÓRSCY",
        abilities: [
          {
            name: "Dar Cenariusa",
            description:
              "zwiększa bonus do szansy na sukces „Szarży” do 15 [zamiast 10]. Zwiększa obrażenia akcji „Szarża” o 1/20 STA.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Duch Echo’re",
            description:
              "możesz wydać 2 punkty Energii, by zwiększyć zasięg ruchów do końca tury o +1/+2/+3 i otrzymać dodatkowo Osłonę o wartości 3 punkty Życia do końca kolejnej tury. Jest to akcja darmowa, którą można użyć raz na cztery tury „Inne”.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "KLAN KRWAWEGO KOPYTA",
        abilities: [
          {
            name: "Krzepa",
            description:
              "obrażenia krytyczne zadawane przez postać zostają zwiększone o 1+1/20 STR [nie mnożące się]. Zdolności leczące w zakresie wartości krytycznych przywracają dodatkowo 1+1/20 SPT Życia swojemu celowi.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "BONUSY DODATKOWE",
        abilities: [
          {
            name: "Rozgrzanie",
            description:
              "jeśli w przeciągu tury wydałeś przynajmniej 3 punkty Energii / Gniewu, zyskujesz 1 Odporności na Magię do początku kolejnej tury i regenerujesz 1 punkt Życia. Może wystąpić raz na turę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

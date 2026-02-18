import type { RaceAbilityBook } from "@/data/abilities/races/types";

export const RACE_JINYU_BOOK: RaceAbilityBook = {
    baseAbilities: [],
    origins: [
      {
        originName: "Origin 1",
        abilities: [
          {
            name: "Magia Źródeł",
            description:
              "po skutecznym wykonaniu zdolności w turze, na jej koniec możesz jednokrotnie przywrócić 1 punkt Życia sobie, lub wybranemu sojusznikowi w zasięgu 5 j.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Strumień Świadomości",
            description:
              "Jinyu może zapytać duchy wody o odpowiedź na jasno określone przez siebie pytanie. Pytanie nie powinno tyczyć się wyników określonych akcji, a informacji statycznych [lokacja, tożsamość itp.]. Odpowiedź najczęściej pojawi się w formie wizji, nie zawsze łatwej do interpretacji. Nie musi ona zawierać dokładnej odpowiedzi na zadane pytanie. Przeprowadzenie rytuału zajmuje 30 minut i musi odbywać się pod wodą. Możesz przeprowadzić 1 rytuał dziennie.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Harmonia Wód",
            description:
              "otrzymuje „Koncentracja (1)”. Po zdaniu testu na Koncentrację, generujesz 1d4-1 Energii / Gniewu i redukujesz Szaleństwo o 1.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Jak ryba w wodzie",
            description:
              "Jinyu rozpoczyna grę z umiejętnością podstawową „Pływanie (3)”. Zwiększa zasięg ruchu w wodzie o +1/+1/+3. Jinyu może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
      {
        originName: "JINYU Z PEARLFIN",
        abilities: [
          {
            name: "Taniec ostrzy",
            description:
              "jeśli w swojej turze przemieściłeś się o co najmniej 4 j., oraz wykonałeś akcję ofensywną, zyskujesz 1 ładunek Zwinności. Możesz posiadać maksymalnie 5 ładunków. Na początku tury, możesz jako darmowa akcja wykorzystać 2 Zwinności by podnieść pierwsze zadawane obrażenia w obecnej turze o 1+1/10 poziomu lub zwiększyć zasięg ruchów o +1/+1/+2 w tej turze.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Walczący o przetrwanie",
            description:
              "Jeśli Życie Ankoana spadnie poniżej 1/3 maksymalnej wartości, otrzymuje dodatkową reakcję na turę.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
          {
            name: "Nemezis z głębin",
            description:
              "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Nagom.",
            isPassive: true,
            puCost: null,
            krag: null,
            school: null,
          },
        ],
      },
    ],
  };

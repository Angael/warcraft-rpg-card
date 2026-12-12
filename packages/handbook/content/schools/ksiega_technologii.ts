import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:ksiega_technologii",
    kind: "abilitySchool",
    name: "Księga Technologii",
    page: 461,
    images: [
      {
        src: "/wiki/images/abilitySchool/ksiega_technologii.avif",
        page: 461,
        width: 428,
        height: 428,
      },
    ],
    text: "- Budowa każdego urządzenia wymaga określonej liczby standardowych części mechanicznych. Dla uproszczenia przy każdym projekcie podany zostanie koszt tych części.\n- Jeśli na budowę urządzeń przeznaczasz godzinę lub dłużej w ciągu 1 dnia, wymaga również dodatkowo poświęcenia 1 Punktu Przygotowania za każde 6 godzin pracy.\n- Rzut granatami odbywa się z użyciem testu 60 + poziom. Zasięg to 5+1/20 STR.\n- Przy niepowodzeniu na rzucanie, granat trafia o 1 j. bliżej Ciebie za każdy stopień porażki.\n- Niektóre Projekty liczą się jako „materiały wybuchowe” na potrzeby bonusów. Są to Projekty: Granat, Boombot, Mina Pełzająca, i Bomba Miedziowa.\n- UWAGA: Niektóre urządzenia mogą wybuchać!",
  },
  abilities: [
    {
      id: "ability:ksiega_technologii:majster",
      kind: "ability",
      name: "Majster",
      page: 461,
      text: "Umożliwia naprawę uszkodzonych mechanizmów (rzut na „Majsterkowanie”, które czerpie z INT (zamiast AGY) + odpowiedni modyfikator zależny od czasu i zaawansowania uszkodzonej maszynerii).",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Przy naprawie mechanizmu użyj INT zamiast AGY do Majsterkowania. Uwzględnij modyfikator za czas i zaawansowanie mechanizmu.",
          },
        ],
      },
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:ksiega_technologii:znawca_metali",
      kind: "ability",
      name: "Znawca metali",
      page: 462,
      text: "Umożliwia poszukiwanie metali (żelazo, miedź). Wykonujesz rzut na PER+20 lub STA+20 za każde 3 godzin poszukiwań i 1 Punkt Przygotowania. Za każdy stopień sukcesu znajdujesz jedną jednostkę miedzi, oraz dodatkowo 1 jednostkę żelaza za każde 2 osiągnięte stopnie sukcesu.\n\nKorzystanie z kopalni daje bonus +30 do tego testu.",
      combat: {
        passive: [
          {
            kind: "reminder",
            note: "Za 3 godziny poszukiwań wydaj 1 Punkt Przygotowania i rzuć na PER+20 albo STA+20; w kopalni dodatkowo +30.",
          },
        ],
      },
      activation: "pasywna",
      puCost: 1,
    },
  ],
};

export default data;

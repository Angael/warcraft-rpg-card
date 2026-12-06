import type { ClassTalentAbilityDefinition } from "./types";

export const LOTR_TALENT_ABILITIES = {
  treningi_sprawnosciowe: {
    id: "class:talent:lotr:treningi_sprawnosciowe",
    name: "Treningi Sprawnosciowe",
    description:
      "Zwiększa maksymalne Życie o 2, a maksymalną Kondycję o 1. Umiejętności „Atletyka” i „Akrobatyka” rosną o poziom wyżej.",
    isPassive: true,
    puCost: 0,
  },
  czesty_konsument: {
    id: "class:talent:lotr:czesty_konsument",
    name: "Czesty Konsument",
    description: `Zadanie: wypij 10 mikstur wytworzonych na drodze Alchemii.
Nagroda: wypicie mikstury przywraca o 50% więcej Życia i Energii.`,
    isPassive: true,
    puCost: 0,
  },
  dziedzictwo_zlodzieja: {
    id: "class:talent:lotr:dziedzictwo_zlodzieja",
    name: "Dziedzictwo Zlodzieja",
    description:
      "Zwiększa szansę na „Spostrzegawczość” o 5. Otrzymujesz 4 PU do wydania na umiejętności podstawowe, których cechą bazową jest (lub może być) Zręczność, Percepcja lub Żywotność.",
    isPassive: true,
    puCost: 0,
  },
  patroszacy_strzal: {
    id: "class:talent:lotr:patroszacy_strzal",
    name: "Patroszacy Strzal",
    description: `Szybki strzał, który zadaje dotkliwe obrażenia fizyczne (nie wpływa na niego odporność na magię). Dzieli limit 2 użyć na turę ze zdolnością „Wypatroszenie”.

Typ: strzał
Obrażenia: 1d8+1/20 AGY
Koszt: 4 Energii
Czas rzucania: darmowe
Szansa: BS + MBS
Zasięg: zasięg strzału podstawowego`,
    isPassive: false,
    puCost: 0,
  },
  cichy_ale_zabojczy: {
    id: "class:talent:lotr:cichy_ale_zabojczy",
    name: "Cichy, ale Zabojczy",
    description:
      "Umożliwia wykupienie zdolności Kręgu 3 typu „Zabójstwo”. Daje +5 bonusu szansy na sukces umiejętności typu „Zabójstwo”.",
    isPassive: true,
    puCost: 0,
  },
  zabojca_cieni: {
    id: "class:talent:lotr:zabojca_cieni",
    name: "Zabojca Cieni",
    description:
      "Umożliwia wykupienie zdolności Kręgu 3 typu „Mistrzostwo Cieni”. Daje +5 bonusu szansy na sukces umiejętności typu „Mistrzostwo Cieni”.",
    isPassive: true,
    puCost: 0,
  },
  najwiekszy_szermierz: {
    id: "class:talent:lotr:najwiekszy_szermierz",
    name: "Najwiekszy Szermierz na calym Azeroth",
    description:
      "Umożliwia wykupienie zdolności Kręgu 3 typu „Walka”. Daje +5 bonusu szansy na sukces umiejętności typu „Walka”.",
    isPassive: true,
    puCost: 0,
  },
  mistrz_zasadzki: {
    id: "class:talent:lotr:mistrz_zasadzki",
    name: "Mistrz Zasadzki",
    description:
      "Na początku każdej walki automatycznie wchodzisz w Ukrycie. Zwiększa szansę na sukces akcji Ukrycie o 5.",
    isPassive: true,
    puCost: 0,
  },
  szybka_trutka: {
    id: "class:talent:lotr:szybka_trutka",
    name: "Szybka Trutka",
    description:
      "Możesz użyć zatrucia broni zapewnianego przez „Trucizny na Bronie” jako akcji darmowej. Efektu tego możesz użyć nie częściej niż 3 razy na minutę. Zyskujesz dodatkowo 1 Punkt Przygotowania.",
    isPassive: true,
    puCost: 0,
  },
  popychadlo: {
    id: "class:talent:lotr:popychadlo",
    name: "Popychadlo",
    description:
      "Jeśli atak podstawowy wzmocniony pchnięciem trafi wroga (dużego lub mniejszego), odrzuca go o 1d3 jednostki w tył. Może wywołać to u Ciebie i twoich sojuszników atak okazji. Jeśli wróg trafi w inną istotę lub przeszkodę, otrzyma dodatkowo d4 prawdziwych obrażeń.",
    isPassive: false,
    puCost: 0,
  },
  grupowe_ukrycie: {
    id: "class:talent:lotr:grupowe_ukrycie",
    name: "Grupowe Ukrycie",
    description:
      "Ukrycie Łotra może zadziałać też na wszystkich jego sojuszników w zasięgu 3 jednostek. Grupę łatwiej jest wykryć za każdego dodatkowego członka (o 5).",
    isPassive: true,
    puCost: 0,
  },
  nadbieg: {
    id: "class:talent:lotr:nadbieg",
    name: "Nadbieg",
    description: `Daje dodatkowe 0,5 tury w tej turze. Można użyć jako darmowej akcji, raz na turę.

Szansa: pewne
Koszt: 4 punkty Kondycji`,
    isPassive: false,
    puCost: 0,
  },
  przewaga: {
    id: "class:talent:lotr:przewaga",
    name: "Przewaga",
    description:
      "Zwiększa zasięg akcji „Szarża” o 1. W czasie wykonywania Szarży można rzucić we wroga zdolność „Gwiazdy Cieni”, jednak z modyfikatorem szansy na sukces -10.",
    isPassive: true,
    puCost: 0,
  },
  pewny_krok_i_reka_na_spluwie: {
    id: "class:talent:lotr:pewny_krok_i_reka_na_spluwie",
    name: "Pewny krok i reka na spluwie",
    description:
      "Jeśli w przeciągu tury wykonałeś przynajmniej 1 akcję „Ruch”, na jej koniec możesz wyprowadzić pojedynczy strzał podstawowy we wroga w zasięgu.",
    isPassive: true,
    puCost: 0,
  },
  skupienie_cieni: {
    id: "class:talent:lotr:skupienie_cieni",
    name: "Skupienie Cieni",
    description:
      "Wejście w „Ukrycie” zmniejsza koszt następnego użycia dowolnej Zdolności o połowę. Zniknięcie staje się akcją darmową, ale jego koszt rośnie do 4 Energii.",
    isPassive: true,
    puCost: 0,
  },
  brudne_sztuczki: {
    id: "class:talent:lotr:brudne_sztuczki",
    name: "Brudne Sztuczki",
    description:
      "Usuwa koszt Energii „Garoty” i „Ciosu poniżej pasa”. Od teraz te zdolności zadają obrażenia prawdziwe.",
    isPassive: true,
    puCost: 0,
  },
  mistrz_uderzenia: {
    id: "class:talent:lotr:mistrz_uderzenia",
    name: "Mistrz Uderzenia",
    description:
      "Kiedy wyprowadzasz akcje ofensywne przeciwko celowi, który nie wykonał jeszcze żadnych akcji w tej turze, szansa na trafienie krytyczne tych akcji jest większa o 7%.",
    isPassive: true,
    puCost: 0,
  },
  komfort_przede_wszystkim: {
    id: "class:talent:lotr:komfort_przede_wszystkim",
    name: "Komfort przede wszystkim",
    description:
      "Jeśli w promieniu 8 jednostek nie znajduje się żaden przeciwnik, na koniec tury otrzymujesz dodatkowy ładunek na rzecz zdolności „Kombinacja” lub „Zabójcza Kombinacja”. Ładunki nie generują się, jeżeli w ciągu ostatnich 6 tur nie zadałeś żadnych obrażeń. Ładunki zanikają w tempie 1 na minutę poza walką.",
    isPassive: true,
    puCost: 0,
  },
} satisfies Record<string, ClassTalentAbilityDefinition>;

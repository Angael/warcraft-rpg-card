import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_DOMINACJI = {
  id: ABILITY_SCHOOL_ID.ksiega_dominacji,
  name: "Księga Dominacji",
  abilities: {
    mentalne_wyzwolenie: {
      id: "school:ksiega_dominacji:mentalne_wyzwolenie",
      name: "Mentalne Wyzwolenie",
      description:
        "Usuwa 1 wybrany negatywny efekt ze sprzymierzonego celu. Jeśli był objęty efektem mentalnym (np. Strach, Prowokacja, Wyciszenie, inne do oceny Mistrza Gry), cel odzyskuje 1d4 Życia i Energii.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zamglenie_umyslu: {
      id: "school:ksiega_dominacji:zamglenie_umyslu",
      name: "Zamglenie umysłu",
      description:
        'Umysł celu staje się ociężały, nie pozwalając mu na korzystanie w pełni ze zmysłów. Cel musi zdać darmowy test na "Koncentrację". Jeśli nie zda, do końca swojej następnej tury jego rzuty, które bazują na Inteligencji (w tym potencjalnie na Umiejętności Magiczne) wykonywane są 2 razy i wybierany jest gorszy wynik. Dodatkowo, każdorazowo jeśli chce spostrzec (a więc też obrać na cel) cokolwiek w odległości ponad 6j., musi zdać darmowy test na "Spostrzegawczość".',
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    wsparcie_mentalne: {
      id: "school:ksiega_dominacji:wsparcie_mentalne",
      name: "Wsparcie Mentalne",
      description:
        "Moc wchodzenia istotom do głowy może być użyta nie tylko do mieszania w umysłach wrogów, ale też by wzmacniać morale sojuszników. Cel otrzymuje +10 do wszystkich akcji i 1 Odporności na Magię do końca swojej kolejnej tury, jak również zyskuje Osłonę.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    natarcie_umyslu: {
      id: "school:ksiega_dominacji:natarcie_umyslu",
      name: "Natarcie Umysłu",
      description:
        'Gdy cel w zasięgu rzuca test na "Koncentrację", możesz zmniejszyć szansę na ten rzut o 10. Jeśli nie zda rzutu, otrzymuje dodatkowe obrażenia prawdziwe.',
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    okropne_urojenie: {
      id: "school:ksiega_dominacji:okropne_urojenie",
      name: "Okropne Urojenie",
      description:
        'Zsyłasz na cel nadnaturalne urojenia - może zdawać mu się, że ma rój robaków po skórą, czy że gałki oczne wypływają mu z oczodołów. Cel musi zdać darmowy test na "Koncentrację". Jeśli nie zda, otrzymuje obrażenia przebijające i 2 Szaleństwa.',
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    kryzys_egzystencjalny: {
      id: "school:ksiega_dominacji:kryzys_egzystencjalny",
      name: "Kryzys Egzystencjalny",
      description:
        "Trafienia krytyczne oddziałują na zdolności zadające obrażenia typu „Cień”. Nie podnoszą jednak obrażeń, a zmniejszają szanse akcji celu o 10 w jego kolejnej turze. [nie kumuluje się].",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    psychiczny_atak: {
      id: "school:ksiega_dominacji:psychiczny_atak",
      name: "Psychiczny Atak",
      description:
        "Atakujesz cel czystą siłą twojego umysłu. Jednocześnie możesz objąć zdolnością do 1/10 INT celów w zasięgu, z dodatkowym kosztem Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    smierc_ego: {
      id: "school:ksiega_dominacji:smierc_ego",
      name: "Śmierć Ego",
      description:
        'Wywołujesz u celu rozmycie siebie, w obliczach wielkości otaczającego świata. Wywołujesz u celu Średni test na Szaleństwo. Jeśli zda ten test, staje się odporny na Strach, Ogłuszenie, Prowokację i Wyciszenie, zwiększa zadawane obrażenia o 1 i zasięg ruchów o +1/+1/+2 na 2 kolejne tury. Pierwsze użycie na celu daje mu jednorazowo 1 maksymalnej Energii/Gniewu i 20 Doświadczenia. Jeśli cel nie zda testu, otrzymuje efekt "Strachu".',
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    nadciagajaca_zaglada: {
      id: "school:ksiega_dominacji:nadciagajaca_zaglada",
      name: "Nadciągająca Zagłada",
      description:
        "Zsyłasz na wybraną istotę katastroficzne, przytłaczające wizje. Na początku swojej tury, otrzymuje 1+1/20 INT obrażeń prawdziwych. Ilość obrażeń zwiększa się o 1 z każdą kolejną instancją.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    krytyk_wewnetrzny: {
      id: "school:ksiega_dominacji:krytyk_wewnetrzny",
      name: "Krytyk Wewnętrzny",
      description:
        "Wyrzucenie wartości w zakresie trafienia krytycznego na sukces zdolności którą obierasz siebie na cel, umożliwia użycie dowolnej zdolności ofensywnej za 0,5 tury natychmiast po wykonaniu pierwotnej zdolności, z podwojonym kosztem Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    manipulacja_podswiadomoscia: {
      id: "school:ksiega_dominacji:manipulacja_podswiadomoscia",
      name: "Manipulacja Podświadomością",
      description:
        'Możesz wybrać co cel zrobi za 0,5 tury w następnej turze. Aby się oprzeć, cel musi zdać darmowy test na "Koncentrację". Istnieje odpowiedni modyfikator, w zależności od celu wybranej przez Ciebie akcji. Można użyć raz na 10 tur na cel. o Akcja szkodzi wrogowi celu manipulacji – cel zyskuje karę do rzutu na „Koncentrację” o wartości -20 o Akcja jest neutralna dla celu manipulacji – cel zyskuje karę do rzutu na „Koncentrację” o wartości -10 o Akcja szkodzi celowi manipulacji lub jego sojusznikom – brak dodatkowego modyfikatora Zdolności można użyć niebitewnie, by podsunąć komuś myśl do rozważenia, będzie mu się wydawała jego myślą. Jeśli istota uznałaby myśl za zupełnie do niej nie pasującą, może zdawać się sceptyczna, lub aktywnie próbować wykryć ślady magiczne (o ile ma do tego zdolność), jak również zyskuje bonus +10 na rzut przeciw każdemu kolejnemu użyciu "Manipulacji Podświadomością" wykonanego na niej na najbliższe 24 godziny.',
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

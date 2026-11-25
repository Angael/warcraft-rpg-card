import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_DOMINACJI = {
  id: ABILITY_SCHOOL_ID.ksiega_dominacji,
  name: "Księga Dominacji",
  abilities: {
    mentalne_wyzwolenie: {
      id: "school:ksiega_dominacji:mentalne_wyzwolenie",
      name: "Mentalne Wyzwolenie",
      description: `Usuwa 1 wybrany negatywny efekt ze sprzymierzonego celu. Jeśli był objęty efektem mentalnym (np. Strach, Prowokacja, Wyciszenie, inne do oceny Mistrza Gry), cel odzyskuje 1d4 Życia i Energii.

Typ: natychmiastowe, oczyszczenie
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Zasięg: 10
Szansa: UM+10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zamglenie_umyslu: {
      id: "school:ksiega_dominacji:zamglenie_umyslu",
      name: "Zamglenie umysłu",
      description: `Koncentrację

Typ: natychmiastowe, klątwa (2)
Czas rzucania: 1 tura
Koszt: 5 Energii
Zasięg: 10
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    wsparcie_mentalne: {
      id: "school:ksiega_dominacji:wsparcie_mentalne",
      name: "Wsparcie Mentalne",
      description: `Moc wchodzenia istotom do głowy może być użyta nie tylko do mieszania w umysłach wrogów, ale też by wzmacniać morale sojuszników. Cel otrzymuje +10 do wszystkich akcji i 1 Odporności na Magię do końca swojej kolejnej tury, jak również zyskuje Osłonę.

Typ: wzmocnienie, osłona
Wartość osłony: 1d4+1/20 INT
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Zasięg: 10
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    natarcie_umyslu: {
      id: "school:ksiega_dominacji:natarcie_umyslu",
      name: "Natarcie Umysłu",
      description: `Koncentrację

Typ: reakcja, natychmiastowe, prawdziwe
Obrażenia: 1d4+1/20 SPT
Koszt: 2 Energii
Zasięg: 10+1/10 INT
Szansa: UM+10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    okropne_urojenie: {
      id: "school:ksiega_dominacji:okropne_urojenie",
      name: "Okropne Urojenie",
      description: `Koncentrację

Typ: natychmiastowe
Obrażenia: 1d8+1/10 SPT [Cień]
Czas rzucania: 1 tura
Zasięg: 10
Szansa: pewne
Koszt: 3 Energii`,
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
      description: `Atakujesz cel czystą siłą twojego umysłu. Jednocześnie możesz objąć zdolnością do 1/10 INT celów w zasięgu, z dodatkowym kosztem Energii.

Typ: pocisk
Obrażenia: 1d8+1/10 SPT
Czas rzucania: 1 tura
Koszt: 2 Energii (za każdy cel)
Zasięg: 7+1/10 INT
Szansa: UM+5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    smierc_ego: {
      id: "school:ksiega_dominacji:smierc_ego",
      name: "Śmierć Ego",
      description: `Strachu

Typ: natychmiastowe, wzmocnienie
Czas rzucania: 1 tura
Koszt: 2 Energii
Zasięg: 10
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    nadciagajaca_zaglada: {
      id: "school:ksiega_dominacji:nadciagajaca_zaglada",
      name: "Nadciągająca Zagłada",
      description: `Zsyłasz na wybraną istotę katastroficzne, przytłaczające wizje. Na początku swojej tury, otrzymuje 1+1/20 INT obrażeń prawdziwych. Ilość obrażeń zwiększa się o 1 z każdą kolejną instancją.

Typ: natychmiastowe, obrażenia w czasie (4)
Obrażenia: 1+1/20 INT
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Zasięg: 8+1/20 INT
Szansa: UM+5`,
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
      description: `Koncentrację

Typ: natychmiastowe
Czas rzucania: 1 tura
Koszt: 4 Energii
Zasięg: 8+1/10 INT
Szansa: UM-5`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

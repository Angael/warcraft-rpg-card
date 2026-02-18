import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_ROWNOWAGA = {
  id: ABILITY_SCHOOL_ID.rownowaga,
  name: "Równowaga",
  abilities: {
    ksiezycowy_ogien: {
      id: "school:rownowaga:ksiezycowy_ogien",
      name: "Księżycowy Ogień",
      description:
        "Promień Energii, który zadaje obrażenia przeciwnikom natury. Promień porusza się od góry, nie od rzucającego, a pochodzi z nieboskłonu, przez co utrudnione jest używanie zdolności w zamkniętych przestrzeniach – szansa na sukces zmniejszona o 10, a obrażenia o 1. Jeśli „Księżycowy Ogień” używany jest natomiast w nocy pod otwartym niebem, obrażenia rosną o 1, a szansa na sukces o 10. Typ; pocisk",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    sloneczny_blask: {
      id: "school:rownowaga:sloneczny_blask",
      name: "Słoneczny Blask",
      description:
        "Promień słonecznej mocy, która zadaje obrażenia i zmniejsza szansę na sukces akcji reakcji celu o 10 do początku twojej następnej tury. Promień porusza się od góry, nie od rzucającego, a pochodzi z nieboskłonu, przez co utrudnione jest używanie zdolności w zamkniętych przestrzeniach – szansa na sukces zmniejszona o 10, a obrażenia o 1. Jeśli „Słoneczny Blask” używany jest natomiast w dzień pod otwartym niebem, obrażenia rosną o 1, a szansa na sukces o 10.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    rownowaga_to_zycie: {
      id: "school:rownowaga:rownowaga_to_zycie",
      name: "Równowaga to życie",
      description:
        "Przepełnia Cię harmonia płynąca ze świata. Zwiększa szansę na sukces akcji „Koncentracja” o 10.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    perfekcjonizm: {
      id: "school:rownowaga:perfekcjonizm",
      name: "Perfekcjonizm",
      description:
        "Moc magii natury może być wykorzystywana również, do wyostrzenia zmysłów i wzmocnienia dokładności Druida. Możesz używać akcji „Skupienie”, by zwiększyć szansę na sukces kolejnej umiejętności podstawowej.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    gwiezdne_wplywy: {
      id: "school:rownowaga:gwiezdne_wplywy",
      name: "Gwiezdne Wpływy",
      description:
        "Doskonała kontrola nad prawami natury pozwala Druidowi na przelanie w używaną magię więcej mocy. Zwiększasz zasięg twojej następnej zdolności o 5 jednostek, oraz szansę na jej sukces o 10.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    filar_sloneczny: {
      id: "school:rownowaga:filar_sloneczny",
      name: "Filar słoneczny",
      description:
        "Słońce spogląda na wybrany obszar, powodując u wszystkich na nich obecnych wrogów Wyciszenie. Sojusznicy przebywający na obszarze czują natomiast pobudzające działanie światła. Odzyskują 1d4 brakujących punktów życia, a szansa na sukces ich kolejnej akcji jest zwiększona o 5.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    rownowaga_gniew: {
      id: "school:rownowaga:rownowaga_gniew",
      name: "Gniew",
      description:
        "Pocisk, który zadaje obrażenia celowi i daje najbliższemu sojusznikowi [w zasięgu do 3 j.] osłonę o wartości otrzymanych przez wroga obrażeń [przed redukcją przez pancerz]. Utrzymuje się ona przez 2 tury (licząc od kolejnej tury osłoniętego, do końca ostatniej tury). Cel, który posiada osłonę otrzymaną w wyniku sukcesu „Gniewu”, nie może być objęty kolejną osłoną.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    rownowaga_swiata: {
      id: "school:rownowaga:rownowaga_swiata",
      name: "Równowaga świata",
      description:
        "Druid pojmuje doskonale, że ciała niebieskie dopełniają swoje funkcje i są od siebie nierozerwalne. Księżycowy ogień sprawia, że twój kolejny Słoneczny Blask wywrze swój efekt na dodatkową turę. Słoneczny Blask sprawia, że twój kolejny Księżycowy Ogień zignoruje 2 punkty Pancerza swojego celu.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    spadajace_gwiazdy: {
      id: "school:rownowaga:spadajace_gwiazdy",
      name: "Spadające Gwiazdy",
      description:
        "Nad wskazanym obszarem pojawiają się kule srebrzystej, połyskującej energii, które spadają na znajdujących się na nim wrogów Druida. Efekt wystąpi powtórnie na początku kolejnej tury Druida.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    furia_nocy: {
      id: "school:rownowaga:furia_nocy",
      name: "Furia Nocy",
      description:
        "Z Księżyca spada filar płomieni. Tworzy na 5 tur strefę tajemnych wyładowań. Wszyscy, którzy rozpoczynają na niej turę, otrzymują 1d6+1/20 INT [Magia Tajemna] obrażeń (prawdziwych) i zostają spowolnieni. Można użyć jedynie po zachodzie Słońca. Można używać w zamkniętych pomieszczeniach.",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    znak_ksiezyca: {
      id: "school:rownowaga:znak_ksiezyca",
      name: "Znak Księżyca",
      description:
        "Na początku walki wybierasz cel (nie siebie). Do końca walki zmniejsza koszt wszystkich jego zdolności o 1 (nie może zredukować poniżej 1 punktu).",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    niebieski_gniew: {
      id: "school:rownowaga:niebieski_gniew",
      name: "Niebieski Gniew",
      description:
        "Księżycowy Ogień i Spadające Gwiazdy zadają dodatkowo 1d6 obrażeń. Słoneczny blask zadaje obrażenia zwiększone o 1d4. Od teraz możesz użyć „Księżycowego Ognia” i „Słonecznego Blasku” w ciągu jednej tury.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    przejscie_fazowe: {
      id: "school:rownowaga:przejscie_fazowe",
      name: "Przejście Fazowe",
      description:
        "Częściowo przechodzisz na turę do Szmaragdowego Snu. Możesz się tu przemieszczać, lecz nie możesz ingerować w zwykły świat. Widzisz rozmyte obrazy pochodzące z rzeczywistości, lecz ty pozostajesz niewidzialny i niemożliwy do wykrycia za pomocą „Wyczucia Aury”. Z przejścia fazowego wychodzisz na początku swojej kolejnej tury. Możesz wykonać jako akcji reakcji, by uniknąć zadania Ci obrażeń. Można wykonać będąc Powalonym.",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    tajemna_szczelina: {
      id: "school:rownowaga:tajemna_szczelina",
      name: "Tajemna Szczelina",
      description:
        "Wzywasz mistyczne moce, by otworzyły przed tobą wszystkie drogi. Kiedy zdolność użyta zostaje na ścianie, przestrzeń zakrzywia się, łącząc punkt wyjściowy z najbliższą wolną przestrzenią po drugiej stronie tej ściany [maksymalnie około 100+SPT metrów]. Szczelina pozostaje otwarta na okres 30 sekund [5 tur], a Druid nie może jej zamknąć przed czasem. Na raz może być otwarta maksymalnie 1 Szczelina.",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    zacmienie: {
      id: "school:rownowaga:zacmienie",
      name: "Zaćmienie",
      description:
        "Powodujesz chwilowe zaćmienie księżyca lub słońca, w zależności od pory dnia, wzmacniając siłę twoich zaklęć. Można użyć raz na 5 tur. Gdy na niebie widnieje słońce, twoje zdolności zadające obrażenia od Światła i Natury zadają ich o 1d4 więcej. Rzut na sukces tych zdolności w zakresie trafienia krytycznego powoduje przedłużenie efektu o 1 turę (bez kosztu Energii). Gdy na niebie widnieje księżyc, twoje zdolności zadające obrażenia od Magii Tajemnej zadają ich o 1d4 więcej. Rzut na sukces tych zdolności w zakresie trafienia krytycznego powoduje przedłużenie efektu o 1 turę (bez kosztu Energii).",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

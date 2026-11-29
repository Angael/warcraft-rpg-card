import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_ZABOJSTWO = {
  id: ABILITY_SCHOOL_ID.zabojstwo,
  name: "Zabójstwo",
  abilities: {
    profesjonalny_zlodziej: {
      id: "school:zabojstwo:profesjonalny_zlodziej",
      name: "Profesjonalny złodziej",
      description: `[Wymagania: AGY >= 30]
Dzięki swojej finezji i doskonale wyostrzonym zmysłom, Łotr opanował profesjonalnie umiejętność włamywania się. Ilekroć Łotr poświęca na otwarcie zamka za pomocą umiejętności „Otwieranie zamków” przynajmniej minutę, wykonuje dwa rzuty na sukces i wybiera korzystniejszy wynik.`,
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    trucizny_na_bronie: {
      id: "school:zabojstwo:trucizny_na_bronie",
      name: "Trucizny na Bronie",
      description: `Łotr zyskuje możliwość wytworzenia i użycia na swoje bronie trucizn, które będą wpływać na ataki podstawowe zadane tą bronią. Na raz możesz mieć 1 truciznę na broni.

Wytworzenie Trucizny:
Wytwarzasz szkodliwą substancję i napełniasz fiolkę lub inne niewielkie naczynie. Przy wytwarzaniu wybierz jedną z trucizn z tabeli poniżej. Każda taka dawka trucizny waży 0,1 jednostki.
Koszt: 1 Punkt Przygotowania
Czas rzucania: 15 minut
Szansa: pewne

Trucizna:
Przeciwkrzepliwa: Po otrzymaniu obrażeń, wartość leczenia, jaką zraniony cel otrzymuje, jest obniżona o 3. Efekt nie kumuluje się. Efekt działa do początku kolejnej tury Łotra.
Dezorientacji: Cel zraniony tą bronią, będzie miał obniżoną szansę na sukces wszystkich akcji i reakcji o 5. Efekt nie kumuluje się. Efekt działa do początku kolejnej tury Łotra.
Martwicza: Cel zraniony tą bronią otrzymuje na początku swojej tury 1 punkt prawdziwych obrażeń [Natura]. Efekt nie kumuluje się. Efekt kończy się od razu, po zadaniu celowi obrażeń.
Niestabilnej Magii: Atak bronią zatrutą tą trucizną zadaje o +1 obrażeń więcej, jak również liczy się jako atak magiczny.

Użycie Trucizny:
Zamaczasz wybraną broń w truciźnie, którą przy sobie posiadasz. Trucizna utrzymuje się na broni przez okres 1 minuty lub do czasu zadania obrażeń 6 razy atakami podstawowymi tą bronią (wykonany rzut na obrażenia, niezależnie od przebicia pancerza celu). Cel zostaje objęty efektem trucizny tylko, jeśli atak sprawił, że cel stracił choć jeden punkt życia.
[Alternatywnie zanurzyć możesz w truciźnie 6 sztuk amunicji do broni zasięgowej. Wystrzelony strzał podstawowy z trucizną jest tracony w razie niepowodzenia trafienia celu. Inne szczegóły bez zmian]
Koszt: 1 dawka Trucizny
Czas rzucania: 0,5 tury
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    szczescie_zabojcy: {
      id: "school:zabojstwo:szczescie_zabojcy",
      name: "Szczęście Zabójcy",
      description:
        "Daje dodatkowy Punkt Przeznaczenia. Zmianę wykonaj ręcznie zwiększając maksymalne Przeznaczenie w panelu Zasobów (ikona ołówka)",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zabojstwo_walka_oburacz: {
      id: "school:zabojstwo:zabojstwo_walka_oburacz",
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    skrytobojca: {
      id: "school:zabojstwo:skrytobojca",
      name: "Skrytobójca",
      description:
        "Jeśli korzystasz z dwóch sztyletów, możesz wykonywać kombinacje ataków niedostępne mniej subtelnym łotrom. Zadanie obrażeń wrogowi przy pomocy ataku podstawowego sztyletem [wykonany był rzut na obrażenia] generuje ładunek „Skrytobójstwa”. Kiedy masz 3 ładunki, twój kolejny atak podstawowy sztyletem który zada obrażenia, zużyje automatycznie wszystkie ładunki i sprawi, że obrażenia te będą prawdziwe. Atak, który zużywa zebrane ładunki „Skrytobójstwa”, sam nie generuje ładunku. Ładunki są tracone, jeśli w ciągu 30 sekund nie wykonałeś ataku podstawowego sztyletem.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    plan_zapasowy: {
      id: "school:zabojstwo:plan_zapasowy",
      name: "Plan Zapasowy",
      description: `Przywracasz sobie 2 punkty Kondycji.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 1 Punkt Przygotowania
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    krytyczne_podejscie: {
      id: "school:zabojstwo:krytyczne_podejscie",
      name: "Krytyczne podejście",
      description:
        "Kiedy wyprowadzasz rzut na atak lub strzał podstawowy w zakresie równym lub mniejszym połowie wartości trafienia krytycznego (zaokrąglonej w dół), akcja ta zada 200% obrażeń (zamiast 150%).",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    garota: {
      id: "school:zabojstwo:garota",
      name: "Garota",
      description: `Doskakuje do wroga, zdaje przeciwnikowi dotkliwe obrażenia i wycisza go na 1 turę. Można użyć tylko z ukrycia. Zasięg doskoku to 3+1/20 AGY. Nie wymaga broni do walki wręcz. Wymaga garoty.

Typ: uderzenie, wyciszenie (1), translokacja
Obrażenia: 1d10+1/10 AGY [fizyczne]
Czas rzucania: darmowe
Koszt: 5 Energii
Zasięg: 3+1/20 AGY
Szansa: WS + MBB + 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    cios_ponizej_pasa: {
      id: "school:zabojstwo:cios_ponizej_pasa",
      name: "Cios poniżej pasa",
      description: `Doskakuje do wroga i zdaje przeciwnikowi dotkliwe obrażenia. Ma szansę na ogłuszenie celu. Można użyć tylko z ukrycia. Zasięg doskoku to 3+1/20 AGY. Nie wymaga broni do walki wręcz.

Typ: uderzenie, ogłuszenie (10), translokacja
Obrażenia: 1d6+1/10 AGY [fizyczne]
Czas rzucania: darmowe
Koszt: 5 Energii
Zasięg: 3+1/20 AGY
Szansa: WS + MBB + 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wypatroszenie: {
      id: "school:zabojstwo:wypatroszenie",
      name: "Wypatroszenie",
      description: `Zdaje przeciwnikowi dotkliwe obrażenia. Może generować trafienia krytyczne. Można użyć maksymalnie 2 razy w przeciągu tury. Aby użyć, cel musiał w tej turze otrzymać od Ciebie obrażenia.

Typ: uderzenie
Obrażenia: 1d8+1/20 AGY [fizyczne]
Czas rzucania: darmowe
Koszt: 3 Energii
Szansa: WS + MBB`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    vendetta: {
      id: "school:zabojstwo:vendetta",
      name: "Vendetta",
      description: `Oznaczasz cel. Za każdym razem, gdy twój atak podstawowy lub strzał podstawowy trafia w cel, koszt następnego użycia zdolności „Wypatroszenie” [lub „Patroszący Strzał”] jest zmniejszony o 1. Jednocześnie może być oznaczony tylko 1 cel. Utrzymuje się do śmierci celu lub przez 10 minut.

Typ: natychmiastowe, klątwa
Czas rzucania: darmowe
Koszt: 5 Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    przygotowanie: {
      id: "school:zabojstwo:przygotowanie",
      name: "Przygotowanie",
      description:
        "Pierwsza zdolność zadająca obrażenia użyta przez łotra w turze, ma dodatkowo 10% szansy na sukces i zadaje +2 obrażeń.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    strzal_w_tyl_glowy: {
      id: "school:zabojstwo:strzal_w_tyl_glowy",
      name: "Strzał w tył głowy",
      description:
        "Podczas użycia Ataku Okazji możesz wykonać strzał podstawowy (zamiast podstawowego ataku wręcz) w cel; ta zdolność jest wyraźnym wyjątkiem od zasady, że Atak Okazji domyślnie wykonuje się jako podstawowy atak wręcz.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    substancja_usypiajaca: {
      id: "school:zabojstwo:substancja_usypiajaca",
      name: "Substancja Usypiająca",
      description: `Doskakujesz do wroga i wywołujesz test na Uśpienie (10). Można użyć tylko z ukrycia. Zasięg doskoku to 3+1/20 AGY. Nie wymaga broni do walki wręcz.

Typ: uderzenie, uśpienie (10), translokacja
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Zasięg: 3+1/20 AGY
Szansa: WS + MBB + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    matactwo: {
      id: "school:zabojstwo:matactwo",
      name: "Matactwo",
      description: `Możesz jednorazowo użyć zdolności wymagającej ukrycia, mimo znajdowania się poza Ukryciem. Można użyć raz na 4 tury.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 2 Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    wykrwawienie: {
      id: "school:zabojstwo:wykrwawienie",
      name: "Wykrwawienie",
      description:
        "Zadanie obrażeń atakiem lub strzałem podstawowym zwiększa obrażenia zadawane przez Ciebie w ten cel o 1/20 PER. Efekt utrzymuje się do końca tury Łotra. Efekt nie kumuluje się.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    znalezienie_slabosci: {
      id: "school:zabojstwo:znalezienie_slabosci",
      name: "Znalezienie Słabości",
      description:
        "Używając „Garoty” lub „Ciosu poniżej pasa” odsłaniasz słabe punkty w obronie przeciwnika. Do końca twojej tury twoje kolejne obrażenia penetrują połowę pancerza celu.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    dobijajacy_strzal: {
      id: "school:zabojstwo:dobijajacy_strzal",
      name: "Dobijający Strzał",
      description: `[Brak kosztu PU; Wymagania: zdolność „Zabójcza Kombinacja”]
Wykonujesz precyzyjny strzał, mający na celu dobić przeciwnika. Unieprzytomnienie lub zabicie wroga Dobijającym Strzałem powoduje odzyskanie 1d4+1 Energii i 1 ładunku Kombinacji. Zadaje 200% obrażeń w nieprzytomne lub powalone cele.

Typ: strzał
Obrażenia: 1d12+2+1/10 PER
Czas rzucania: darmowe
Koszt: 2 Energii (broń dwuręczna)/6 Energii (broń jednoręczna), 4 ładunki Zabójczej Kombinacji
Szansa: BS+MBS+10
Zasięg: równy strzałowi podstawowemu`,
      isPassive: false,
      puCost: 0,
      krag: 3,
    },
    rozjatrzenie: {
      id: "school:zabojstwo:rozjatrzenie",
      name: "Rozjątrzenie",
      description: `[Brak kosztu PU; Wymagania: zdolność „Zabójcza Kombinacja”]
Wpuszczasz silną truciznę przy kolejnym ataku/strzale podstawowym, zadając obrażenia prawdziwe co turę. Wszystkie efekty "Trucizn na Bronie" na celu Rozjątrzenia trwają aż do zakończenia trwania efektu Rozjątrzenia.

Typ: wzmocnienie ataku/wzmocnienie strzału, obrażenia w czasie (3), prawdziwe
Obrażenia: 1d8 + 1/20 AGY
Czas rzucania: darmowe
Koszt: 2 Energii, 4 ładunki Zabójczej Kombinacji
Szansa: pewne`,
      isPassive: false,
      puCost: 0,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

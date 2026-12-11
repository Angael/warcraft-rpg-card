import type { SchoolFile } from "../../src/content.ts";

const data: SchoolFile = {
  school: {
    id: "abilitySchool:zabojstwo",
    kind: "abilitySchool",
    name: "Zabójstwo",
    page: 282,
    parentId: "class:lotr",
    text: "",
    classId: "class:lotr",
  },
  abilities: [
    {
      id: "ability:zabojstwo:profesjonalny_zlodziej",
      kind: "ability",
      name: "Profesjonalny złodziej",
      page: 282,
      text: "Dzięki swojej finezji i doskonale wyostrzonym zmysłom, Łotr opanował profesjonalnie umiejętność włamywania się. Ilekroć Łotr poświęca na otwarcie zamka za pomocą umiejętności „Otwieranie zamków” przynajmniej minutę, wykonuje dwa rzuty na sukces i wybiera korzystniejszy wynik.",
      circle: 1,
      activation: "pasywna",
      requirements: ["AGY >= 30"],
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "stat",
            stats: ["AGY"],
            min: 30,
          },
        ],
      ],
    },
    {
      id: "ability:zabojstwo:trucizny_na_bronie",
      kind: "ability",
      name: "Trucizny na Bronie",
      page: 282,
      text: "Łotr zyskuje możliwość wytworzenia i użycia na swoje bronie trucizn, które będą wpływać na ataki podstawowe zadane tą bronią. Na raz możesz mieć 1 truciznę na broni.\n\n### Wytworzenie Trucizny\n\nWytwarzasz szkodliwą substancję i napełniasz fiolkę lub inne niewielkie naczynie. Przy wytwarzaniu wybierz jedną z trucizn z tabeli poniżej. Każda taka dawka trucizny waży 0,1 jednostki.\n\n### Użycie Trucizny\n\nZamaczasz wybraną broń w truciźnie, którą przy sobie posiadasz. Trucizna utrzymuje się na broni przez okres 1 minuty lub do czasu zadania obrażeń 6 razy atakami podstawowymi tą bronią (wykonany rzut na obrażenia, niezależnie od przebicia pancerza celu). Cel zostaje objęty efektem trucizny tylko, jeśli atak sprawił, że cel stracił choć jeden punkt życia. [Alternatywnie zanurzyć możesz w truciźnie 6 sztuk amunicji do broni zasięgowej. Wystrzelony strzał podstawowy z trucizną jest tracony w razie niepowodzenia trafienia celu. Inne szczegóły bez zmian]",
      circle: 1,
      activation: "aktywna",
      fields: {
        Koszt: "1 dawka Trucizny",
        "Czas rzucania": "0,5 tury",
        Szansa: "pewne",
        "Koszt (wytworzenie)": "1 Punkt Przygotowania",
        "Czas rzucania (wytworzenie)": "15 minut",
        "Szansa (wytworzenie)": "pewne",
      },
      refs: ["table:trucizny_na_bronie_trucizny"],
      mechanicsCurated: {
        cost: [],
      },
      mechanics: {
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:zabojstwo:szczescie_zabojcy",
      kind: "ability",
      name: "Szczęście Zabójcy",
      page: 282,
      text: "Daje dodatkowy Punkt Przeznaczenia.",
      circle: 1,
      activation: "pasywna",
      grants: [
        {
          kind: "destinyPoints",
          amount: 1,
        },
      ],
    },
    {
      id: "ability:zabojstwo:walka_oburacz",
      kind: "ability",
      name: "Walka oburącz",
      page: 283,
      text: "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:zabojstwo:skrytobojca",
      kind: "ability",
      name: "Skrytobójca",
      page: 283,
      text: "Jeśli korzystasz z dwóch sztyletów, możesz wykonywać kombinacje ataków niedostępne mniej subtelnym łotrom. Zadanie obrażeń wrogowi przy pomocy ataku podstawowego sztyletem [wykonany był rzut na obrażenia] generuje ładunek „Skrytobójstwa”. Kiedy masz 3 ładunki, twój kolejny atak podstawowy sztyletem który zada obrażenia, zużyje automatycznie wszystkie ładunki i sprawi, że obrażenia te będą [[prawdziwe|keyword:prawdziwe]]. Atak, który zużywa zebrane ładunki „Skrytobójstwa”, sam nie generuje ładunku. Ładunki są tracone, jeśli w ciągu 30 sekund nie wykonałeś ataku podstawowego sztyletem.",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:zabojstwo:plan_zapasowy",
      kind: "ability",
      name: "Plan Zapasowy",
      page: 283,
      text: "Przywracasz sobie 2 punkty Kondycji.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "1 Punkt Przygotowania",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "preparation",
            amount: 1,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:zabojstwo:krytyczne_podejscie",
      kind: "ability",
      name: "Krytyczne podejście",
      page: 283,
      text: "Kiedy wyprowadzasz rzut na atak lub strzał podstawowy w zakresie równym lub mniejszym połowie wartości trafienia krytycznego (zaokrąglonej w dół), akcja ta zada 200% obrażeń (zamiast 150%).",
      circle: 1,
      activation: "pasywna",
    },
    {
      id: "ability:zabojstwo:substancja_usypiajaca",
      kind: "ability",
      name: "Substancja Usypiająca",
      page: 283,
      text: "Doskakuje do wroga i wywołuje test na [[Uśpienie|keyword:uspienie_x]] (10). Można użyć tylko z ukrycia. Zasięg doskoku to 3+1/20 AGY. Nie wymaga broni do walki wręcz.",
      circle: 1,
      activation: "aktywna",
      fields: {
        Typ: "uderzenie, [[uśpienie|keyword:uspienie_x]] (10), [[translokacja|keyword:translokacja]]",
        "Czas rzucania": "0,5 tury",
        Koszt: "2 Energii",
        Zasięg: "3+1/20 AGY",
        Szansa: "WS + MBB + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "AGY",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          turns: 0.5,
        },
      },
    },
    {
      id: "ability:zabojstwo:garota",
      kind: "ability",
      name: "Garota",
      page: 283,
      text: "Doskakuje do wroga, zadaje przeciwnikowi dotkliwe obrażenia i wycisza go na 1 turę. Można użyć tylko z ukrycia. Zasięg doskoku to 3+1/20 AGY. Nie wymaga broni do walki wręcz. Wymaga garoty.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "uderzenie, [[wyciszenie|keyword:wyciszenie_x]] (1), [[translokacja|keyword:translokacja]]",
        Obrażenia: "1d10+1/10 AGY [fizyczne]",
        "Czas rzucania": "darmowe",
        Koszt: "5 Energii",
        Zasięg: "3+1/20 AGY",
        Szansa: "WS + MBB + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "AGY",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:zabojstwo:cios_ponizej_pasa",
      kind: "ability",
      name: "Cios poniżej pasa",
      page: 283,
      text: "Doskakuje do wroga i zadaje przeciwnikowi dotkliwe obrażenia. Ma szansę na [[ogłuszenie|keyword:ogluszenie_x]] celu. Można użyć tylko z ukrycia. Zasięg doskoku to 3+1/20 AGY. Nie wymaga broni do walki wręcz.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "uderzenie, [[ogłuszenie|keyword:ogluszenie_x]] (10), [[translokacja|keyword:translokacja]]",
        Obrażenia: "1d6+1/10 AGY [fizyczne]",
        "Czas rzucania": "darmowe",
        Koszt: "5 Energii",
        Zasięg: "3+1/20 AGY",
        Szansa: "WS + MBB + 5",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        range: {
          base: 3,
          scale: {
            characteristic: "AGY",
            add: 1,
            per: 20,
          },
        },
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:zabojstwo:wypatroszenie",
      kind: "ability",
      name: "Wypatroszenie",
      page: 283,
      text: "Zdaje przeciwnikowi dotkliwe obrażenia. Może generować trafienia krytyczne. Można użyć maksymalnie 2 razy w przeciągu tury. Aby użyć, cel musiał w tej turze otrzymać od Ciebie obrażenia.",
      circle: 2,
      activation: "aktywna",
      fields: {
        Typ: "uderzenie",
        Obrażenia: "1d8+1/20 AGY [fizyczne]",
        "Czas rzucania": "darmowe",
        Koszt: "3 Energii",
        Szansa: "WS + MBB",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 3,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:zabojstwo:dobijajacy_strzal",
      kind: "ability",
      name: "Dobijający Strzał",
      page: 284,
      text: "Wykonujesz precyzyjny strzał, mający na celu dobić przeciwnika. Unieprzytomnienie lub zabicie wroga Dobijającym Strzałem powoduje odzyskanie 1d4+1 Energii i 1 ładunku Kombinacji. Zadaje 200% obrażeń w nieprzytomne lub powalone cele.",
      circle: 3,
      activation: "aktywna",
      requirements: ["zdolność „Zabójcza Kombinacja”"],
      puCost: 0,
      fields: {
        Typ: "strzał",
        Obrażenia: "1d12+2+1/10 PER [fizyczne]",
        "Czas rzucania": "darmowe",
        Koszt:
          "2 Energii (broń dwuręczna)/6 Energii (broń jednoręczna), 4 ładunki Zabójczej Kombinacji",
        Szansa: "BS+MBS+10",
        Zasięg: "równy strzałowi podstawowemu",
      },
      mechanicsCurated: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "comboPoints",
            amount: 4,
          },
        ],
      },
      mechanics: {
        castTime: {
          free: true,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:mistrzostwo_cieni:zabojcza_kombinacja"],
          },
        ],
      ],
    },
    {
      id: "ability:zabojstwo:rozjatrzenie",
      kind: "ability",
      name: "Rozjątrzenie",
      page: 284,
      text: 'Wpuszczasz silną truciznę przy kolejnym ataku/strzale podstawowym, zadając obrażenia [[prawdziwe|keyword:prawdziwe]] co turę. Wszystkie efekty "Trucizn na Bronie" na celu Rozjątrzenia trwają aż do zakończenia trwania efektu Rozjątrzenia.',
      circle: 3,
      activation: "aktywna",
      requirements: ["zdolność „Zabójcza Kombinacja”"],
      puCost: 0,
      fields: {
        Typ: "wzmocnienie ataku/wzmocnienie strzału, obrażenia w czasie (3), [[prawdziwe|keyword:prawdziwe]]",
        Obrażenia: "1d8 + 1/20 AGY [Natura]",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii, 4 ładunki Zabójczej Kombinacji",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
          {
            resource: "comboPoints",
            amount: 4,
          },
        ],
        castTime: {
          free: true,
        },
      },
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: ["ability:mistrzostwo_cieni:zabojcza_kombinacja"],
          },
        ],
      ],
    },
    {
      id: "ability:zabojstwo:vendetta",
      kind: "ability",
      name: "Vendetta",
      page: 284,
      text: "Oznaczasz cel. Za każdym razem, gdy twój atak podstawowy lub strzał podstawowy trafia w cel, koszt następnego użycia zdolności „Wypatroszenie” [lub „Patroszący Strzał”] jest zmniejszony o 1. Jednocześnie może być oznaczony tylko 1 cel. Utrzymuje się do śmierci celu lub przez 10 minut.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "[[natychmiastowe|keyword:natychmiastowe]], [[klątwa|keyword:klatwa_x]]",
        "Czas rzucania": "darmowe",
        Koszt: "5 Energii",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 5,
          },
        ],
        castTime: {
          free: true,
        },
      },
    },
    {
      id: "ability:zabojstwo:przygotowanie",
      kind: "ability",
      name: "Przygotowanie",
      page: 284,
      text: "Pierwsza zdolność zadająca obrażenia użyta przez łotra w turze, ma dodatkowo 10% szansy na sukces i zadaje +2 obrażeń.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:zabojstwo:strzal_w_tyl_glowy",
      kind: "ability",
      name: "Strzał w tył głowy",
      page: 284,
      text: "Podczas użycia Ataku Okazji, możesz wykonać strzał podstawowy (zamiast ataku podstawowego) w cel.",
      circle: 3,
      activation: "pasywna",
      puCost: 1,
    },
    {
      id: "ability:zabojstwo:matactwo",
      kind: "ability",
      name: "Matactwo",
      page: 284,
      text: "Możesz jednorazowo użyć zdolności wymagającej ukrycia, mimo znajdowania się poza Ukryciem. Można użyć raz na 4 tury.",
      circle: 3,
      activation: "aktywna",
      puCost: 2,
      fields: {
        Typ: "wzmocnienie",
        "Czas rzucania": "darmowe",
        Koszt: "2 Energii",
        Szansa: "pewne",
      },
      mechanics: {
        cost: [
          {
            resource: "energy",
            amount: 2,
          },
        ],
        castTime: {
          free: true,
        },
        cooldown: {
          every: 4,
          unit: "turn",
        },
      },
    },
    {
      id: "ability:zabojstwo:wykrwawienie",
      kind: "ability",
      name: "Wykrwawienie",
      page: 284,
      text: "Zadanie obrażeń atakiem lub strzałem podstawowym zwiększa obrażenia zadawane przez Ciebie w ten cel o 1/20 PER. Efekt utrzymuje się do końca tury Łotra. Efekt nie kumuluje się.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:zabojstwo:znalezienie_slabosci",
      kind: "ability",
      name: "Znalezienie Słabości",
      page: 284,
      text: "Używając „Garoty” lub „Ciosu poniżej pasa” odsłaniasz słabe punkty w obronie przeciwnika. Do końca twojej tury twoje kolejne obrażenia penetrują połowę pancerza celu.",
      circle: 3,
      activation: "pasywna",
      puCost: 2,
    },
    {
      id: "ability:zabojstwo:wachlarz_zatrutych_ostrzy",
      kind: "ability",
      name: "Wachlarz Zatrutych Ostrzy",
      page: 284,
      text: "Użycie „Wachlarza Ostrzy” obejmuje cele wybranym efektem z „Trucizn na bronie”.",
      circle: 3,
      activation: "pasywna",
      requirements: [
        "zdolności „Wachlarz Ostrzy”, „Trucizny na bronie”, SPT>=35",
      ],
      puCost: 0,
      requirementRules: [
        [
          {
            kind: "owns",
            entryIds: [
              "ability:mistrzostwo_cieni:wachlarz_ostrzy",
              "ability:zabojstwo:trucizny_na_bronie",
            ],
          },
          {
            kind: "stat",
            stats: ["SPT"],
            min: 35,
          },
        ],
      ],
    },
  ],
};

export default data;

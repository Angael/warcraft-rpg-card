import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_MANEWROW_JEZDZIECKICH = {
  id: ABILITY_SCHOOL_ID.ksiega_manewrow_jezdzieckich,
  name: "Księga Manewrów Jeździeckich",
  abilities: {
    klus: {
      id: "school:ksiega_manewrow_jezdzieckich:klus",
      name: "Kłus",
      description: `Jeździec poświęca całą turę na wydawanie poleceń wierzchowcowi (zamiast połowy), aby zwiększyć zasięg jego ruchów o +1/+1/+3.

Typ: inne
Czas rzucania: 1 tura
Szansa: Pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    swoboda_w_siodle: {
      id: "school:ksiega_manewrow_jezdzieckich:swoboda_w_siodle",
      name: "Swoboda w siodle",
      description: "Zmniejsza karę na wykonywanie „Uników” na koniu o 10.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zaufanie: {
      id: "school:ksiega_manewrow_jezdzieckich:zaufanie",
      name: "Zaufanie",
      description:
        "Kiedy dosiadasz wierzchowca, jego szansa na „Odwagę” wzrasta o 15.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    jezdziecka_koordynacja: {
      id: "school:ksiega_manewrow_jezdzieckich:jezdziecka_koordynacja",
      name: "Jeździecka koordynacja",
      description:
        "Jeździec dopasowuje swoje ruchy tak, aby mniej męczyć wierzchowca w trakcie ruchu. Maksymalna Kondycja dosiadanego wierzchowca zwiększa się o 1/10 AGY jeźdźca.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    skok_przez_gnoma: {
      id: "school:ksiega_manewrow_jezdzieckich:skok_przez_gnoma",
      name: "Skok przez gnoma",
      description:
        "Wierzchowiec w trakcie swojej akcji biegu, może przeskoczyć nad istotą mniejszą od siebie, z którą nie sąsiaduje w momencie rozpoczynania ruchu. Nie generuje przy tym ataków okazji. Jeździec w trakcie skoku musi wykonać test na „Jeździectwo”+10. Niepowodzenie spowoduje upadek jeźdźca (nie wierzchowca) w miejscu skoku, oraz pozwoli wrogowi wyprowadzić ataki okazji. Skok można wykonać maksymalnie 1 raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    wiernosc: {
      id: "school:ksiega_manewrow_jezdzieckich:wiernosc",
      name: "Wierność",
      description:
        "Zwiększa bonus do „Odwagi” zapewniany przez zdolność „Zaufanie” o dodatkowe 5. Całość bonusu otrzymuje również jeździec.",
      requirements: ["zdolność „Zaufanie”"],
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    galop: {
      id: "school:ksiega_manewrow_jezdzieckich:galop",
      name: "Galop",
      description:
        "Na końcu każdej tury w której wierzchowiec jest objęty zdolnością „Kłus”, zasięg jego ruchów zwiększa się o dodatkowe +1/+1/+2 a szansa na trafienie jego lub jeźdźca spada o 7. Efekt kończy się na początku tury, jeżeli jeździec nie użyje ponownie „Kłusu” (bonus nie kumuluje się). KRĄG III (dostęp do zdolności z tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne po osiągnięciu poziomu 10-tego)",
      requirements: ["„Kłus”"],
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    cwal: {
      id: "school:ksiega_manewrow_jezdzieckich:cwal",
      name: "Cwał",
      description:
        "Zdolność „Galop” może kumulować się do 3 razy. Jeździec może wybrać, aby nie przyspieszać ponad zwykły galop. Bieg wierzchowca zużywa dodatkowy punkt kondycji za każdy poziom kumulacji powyżej 1.",
      requirements: ["zdolność „Galop”"],
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    jezdziecki_unik: {
      id: "school:ksiega_manewrow_jezdzieckich:jezdziecki_unik",
      name: "Jeździecki unik",
      description:
        "Kiedy jeździec jest celem akcji ofensywnej której da się uniknąć, może zdecydować by dosiadany wierzchowiec wykonał swoją reakcje. W przypadku powodzenia, razem przemieszczają się na sąsiednie pole a jeździec korzysta z efektów udanego uniku.",
      requirements: ["zdolność „Swoboda w siodle”"],
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    pelne_oddanie: {
      id: "school:ksiega_manewrow_jezdzieckich:pelne_oddanie",
      name: "Pełne oddanie",
      description:
        "Zwiększa bonus do odwagi zapewniany przez „Wierność” o dodatkowe 5. Panikujący wierzchowiec nie zrzuca już jeźdźca. Wciąż można dobrowolnie zeskoczyć z normalną karą.",
      requirements: ["zdolność „Wierność”"],
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

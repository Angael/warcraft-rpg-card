import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_INZYNIERIA_OGOLNA = {
  id: ABILITY_SCHOOL_ID.inzynieria_ogolna,
  name: "Inżynieria Ogólna",
  abilities: {
    zawodowy_inzynier: {
      id: "school:inzynieria_ogolna:zawodowy_inzynier",
      name: "Zawodowy Inżynier",
      description:
        "Postać zyskuje dostęp do „Księgi Technologii”. Zyskuje zdolność „Majster” z tej księgi, jak również pulę 3 PU do wydania na inne zdolności z tej księgi. Postać może użyć 1 Punktu Przygotowania, by w ciągu 1 godziny czasu móc wykonać przedmioty z Księgi Technologii, których standardowe wytworzenie zajęłoby do 90+INT minut. Awanse (3): postać zyskuje +1 Punkt Przygotowania. Awanse (6): koszt „części” potrzebnych do wytworzenia przedmiotów z Księgi Technologii jest zredukowany o 20+1/2 INT %. Awanse (9): postać zyskuje +1 dodatkowy Punkt Przygotowania. Awanse (12): użycie Punktu Przygotowania w celu szybszego wykonania przedmiotów w ramach tej zdolności wymaga jedynie 45 minut (zamiast 1 godziny).",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zlom: {
      id: "school:inzynieria_ogolna:zlom",
      name: "Złom",
      description:
        "Pasywna: Postać zyskuje dostęp do dodatkowego zasobu/przedmiotu – „Złom”. Każdy „punkt” Złomu waży 0,15 j.. Na początku każdego dnia postać generuje 1/15 INT j. Złomu (symbolizuje to ogólną zaradność Majstra w znajdywaniu materiałów w otaczającym świecie czy pasywny dostęp do zasobów postaci). Podczas tworzenia przedmiotów z Księgi Technologii postać może wybrać, by zamiast użyć wymaganych zasobów (części, miedzi, żelaza, pyłu magicznego i/lub Kryształu magicznego) wykorzystać do stworzenia przedmiotu Złom. Każdy wykorzystany punkt Złomu pokrywa zapotrzebowanie na zasoby o koszcie 20+1/5 INT srebra. Podczas tworzenia przedmiotów można wybrać, by przy pomocy Złomu pokryć całe zapotrzebowanie na składniki lub zrobić to tylko częściowo. Jeśli wartość przedmiotu jest mniejsza niż wartość wykorzystanego Złomu, nadliczbowa „wartość” zostaje zamieniona na zasób „części” o adekwatnej wartości. Złom jest również zasobem wykorzystywanym do użycia niektórych zdolności z Ksiąg Majstra. Aktywna: postać może wybrać, by zezłomować posiadany przed siebie przedmiot, by wygenerować dodatkowy punkt Złomu. Postać niszczy 1 element pancerza (pancerz lekki lub płytowy), tarczę lub broń, by wygenerować 1 punkt Złomu.\n\nTyp: Inne\nCzas rzucania: 10 minut\nSzansa: 91%",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    recykling_golemow: {
      id: "school:inzynieria_ogolna:recykling_golemow",
      name: "Recykling Golemów",
      description:
        "Jeśli postać pokona przeciwnika, który jest Konstruktem/odnajdzie jego pokonane szczątki, może poświęcić 10 minut, by spróbować pozyskać z nich cenne materiały. Postać musi wykonać rzut na Mistycyzm (z ewentualnym modyfikatorem nadanym przez Mistrza Gry) – jeśli zda, otrzymuje 1 Złom. W przypadku porażki\n\nnie można pomocnie próbować wykonać akcji. W przypadku większości Konstruktów akcję można wykonać jednokrotnie, jednak wyjątkowo masywne konstrukcje mogą pozwalać na próbę pozyskania Złomu wielokrotnie (ocenia Mistrz Gry).",
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    naprawa_metalu: {
      id: "school:inzynieria_ogolna:naprawa_metalu",
      name: "Naprawa Metalu",
      description:
        "Majster przeprowadza szybką konserwację i wzmocnienie metalowych i technologicznych elementów celu. Na 1+1/20 INT tur pancerz celu wzrasta o +1. Aby użyć na postaci, musi ona mieć elementy metalowe lub przynajmniej 1 element pancerza lekkiego/płytowego. Jeśli cel jest konstruktem, pojazdem lub konstrukcją, zostaje ona dodatkowo uzdrowiona o 2d4+1/15 INT.\n\nTyp: natychmiastowe\nCzas rzucania: 0,5 tury\nZasięg: 1,5 j.\nKoszt: 1 Energii\nSzansa: Majsterkowanie + 15",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    mistrz_recyklingu: {
      id: "school:inzynieria_ogolna:mistrz_recyklingu",
      name: "Mistrz Recyklingu",
      description:
        "Po zakończonej walce postać ma możliwość przeszukać pole bitwy w poszukiwaniu pozostałości po użytym przez siebie sprzęcie. Postać musi poświęcić na powyższe czynności przynajmniej 5 minut. Za każdy użyty przez siebie w czasie walki przedmiot zużywalny z Księgi Technologii postać wykonuje rzut d100 – jeśli wyrzuci wartość w zakresie 5+1/20 INT, generuje ona 1 punkt Złomu.",
      isPassive: true,
      puCost: 0,
      krag: 2,
    },
    mecha_zwierzak: {
      id: "school:inzynieria_ogolna:mecha_zwierzak",
      name: "Mecha-Zwierzak",
      description:
        "Postać tworzy małego, robotycznego towarzysza, którym możesz sterować i wydawać mu polecenia. Może samodzielnie chodzić i pływać, ale nie latać. Mecha-Zwierzak ma 15 punktów Życia, 3 punkty Pancerza i ma rozmiar „mały”. Zwierzak ma możliwość podstawowego zrozumienia komend, ale nie jest w stanie mówić – może jedynie potwierdzać, lub zaprzeczać na zadane pytania. Niepowodzenie w rzucie tworzy Mechazwierzaka, jednak ma on wbudowaną wadę sprzętową (ocenia Mistrz Gry). Mecha-zwierzak dezaktywuje się po 24 godzinach, chyba, że zostanie zasilony – kosztem 1 Złomu i 5 minut czasu.\n\nTyp: przywołanie\nCzas rzucania: 60-1/2 INT minut\nKoszt: wstrzymuje bazową regenerację energii, 1 Złom\nSzansa: Majsterkowanie + 20",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wiekszy_zlom: {
      id: "school:inzynieria_ogolna:wiekszy_zlom",
      name: "Większy Złom",
      description:
        "Postać zyskuje dostęp do dodatkowego zasobu/przedmiotu – „Lepszy Złom”. Każdy „punkt” Lepszego Złomu waży 0,15 j.. Na początku każdego dnia postać generuje 1 punkt Lepszego Złomu. Postać może wykorzystywać Lepszy Złom w podobny sposób, jak zwykłego Złomu. Każdy wykorzystany punkt Lepszego Złomu pokrywa zapotrzebowanie na zasoby o koszcie 50+INT srebra.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    natychmiastowa_generacja_czesci: {
      id: "school:inzynieria_ogolna:natychmiastowa_generacja_czesci",
      name: "Natychmiastowa generacja części",
      description:
        "Postać efektywnie wykorzystuje czas i zasoby, by wygenerować dodatkowy Złom. W przypadku sukcesu zdolności postać generuje 1 j. Złomu, jak również +1 dodatkową jednostkę za każde 2 nadliczbowe stopnie sukcesu. W przypadku rzutu w zakresie szansy na trafienie krytyczne, postać generuje dodatkowo 1 j. Lepszego Złomu.\n\nTyp: natychmiastowe\nCzas rzucania: 1 minuta\nKoszt: 1 Punkt Przygotowania\nSzansa: Majsterkowanie",
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    ekspercka_naprawa_metalu: {
      id: "school:inzynieria_ogolna:ekspercka_naprawa_metalu",
      name: "Ekspercka Naprawa Metalu",
      description:
        "Pierwsze użycie zdolności „Naprawa Metalu” w ciągu minuty jest akcją darmową. Wartość uzdrowienia zdolności rośnie dodatkowo o +1 za każdy nadliczbowe 2 stopnie sukcesu.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    zaawansowana_robotyka: {
      id: "school:inzynieria_ogolna:zaawansowana_robotyka",
      name: "Zaawansowana robotyka",
      description:
        "W czasie tworzenia „Mecha-zwierzaka” możesz zamontować dodatkowe moduły, wydając dodatkowo 1 Złomu. Wybierz jeden z poniższych efektów, jakim objęty będzie Mecha-Zwierzak: 1.\n\n2. 3. 4. 5.\n\nŁadunek autodestrukcji – montujesz w zwierzaku „Projekt: Granat”, który możesz aktywować gdy jesteś w odległości do 10j. od niego (0,5 tury, szansa: „Majsterkowanie”), lub wydać Mechazwierzakowi polecenie wykonania konkretnej sekwencji ruchów, a następnie wybuch (0,5 tury, pewna akcja). Moduł latający – Mecha-zwierzak zyskuje zdolność do lotu. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji (m.in. bitewnych). Tele-wizjery – z użyciem „Projekt: Gogle Cud” możesz oglądać w czasie rzeczywistym co widzi Mecha-zwierzak. Przełączenie wizji (ze swojej na Mecha-zwierzaka i odwrotnie) jest akcją darmową o pewnym sukcesie, możliwą do wykonania raz na turę. Obudowa kamuflująca – możesz aktywować kamuflaż na zwierzaku, by zwiększyć jego szansę na „Ukrycie” o 30 na kolejne 10 minut. Aktywacja jest akcją darmową, o szansie na „Majsterkowanie”, którą można wykonać 1/20 INT razy dziennie. Realistyczna obudowa – Mecha-Zwierzak wygląda niemal nieodróżnialnie od zwykłego zwierzęcia, na bazie którego jest zbudowany. Mecha-Zwierzak posiada bonus +30 na „Odgrywanie i występy” w celu udawania zwykłego zwierzęcia.",
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
    podkrecenie_stacji: {
      id: "school:inzynieria_ogolna:podkrecenie_stacji",
      name: "Podkręcenie Stacji",
      description:
        "Postać skupia swoje technologiczne wysiłki na jednym z Mechanizmów z Ksiąg Majstra znajdującym się obecnie na polu bitwy. Przy sukcesie zdolności Mechanizm aktywuje swój efekt w tej turze 1 dodatkowy raz (bez konieczności wykonywania rzutu na szansę Mechanizmu). Jeśli efektem Mechanizmu ponownie zostanie objęty ten sam cel, efekty działania mogą się kumulować. Można użyć nie częściej niż raz na 3 tury.\n\nTyp: natychmiastowe\nCzas rzucania: darmowe\nKoszt: 6 Energii\nZasięg: 10+1/20 INT\nSzansa: Majsterkowanie",
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

import type { Playtest, PlaytestNotes } from "../types";

export const playtest: Playtest = {
  race: "origin:draenei:draenei_z_exodaru",
  path: "classPath:lotr:truciciel",
  status: "done",
  verdict: "with-notes",
  date: "2027-01-01",
  known: [
    {
      id: "bron",
      affects: ["classPath:lotr:truciciel"],
      works: "partly",
      text: "Karta liczy jedną zatrutą broń naraz i nie zapamiętuje rodzaju trucizny. Drugi sztylet i bronie sojuszników licz osobno.",
    },
    {
      id: "meczenski",
      affects: ["race:draenei"],
      works: "manual",
      text: "Gdy wróg zada ci obrażenia, dodaj sobie 1 Energii lub Gniewu. Męczeński Żywot działa najwyżej dwa razy na turę.",
    },
  ],
};
export const notes: PlaytestNotes = {
  commit: "80d26bc04af362b586ecbaac152edad2a4d6ac68",
  levels: [1, 4, 5, 9, 10, 13, 15, 16, 20, 21, 25],
  books: [],
  summary:
    "Po poprawkach trucizny i pula alchemiczna liczą się same, więc zabrałbym tę postać na sesję z samą aplikacją. Na kartce zostaje druga zatruta broń.",
  build: [
    "Nara, zalecane cechy, MBB, dwa sztylety. Wybory w tabeli decyzji.",
    "Walka oburącz, Sprint, Gwiazdy Cieni i Wypatroszenie za 1 + 1 + 1 + 2 PU. Plan Zapasowy za szósty punkt.",
  ],
  findings: [
    {
      state: "fixed",
      title:
        "Trucizna znika po 10 minutach, licznik kończy się po sześciu atakach",
      kind: "błąd, wysoka",
      where: "Zdolności i Tryb Walki, Użycie Trucizny (#164)",
      actual:
        "Opis pod kartą podaje godzinę i 10 ataków. Martwicza i Dezorientacji startują od 6, po szóstym odjęciu efekt znika. Na świeżej dawce bez ataków po przesunięciu czasu o 10 minut też znika, choć zostało 50 minut.",
      source:
        "s. 92: „utrzymują się przez godzinę”, „obejmuje 10 ataków podstawowych bronią do walki wręcz lub 10 sztuk amunicji”. Bazowe 6 i minuta na s. 282.",
      repro:
        "Wytrzymałe Trucizny na 9. Wytwórz, zatruj broń, sprawdź licznik. Upływ czasu, 10 min. Powtórzone po odświeżeniu.",
      fix: "Sprawdzone na tej samej postaci 2027-01-01: dawka startuje od 10 trafień i godziny, po 10 minutach i odświeżeniu nadal działa z 9 trafieniami, po kolejnej godzinie znika. Ten sam czas i liczbę ataków dostaje Szybka Trutka (test).",
    },
    {
      state: "fixed",
      title:
        "Cztery wolne punkty alchemiczne nie wystarczą nawet na jedną dawkę",
      kind: "błąd, wysoka",
      where: "Zdolności, Wytwórz i Szukaj (#164)",
      actual:
        "INT 24 daje 1 + 1 = 2, po podwojeniu 4. Reset pokazuje 2 zwykłe i 4 alchemiczne. Dwie dawki albo dawka i poszukiwanie zostawiają 0 i 4. Oba przyciski zablokowane, dymek wymaga 1 zwykłego punktu.",
      source:
        "s. 92: „Pula ta może być wykorzystana jedynie na wytwarzanie trucizn i w ramach «Herbalizmu»”, „podwaja pulę Punktów Przygotowania”.",
      repro:
        "Poziom 25, Przygotowany Truciciel. Po odświeżeniu sprawdź obie akcje przy zerze zwykłych PP.",
      fix: "Sprawdzone na tej samej postaci 2027-01-01: przy 0 zwykłych i 4 alchemicznych Wytwórz zostawia 3, cofnięcie oddaje 4, a Szukaj zabiera kolejny. Zwykłe punkty schodzą dopiero po alchemicznych (test).",
    },
    {
      state: "fixed",
      title: "Nowy dzień nie odnawiał puli alchemicznej",
      kind: "błąd, wysoka",
      where: "Zasoby, Upływ czasu, Noc",
      actual:
        "Noc oddawała zwykłe Przygotowanie, a alchemiczne zostawało na zużytej wartości. Uzupełniał je tylko Reset.",
      source:
        "s. 92: „otrzymujesz dodatkową pulę Punktów Przygotowania”, odnawianą tak jak zwykłe.",
      fix: "Sprawdzone 2027-01-01 bez kampanii: Noc podnosi zwykłe z 0 do 2 i alchemiczne z 2 do 4. Nowy dzień w kampanii sprawdza test.",
    },
    {
      known: "bron",
      state: "open",
      title: "Jeden licznik na wszystkie zatrute bronie",
      kind: "brak funkcji, średnia",
      where: "Zdolności i Tryb Walki, Użycie Trucizny (#164)",
      actual:
        "Trucizna na Bronie działa raz naraz, bez nazwy broni i rodzaju trucizny. Przy dwóch sztyletach lub czterech broniach z Przygotowanego Truciciela resztę liczy gracz.",
      source:
        "s. 282: „Na raz możesz mieć 1 truciznę na broni”, s. 92: „zatruć do 4 broni”.",
    },
    {
      state: "fixed",
      title: "Alchemia pomija wymagania księgi",
      kind: "brak ostrzeżenia, średnia",
      where: "Alchemia, Mikstury",
      actual:
        "Już na 1 poziomie Tylko znane pokazuje mikstury specyficzne. Na 25 bez Specyficznych Wywarów dwukrotnie uwarzyłem Miksturę Prawdziwego Spokoju, każda zużyła Czarny Lotos. Na 1 poziomie oznaczenie Większej Mikstury Leczenia jako znanej kosztuje 1 PU i zostaje po odświeżeniu bez ostrzeżenia o III kręgu.",
      source:
        "s. 421: „Specyficzne Wywary” i „Wymagania: Poziom 5”, s. 422: „wymaga zdolności”, s. 425: „KRĄG III”, s. 92: „Prawdziwy Alchemik – otrzymujesz dostęp do 3-ciego Kręgu”.",
      repro:
        "Bez kupowania Wywarów dodaj Czarny Lotos, otwórz znane i uwarz. Na nowej postaci włącz Wszystkie i wybierz recepturę III poziomu.",
      fix: "Sprawdzone na tej samej postaci 2027-01-01: każda mikstura specyficzna ma na karcie „Wymaga zdolności Specyficzne Wywary”, a mikstura ponad dostępny krąg „Krąg III niedostępny”. Przed oznaczeniem ostrzeżenie o kręgu już było, ale znikało po nim. Teraz zostaje. Darmowa receptura III z 16 poziomu nie ostrzega.",
    },
    {
      state: "open",
      title: "Obrażenia od wroga wymagają osobnej korekty Energii",
      kind: "ręcznie, niska",
      where: "Tryb Walki, Zdrowie",
      actual:
        "Po odjęciu 1 Zdrowia przy 16 i 4 Energii stan Energii bez zmian. Karta nie zna źródła obrażeń, więc ręczna decyzja jest rozsądna.",
      source:
        "s. 25: „otrzymanie obrażeń (z rąk wroga) generuje Ci 1 punkt Energii (lub Gniewu). Może zadziałać maksymalnie 2 razy na turę.”",
    },
  ],
  remarks: [
    "Kreator pokazuje trzy umiejętności zaawansowane i trzy zestawy. Podsumowanie zgadza się z kartą. Przeszukiwanie, Otwieranie Zamków, Kuglarstwo, Ukrycie, Spostrzegawczość, Unik, Parada i MBB po 1 od Łotra, Mistycyzm 1 z Exodaru (s. 25, 52).",
    "Zwrot Walki oburącz i ponowny zakup działają. Przy zerze PU mogę kupić Plan Zapasowy, po zakupie widać przekroczenie o 1. Kula Ognia poza wynikami. Profesjonalny złodziej ostrzega o AGY poniżej 30. Vendetta zablokowana, po talencie dostępna za 2 PU.",
    "Na 1 poziomie dwie receptury I za darmo, trzecia 0,5 PU, cofnięcie przywraca 0. Na 25 pule I/II/III wynoszą 4/2/1. Poznałem Prostą Truciznę oraz trzy poziomy leczenia bez wydania PU.",
    "Prosta Trucizna zużyła Róg Wrzośca i Dziki Żelazno-kwiat. Mniejsza Mikstura Lecząca zużyła dwa Korzenie Życiodajne. Obie po jednej w plecaku. Trucizna do spożycia słusznie nie daje dawki na broń (s. 282, 423).",
    "Po udanym Szukaj ubywa PP, w Alchemii nadal 0 zużytych na Herbalizm. Licznik uzupełniam osobno. Bez Doświadczenia Polowego nie sprawdzałem nagrody.",
    "Wszystkie siedem zakładek i walka na 1400 i 400 px. Bez poziomego przepełnienia strony. Na telefonie pływająca pula PU zasłania fragment karty do przewinięcia. Konsola React zgłasza powtórzony klucz +2 do wybranej Cechy w kreatorze i przekazanie key przez spread do AlchemyIcon w ekwipunku i walce.",
  ],
  abilities: [
    [
      "Męczeński Żywot",
      "Draenei",
      "2 razy na turę",
      "ręcznie",
      "Źródło obrażeń i zwrot Energii.",
    ],
    [
      "Dar Naaru",
      "Exodar",
      "darmowe, 3 dziennie co 2 tury",
      "częściowo",
      "Po użyciu odnowienie na karcie. Leczenie 1d6+2 w 10 j. wpisuję sam.",
    ],
    [
      "Podstawy Alchemii",
      "ścieżka 1",
      "pasywna",
      "częściowo",
      "Księga, Herbalizm i dwie receptury. Pilnuję kręgu.",
    ],
    [
      "Herbalizm",
      "alchemia",
      "1 PP, godzina",
      "częściowo",
      "Sam porównuję wynik z pospolitością, dodaję jeden gatunek i wpisuję PP.",
    ],
    [
      "Trucizny na Bronie",
      "Zabójstwo",
      "1 PP i 15 min, potem dawka i pół tury",
      "częściowo",
      "Cztery rodzaje do wyboru. Pamiętam broń, rodzaj i czy cel stracił Życie.",
    ],
    [
      "Trwałe Trucizny",
      "ścieżka 1",
      "godzina",
      "obsłużona",
      "Godzina na liczniku.",
    ],
    [
      "Zestaw Małego Alchemika",
      "ścieżka 4",
      "pasywna",
      "częściowo",
      "Osobna pula, schodzi pierwsza i wraca po nocy.",
    ],
    [
      "Częsty Konsument",
      "talent 5",
      "zadanie",
      "częściowo",
      "Licznik do 10, potem +50% leczenia i Energii.",
    ],
    [
      "Wytrzymałe Trucizny",
      "ścieżka 9",
      "pasywna",
      "obsłużona",
      "10 ataków lub sztuk amunicji na liczniku.",
    ],
    [
      "Cichy, ale zabójczy",
      "talent 10",
      "pasywna",
      "obsłużona",
      "Krąg III Zabójstwa i +5 do szansy.",
    ],
    [
      "Lepsze Trucizny",
      "ścieżka 13",
      "pasywna",
      "częściowo",
      "Osobna karta daje przy INT 24 odpowiednio -1 odporności, -7 do szans, 2 obrażeń i 1d4 po dwóch trafieniach. Tabela na dawce nadal bazowa.",
    ],
    [
      "Szybka Trutka",
      "talent 15",
      "3 razy na minutę",
      "częściowo",
      "Osobny przycisk 3/3 i +1 PP. Wybieram darmowy wariant.",
    ],
    [
      "Zatruta Precyzja",
      "ścieżka 16",
      "pasywna",
      "ręcznie",
      "+2% krytyka tylko przy zatrutym ataku podstawowym.",
    ],
    [
      "Nadbieg",
      "talent 20",
      "4 Kondycji raz na turę",
      "częściowo",
      "Odjęło 4, sam wydaję pół tury.",
    ],
    [
      "Przygotowany Truciciel",
      "ścieżka 21",
      "1 PP raz dziennie",
      "częściowo",
      "Podwaja pulę. Po użyciu sam rozpisuję do czterech broni w 10 j.",
    ],
    [
      "Mistrz Uderzenia",
      "talent 25",
      "pasywna",
      "ręcznie",
      "+7% krytyka przeciw celowi przed jego akcją.",
    ],
    [
      "Walka oburącz",
      "Zabójstwo",
      "raz na turę",
      "ręcznie",
      "Drugi sztylet po ataku.",
    ],
    [
      "Plan Zapasowy",
      "Zabójstwo",
      "1 PP, darmowe",
      "częściowo",
      "Sprawdziłem opis zwrotu 2 Kondycji, bez użycia.",
    ],
    [
      "Wypatroszenie",
      "Zabójstwo",
      "3 Energii, darmowe, 2 na turę",
      "częściowo",
      "24 WS + 10 MBB + 5 = 39%, 1d8+1. Pilnuję wcześniejszych obrażeń.",
    ],
    [
      "Gwiazdy Cieni",
      "Mistrzostwo Cieni",
      "1 Energii, tura",
      "częściowo",
      "UM 25 + 5 = 30%, zasięg 7, ruch 4, trzy pociski po 1d6+1.",
    ],
    [
      "Sprint",
      "Walka",
      "3 Energii raz na turę",
      "częściowo",
      "Bieg za pół tury w tej turze.",
    ],
  ],
  stats: [
    [1, "WS, BS, STR, CHA", "24, 14, 16, 18", "24, 14, 16, 18"],
    [
      1,
      "AGY, STA, INT, SPT, PER",
      "22+2+3, 20+3, 18+4, 20+2+2, 22+2",
      "27, 23, 22, 24, 24",
    ],
    [1, "Życie", "4,6 + 1,15 + 12 (duży)", "17"],
    [1, "Energia", "4,8 + 0,48 + 4", "9"],
    [1, "Kondycja", "2 + 4,6", "6"],
    [1, "Ruch", "1 + 2,7", "3 j."],
    [1, "PU", "5 ogólnych i 5 podstawowych Łotra", "5 i 5"],
    [25, "Życie i Energia", "4,6 + 28,75 + 12 oraz 5,2 + 13 + 4", "45 i 22"],
  ],
  decisions: [
    [
      1,
      "Podstawy Alchemii",
      "MBB, dwa sztylety",
      "Herbalizm, Trucizny na Bronie, Trwałe Trucizny, 2 receptury I",
    ],
    [4, "Zestaw", "automatycznie", "Osobna pula i kolejne dwie receptury I"],
    [5, "4 talenty", "Częsty Konsument", "Zadanie 0/10"],
    [9, "2 opcje", "Wytrzymałe Trucizny", "Opis i licznik 10"],
    [10, "3 talenty", "Cichy, ale zabójczy", "Zabójstwo III"],
    [13, "2 opcje", "Lepsze Trucizny", "Cztery wzmocnienia w opisie"],
    [15, "4 talenty", "Szybka Trutka", "2 zwykłe PP po odnowieniu"],
    [
      16,
      "3 różne cechy",
      "AGY, INT, SPT",
      "Po odświeżeniu 29, 24, 26. Zatruta Precyzja oraz 2 receptury II i 1 III.",
    ],
    [20, "3 talenty", "Nadbieg", "Przycisk w walce"],
    [21, "2 opcje", "Przygotowany Truciciel", "4 PP alchemiczne po odnowieniu"],
    [
      25,
      "4 talenty",
      "Mistrz Uderzenia",
      "Widoczny warunek pierwszej akcji celu",
    ],
  ],
  fight: [
    "1. Walka bez kampanii. Przygotowany Truciciel, atak dwoma sztyletami przy stole i dwa udane Wypatroszenia. Energia 22 do 16. Po ranie ręcznie +1. Osobno sprawdziłem dawkę Martwiczej z plecaka.",
    "2. Odnowa do 18, odjąłem trafienie, Nadbieg zostawił 2 Kondycji. Dwa Wypatroszenia, reakcja Unik 34%.",
    "3. Energia 13. Sprint i dwa Wypatroszenia po trafieniu. Zostały 4.",
    "4. Z 5 Energii jedna na Gwiazdy Cieni. Rana, ręczny zwrot i Dar Naaru. Najwięcej sześć rzeczy naraz: dwie bronie, koniec zatrucia, obrażenia Martwiczej na początku tury celu, limit rasowy i czy wróg już działał.",
    "5. Dar jeszcze się odnawia. Trafienie i dwa Wypatroszenia z 6 do 0 Energii. Koniec walki, godzina odpoczynku przywróciła 22 Energii i 4 Kondycji, Zdrowie zostało 43/45.",
  ],
  missing: [
    "Brakuje osobnych wpisów dla obu sztyletów i broni sojuszników z otwarcia. Licznik dawki nie wskazuje celu ani momentu rozliczenia Martwiczej.",
  ],
  ideas: [
    "Przy zatruciu wybieram sztylet, amunicję lub imię sojusznika. Przy broni chcę widzieć rodzaj, pozostałe ataki i godzinę końca.",
    "Po poszukiwaniu pokaż gatunki dostępne dla wpisanego wyniku i jednym kliknięciem dodaj zbiór oraz postęp Zielarza.",
    "Przy obrażeniach daj Draenei mały przycisk zwrotu Energii z limitem na turę.",
  ],
  unchecked: [
    "Nie rozegrałem alternatywnych wyborów, 10 wypitych mikstur, zadań Zielarza ani walki drużynowej z amunicją. Nie sprawdziłem pełnych ksiąg, tylko wymienione karty.",
  ],
};

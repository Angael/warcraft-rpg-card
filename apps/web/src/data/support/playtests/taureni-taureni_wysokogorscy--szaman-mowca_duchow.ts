import type { Playtest, PlaytestNotes } from "../types";

export const playtest: Playtest = {
  race: "origin:taureni:taureni_wysokogorscy",
  path: "classPath:szaman:mowca_duchow",
  status: "done",
  date: "2027-01-01",
  known: [],
};

export const notes: PlaytestNotes = {
  commit: "80d26bc0",
  levels: [1, 4, 5, 8, 10, 12, 15, 18, 20, 25],
  books: [],
  summary:
    "Zabrałbym Granita na sesję z samą kartą. Wir, totemy i pula rytualna liczą się same. Przebieg walki poniżej jest sprzed poprawek z 2027-01-01.",
  build: [
    "Granit, maczuga dwuręczna, zalecane cechy. Jeden żywioł (Woda), leczenie i trzy totemy. Wybory poniżej.",
    "Kamień, druga postać z kreatora, do powtórki zakupów na 4 poziomie.",
  ],
  findings: [
    {
      title: "Komunia z Żywiołami na pasku zasobów",
      state: "fixed",
      kind: "błąd, wysoka",
      where: "Komunia z Żywiołami na pasku zasobów",
      actual:
        "Po wyborze na 18 i po ponownym otwarciu na 20 i 25 maksimum to 10. Przy 10 przycisk dodawania jest wyłączony. Po nocy stan 2 pozostał bez zmian.",
      source:
        "„zwiększa pulę Wiru Duchów do 15. O świcie każdego dnia regenerujesz dodatkowe 1d4 WD” (s. 145)",
      fix: "Maksimum rośnie do 15 po wyborze Komunii. Sprawdzone w aplikacji 2027-01-01: pasek Granita pokazuje 9/15. Kości o świcie rzuca gracz, karta mówi, że teraz 3d4 zamiast 2d4.",
    },
    {
      title: "Totemista w walce i na kartach przywołań",
      state: "fixed",
      kind: "błąd, wysoka",
      where: "Totemista w walce i na kartach przywołań",
      actual:
        "w dwóch walkach rozdzielonych przeładowaniem ten sam wynik. Ognisty Język zabiera 4 zamiast 3 Energii, Życiodajny 3 zamiast 2. Oba mają w opisie 5 Życia i 1 Pancerza zamiast 10 i 2. Ziemiochwytny kosztuje 3 zamiast 2, ma 7 i 2 zamiast 12 i 3.",
      source:
        "„zwiększa punkty Życia twoich Totemów o 5, a ich Pancerz o 1. Przywołanie Totemu kosztuje o 1 punkt Energii mniej” (s. 145), podstawy s. 339, 343, 347",
      fix: "Zniżka 1 Energii na każdym totemie, a przy nim zdanie o 5 Życia i 1 Pancerza. Sprawdzone w aplikacji 2027-01-01: Ognisty Język 3, Ziemiochwytny 2, Życiodajny 2.",
    },
    {
      title: "Pierwotny Szaman w zakupach na poziomie 4",
      state: "fixed",
      kind: "błąd, wysoka",
      where: "Pierwotny Szaman w zakupach na poziomie 4",
      actual:
        "Na dwóch postaciach po zakupie Uzdrawiającego Dotyku i Orzeźwienia po 1 PU zostaje 8 z 10 zamiast 10 z 10 przy wykorzystaniu prezentu. Nie widzę sposobu wskazania darmowej pary.",
      source:
        "„Możesz za darmo wybrać zdolności o wartości 2 PU z tych ksiąg” (s. 145)",
      fix: "Osobna pula 2 PU na Odnowienie do Kręgu II, wydawana przed Mocą Duchów. Sprawdzone w aplikacji 2027-01-01: po zakupie Uzdrawiającego Dotyku i Orzeźwienia pula 0/2, Moc Duchów 10/10.",
    },
    {
      title: "To ten totem i Duch Życia w walce",
      state: "fixed",
      kind: "błąd, wysoka",
      where: "To ten totem i Duch Życia w walce",
      actual:
        "Dwa totemy, potem leczenie sojusznika. Oba limity spadły z 3 do 2, WD pozostały na 6 i 4. Po przeładowaniu próba od 9 WD, nadal 9 po każdym przycisku.",
      source:
        "„na koniec tury możesz zregenerować ładunek Wiru Duchów”, „możesz przywrócić sobie 1 Punkt Wiru Duchów” (s. 145)",
      fix: "Użycie samo dodaje 1 WD. Sprawdzone w aplikacji 2027-01-01: To ten totem zmienił 9/15 na 10/15. Duch Życia ma tę samą regułę i test.",
    },
    {
      title: "Woda, krąg III w edycji zdolności",
      state: "fixed",
      kind: "błąd, wysoka",
      where: "Woda, krąg III w edycji zdolności",
      actual:
        "Na 4 poziomie dwukrotnie kupiłem Totem Przepływu Many za 2 PU bez ostrzeżenia, także po odświeżeniu. Usunięcie oddaje 2 PU. Powiązane z #64.",
      source:
        "„Wybór odpowiedniego talentu na poziomie 10” (s. 248), „daje dostęp do zdolności Kręgu III z Księgi Wody” (s. 352)",
      fix: "Krąg III otwiera dopiero talent albo ścieżka, w każdej klasie. Sprawdzone w aplikacji 2027-01-01: Totem Przepływu Many na 4 poziomie ma kłódkę „Krąg III niedostępny”.",
    },
    {
      title: "Wzmocnienie totemów w drugiej turze",
      state: "fixed",
      kind: "błąd, wysoka",
      where: "Wzmocnienie totemów w drugiej turze",
      actual:
        "W dwóch walkach przycisk pobrał 2 Energii. Oba liczniki nadal pokazują 2 zamiast 4, w kolejnej turze 1 zamiast 3.",
      source:
        "„wydłuża czas działania wszystkich aktywnych obecnie totemów o 2 tury” (s. 352)",
      fix: "Wzmocnienie dodaje 2 tury stojącym totemom, a cofnięcie je odejmuje. Sprawdzone w aplikacji 2027-01-01: totemy pokazały „Trwa 5”.",
    },
    {
      title: "Wybraniec Władcy Żywiołów w Statystykach",
      state: "fixed",
      kind: "błąd, wysoka",
      where: "Wybraniec Władcy Żywiołów w Statystykach",
      actual:
        "Po wyborze i ponownym otwarciu Statystyk Odporność na magię 0 zamiast 0 + 3. Chodzenie po wodzie pozostaje zdaniem w talencie.",
      source:
        "„Neptulon, Łowca Głębin – zwiększa Odporność na Magię o 3” (s. 352–353)",
      fix: "Dary władców żywiołów liczą się, gdy Mistrzostwo jest jedno. Sprawdzone w aplikacji 2027-01-01: Odporność na magię 3.",
    },
    {
      title: "Napierśnik w zestawie z maczugą",
      state: "fixed",
      kind: "wyposażenie, średnia",
      where: "Napierśnik w zestawie z maczugą",
      actual:
        "Od utworzenia i po przeładowaniu napierśnik jest zaznaczony jako noszony, Ekwipunek liczy 1,25, Statystyki 1 zamiast 0 bez pancerza. Zestaw klasy jest zgodny z s. 54, problemem jest automatyczne założenie.",
      source: "„Tracisz dostęp do pancerzy lekkich” (s. 145)",
      fix: "Pancerz, którego ścieżka nie może nosić, trafia z zestawu do plecaka. Sprawdzone w aplikacji 2027-01-01 na nowej postaci z kreatora: Pancerz 0.",
    },
    {
      title: "Pula Rytualna bez miejsca na karcie",
      state: "fixed",
      kind: "brak funkcji, średnia",
      where: "Zasoby Rytualne i Rytualista",
      actual:
        "Pulę do 15 punktów trzeba było zapisywać we własnym zasobie, razem z 1 punktem o świcie.",
      source: "Zasoby Rytualne (s. 330), Rytualista (s. 145)",
      fix: "Pasek Pula Rytualna, +1 po użyciu i +1 o świcie z Rytualistą. Sprawdzone w aplikacji 2027-01-01: pasek 0/15. Dodawanie pilnuje test.",
    },
    {
      title: "Totem stoi na polu, a jego Życie nie ma miejsca",
      state: "fixed",
      kind: "brak funkcji, średnia",
      where:
        "sześć totemów Szamana, tak samo stacje Majstra i statuetki Mnicha",
      actual:
        "Karta podaje Życie i Pancerz w zdaniu. Po trafieniu totemu gracz pamięta, ile zostało, dla każdego osobno.",
      source: "„Totem ma 5 punktów Życia i 1 punkt pancerza” (s. 339)",
      fix: "Sprawdzone w apce 2027-01-01: dwa totemy przywołane z zakładki Zdolności stoją na swoich kartach z 10/10 Życia i Pancerzem 2, bez zmiany zakładki. Te same są w Towarzyszach.",
    },
    {
      title: "Szarża nie dolicza Daru Cenariusa",
      state: "fixed",
      kind: "błąd, niska",
      where: "Statystyki, Szarża",
      actual: "Pokazuje 44% zamiast 34 + 15 = 49%.",
      source: "Dar Cenariusa (s. 29)",
      fix: "Sprawdzone w aplikacji 2027-01-01: Szarża 49%.",
    },
    {
      title: "Kropki w tabelce talentu",
      state: "fixed",
      kind: "wygląd, niska",
      where: "karty talentów, np. Wstrząs Burzy",
      actual: "Koszt „brak.” i „2 Energii.” przepisane razem z kropką.",
      fix: "Karta ucina kropkę, a „brak” znika jak przy innych zdolnościach. Pilnuje tego test.",
    },
    {
      title: "Karta nie liczy PU z „Mocy Duchów”",
      state: "fixed",
      kind: "brak funkcji, wysoka dla Szamana",
      where:
        "punkty PU; `ability:harmonia_zywiolow:moc_duchow`, `pathOption:szaman:mowca_duchow:1:bliskosc_duchow`",
      actual:
        "nie ma puli 3 + poziom PU na zdolności aktywne ani jej +3 z „Bliskości Duchów”, a zwykłe PU nie maleją o 1 za awans.",
      source:
        "„zyskuje o 1 mniej PU przy awansie na kolejne poziomy. W zamian, zyskuje pulę Punktów Umiejętności [3+poziom] do wykorzystania na zdolności aktywne” (s. 330); „zwiększona o 3 PU” (s. 145)",
      fix: "#151. Sprawdzone w aplikacji 2026-12-31: pula zdolności ma 7 PU na 1 poziomie i 11 na 5 (3 + poziom + 3), a zwykłe PU 5 i 9 (o 1 mniej za awans).",
    },
  ],
  remarks: [
    "Kreator pokazał cechy i osiem umiejętności zgodnie z wyborem. Podsumowanie wymienia 5 PU i 4 podstawowe. Dopiero na karcie widać też 7 z Mocy Duchów. W rozliczeniu startowe zdolności są darmowe.",
    "Po ponownym otwarciu sprawdzałem zapis wyborów, cechy i zasoby. W rozbiciu STA widać osobno rasę i ścieżkę, w SPT klasę i ścieżkę. Stan bieżący nie rośnie do nowego maksimum przy awansie.",
    "Na 4 poziomie Odnowienie ma tylko I i II krąg. Błaganie do Żywiołów ostrzega o poziomie i SPT. Szukanie Kuli Ognia nie daje zakupu z księgi Maga. U Kamienia po wydaniu 8 zwykłych PU przycisk za 1 PU na Potędze Ziemi nadal działa, saldo pokazuje −1. Powtórzone po odświeżeniu i zwrocie.",
    "Informacje, Statystyki, Klasa, Ekwipunek, Towarzysze, Zdolności i walka na 1400 i 400 px. Bez poziomego przewijania i błędów w konsoli. Na telefonie pływające PU zasłaniają część danych przy przewijaniu. Długi opis Wybrańca wymaga przewijania przez wszystkie żywioły.",
    "Szanse poniżej dla UM 38, INT 24, SPT 33, PER 16. Nie rozstrzygam, co dokładnie obejmuje „typu Żywiołów” (s. 352).",
  ],
  abilities: [
    [
      "Długa Wędrówka",
      "Taureni",
      "pasywna",
      "obsłużona",
      "STA rośnie co 5 poziomów",
    ],
    [
      "Dar Cenariusa",
      "pochodzenie",
      "pasywna",
      "obsłużona",
      "Szarża 34 + 15 = 49%, +1 obrażeń z 36 STA (s. 29)",
    ],
    [
      "Duch Eche’ro",
      "pochodzenie",
      "2 E, 4 tury",
      "częściowo",
      "ruch +1/+2/+3 do końca tury, Osłona 3 do końca następnej",
    ],
    [
      "Moc Duchów i Bliskość Duchów",
      "klasa i ścieżka",
      "pasywne",
      "częściowo",
      "pula się zgadza, tekst Mocy podaje samo 28 bez dodatkowych 3. Modlitwa i pancerz po stronie gracza.",
    ],
    [
      "Pocisk Błyskawic",
      "klasa",
      "1 E, pod dachem 2",
      "obsłużona",
      "53%, 10 j., 1d8 + 2, pod wodą odpada",
    ],
    [
      "Duchowy Wir",
      "ścieżka 1",
      "2/2/4/3/4 WD",
      "częściowo",
      "pięć przycisków, świt ręcznie. Sprawdziłem wydanie na osłonę, leczenie i obrażenia.",
    ],
    [
      "Pierwotny Szaman",
      "ścieżka 4",
      "pasywna",
      "obsłużona",
      "osobna pula 2 PU",
    ],
    [
      "Rytualista i Zasoby Rytualne",
      "ścieżka 8",
      "30 min, raz dziennie, od 20 dwa razy",
      "obsłużona",
      "pasek do 15, +1 o świcie; przy płatności gracz odejmuje punkty",
    ],
    [
      "Totemista",
      "ścieżka 8",
      "pasywna",
      "obsłużona",
      "zniżka policzona, Życie i Pancerz dopisane przy totemie",
    ],
    [
      "Szybsze Rytuały",
      "ścieżka 12",
      "pasywna",
      "ręcznie",
      "przy płatności z puli rytualnej połowa czasu i o 1 PP mniej",
    ],
    [
      "To ten totem i Duch Życia",
      "ścieżka 12 i 18",
      "po 3 razy dziennie",
      "obsłużona",
      "gracz pilnuje warunku, +1 WD dodaje się samo",
    ],
    [
      "Komunia z Żywiołami",
      "ścieżka 18",
      "pasywna",
      "obsłużona",
      "limit 15, o świcie gracz rzuca 3d4",
    ],
    [
      "Wstrząs Burzy",
      "talent 5",
      "bez kosztu, 10 tur",
      "częściowo",
      "10 j., 1d6 + 1 i zwrot 1d4 − 1 E. Bez kosztu",
    ],
    [
      "Mistrzostwo Żywiołów: Woda",
      "talent 10",
      "pasywna",
      "obsłużona",
      "otwiera III krąg",
    ],
    [
      "Wzmocnienie totemów",
      "talent 15",
      "2 E, pół tury",
      "obsłużona",
      "dodaje 2 tury stojącym totemom",
    ],
    [
      "Ochrona Ziemi",
      "talent 20",
      "bez kosztu, raz na walkę",
      "częściowo",
      "reakcja, odporność do początku mojej tury",
    ],
    [
      "Wybraniec Władcy Żywiołów",
      "talent 25",
      "pasywna",
      "częściowo",
      "Odporność +3 policzona; oddychanie i chodzenie po wodzie z tekstu",
    ],
    [
      "Rytuał Komunikacji",
      "Harmonia, 0 PU",
      "1 PP, 30 min",
      "częściowo",
      "przybycie ducha ustala MG",
    ],
    [
      "Pieśń Żywiołów",
      "Harmonia, 1 PU",
      "1 PP, darmowa akcja",
      "częściowo",
      "+25 do krytyka następnego ataku podstawowego",
    ],
    [
      "Tarcza Wichrów",
      "Powietrze, 1 PU",
      "1 E, pod dachem 2",
      "częściowo",
      "48%, 7 j., 1×4 na 5 tur, −23 do trafienia na torze",
    ],
    [
      "Totem Ognistego Języka",
      "Ogień, 1 PU",
      "3 E ze zniżką, 3 tury",
      "częściowo",
      "38%, 3 j., na początku tury strzał 55%, 6 j., 1d6 + 2",
    ],
    [
      "Totem Ziemiochwytny",
      "Ziemia, 1 PU",
      "2 E ze zniżką, 3 tury od kolejnej",
      "częściowo",
      "53%, 3 j., na końcu tury 3 obrażenia i spowolnienie (3,1)",
    ],
    [
      "Totem Życiodajny",
      "Woda, 1 PU",
      "2 E ze zniżką, 3 tury",
      "częściowo",
      "53%, pokazane 7 j. dotyczy leczenia (67%, 4 Życia). Stawiam do 3 j. (s. 347).",
    ],
    [
      "Totem Przepływu Many",
      "Woda, 2 PU, zwrócony",
      "4 E, raz na walkę",
      "częściowo",
      "przy zakupie UM 37, 3 j., 3 tury, +1 E w 2,5 j.",
    ],
    [
      "Uzdrawiający Dotyk",
      "Odnowienie, 1 PU",
      "1 E, pół tury",
      "częściowo",
      "53%, 1d6 + 1, obrażenia zamiast leczenia nieumarłego",
    ],
    [
      "Orzeźwienie",
      "Odnowienie, 1 PU",
      "1 E, 4 tury",
      "częściowo",
      "48%, 10 j., 1d4 E tylko sojusznikowi",
    ],
  ],
  stats: [
    [
      1,
      "WS, BS, STR, AGY, STA",
      "22+2, 14, 20+2, 18−2+2, 20+4+2",
      "24, 14, 22, 18, 26",
    ],
    [1, "INT, SPT, PER, CHA", "22+2, 24+2+2, 18−2, 16", "24, 28, 16, 16"],
    [1, "Życie, Energia, Kondycja", "12+6, 4+6, 2+5 (s. 15)", "18, 10, 7"],
    [1, "Ruch, szarża, bieg", "1+1, 3+1, 4+3", "2, 4, 7"],
    [
      1,
      "PU, podstawowe, Moc, WD",
      "5, 3+1 za drugą Sztukę Przetrwania, 3+1+3, do 10",
      "5, 4, 7, 0/10",
    ],
    [
      1,
      "Ranga 1",
      "Świat, Przetrwanie, Mistycyzm, Unik, Parada, Wyczucie Aury, MBB i SM (s. 29, 54)",
      "osiem po 1",
    ],
    [
      25,
      "Życie, Energia, Kondycja",
      "12+7+45, 4+⌊33/5+25×33/50⌋, 2+7",
      "64, 27, 9",
    ],
    [25, "Moc Duchów", "3+25+3−7", "24"],
  ],
  decisions: [
    [1, "ścieżka", "Bliskość Duchów, Duchowy Wir", "7 PU i pasek WD"],
    [
      4,
      "automatycznie",
      "Pierwotny Szaman",
      "AGY 20, SPT 30, Odnowienie I i II",
    ],
    [5, "1 z 4", "Wstrząs Burzy", "STA 28, Życie 24"],
    [8, "2 z 3", "Rytualista, Totemista", "Pula Rytualna, totemy tańsze o 1"],
    [10, "1 z 4", "Mistrzostwo Żywiołów: Woda", "STA 30, Życie 33"],
    [
      12,
      "automatycznie",
      "Szybsze Rytuały, To ten totem",
      "SPT 33, Energia 18",
    ],
    [15, "1 z 4", "Wzmocnienie totemów", "STA 32, Życie 42"],
    [18, "2 z 4", "Komunia z Żywiołami, Duch Życia", "limit 15, przycisk 3/3"],
    [20, "1 z 3", "Ochrona Ziemi", "STA 34, Życie 52"],
    [25, "1 z 3", "Wybraniec Władcy Żywiołów", "STA 36, odporność 3"],
  ],
  fight: [
    "1. Przeciw napastnikowi na otwartym terenie. Reset, 10 WD z paska. Duch Eche’ro, Ognisty Język i Życiodajny. Z 27 E zostało 18 zamiast 20.",
    "2. Wzmocnienie za 2 E. Osłona Wiru za 4 WD, po redukcji odejmuję 5 Życia. To ten totem schodzi do 2/3. Najwięcej pilnowania naraz, siedem rzeczy: dwa terminy, dwa stany Życia totemów, strzał, leczenie i zwrot WD.",
    "3. Dotyk na sojusznika, wzmocnienie za 2 WD, Duch Życia. Oba totemy mają już tylko turę.",
    "4. Oba znikają z liczników. Stawiam Ziemiochwytny, reaguję Ochroną Ziemi.",
    "5. Pocisk pod gołym niebem, dodatkowe d4 za 2 WD. Zostały 2 WD, 59/64 Życia, 15/27 Energii. Noc (8 godzin) daje 60, 27 i nadal 2 WD. Po odświeżeniu powtórka pierwszych trzech tur bez Ducha Eche’ro.",
  ],
  missing: [
    "Brakuje przypomnienia o chwili działania każdego totemu: strzał na początku tury, leczenie na końcu.",
    "Szybsze Rytuały: kartę stać na cenę rytuału, ale zniżkę o 1 PP przy płatności z Puli Rytualnej liczy gracz.",
  ],
  ideas: [
    "Na początku tury pokaż strzał, na końcu leczenie i pytanie o zwrot WD z dwóch totemów.",
    "Po modlitwie pozwól wymienić zestaw aktywnych zdolności naraz.",
    "Na karcie Wybrańca rozwiń tylko Neptulona, gdy jedynym Mistrzostwem jest Woda.",
  ],
  unchecked: [
    "Nie rozgrywałem pozostałych wariantów talentów, wierzchowca, kampanii ani pełnych ksiąg. Nie użyłem w walce każdej akcji, w szczególności ataku i odnowienia Przeznaczenia z Wiru.",
    "Nie sprawdziłem przeniesienia PP do puli rytualnej ani każdej kombinacji warunków pogodowych. Nie rozstrzygam zakresu premii +5 z Mistrzostwa.",
  ],
};

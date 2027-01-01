import type { Playtest, PlaytestNotes } from "../types";
export const playtest: Playtest = {
  race: "race:sethrakowie",
  path: "classPath:druid:druid_kla",
  status: "done",
  date: "2027-01-01",
  known: [
    {
      id: "strzal",
      affects: ["classPath:druid:druid_kla"],
      kind: "manual",
      text: "Za Strzał Kobry odejmij 3 Energii i odlicz 3 tury.",
    },
  ],
};
export const notes: PlaytestNotes = {
  commit: "80d26bc0",
  levels: [1, 4, 5, 9, 10, 12, 15, 17, 20, 22, 25],
  books: [],
  summary:
    "Zabrałabym Sirę na sesję z samą aplikacją. Wężowe formy liczą się dobrze, także przy zmianie jednej na drugą, a Jad i Strzał Kobry prowadzi się samemu.",
  build: [
    "Zalecane cechy druida. Za pierwsze 6 PU kupiłam Kota, Niedźwiedzia, Morsa, Oplątujące korzenie, Słoneczny Blask i Rozwidloną Błyskawicę.",
    "Po otwarciu Kręgu III dokupiłam Dziki ryk, Mocarne Uderzenie i Dziką Regenerację za 6 PU. Bez rozwoju cech i umiejętności, żeby widzieć same premie form. Pozostały 44 PU i 27 podstawowych.",
    "Na kopii zamiast Zwinnego wicia wybrałam węże. Jelenia sprawdziłam po walce mimo niespełnionych wymagań.",
  ],
  findings: [
    {
      title: "Dzikie Odnowienie zostawia koszt i licznik trzech tur",
      state: "fixed",
      kind: "błąd, wysoka",
      where: "Talent druida 25, Dzika Regeneracja w walce (#164)",
      actual:
        "Dopisek mówi o stanie, ale karta nadal pokazuje wzmocnienie i 6 Energii. Po sukcesie w Kobrze z 22 zostaje 16 zamiast 22−0 = 22. Po wyjściu z formy licznik działa dalej. W pięcioturowej walce po dwóch zmianach tury zostało „Trwa 1”.",
      source:
        "„Usuwa koszt Energii zdolności” i „do momentu utraty przytomności lub wyjścia z formy zwierzęcej” (s. 329, bazowa zdolność s. 324).",
      repro:
        "Druid Pazura, Dzika Regeneracja, Dzikie Odnowienie. Włącz Kobrę, użyj Regeneracji, potwierdź sukces, zakończ Kobrę i przejdź do kolejnej tury.",
      fix: "Z talentem karta mówi „stan”, nie ma kosztu ani licznika. Sprawdzone w aplikacji 2027-01-01 na 25 poziomie, przy 1400 i 400 px: po sukcesie w Kobrze „Aktywny”, po zmianie na Żmiję nadal, po zakończeniu Żmii gaśnie. Przy utracie przytomności kończy go gracz przyciskiem.",
    },
    {
      title: "Węże mają ruch zwykłych Sadzonek",
      state: "fixed",
      kind: "błąd, wysoka dla wariantu z przywołaniem",
      where: "Poziom 12, Zdolności i Towarzysze",
      actual:
        "Sukces za 3 Energii daje trzy Sadzonki. Każda ma 3/5/− zamiast 4/7/− i nie wspomina o Jadzie. Po ponownym wczytaniu drugie użycie dodaje trzy takie same. Życie 8, Pancerz 2, atak 1d4+1 przy 29% i pobudka 40+25 = 65% są poprawne.",
      source:
        "„Zamiast Sadzonek, zdolność przyzywa śpiące Węże (…) których zasięg ruchu wynosi 4/7/-, a po zadaniu obrażeń, nakładają Jad Węża” (s. 135, Sadzonka s. 241, czar s. 325).",
      repro:
        "Wybierz „Węże, to muszą być węże”, użyj Sadzonek i otwórz Towarzyszy.",
      fix: "Karta przywołuje „3 śpiące Węże”. Sprawdzone w aplikacji 2027-01-01 na 12 poziomie, przy 1400 i 400 px: trzy Węże po 8 Życia i 2 Pancerza, ruch 4/7/−, z Jadem Węża na karcie istoty, koszt 3 Energii.",
    },
    {
      title: "Gruczoły Jadowe nie zmieniają kości na karcie Kobry",
      state: "fixed",
      kind: "błąd, średnia",
      where: "Forma Kobry i Wężowe Formy, także w walce",
      actual:
        "Oba opisy wciąż podają 1d4 na początku każdej z dwóch tur celu. Tylko osobna pasywna mówi o 1d6. Średnio to 2×2,5 = 5 zamiast 2×3,5 = 7 obrażeń.",
      source: "„zwiększa obrażenia Jadu Węża do 1d6” (s. 135)",
      repro:
        "Kup Kota, wybierz Gruczoły Jadowe na 17 poziomie i otwórz ponownie Zdolności.",
      fix: "Obie karty mówią 1d6. Sprawdzone w aplikacji 2027-01-01 na 25 poziomie, przy 1400 i 400 px; na 15 poziomie test nadal widzi 1d4.",
    },
    {
      title: "Po zmianie formy zostają premie poprzedniej",
      state: "fixed",
      kind: "błąd, wysoka",
      where: "Zdolności i Statystyki, także po przeładowaniu (#160)",
      actual:
        "Na 4 poziomie sama Żmija ma 21 Życia, 2 Pancerza, Unik 38% i ruch 2/6/10. Po włączeniu Kobry nadal 21, 2 i 38%, ruch 2/6/11. Sama Kobra powinna mieć 19, 0, 33% i 3/5/10 (bazowe 3/5/9 plus 0/0/1). W odwrotnej kolejności też zostają oba przyciski „Działa”. Z Morsem naraz Pancerz rośnie do 3.",
      source:
        "„zamianę efektów obecnej zdolności na inne, a nie ich kumulację” (s. 249), premie form s. 135 i 321.",
      repro:
        "Kup Kota i Niedźwiedzia. Aktywuj Żmiję, potem Kobrę, otwórz Statystyki i odśwież.",
      fix: "Nowa przemiana kończy poprzednią, u każdej klasy. Sprawdzone w aplikacji 2027-01-01 na 4 poziomie, przy 1400 i 400 px: po Żmii i Kobrze 19 Życia, 0 Pancerza, Unik 33%, ruch 3/5/10, a „Cofnij” przywraca Żmiję.",
    },
  ],
  remarks: [
    "2027-01-01 cztery naprawione wpisy sprawdzono na postaciach wczytanych z testu, bez ponownego grania całości. Opis walki i decyzje pokazują stan sprzed poprawek.",
    "Każdy wybór zapisany i ponownie otwarty po przeładowaniu. Formularz tworzenia i karta mają osiem startowych umiejętności, w tym MBB i Sztukę Magiczną na 1.",
    "Grom z III kręgu Powietrza niedostępny, obca Kula Ognia dopiero po włączeniu wszystkich ksiąg. Jeleń ostrzega o STA i Jeździectwie. Zakup Ryku przy 0 PU pokazuje saldo −2, usunięcie oddaje 2.",
    "Na 25 poziomie osobno Kobra 4/6/11, Żmija 3/7/11, poza nimi 3/5/9. Życie 4,8+30+10 = 44, w Żmii 46. Energia 5,4+13,5+4 = 22.",
    "Obejrzane Informacje, Statystyki, Klasa, Ekwipunek, Towarzysze, Zdolności i Tryb Walki przy 1400 i 400 px. Bez poziomego przewijania i błędów konsoli. Na telefonie pływające PU zasłaniają fragment tekstu do czasu przewinięcia.",
    "Rasa i talenty druida opisane w sethrakowie--druid-adept_astromancji.ts.",
  ],
  abilities: [
    [
      "Wężowe Formy, Strzał Kobry",
      "ścieżka 1",
      "14+10+5 = 29%, brak osobnej akcji",
      "częściowo",
      "3 Energii, co 3 tury, 1d6 przy trafieniu, przy 4–6 także Jad na dwie tury celu (s. 135 i 281)",
    ],
    [
      "Forma Kobry",
      "Dzikość I",
      "1 tura, bez kosztu, 1d10+1",
      "częściowo",
      "krytyk nakłada Jad, wyjście za pół tury",
    ],
    [
      "Forma Żmiji",
      "Dzikość I",
      "1 tura, bez kosztu, 1d6+1",
      "częściowo",
      "Ochrona (10), wyjście za pół tury",
    ],
    [
      "Forma Morsa",
      "Dzikość I",
      "1 tura, bez kosztu, Pancerz 1, ląd 2/3/6",
      "częściowo",
      "woda 5/8/14, godzina bez oddechu",
    ],
    [
      "Forma Jelenia",
      "Dzikość I",
      "0 PU, 1 tura, 5/8/13",
      "częściowo",
      "szarża 1d4+2 i jeździec",
    ],
    [
      "Moc natury, Pocisk i Rozwidlona Błyskawica",
      "ścieżka 1, Powietrze I",
      "1 i 2 Energii, 50 i 45%, 11 j., 1d8+2",
      "częściowo",
      "dach, drugi cel Rozwidlonej",
    ],
    [
      "Słoneczny Blask",
      "Równowaga I",
      "2 Energii, 50%, 10 j., 1d4+1",
      "częściowo",
      "warunki jak w pliku Astromanty",
    ],
    [
      "Plączące węże i Oplątujące korzenie",
      "ścieżka 4, Odnowienie I",
      "1 Energii, 35%, 10 j.",
      "częściowo",
      "jest dopisek o Jadzie i utrzymaniu Spętania",
    ],
    [
      "Naturalna korelacja",
      "talent 5",
      "+10 do trafienia i +1 obrażeń",
      "ręcznie",
      "po Orzeźwieniu, tylko następny atak",
    ],
    [
      "Dusiciel",
      "ścieżka 9",
      "darmowy test po trafieniu",
      "ręcznie",
      "Sztuki Walki 20%, obie strony spętane, puszczenie za pół tury",
    ],
    [
      "Dziki ryk",
      "Dzikość II",
      "5 Energii, 4 tury, zasięg 5, premia 2",
      "częściowo",
      "następny atak każdego sojusznika",
    ],
    [
      "Mocarne Uderzenie",
      "Dzikość III",
      "5 Energii, 4 tury, doskok 4, 20+10−10+5 = 25%",
      "częściowo",
      "atak +1, krytyk +10%, ogłuszenie i odrzut",
    ],
    [
      "Zwinne wicie",
      "ścieżka 12",
      "+1/+1/+1 tylko w wężowych formach",
      "częściowo",
      "brak Ataków Okazji",
    ],
    [
      "Węże, to muszą być węże",
      "ścieżka 12",
      "3 Energii, 45%, 11 j.",
      "częściowo",
      "Jad na celu",
    ],
    [
      "Drzewiec",
      "talent 15",
      "4 Energii, 35%, 10 j., 5 tur",
      "częściowo",
      "pobliskie drzewo i czas istnienia",
    ],
    [
      "Gruczoły Jadowe",
      "ścieżka 17",
      "1d6 na karcie Kobry i Wężowych Form",
      "częściowo",
      "kość Jadu przy Strzale",
    ],
    [
      "Zwierzęca Dusza",
      "talent 20",
      "darmowa przemiana co 2 tury",
      "ręcznie",
      "kiedy znów dostępna",
    ],
    [
      "Objęcia Koszmaru",
      "ścieżka 22",
      "10 Energii, 25%, 10 j., raz dziennie",
      "częściowo",
      "Uśpienie (10), 1d8+2 i Szaleństwo na początku tury śniącego",
    ],
    [
      "Dzikie Odnowienie i Dzika Regeneracja",
      "talent 25, Dzikość III",
      "40%, bez kosztu, do wyjścia z formy",
      "częściowo",
      "5 Życia na początku tury i koniec przy utracie przytomności",
    ],
  ],
  stats: [
    [
      1,
      "AGY, INT, SPT",
      "22+2+2, 18+5, 24+3+2−2",
      "26, 23, 27. W rozbiciu każda premia raz.",
    ],
    [
      1,
      "STA, PER, WS, BS, STR, CHA",
      "22+2, 20+2, 20, 14, 18, 16",
      "24, 22, 20, 14, 18, 16",
    ],
    [
      1,
      "Życie, Energia, Kondycja",
      "4,8+1,2+10; 5,4+0,54+4; 2+4,8",
      "16, 9, 6",
    ],
    [
      1,
      "UM, Unik, ruch",
      "(27+24)/2+10, 10+13+10, 1/3/4 + 2/2/5",
      "35, 33%, 3/5/9",
    ],
    [1, "PU", "5+1 za drugi Unik, 3 podstawowe", "6 i 3"],
  ],
  decisions: [
    [
      1,
      "trzy wpisy automatyczne",
      "bez wyboru",
      "cechy, przemiany i Pocisk w podsumowaniu, bez pochodzenia",
    ],
    [4, "1 z 2", "Plączące węże", "dopisek na korzeniach"],
    [5, "1 z 4", "Naturalna korelacja", "premia na pasywnej"],
    [9, "1 z 2", "Dusiciel", "opis na karcie"],
    [10, "1 z 3", "Druid Pazura", "otwiera Dzikość III"],
    [
      12,
      "1 z 2",
      "Zwinne wicie, na kopii Węże",
      "ruch postaci poprawny, przywołanych błędny",
    ],
    [15, "1 z 3", "Drzewiec", "czas 4+1 = 5 tur"],
    [17, "1 z 2", "Gruczoły Jadowe", "pozostało 1d4 na Kobrze"],
    [20, "1 z 4", "Zwierzęca Dusza", "opis na pasywnej"],
    [22, "1 z 2", "Objęcia Koszmaru", "UM−10 = 25%"],
    [25, "1 z 4", "Dzikie Odnowienie", "błędny koszt i czas"],
  ],
  fight: [
    "Walka lokalna, poziom 25, po Resecie 44 Życia i 22 Energii. Wyniki umowne, zmiany zasobów przez kartę.",
    "1. Oplątujące korzenie i darmowa Kobra ze Zwierzęcej Duszy. Po trafieniu za 4 zostaje 40 Życia i 21 Energii.",
    "2. Dziki ryk i krytyczne Mocarne Uderzenie, próba Dusiciela. Po stracie 5 Życia mam 35 i 12 Energii.",
    "3. Dzika Regeneracja, trafienie za 3. Zostaje 32 Życia i tylko 7 Energii zamiast 13. Najtrudniej pamiętać sześć rzeczy naraz: Jad, Spętanie, dwa odnowienia, darmową zmianę formy i leczenie.",
    "4. Kończę Kobrę, włączam Żmiję. Nieudany Unik przy 38%, tracę 2 Życia. Karta pokazuje 30/46 i 8 Energii. Brakujące 5 leczenia zostawiłam bez korekty, żeby obserwować licznik.",
    "5. Wyjście z Żmiji i Słoneczny Blask. Regeneracja nadal ma turę. Po zakończeniu walki i godzinie odpoczynku 30/44 i 22/22. W osobnej próbie reakcji po zmianie Żmiji na Kobrę Unik wrócił z 38% do 33%.",
  ],
  missing: [
    "Strzał Kobry ma szansę w opisie, ale nie ma przycisku nawet w aktywnej formie. Jad i czas Spętania zapisuję przy celu.",
    "Brakuje wspólnego miejsca na moment darmowej przemiany, Ochronę Żmiji i koniec leczenia.",
  ],
  ideas: [
    "Jeden wybór formy w walce z opcją powrotu. Przy Żmiji pokazałabym przed zmianą różnicę w Życiu i Uniku, a po niej od razu Strzał Kobry.",
    "Przy celu dwa pola na tury Jadu. Gruczoły podmieniają kość, a Paraliż dodaje pole. To ważniejsze w grze niż kolejny opis pasywnej.",
    "Najlepszy moment to darmowa Kobra po korzeniach. Najwięcej czasu zabiera szukanie ceny Strzału w talentach łowcy.",
  ],
  unchecked: [
    "Poza wybranymi opcjami i wariantem z Wężami czytałam alternatywy w oknach wyboru, bez aktywowania. Nie sprawdzałam rzucenia Drzewca ani Objęć Koszmaru, pływania i przewożenia jeźdźca.",
    "Tylko wymienione karty, żadna księga w całości. Bez kampanii, chmury i MG.",
  ],
};

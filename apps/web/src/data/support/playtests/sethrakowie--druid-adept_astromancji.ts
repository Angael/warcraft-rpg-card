import type { Playtest, PlaytestNotes } from "../types";

export const playtest: Playtest = {
  race: "race:sethrakowie",
  path: "classPath:druid:adept_astromancji",
  status: "done",
  verdict: "with-notes",
  date: "2026-12-26",
  known: [
    {
      id: "gwiezdny_pyl",
      affects: ["classPath:druid:adept_astromancji"],
      works: "manual",
      text: "Ładunki Gwiezdnego Pyłu liczysz samodzielnie. Dodaj na nie własny zasób i podnoś jego maksimum z poziomem.",
    },
    {
      id: "pora_dnia",
      affects: ["classPath:druid:adept_astromancji"],
      works: "manual",
      text: "Premie za noc, dzień i otwarte niebo doliczasz do czarów samodzielnie.",
    },
    {
      id: "efekty",
      affects: ["class:druid"],
      works: "manual",
      text: "Czas trwania czarów z Księgi Równowagi i ich skutki na wrogach pamiętasz samodzielnie.",
    },
    {
      id: "napiecie",
      affects: ["race:sethrakowie"],
      works: "manual",
      text: "Ładunki Napięcia z „Dzieci Loa Błyskawic” liczysz samodzielnie. Możesz dodać na nie własny zasób.",
    },
  ],
};

export const notes: PlaytestNotes = {
  commit: "a872e294",
  levels: [1, 3, 5, 8, 10, 11, 12, 15, 20, 21, 25],
  books: [],
  summary:
    "Tak, z kartką. Kreator, progi, PU, UM i szanse są poprawne do 25 poziomu. Najbardziej boli to, że karta nie dodaje INT ze ścieżki, a „Niebieski Gniew” nie zmienia obrażeń na żadnej karcie, więc główne czary Sali pokazują około 60% tego, co zadają. „Objęcia Kosmosu” na 21 poziomie zostawiają na karcie zupełnie inne pule niż w zasadach.",
  build: [
    "Build „Sali Astromantka” na 11 poziomie, zalecany podział cech druida (SPT 24, AGY, STA 22, WS, PER 20, STR, INT 18, CHA 16, BS 14):",
    "**Ścieżka i talenty:** Duch nieba, Migoczący na horyzoncie, Oczyszczające Wody, Strażnik Równowagi.",
    "**Zdolności, 13 PU:** Księżycowy Ogień, Słoneczny Blask, Niebieski Gniew, Spadające Gwiazdy, Filar słoneczny, Oplątujące korzenie, Dar Natury, Omen Przejrzystości, Forma Wrony. Z puli ścieżki: Błysk, Tajemny Wybuch.",
    "**Rozwój, 14 PU:** Sztuka Magiczna 3, INT +15, SPT +10, STA +5. Zostaje 1 PU, bo Unik powtarza się w rasie i klasie.",
    "**Dalej do 25:** Poszerzenie firmamentu, Oczy Ziemi, Niebieskie Dziecko, Objęcia Kosmosu (potem Wybraniec Sklepienia Niebieskiego), Konstelacja.",
    "**Warianty na kopii:** Światło poranka, Leczące gwiazdy, Energia astralna, Symbioza, Większe Orzeźwienie, Druid Pazura, Równowaga to życie, Astrologia, Polimorfia.",
  ],
  findings: [
    {
      title: "„Moce niebios” nie dodają INT za zdolności druida",
      state: "fixed",
      kind: "błąd, wysoka",
      where:
        "`pathOption:druid:adept_astromancji:1:moce_niebios`; Statystyki › INT",
      actual:
        "8 wykupionych aktywnych zdolności druida, INT 18 + 15 = 33, powinno być 41. Przez to Błysk ma zasięg 6 zamiast 5 + 41/20 = 7, a Tajemny Wybuch 1d8 + 2 zamiast 1d8 + 3. Zaniżone są też umiejętności oparte na INT i rzut Astrologii. Wpis nie ma grantu ani znaku „liczysz samodzielnie”. `GrantScale` nie umie dziś liczyć wykupionych zdolności; podobny zapis mają Mnich, Droga Niebian 9 (CHA za zdolności Paladyna, już oznaczona jako ręczna).",
      source:
        "„Każda wykupiona zdolność aktywna z Ksiąg Druida zapewnia postaci 1 INT [maksymalnie 10 INT]” (s. 134)",
      repro: "nowa postać, kup Księżycowy Ogień, przeładuj, sprawdź INT.",
    },
    {
      title: "„Niebieski Gniew” nie zmienia obrażeń na kartach",
      state: "fixed",
      kind: "błąd, wysoka dla tego buildu",
      where:
        "`ability:rownowaga:niebieski_gniew`; karty Księżycowego Ognia, Słonecznego Blasku i Spadających Gwiazd",
      actual:
        "SPT 39: karty pokazują 1d6 + 2, 1d4 + 2 i 1d6 + 2. Powinno być 2d6 + 2, 2d4 + 2 i 2d6 + 2. Karty czarów nawet nie wspominają o pasywnej ani o tym, że wolno rzucić oba czary w jednej turze. Nie ma też znaku „liczysz samodzielnie”. Mechanika nie ma dziś operacji zmieniającej obrażenia; na początek wystarczy sam `note` w `modifyAbility`.",
      source:
        "„Księżycowy Ogień i Spadające Gwiazdy zadają dodatkowo 1d6 obrażeń. Słoneczny blask zadaje obrażenia zwiększone o 1d4” (s. 319)",
      repro:
        "10 poziom, Strażnik Równowagi, kup Niebieski Gniew i Księżycowy Ogień.",
    },
    {
      title: "„Wywyższenie Konstelara” zostawia stare Życie i Energię",
      state: "fixed",
      kind: "brak funkcji, wysoka od 21 poziomu",
      where:
        "`ability:ksiega_kosmosu:wywyzszenie_konstelara`, przychodzi z „Objęciami Kosmosu”",
      actual:
        "21 poziom, STA 29, SPT 39: karta ma Zdrowie 46 i Energię 28. Powinno nie być Życia, a Energia to 5,8 + 7,8 + 21×68/20 + 12 = 97. Karta zdolności też nie kończy rachunku: pokazuje „13 + (poziom x (68)) / 20 + 10 (mały) lub 12 (średni)…”. Znak „liczysz samodzielnie” jest, ale mówi o doliczeniu premii, a tu trzeba zastąpić obie pule.",
      source:
        "„nie masz wartości Punktów Życia (…) 1/5 STA + 1/5 SPT + (poziom x (SPT + STA)) / 20 + 10 (mały) lub 12 (średni) lub 14 (duży)” (s. 441)",
      repro: "21 poziom, wybierz Objęcia Kosmosu.",
    },
    {
      title:
        "Ścieżka nie daje „Astrologii”, a edytor zgłasza niespełnione wymaganie",
      state: "fixed",
      kind: "błąd, średnia",
      where:
        "`pathOption:druid:adept_astromancji:1:astromancja`, bez grantu `ability`",
      actual:
        "nie ma karty Astrologii. W edytorze stoi „Wymaga: SPT + INT >= 50 niespełnione” i „Kup mimo to”. Zdolność powinna być przyznana od 1 poziomu. Obejście: kupić za 0 PU; karta liczy wtedy rzut poprawnie (33 + 19,5 = 52).",
      source:
        "„Otrzymujesz zdolność »Astrologia«, nawet jeśli nie spełniasz wymagań” (s. 134)",
      repro: "nowa postać, karta Zdolności, potem Edytuj › Astrologia.",
    },
    {
      title: "„Światło poranka” nie obniża kosztu Filaru",
      state: "fixed",
      kind: "błąd, średnia",
      where: "`pathOption:druid:adept_astromancji:3:swiatlo_poranka`",
      actual:
        "Filar słoneczny kosztuje 5 Energii, powinien 4. Operacja `addCost` już istnieje.",
      source: "„Koszt tej zdolności obniża się o 1” (s. 134)",
      repro: "3 poziom, wybierz opcję, kup Filar.",
    },
    {
      title: "„Równowaga to życie” nie podnosi Koncentracji",
      state: "fixed",
      kind: "błąd, średnia",
      where:
        "`ability:rownowaga:rownowaga_to_zycie`, bez grantu; Statystyki › Koncentracja",
      actual:
        "SPT 39: 29%, powinno być 10 + 19 + 10 = 39%. Grant `skillChance` już istnieje i działa tak samo w Księdze Zaklinania.",
      source: "„Zwiększa szansę na sukces akcji »Koncentracja« o 10” (s. 318)",
      repro: "kup zdolność za 1 PU, porównaj Koncentrację.",
    },
    {
      title: "Karty czarów nie wiedzą, co zmieniły w nich ścieżka i talent",
      state: "fixed",
      kind: "UX, średnia",
      where:
        "Duch nieba, Migoczący na horyzoncie, Oczyszczające Wody, Leczące gwiazdy, Energia astralna",
      actual:
        "karta Księżycowego Ognia z Duchem nieba dalej mówi o karze -10 pod dachem i premii +10 w nocy, choć kary już nie ma, a premie są podwójne (+20 do szansy, +2 obrażeń). Orzeźwienie nie mówi o oczyszczeniu i 1d4 Życia, Błysk o Ochronie (5), a Forma Wrony wprost zabrania zdolności bez wzmianki o Błysku. Symbioza i Większe Orzeźwienie mają taki dopisek i wyglądają dobrze; tu wystarczy to samo.",
      source:
        "„tracą karę za użycie w zadaszonym miejscu, a bonusy za porę dnia podwajają się” (s. 134)",
      repro: "build z 11 poziomu, karta Zdolności.",
    },
    {
      title: "„Gwiazda północna” nie zmienia zasięgu",
      state: "fixed",
      kind: "brak funkcji, średnia",
      where: "`pathOption:druid:adept_astromancji:12:gwiazda_polnocna`",
      actual:
        "PER 22, więc +2: Księżycowy Ogień ma 10, powinien 12. Karty mają dopisek ze wzorem „o 1/10 PER”, bez policzonej wartości, choć podgląd na karcie Klasa pokazuje już „o 2”. Dopisek trafia też na pasywne bez zasięgu (Niebieski Gniew, Mistrzostwo Energii).",
      source:
        "„zwiększa zasięg wszystkich zdolności z Księgi Równowagi druida oraz Mocy Tajemnych maga o 1/10 PER” (s. 134)",
      repro: "12 poziom, karta Zdolności.",
    },
    {
      title: "„Reset” napełnia Gwiezdny Pył i Napięcie do pełna",
      state: "fixed",
      kind: "UX, średnia",
      where: "Zasoby › Reset i „Upływ czasu”, własne zasoby",
      actual:
        "po Resecie jest Gwiezdny Pył 7/7 i Napięcie 3/3, powinno być 0. Po „Mija 1 godz.” Pył zostaje na 4/7. Znak „liczysz samodzielnie” sam radzi założyć tu własny zasób, ale nie da się powiedzieć, że to ładunki zaczynające od zera.",
      source:
        "„GP znika po 10 minutach bez walki” (s. 134); „Ładunki nie są przenoszone między walkami” (s. 35)",
      repro: "dodaj własny zasób z maksimum 7, zmień wartość, kliknij Reset.",
    },
    {
      title:
        "Zmiana talentu z 10 poziomu nie ostrzega o zdolnościach Kręgu III",
      state: "fixed",
      kind: "UX, niska",
      where: "`talent:druid:10:druid_pazura` po Strażniku Równowagi",
      actual:
        "Niebieski Gniew zostaje jako zwykła „Wykupiona”, bez słowa, że Krąg III Równowagi jest już zamknięty. Premia +5 do szansy znika poprawnie. Zostawienie zdolności może być zamierzone, brakuje informacji.",
      source:
        "„Wykupienie zdolności z Kręgu III (…) zwykle wymaga dedykowanego talentu” (s. 248)",
      repro: "kup Niebieski Gniew, zmień talent, otwórz edytor.",
    },
    {
      title: "Koszt Omenu Przejrzystości wychodzi poza swoją kolumnę",
      state: "fixed",
      kind: "wygląd, niska",
      where: "`ability:odnowienie:omen_przejrzystosci`, Zdolności, 1400 px",
      actual:
        "słowo „Przygotowania” przecina linię między kolumną kosztów a opisem. Koszt mieszany mógłby być dwiema ikonami: Energia 2, Przygotowanie 1.",
      repro: "kup zdolność, otwórz kartę Zdolności.",
    },
  ],
  abilities: [
    [
      "Dzieci Loa Błyskawic",
      "rasa",
      "OK, zasięg 8",
      "ręcznie",
      "ładunek za turę z 3+ Energii, zerowanie po walce",
    ],
    [
      "Toksyna",
      "rasa",
      "OK",
      "ręcznie, w porządku",
      "trucizna na wrogu, 4 tury",
    ],
    [
      "Orzeźwienie",
      "klasa",
      "OK",
      "częściowo",
      "odnowienie 4 tury, dopisek z talentu",
    ],
    ["Moce niebios", "ścieżka 1", "pula 2 PU działa", "częściowo", "+8 INT"],
    [
      "Materia międzygwiezdna",
      "ścieżka 1",
      "OK, maks. 7 na 11 poziomie",
      "ręcznie, oznaczona",
      "ładunki i cztery sposoby wydania",
    ],
    [
      "Astromancja / Astrologia",
      "ścieżka 1",
      "brak karty",
      "ręcznie",
      "dwa rzuty, lepszy wynik",
    ],
    [
      "Światło poranka",
      "ścieżka 3",
      "koszt Filaru zły",
      "ręcznie",
      "-1 Energii, +1 do leczenia",
    ],
    [
      "Duch nieba",
      "ścieżka 3",
      "OK",
      "ręcznie",
      "inne liczby niż w tekście czarów",
    ],
    [
      "Migoczący na horyzoncie",
      "ścieżka 8",
      "OK",
      "ręcznie",
      "Błysk w formie, Ochrona (5)",
    ],
    [
      "Leczące gwiazdy, Energia astralna",
      "ścieżka 8",
      "OK",
      "ręcznie",
      "2 GP; skrócenie odnowienia",
    ],
    [
      "Gwiazda północna",
      "ścieżka 12",
      "dopisek na kartach",
      "częściowo",
      "+2 zasięgu",
    ],
    [
      "Poszerzenie firmamentu",
      "ścieżka 15",
      "2 GP",
      "ręcznie",
      "obszar 8, +1 obrażeń",
    ],
    [
      "Objęcia Kosmosu",
      "ścieżka 21",
      "pula 5 PU i kręgi działają",
      "częściowo",
      "nowe pule",
    ],
    [
      "Wybraniec Sklepienia Niebieskiego",
      "ścieżka 21",
      "OK",
      "ręcznie",
      "rzut 1d4 co turę",
    ],
    [
      "Symbioza, Większe Orzeźwienie",
      "talent 5",
      "OK, zmienia kartę",
      "obsłużona",
      "dopisek jest na karcie",
    ],
    [
      "Oczyszczające Wody",
      "talent 5",
      "OK",
      "ręcznie",
      "oczyszczenie i 1d4 Życia",
    ],
    ["Strażnik Równowagi, Druid Pazura", "talent 10", "OK", "obsłużona", "nic"],
    [
      "Oczy Ziemi, Niebieskie Dziecko",
      "talent 15, 20",
      "OK",
      "ręcznie, oznaczone",
      "pora dnia; leczenie po trafieniu",
    ],
    ["Konstelacja", "talent 25", "OK, +3", "ręcznie", "próg 2/3 Energii"],
    [
      "Księżycowy Ogień, Słoneczny Blask",
      "Równowaga I",
      "OK, 84%",
      "częściowo",
      "Niebieski Gniew, dach i pora dnia",
    ],
    [
      "Filar słoneczny",
      "Równowaga II",
      "OK, 69%",
      "częściowo",
      "Wyciszenie (3), +5 dla sojuszników",
    ],
    [
      "Spadające Gwiazdy",
      "Równowaga II",
      "OK, 69%",
      "częściowo",
      "powtórka na początku tury",
    ],
    [
      "Niebieski Gniew",
      "Równowaga III",
      "OK",
      "ręcznie",
      "wszystko, patrz Uwagi",
    ],
    ["Równowaga to życie", "Równowaga I", "OK", "ręcznie", "+10 Koncentracji"],
    [
      "Oplątujące korzenie, Dar Natury",
      "Odnowienie I",
      "OK, 64% i 79%",
      "obsłużona",
      "spętany cel",
    ],
    [
      "Omen Przejrzystości",
      "Odnowienie II",
      "OK, 74%",
      "częściowo",
      "jedyny Punkt Przygotowania",
    ],
    [
      "Forma Wrony",
      "Dzikość I",
      "OK",
      "ręcznie",
      "lot 9 j., 1 Kondycji na turę",
    ],
    [
      "Błysk, Tajemny Wybuch",
      "Moce Tajemne I",
      "OK, 69%",
      "częściowo",
      "zasięg i obrażenia z brakującym INT",
    ],
    [
      "Ucieleśnienie Magii Tajemnej, Kolapsar, Płaszcz Mgławicy",
      "Kosmos",
      "OK",
      "ręcznie",
      "Kosmiczna Moc (6), -1 kosztu, +1 obrażeń",
    ],
  ],
  stats: [
    [
      1,
      "AGY, STA, SPT, PER",
      "22+2, 22+2, 24+3+2, 20+2 = 24, 24, 29, 22",
      "OK",
    ],
    [
      1,
      "Życie, Energia, Kondycja",
      "4,8+1,2+10 = 16; 5,8+0,58+4 = 10; 2+4,8 = 6",
      "OK",
    ],
    [1, "UM", "(29+24)/2 + 10 = 36", "36"],
    [
      1,
      "Unik, Koncentracja, Odwaga",
      "10+12+10 = 32; 10+14 = 24; 20+1+14,5 = 35",
      "OK",
    ],
    [
      1,
      "PU",
      "5 + 1 za powtórzony Unik, 3 podstawowe, 2 na Moce Tajemne",
      "OK",
    ],
    [11, "PU", "6 + 10×2 + 2 = 28; po zakupach 1; podstawowe 13", "OK"],
    [11, "INT", "18 + 15 + 8 = 41", "33, patrz Uwagi"],
    [11, "SPT, STA, UM", "39, 29, 34 + 30 = 64", "OK"],
    [
      11,
      "Życie, Energia, Kondycja",
      "5,8+15,95+10 = 31; 7,8+8,58+4 = 20; 7",
      "OK",
    ],
    [11, "Szansa Księżycowego Ognia", "64 + 15 + 5 = 84", "84"],
    [12, "Zasięg Księżycowego Ognia", "10 + 2 = 12", "10, patrz Uwagi"],
    [15, "Życie, Energia", "37, 23", "OK"],
    [20, "Życie, Energia", "44, 27", "OK"],
    [21, "Energia Konstelara", "97, bez Życia", "28 i Życie 46, patrz Uwagi"],
    [25, "Życie, Energia (bez Konstelara)", "52, 31", "OK"],
  ],
  decisions: [
    [1, "trzy opcje bez wyboru", "—", "uwaga: brak INT i Astrologii"],
    [3, "1 z 3", "Duch nieba; Światło poranka", "uwaga: koszt Filaru"],
    [
      5,
      "talent, 1 z 4",
      "Oczyszczające Wody; Symbioza; Większe Orzeźwienie",
      "OK, dwa ostatnie zmieniają kartę Orzeźwienia",
    ],
    [
      8,
      "1 z 3",
      "Migoczący; Leczące gwiazdy; Energia astralna",
      "OK, same teksty",
    ],
    [
      10,
      "talent, 1 z 3",
      "Strażnik Równowagi; Druid Pazura",
      "OK, otwiera Krąg III i daje +5",
    ],
    [12, "bez wyboru", "Gwiazda północna", "uwaga: zasięg"],
    [
      15,
      "1 z 2 i talent 1 z 3",
      "Poszerzenie firmamentu; Oczy Ziemi",
      "OK, same teksty",
    ],
    [20, "talent, 1 z 4", "Niebieskie Dziecko", "OK, oznaczone"],
    [
      21,
      "1 z 2",
      "Objęcia Kosmosu; Wybraniec",
      "uwaga: pule Konstelara; zmiana wyboru zabiera Konstelara i pulę PU, a kupione zdolności płacą się ze zwykłych PU",
    ],
    [25, "talent, 1 z 4", "Konstelacja", "OK"],
  ],
  fight: [
    "Build z 11 poziomu, rzuty i obrażenia umowne, zasoby zmieniane tylko w interfejsie, Gwiezdny Pył i Napięcie jako własne zasoby.",
    "Filar, Księżycowy Ogień i Słoneczny Blask: 8 Energii, 3 Pyłu, pierwszy ładunek Napięcia.",
    "Spadające Gwiazdy za 6 Energii, wróg trafia za 9.",
    "Powtórka gwiazd, oba tanie czary, w tym jeden za 2 Pyłu z obrażeniami prawdziwymi. Trzeci ładunek Napięcia, trafienie za 10.",
    "Ogłuszenie z Napięcia, Błysk, Księżycowy Ogień, Orzeźwienie dla sojusznika. Trafienie za 8, zostają 4 Życia.",
    "Leczenie za 2 Pyłu i Oplątujące korzenie. Zostają 3 Energii.",
    "Razem **74 kliknięcia** ±1 w pięć tur. Po turze 3 budżet się kończy: baza odnawia 1 Energii na turę, a ulubiona para czarów kosztuje 3. „Mija 1 godz.” poprawnie oddaje Energię.",
    "Najgorszy moment, tura 3, do zapamiętania naraz: powtórka gwiazd na początku tury, 1d6 i 1d4 z Niebieskiego Gniewu, zniesiona kara za dach, Pył zebrany i wydany, które obrażenia są prawdziwe, licznik Napięcia i ile Energii poszło w tej turze, Wyciszenie wrogów (3 tury), +5 sojuszników, -10 do reakcji celu, odnowienie Orzeźwienia.",
    "Czy wziąłbym ją na sesję tylko z tą aplikacją? Tak, po wpisaniu +8 INT jako premii i dodaniu dwóch własnych zasobów. Bez tego nie: gracz liczyłby około 60% obrażeń.",
  ],
  missing: [
    "**Gwiezdny Pył i Napięcie.** Własny zasób wystarcza w walce, ale maksimum Pyłu rośnie z poziomem i trzeba je poprawiać, a Reset działa odwrotnie.",
    "**Efekty na polu walki:** druga fala gwiazd, Wyciszenie, kara do reakcji. Każdy kończy się kiedy indziej.",
    "**Kosmiczną Moc** od 21 poziomu: 1/5 INT, odnawia się o 1d4+1 dziennie. To trzeci licznik.",
    "**Statystyki Wrony:** lot 9 j. i ruch po ziemi 2 j. gracz liczy sam.",
  ],
  ideas: [
    "**O samym buildzie (propozycja dla Sali):**",
    "**INT +15 za 6 PU nie podnosi UM.** Druid liczy UM z SPT i STA (s. 518). Te punkty dają Tajemnemu Wybuchowi +1 obrażeń, Błyskowi +1 zasięgu i umiejętności z INT.",
    "**Lepsza zamiana:** trzecie rozwinięcie SPT (3 PU) i drugie STA (2 PU) zamiast INT. Wychodzi UM 69 zamiast 64, Życie 35 zamiast 31, Energia 22 zamiast 20 i Księżycowy Ogień +3 zamiast +2. Zostaje jeszcze 1 PU, razem z wolnym akurat na Polimorfię.",
    "**SPT 39 to jeden punkt przed progiem.** Znak lasu z +2 SPT daje od razu +1 do Ognia i Gwiazd.",
    "**Słoneczny Blask nie trafia po linii.** „Przebijające” znaczy, że ignoruje Pancerz (s. 251); kilka celów to „Przeszycie”. Opis w szkicu buildu myli te słowa. To świetny czar na opancerzonych.",
    "**Omen kosztuje jedyny Punkt Przygotowania** przy CHA 16, więc działa raz dziennie. 2 PU można na razie odłożyć.",
    "**Energia jest wąskim gardłem.** Nasycenie (2 PU) oddaje 1 za każde 4 wydane w turze: 2 po Filarze z parą czarów, 1 po Gwiazdach.",
    "**O aplikacji:**",
    "**Gwiezdny Pył jako zasób klasy**, jak Triumf: maksimum liczone z poziomu, start od zera, a pod paskiem cztery przyciski wydania z ceną. To serce ścieżki.",
    "**„Zaczyna od zera” przy własnym zasobie.** Jeden przełącznik naprawia Reset dla wszystkich ładunków w grze.",
    "**Przełącznik „noc / dzień / pod dachem”** nad czarami. Zmieniałby szansę i obrażenia dwóch głównych czarów, Oczy Ziemi i Zaćmienie, i zastąpił dwa akapity tekstu.",
    "**Para „Ogień + Blask” jako jedna pozycja:** 3 Energii, cała tura, 2d6 + 2 i 2d4 + 2. Tak się tym gra od 10 poziomu.",
    "**Podpowiedź w rozwoju cech:** „+5 INT: Błysk +0, UM bez zmian”. Gracz od razu widzi, że druid nie potrzebuje INT.",
    "**Co było fajne:** darmowy Filar jako otwarcie, tanie czary co turę i Błysk w formie Wrony. Ścieżka naprawdę gra jak gwiezdny mag.",
    "**Co było nudne:** poziom 12 to jedna liczba, a trzy z czterech talentów 5 poziomu tylko zmieniają Orzeźwienie, którego nie można rzucić na siebie.",
  ],
  unchecked: [
    "Prawdziwej karty Sali, oczyszczonej Kosy Eluny, jej premii i zwrotów z historii postaci. Build powstał od zera na zalecanych cechach, więc końcowe liczby Sali będą inne.",
    "Pozostałych dziewięciu ścieżek opisanych w szkicu buildu.",
    "Ksiąg w całości jako kart. Teksty Równowagi, Dzikości, Odnowienia, Mocy Tajemnych i Kosmosu porównano ze źródłem skryptem: bez różnic w treści. Karty obejrzano tylko dla zdolności z tabeli, dlatego `books` jest puste.",
    "Niewybranych: Ulotna materia, Wyładowanie, Naturalna korelacja, Wielki Uzdrowiciel, Kompost, Drzewiec, Zwierzęca Dusza, Osłona Dziczy, Odnowienie, Potęga Znaków, Bardzo Gwałtowny Wzrost, Dzikie Odnowienie. Przeczytano ich teksty w oknach wyboru.",
    "Form Kota, Niedźwiedzia, Jelenia i Morsa oraz Sadzonek: to materiał na Druida Kła i Mówcę Lasu.",
    "Kampanii, zapisu w chmurze i widoku MG: sesja działała bez API.",
    "Telefon: obejrzano wszystkie karty i tryb walki na 11 poziomie. Nic nie wychodziło poza ekran, błędów w konsoli nie było.",
    "Dotyczy też tego buildu, opisane w pliku Gladiatora (ludzie-upadle_krolestwa--wojownik-gladiator.ts): okno wyboru pomija koszt (tu 2 GP „Leczących gwiazd”), a lista zdolności w walce ma 632 px przy 4161 px treści. Kostur +5 UM wpisuje się ręcznie (#86): karta mówi 64, z kosturem jest 69.",
  ],
  remarks: [
    "„OK” znaczy, że liczby na karcie zgadzają się ze źródłem. Brak przycisku użycia i licznika odnowień to znana luka (#86).",
    "Życie: 1/5 STA + poziom×STA/20 + 10. Energia: 1/5 SPT + poziom×SPT/50 + 4. UM druida: 1/2 × (SPT + STA) + Sztuka Magiczna.",
    "Zakupy: Krąg III bez talentu jest zamknięty. Obce księgi widać dopiero po włączeniu „Wszystkie księgi i kręgi”. Brak PU pozwala zejść na -2, co karta pokazuje na czerwono.",
  ],
};

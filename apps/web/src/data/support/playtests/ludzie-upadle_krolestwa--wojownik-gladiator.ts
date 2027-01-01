import type { Playtest, PlaytestNotes } from "../types";

export const playtest: Playtest = {
  race: "origin:ludzie:upadle_krolestwa",
  path: "classPath:wojownik:gladiator",
  status: "done",
  date: "2026-12-22",
  known: [
    {
      id: "rozdzierajace",
      affects: ["classPath:wojownik:gladiator"],
      kind: "manual",
      text: "Ładunki „Rozdzierających Uderzeń” (od 22 poziomu) liczysz samodzielnie.",
    },
    {
      id: "tarcza",
      affects: ["class:wojownik"],
      kind: "manual",
      text: "Włącz przy tarczy „W użyciu” w Ekwipunku. Dopiero wtedy karta liczy blok.",
    },
    {
      id: "stan",
      affects: ["class:wojownik"],
      kind: "manual",
      text: "Premie z okrzyków doliczasz samodzielnie. Stan bitewny włącz na karcie, wtedy liczy się sam.",
    },
    {
      id: "determinacja",
      affects: ["race:ludzie"],
      kind: "manual",
      text: "„Determinacja” ma własny pasek. Ładunek po niezdanym teście umiejętności dodajesz samodzielnie.",
    },
    {
      id: "silni_duchem",
      affects: ["origin:ludzie:upadle_krolestwa"],
      kind: "manual",
      text: "O zdolności „Silni Duchem” musisz pamiętać, gdy zostaje Ci mało Życia.",
    },
  ],
};

export const notes: PlaytestNotes = {
  commit: "c055edee",
  levels: [1, 4, 5, 7, 10, 11, 15, 16, 20, 22, 25],
  books: [
    "abilitySchool:furia",
    "abilitySchool:orez",
    "abilitySchool:protekcja",
  ],
  summary:
    "Tak. Kreator, wybory na wszystkich progach, PU, zwroty i pule zasobów działają i zgadzają się z podręcznikiem do 25 poziomu. Najbardziej boli tarcza: karta nigdzie nie liczy szansy na blok, a „Specjalizacja: Tarcze” nie zmienia żadnej liczby. Kilka stałych premii z pasywnych zdolności też nie wchodzi do statystyk, a dodanie własnego zasobu usuwa Triumf.",
  build: [
    "Buildy, wszystkie utworzone w kreatorze na zalecanym podziale cech:",
    "**Dalinar:** +2 CHA, topór i tarcza. Zawodowiec, Topory, Tarcze, Krzykacz, Specjalizacja: Oręż, Zapas Gniewu, Heroiczna Szarża, Rozdzierające Uderzenia, Śmiertelnie Spokojny. Na 11 poziomie +2 WS oraz -1 Życia i +5 STR. Zdolności: Prawdziwa Szarża, Zwycięski Zryw, Kontratak, Stan bitewny, Podstawy obrony, Płomienna obrona, Grzmotnięcie tarczą, Wykorzystanie Słabości, a na 25 poziomie dodatkowo Egzekucja, Rozpłatanie, Masywne Cięcie, Ulepszony Stan Bitewny, Nagła Śmierć, Zabójczy Cios, Mistrz pojedynków, Blok tarczą, Wiara w mięśnie, Kulturystyka, Uderzenie Grzmotu.",
    "**Dalinar na 10 poziomie:** jak wyżej do 10 poziomu, plus Blok tarczą i Walka oburącz. Nim rozegrano walkę.",
    "**Wariant:** Niewolnik zmieniony na Awanturnika, Miecze, Wielkie Ostrze, Bohaterski Wizerunek (potem Straszliwy okrzyk), Specjalizacja: Protekcja, dodatkowy Gniew i +4 CHA, Utrzymanie Pozycji, Rozbicie Czaszki, Ostrze Gniewu, Drugi oddech.",
    "**Po poprawkach (2026-12-24):** Triumf ma własny zasób obok dowolnej liczby zasobów gracza, a stałe premie z pasywnych zdolności wchodzą do statystyk. Blok i „Specjalizację: Tarcze” liczy aplikacja od #154.",
  ],
  findings: [
    {
      title: "Własny dodatkowy zasób usuwa Triumf",
      state: "fixed",
      kind: "błąd, wysoka",
      where:
        "Zasoby › ołówek „Bonusy od MG i dodatkowy zasób” (`GmBonusDialog.tsx`), każdy wojownik",
      actual:
        "po dodaniu zasobu „Determinacja” (maks. 7) pasek Triumfu znika bez ostrzeżenia, także po przeładowaniu, choć okrzyki dalej kosztują Triumf. Po wyłączeniu własnego zasobu Triumf wraca jako 0/4, chociaż wcześniej było 4/4. Powinny być widoczne oba zasoby. Oba siedzą w jednym polu `resources.other`.",
      source:
        "„Wojownik zyskuje dostęp do specjalnego zasobu – Triumfu” (s. 255); „otrzymuje ładunek »Determinacji« [maksymalnie 7 ładunków]” (s. 21)",
      repro:
        "wojownik z Triumfem 4/4, ołówek przy Zasobach, włącz własny zasób, nazwa Determinacja, maks. 7, Zapisz. Człowiek wojownik trafi na to od razu, bo to jedyne miejsce na licznik Determinacji.",
    },
    {
      title:
        "Karta nie pokazuje szansy na blok, a „Specjalizacja: Tarcze” niczego nie zmienia",
      state: "fixed",
      kind: "brak funkcji (efekty warunkowe, #64), wysoka dla tego buildu",
      where:
        "Obrona i ruch › Reakcje; `pathOption:wojownik:gladiator:7:specjalizacja_tarcze`; tarcza z zestawu startowego",
      actual:
        "są Parada, Unik, Koncentracja i Wytrzymałość, bloku nie ma. „15% na Blok” to zwykły opis przedmiotu. Na 7 poziomie z tarczą powinno być 15 + 5 = 20% (30% z „Blokiem tarczą”), a Pancerz 1,25 + 1 = 2. Karta pokazuje Pancerz 1, a jego dymek nie wspomina o specjalizacji. Limit bloku na 10 poziomie to 15 + 10 = 25 obrażeń; karta podaje tylko wzór.",
      source:
        "„jeśli korzystasz z tarczy, jej szansa na blok rośnie o 5, a twój Pancerz o 1” (s. 59); „o ile nie przekraczają one (15+poziom blokującego) punktów” (s. 9)",
      repro:
        "wojownik z tarczą, 7 poziom, wybierz specjalizację, porównaj Statystyki przed i po.",
      fix: "#154. Sprawdzone w aplikacji 2026-12-31 na 20 poziomie: po włączeniu tarczy „W użyciu” jest Blok 20% i Pancerz 2. Przed włączeniem bloku nie ma wcale, co łatwo przeoczyć.",
    },
    {
      title: "„Bohaterski Wizerunek” nie podnosi cech",
      state: "fixed",
      kind: "błąd, wysoka dla każdego, kto weźmie ten talent",
      where: "`talent:wojownik:5:bohaterski_wizerunek`, talent bez `grants`",
      actual:
        "karta talentu wylicza „wszystkie Cechy o 3” (na 25 poziomie o 7), ale cechy się nie zmieniają. Poziom 5, STA 24: Życie 20, powinno być 27/5 + 5×27/20 + 10 = 22. Na 25 poziomie brakuje 7 do każdej cechy. Brakuje też +0,5 Pancerza, choć karta wie, że slot Głowa jest pusty.",
      source:
        "„zwiększa wszystkie Cechy o 2+1/5 poziomu oraz zapewnia +0,5 Pancerza, jeśli postać nie nosi elementu pancerza na Głowie” (s. 260). Nie jest jasne, czy warunek hełmu dotyczy też cech, ale tu głowa była pusta, więc premia należy się w obu odczytaniach.",
      repro:
        "wojownik na 5 poziomie bez hełmu, wybierz talent, otwórz Statystyki.",
    },
    {
      title: "Premie do obrażeń szarży nie są doliczane",
      state: "fixed",
      kind: "błąd, średnia",
      where:
        "tryb walki › Szarża › „Bonus obrażeń”; `ability:orez:prawdziwa_szarza`, `ability:protekcja:pancerna_szarza`",
      actual:
        "Dalinar z Prawdziwą Szarżą, AGY 20: jest +1, powinno być 1/20 AGY + 1 = +2. Z rangą 5 Atletyki jest +2, powinno być +3. Wariant z obiema zdolnościami i STA 24: jest +1, powinno być +3. Dymek wymienia tylko Zręczność.",
      source:
        "„Szarża zadaje obrażenia zwiększone o 1” (s. 255); „Akcja »Szarża« zadaje dodatkowo 1/20 STA obrażeń” (s. 259). Bez warunków.",
      repro: "kup Prawdziwą Szarżę, otwórz tryb walki.",
    },
    {
      title: "„Wiara w mięśnie” nie zmienia Odwagi",
      state: "fixed",
      kind: "błąd, średnia (1 PU za premię, której nie widać)",
      where: "`ability:protekcja:wiara_w_miesnie`, Obrona › Odwaga",
      actual:
        "poziom 25, SPT 21, STA 34: jest 20 + 25 + 10,5 = 55, powinno być 20 + 25 + 17 + 5 = 67. Podmiana Ducha jest dobrowolna, więc aplikacja może brać wyższą cechę. Stałe +5 należy się zawsze.",
      source:
        "„może zastąpić swoją Żywotnością (STA) wartość Ducha (SPT) we wzorze na Odwagę. Zwiększa szansę na zdanie testów na Odwagę o +5” (s. 258)",
      repro: "kup zdolność, sprawdź Odwagę i jej dymek.",
    },
    {
      title: "„Straszliwy okrzyk” nie podaje kosztu 2 Triumfu",
      state: "fixed",
      kind: "dane podręcznika, średnia",
      where:
        "`talent:wojownik:5:straszliwy_okrzyk` w `packages/handbook/content/classes/wojownik.ts`",
      actual:
        "wpis ma tylko Szansę i Odnowienie. Brakuje Typu (okrzyk), Czasu rzucania (darmowe), Kosztu (2 Triumfu) i Zasięgu (3+1/20 CHA). Karta wygląda na darmową zdolność.",
      source:
        "„(Typ: okrzyk. Czas rzucania: darmowe. Koszt: 2 Triumfu. Zasięg: 3+1/20 CHA, Szansa: pewne.)” (s. 260)",
      repro: "wybierz talent na 5 poziomie, otwórz tryb walki.",
    },
    {
      title: "Startowy topór nie mówi o krwawieniu",
      state: "fixed",
      kind: "brak funkcji, średnia",
      where: "Ekwipunek i Uzbrojenie w trybie walki; zestaw startowy",
      actual:
        "broń ma pusty opis. Podręcznikowy wpis `item:topor_jednoreczny` ma ten efekt, ale karta z niego nie korzysta. Przy WS 26 trafienie z rzutem do 18 nakłada krwawienie, więc przy 46% szansy dotyczy to ponad co trzeciego trafienia.",
      source:
        "„w zakresie 5+1/2 WS nakłada na cel efekt krwawienia. Zadaje on 2 punkty prawdziwych obrażeń na turę, przez 2 tury” (s. 488)",
      repro: "utwórz wojownika z toporem i tarczą, otwórz edycję broni.",
    },
    {
      title: "Lista zdolności w walce pokazuje trzy karty naraz",
      state: "open",
      kind: "UX, średnia",
      where: "tryb walki › Zdolności, 1400 px i 400 px",
      actual:
        "na 10 poziomie okno ma 632 px, a treść 3744 px, i przewija się osobno wewnątrz długiej strony. Heroiczny cios jest pod krawędzią, za Stanem bitewnym i kartami tarczy. Cztery okrzyki leżą w różnych miejscach, bo kupione karty są przed przyznanymi. Pełne opisy kart pasywnych, których w walce się nie używa, zajmują większość listy.",
      repro: "build na 10 poziomie, tryb walki.",
    },
    {
      title: "Kreator pokazuje same nazwy wyborów z 1 poziomu ścieżki",
      state: "fixed",
      kind: "UX, średnia",
      where: "kreator, krok 4",
      actual:
        "„Zawodowiec, Niewolnik, Awanturnik” bez słowa o tym, co dają, a wyboru dokonuje się dopiero na karcie Klasa. Cechy rozdziela się w kroku 5, więc gracz nie wie, że dostanie +4 STR albo +6 CHA. Podsumowanie nie przypomina, że wybór wciąż czeka. Na karcie Klasa te same opcje są opisane dobrze.",
      source:
        "„zwiększa Siłę (STR) o 4. Rozpoczynasz z umiejętnością »Parada (2)«” (s. 59)",
      repro: "kreator, Wojownik, Gladiator.",
      fix: "Nowy kreator pokazuje przy ścieżce, co dają opcje z 1 poziomu, a podsumowanie przypomina o wyborze.",
    },
    {
      title: "Edytor zdolności zaniża szansę przed zakupem",
      state: "fixed",
      kind: "błąd, niska",
      where:
        "Zdolności › Edytuj, zdolności jeszcze nieposiadane, po talencie z 10 poziomu",
      actual:
        "Egzekucja przy WS 28 i MBB 20: przed zakupem 63, zaraz po zakupie 68 (28 + 20 + 15 + 5). Tak samo Protekcja w wariancie (WS 26, STA 24): Dewastacja 56 zamiast 61, Ignorowanie Bólu 42 zamiast 47. Premia talentu dochodzi dopiero po kupieniu.",
      source:
        "„Zwiększa szansę na sukces wszystkich zdolności typu Oręża o 5” (s. 260)",
      repro:
        "weź Specjalizację: Oręż, otwórz Egzekucję w edytorze, zapisz szansę, kup, porównaj.",
    },
    {
      title: "Gniew nie startuje od zera i nie zeruje się po walce",
      state: "fixed",
      kind: "brak funkcji (część w #86/#111), niska",
      where:
        "panel Zasoby; opcja 11 poziomu „Zaczynasz każdą walkę z 1 dodatkowym punktem Gniewu”; `talent:wojownik:15:zapas_gniewu`",
      actual:
        "nowa postać ma Gniew 8/8, powinna mieć 0. „Reset” ustawia już 0, więc kreator i reset sobie przeczą. Wyjście z trybu walki zostawia Gniew bez zmian, a wejście nie dodaje 1 ani 3 punktów startowych.",
      source:
        "„Poza walką Gniew zawsze wynosi 0” (s. 252); „rozpoczynasz walkę z trzema punktami Gniewu” (s. 260)",
      repro: "utwórz wojownika i spójrz na Zasoby.",
      fix: "nowa postać zaczyna z Gniewem 0, a w walce prowadzonej w kampanii aplikacja dodaje punkty startowe i zeruje Gniew po walce (#111). Poza kampanią tryb walki nie rusza zasobów i robi to gracz.",
    },
    {
      title: "Podgląd 11 poziomu mówi „1 z 4”, a wybiera się 2",
      state: "fixed",
      kind: "błąd, niska",
      where:
        "Klasa › Decyzje ścieżki, zablokowany poziom 11; `teaser()` w `classTab/pathLevelStep.tsx` ma na stałe „1 z”",
      actual:
        "„1 z 4 zdolności”, powinno być „2 z 4”. Okno wyboru po osiągnięciu poziomu mówi poprawnie „Wybierz 2 z 4”.",
      source: "„Poziom 11: Wybierz 2 z poniższych” (s. 59)",
      repro: "Gladiator poniżej 11 poziomu, kliknij kafelek 11.",
    },
    {
      title: "„Wielocios” pokazuje koszt broni dwuręcznej",
      state: "fixed",
      kind: "UX, niska",
      where: "`ability:furia:wielocios`, nagłówek karty",
      actual:
        "nagłówek mówi 5 Gniewu. Dla topora i tarczy właściwe jest 3. Pełny zapis jest dopiero na dole karty.",
      source:
        "„5 Gniewu (broń dwuręczna)/ 3 Gniewu (broń jednoręczna)” (s. 253)",
      repro: "kup zdolność, otwórz tryb walki.",
      fix: "Sprawdzone w aplikacji 2027-01-01: nagłówek mówi „Warianty”, a pod opisem są oba koszty, 5 i 3 Gniewu.",
    },
    {
      title: "„Kulturystyka” nie zwiększa obciążenia",
      state: "fixed",
      kind: "brak funkcji, niska",
      where: "`ability:furia:kulturystyka`, Ekwipunek › Obciążenie",
      actual:
        "STR 45, STA 34, Atletyka 5: jest 18, powinno być 45/5 + 34/10 + 3 + 3 (Atletyka) + 4 = 22.",
      source:
        "„40 STR: Zwiększa Maksymalne Obciążenie Wojownika o 4 j.” (s. 252)",
      repro: "STR co najmniej 40, Atletyka 3, weź zdolność za 0 PU.",
    },
    {
      title: "Okno wyboru talentu pomija koszt, czas i szansę",
      state: "open",
      kind: "UX, niska",
      where: "okno „Talent · poziom 20”, Rozbicie Czaszki",
      actual:
        "widać tylko opis i 1d12 + 3. Tego, że zdolność zajmuje całą turę, nic nie kosztuje i ma szansę WS + MBB + 5, gracz dowie się po wyborze, z karty zdolności. Dane są we wpisie.",
      source:
        "„Typ: uderzenie. Koszt: brak. Czas rzucania: 1 tura. Szansa: WS + MBB + 5” (s. 260)",
      repro: "wojownik na 20 poziomie, otwórz wybór talentu.",
    },
    {
      title: "Karta Triumfu nie dolicza Krzykacza",
      state: "fixed",
      kind: "błąd, niska",
      where: "`ability:orez:triumf`",
      actual:
        "Karta Triumfu z Krzykaczem mówi „Jego wartość to 3”, a pasek obok pokazuje 4; premia jest dopisana pod spodem.",
      source: "„Zwiększa bazową wartość Triumfu o 1” (s. 260)",
      repro: "build Dalinara, karta Zdolności.",
      fix: "Karta bierze premię z paska. Sprawdzone w aplikacji 2027-01-01 na 5 poziomie, przy 1400 i 400 px: karta i pasek mówią 3. Test liczy też 4 i 25 poziom (2 i 6).",
    },
    {
      title: "Czas Zabójczego Ciosu stoi na dole karty",
      state: "open",
      kind: "wygląd, niska",
      where: "`ability:orez:zabojczy_cios`",
      actual:
        "Zabójczy Cios ma czas 0,5 tury na dole karty zamiast w nagłówku, bo pole nazywa się „Czas”, a nie „Czas rzucania” (tak samo jest w źródle).",
      source: "„Czas: 0,5 tury” (s. 256)",
      repro: "build Dalinara, karta Zdolności.",
      proposal: {
        size: "small",
        text: "W nagłówku karty czytać też pole „Czas”, gdy zdolność nie ma „Czasu rzucania” (`components/abilities/abilitySpellStats.ts`), i wyrzucić je wtedy z dolnych wierszy.",
      },
    },
  ],
  abilities: [
    [
      "Determinacja",
      "rasa",
      "OK",
      "ręcznie",
      "liczbę ładunków po każdym niezdanym teście; licznik kasuje Triumf",
    ],
    [
      "Wzajemna nienawiść, Zemsta",
      "rasa, pochodzenie",
      "OK",
      "ręcznie, w porządku",
      "+5 przeciw Orkom i Nieumarłym",
    ],
    [
      "Silni Duchem",
      "pochodzenie",
      "OK",
      "ręcznie",
      "próg 1/3 Życia, rzut 1d6+2, +1 odporności, raz na godzinę",
    ],
    [
      "Gniew",
      "klasa",
      "OK",
      "częściowo",
      "+1 na turę i za trafienie, zerowanie po walce",
    ],
    [
      "Triumf",
      "klasa",
      "OK",
      "częściowo",
      "jeden okrzyk na turę, odnowa co 30 minut",
    ],
    [
      "Heroiczny cios",
      "klasa",
      "OK, +5 z talentu doliczone",
      "częściowo",
      "nieudany kosztuje pełne 3 Gniewu",
    ],
    [
      "Zawodowiec, Niewolnik, Awanturnik",
      "ścieżka 1",
      "OK",
      "obsłużona",
      "nic",
    ],
    [
      "Specjalizacja: Topory",
      "ścieżka 4",
      "OK",
      "ręcznie, w porządku",
      "01–08 to 200%",
    ],
    [
      "Specjalizacja: Miecze",
      "ścieżka 4",
      "OK",
      "ręcznie",
      "premia do Parady i Uniku nie jest widoczna przy tych wartościach",
    ],
    [
      "Specjalizacja: Tarcze",
      "ścieżka 7",
      "OK",
      "ręcznie",
      "+5 do bloku, +1 Pancerza",
    ],
    [
      "Specjalizacja: Wielkie Ostrze",
      "ścieżka 7",
      "OK",
      "ręcznie",
      "Heroiczny cios dalej pokazuje 1d8 + 1",
    ],
    [
      "Mistrz Areny",
      "ścieżka 16",
      "OK",
      "ręcznie",
      "+6 i +1 Gniewu przy jednym wrogu",
    ],
    [
      "Rozdzierające Uderzenia",
      "ścieżka 22",
      "OK",
      "ręcznie",
      "0–3 ładunki, reset przy pudle",
    ],
    ["Krzykacz", "talent 5", "OK, zwrot PU działa", "obsłużona", "nic"],
    [
      "Bohaterski Wizerunek",
      "talent 5",
      "OK",
      "ręcznie",
      "wszystko, patrz Uwagi",
    ],
    [
      "Straszliwy okrzyk",
      "talent 5",
      "brak kosztu",
      "ręcznie",
      "2 Triumfu, odnowienie osobno na cel",
    ],
    ["Specjalizacja: Oręż, Protekcja", "talent 10", "OK", "obsłużona", "nic"],
    ["Zapas Gniewu", "talent 15", "OK", "ręcznie", "3 Gniewu na start"],
    [
      "Rozbicie Czaszki",
      "talent 20",
      "OK",
      "częściowo",
      "+6 Gniewu, 4 tury odnowienia",
    ],
    [
      "Śmiertelnie Spokojny",
      "talent 25",
      "OK",
      "ręcznie",
      "koszty 0 w tej turze",
    ],
    ["Prawdziwa Szarża", "Oręż I", "OK", "ręcznie", "+1 obrażeń i +1 Gniewu"],
    [
      "Zwycięski Zryw",
      "Oręż I",
      "OK",
      "ręcznie, w porządku",
      "1d4 Życia po pokonaniu wroga",
    ],
    ["Kontratak", "Oręż II", "OK", "ręcznie", "1 Kondycji, -15, bez krytyka"],
    [
      "Stan bitewny",
      "Oręż II",
      "OK",
      "ręcznie",
      "+5 do ataku, uderzeń i reakcji, ale nie do bloku",
    ],
    [
      "Wykorzystanie Słabości",
      "Oręż II",
      "OK",
      "ręcznie, w porządku",
      "+1/20 WS przeciw rannym",
    ],
    ["Podstawy obrony", "Protekcja I", "OK", "bez liczb", "nic"],
    [
      "Płomienna obrona",
      "Protekcja I",
      "OK",
      "ręcznie",
      "+1 Gniewu za blok i Paradę",
    ],
    [
      "Grzmotnięcie tarczą",
      "Protekcja I",
      "OK",
      "częściowo",
      "raz na dwie tury",
    ],
    [
      "Blok tarczą",
      "Protekcja II",
      "OK",
      "ręcznie",
      "+10 do bloku, którego karta nie liczy",
    ],
    [
      "Okrzyki (4)",
      "Krzykacz",
      "OK",
      "częściowo",
      "na kogo i do kiedy działa premia",
    ],
    [
      "Wiara w mięśnie, Kulturystyka",
      "Protekcja I, Furia I",
      "OK",
      "ręcznie",
      "premie z Uwag",
    ],
    [
      "Ulepszony Stan Obronny",
      "Protekcja III",
      "OK, +10 Życia doliczone raz",
      "częściowo",
      "premie w Stanie Obronnym",
    ],
    [
      "Egzekucja, Nagła Śmierć, Mistrz pojedynków",
      "Oręż III",
      "OK",
      "ręcznie",
      "warunek broni dwuręcznej jest w tekście",
    ],
  ],
  stats: [
    [
      1,
      "WS, STR, STA, SPT, CHA",
      "24+2, 22+2+4, 22+2, 18+3, 20+2 = 26, 28, 24, 21, 22",
      "OK",
    ],
    [1, "Życie", "4,8 + 1,2 + 10 = 16", "16"],
    [1, "Gniew (maks.)", "4,2 + 0,42 + 4 = 8", "8"],
    [1, "Kondycja, Triumf", "2 + 4,8 = 6; 4,4 - 2 + 0,1 = 2", "6, 2"],
    [
      1,
      "Parada, Wytrzymałość, Unik",
      "10+13+20 = 43; 10+12+10 = 32; 10+10 = 20",
      "OK",
    ],
    [
      1,
      "Szybkość, Odwaga, Ruch / Szarża / Bieg",
      "4; 20+1+10,5 = 31; 3 / 5 / 8",
      "OK",
    ],
    [1, "PU", "5 dowolnych + 3 podstawowe", "OK"],
    [5, "Triumf z Krzykaczem", "4,4 - 2 + 0,5 + 1 = 3", "3"],
    [7, "Pancerz z tarczą", "1,25 + 1 = 2", "1, patrz Uwagi"],
    [10, "Życie, Gniew, Triumf", "26, 12, 4", "OK"],
    [
      10,
      "PU po zakupach za 11",
      "5 + 9×2 + 2 - 11 = 14; 3 + 9 = 12 podstawowych",
      "OK",
    ],
    [11, "Życie z opcją -1", "4,8 + 13,2 + 10 - 1 = 27", "27"],
    [16, "STR, CHA, Triumf", "35, 24, 5", "OK"],
    [20, "Życie, Gniew", "37, 16", "OK"],
    [25, "Życie, Gniew, Triumf", "43, 18, 6", "OK"],
    [
      25,
      "Po rozwoju: Życie, Kondycja, Parada, Heroiczny cios",
      "STA 34, WS 48, MBB 30: 58; 8+1 = 9; 54; 93",
      "OK",
    ],
    [25, "Odwaga z Wiarą w mięśnie", "67", "55, patrz Uwagi"],
  ],
  decisions: [
    [
      1,
      "1 z 3",
      "Zawodowiec; w wariancie Niewolnik, potem Awanturnik",
      "OK, zmiana wyboru cofa stare premie; kreator bez opisów",
    ],
    [4, "1 z 4", "Topory; Miecze", "OK, same teksty"],
    [
      5,
      "talent, 1 z 4",
      "Krzykacz; Bohaterski Wizerunek, potem Straszliwy okrzyk",
      "Krzykacz OK ze zwrotem 1 PU; dwa pozostałe z uwagami",
    ],
    [7, "1 z 4", "Tarcze; Wielkie Ostrze", "uwaga: Tarcze nie są liczone"],
    [
      10,
      "talent, 1 z 3",
      "Oręż; Protekcja",
      "OK, otwiera Krąg III i daje +5; pozostałe Kręgi III zamknięte",
    ],
    [
      11,
      "2 z 4",
      "+2 WS i -1 Życia, +5 STR; dodatkowy Gniew i +4 CHA",
      "OK, nie da się zapisać bez wskazania cech; podgląd mówi „1 z 4”",
    ],
    [
      15,
      "talent, 1 z 4",
      "Zapas Gniewu; Utrzymanie Pozycji",
      "OK, same teksty",
    ],
    [16, "bez wyboru", "Mistrz Areny, +2 STR, +2 CHA", "OK, przychodzi samo"],
    [
      20,
      "talent, 1 z 4",
      "Heroiczna Szarża; Rozbicie Czaszki",
      "OK, okno bez kosztu i szansy",
    ],
    [22, "1 z 2", "Rozdzierające Uderzenia; Ostrze Gniewu", "OK, same teksty"],
    [25, "talent, 1 z 4", "Śmiertelnie Spokojny; Drugi oddech", "OK"],
  ],
  fight: [
    "Dalinar, 10 poziom, przeciw jednemu orkowi; rzuty umowne, zasoby zmieniane tylko w interfejsie. Szarża z Okrzykiem bitewnym dała 3 Gniewu na Heroiczny cios. Potem Parada z Kontratakiem, tura na Stan bitewny, w trzeciej turze Grzmotnięcie, topór, Okrzyk obronny i Blok tarczą. Przy 7 Życia zadziałali Silni Duchem. W czwartej turze Dalinar padł na -2, więc piątej nie było. Ujemne Zdrowie i próg śmierci -23 są pokazane poprawnie. „Reset” przywrócił pule i wyzerował Gniew.",
    "Cztery tury to około 60 kliknięć ±1. Sam Gniew zmieniał się do sześciu razy na rundę.",
    "Najgorszy moment, tura 3, do zapamiętania naraz: Stan bitewny (+5 do ataku, uderzeń i Parady, ale nie do bloku), Okrzyk obronny (+15 do następnej reakcji, dwie tury), Blok tarczą do początku tury, blok 15 + 5 + 10, odnowienie Grzmotnięcia, wykorzystana reakcja, +1 Gniewu za blok i Paradę, krwawienie orka, +5 przeciw Orkom, +1 przeciw rannym, ładunki Determinacji i to, czy Silni Duchem już zadziałali.",
    "Czy wziąłbym go na sesję tylko z tą aplikacją? Tak, ale z kartką na blok, Determinację i trwające premie.",
  ],
  missing: [
    "**Szansę na blok.** To podstawowa obrona tego buildu i zmienia się co turę. Notatka nie doda jej do reszty.",
    "**Determinację.** Rośnie po każdym niezdanym teście i wydaje się ją całą. Jedyny licznik zabiera miejsce Triumfowi.",
    "**Trwające premie i odnowienia.** Stan, okrzyk, Blok tarczą i Grzmotnięcie kończą się w różnych turach (#86).",
    "**Ładunki Rozdzierających Uderzeń** od 22 poziomu i Juchę w buildzie Furii.",
    "**Efekty na wrogu:** krwawienie, prowokacja, Demoralizujący Okrzyk.",
  ],
  ideas: [
    "**Pasek Gniewu z przyciskami przyczyn.** Zamiast samego ±1: „Tura +1”, „Trafienie +1”, „Blok/Parada +1” (tylko gdy ma Płomienną obronę), „Szarża +2”. Jedno kliknięcie i gracz nie zapomina, skąd się bierze Gniew. To najtańsza rzecz, która przyspieszyłaby grę wojownikiem, bez przycisku „Użyj”.",
    "**Kafelek „Moja obrona”.** Blok, Parada, Unik i Pancerz razem, z przełącznikiem „mam tarczę w ręku”. Gladiator z tarczą patrzy na to w każdej cudzej turze, a teraz musi szukać tego w trzech miejscach.",
    "**Jedna karta „Okrzyki”.** Cztery karty mają ten sam koszt, czas i zasięg. Jedna karta z czterema wierszami i dopiskiem „1 na turę” oszczędza ekran i sama pilnuje limitu.",
    "**Ile Heroicznych ciosów mnie stać.** Przy 9 Gniewu pokazać „×3” na karcie. Wojownik planuje turę wokół tej liczby.",
    "**Progi zamiast opisów.** Rząd „1–8: 200%, 9–13: 150%, do 18: krwawienie” przy toporze. Jeden rzut kością, jedna linijka do sprawdzenia, i od razu czuć, po co była specjalizacja.",
    "**Pasywne zwinięte w walce.** Same nazwy z rozwinięciem. Pełny tekst Krzykacza czy Specjalizacji: Oręż nic już w walce nie wnosi.",
    "**Mniej magii.** Kafelek Umiejętności Magicznych stoi u wojownika nad zdolnościami i do niczego mu nie służy. Można go schować, gdy postać nie ma zdolności opartych na UM.",
    "**Reset jako odpoczynek.** Teraz jednym kliknięciem, bez cofnięcia, odnawia wszystko, także Przeznaczenie, które wraca co sesję. Lepsze byłyby „Koniec walki”, „Sen” i „Nowa sesja”.",
    "**Awans.** Bieżące Życie zostaje na 16, gdy maksimum rośnie do 58. Przy awansie warto dodać różnicę albo o nią zapytać.",
    "**Szanse powyżej 91%.** Karta pokazuje 93% i 98%, a rzut 92–100 zawsze jest porażką (s. 11). Dymek mógłby o tym przypomnieć.",
    "**Co było fajne:** szarża, która od razu płaci za Heroiczny cios, i Parada zamieniająca się w Gniew oraz Kontratak. Ścieżka dobrze opowiada o arenie. Krzykacz to świetny talent: cztery przyciski naraz, bez liczenia PU.",
    "**Co było nudne:** Stan bitewny kosztuje całą pierwszą turę i daje +5, o którym trzeba pamiętać. Poziomy 11 i 16 to głównie liczby. Od 11 poziomu Dalinar z tarczą dostaje mało nowego: Egzekucja i część Kręgu III Oręża wymagają broni dwuręcznej. Edytor mógłby oznaczać „nie działa z twoją bronią”.",
    "**Mistrz Areny.** Rosnąca CHA zmniejsza promień, w którym może być tylko jeden wróg, co jest zaletą, ale czyta się jak kara. Pomogłoby „w promieniu 5 j. może stać tylko jeden wróg”. Podręcznik nie mówi, jak zaokrąglać 8 - 2,4; aplikacja daje 5.",
  ],
  unchecked: [
    "Talentów Specjalizacja: Furia, Tratująca Szarża, Śmiała Szarża, Smoczy ryk, Empatyczny Gniew, Triumfalny Okrzyk, Prawdziwy Berserker i Szarże za szarżami oraz opcji Młoty, Broń Drzewcowa, Bliźniacze Ostrza i Ulubieniec Tłumu nie wybrano. Przeczytano ich teksty w oknach wyboru.",
    "Zdolności z ksiąg, których nie kupiono, sprawdzono w edytorze i w danych, nie jako gotowe karty.",
    "Dwie bronie naraz i build Furii nie były grane. Warto je sprawdzić przy Berserkerze.",
    "Zapis w chmurze, kampania i widok MG: sesja działała bez API.",
    "Przeciąganie pasków zasobów i wpisywanie wartości: w walce klikano tylko ±1.",
    "Telefon: obejrzano tryb walki, Klasę, Informacje i Ekwipunek, a Statystyki i Zdolności sprawdzono tylko pod kątem szerokości strony. Nic nie wychodziło poza ekran, błędów w konsoli nie było.",
    "Rozbieżności bez zakładania issue: przeszukano GitHuba po nazwach, z pasujących są tylko #64, #21 i #86.",
  ],
  remarks: [
    "2027-01-01, po #172, sprawdzono w aplikacji tylko wpisy z `known` na postaci wczytanej z testu: Determinacja ma pasek, Stan bitewny podnosi reakcje, blok i trafienie, a Okrzyk obronny pokazuje „Trwa 3”, ale nie zmienia reakcji. Reszta raportu opisuje stan z `date`.",
    "Teksty, koszty, zasięgi, obrażenia i szanse trzech ksiąg wojownika porównano ze źródłem. „OK” znaczy, że karta się zgadza. Brak przycisku użycia, licznika odnowień i przełącznika stanów to znana luka (#86), więc nie ma jej w Uwagach.",
    "Dalinar, cechy ze zdolności rasy, pochodzenia, klasy i ścieżki. Życie: 1/5 STA + poziom×STA/20 + 10. Gniew: 1/5 SPT + poziom×SPT/50 + 4.",
    "Po każdym wyborze przeładowano stronę; wybór i liczby zostawały. Żadna premia nie przyszła przed swoim poziomem. Obniżenie poziomu do 3 i powrót na 25 zachowuje wybory.",
    "Zakupy: obcych ksiąg nie ma na liście, Kręgu III bez talentu nie da się kupić, niespełnione wymaganie daje „Kup mimo to”, a brak PU ostrzega („Za mało wolnych PU”) i pozwala zejść na -1, co karta pokazuje na czerwono.",
  ],
};

/**
 * Why: centralize reusable gameplay tooltip copy.
 * Use in: stat and skill UI that needs consistent explanatory text.
 * Keep out: gameplay calculations and component logic.
 */
export const GAME_TOOLTIPS = {
  // Ogólne tooltipy (poza skillami i cechami).
  gniew:
    "Gniew zaczyna się od 0. Rośnie o 1 po każdym udanym ataku oraz o 1 na początku każdej tury w walce.",
  zycie:
    "Określa ilość obrażeń, jakie postać może przyjąć. Spadek do 0 powoduje utratę przytomności. Spadek do –(10+1/2 maksymalnego Życia), zwanego Progiem Śmierci, powoduje śmierć bohatera gracza. Życie regeneruje się naturalnie w tempie 1 punktu na 8 godzin.",
  energia:
    "Zasoby wewnętrznej siły postaci. Wykorzystywana do rzucania większości Zdolności. Na początku każdej tury regenerujesz 1 punkt Energii.",
  pancerz:
    "Ochrona, jaka jest zapewniana postaci. Może być wynikiem zdolności lub zbroi, którą przyodziewa bohater. Zmniejsza obrażenia od większości obrażeń (poza przebijającymi i prawdziwymi).",
  um: "Jest to biegłość, z jaką bohater posługuje się szeroko rozumianą magią. Składa się z wartości bazowej, która wynika z cech postaci (Bazowe Umiejętności Magiczne - BUM), jak również ze Sztuki Magicznej (która odzwierciedla szkolenie, jakie odbyła postać).",
  puOgolne: "Pula ogólna (5 + 2 na każdy awans, +2 bonus na 10 poziomie).",
  puPodstawowe:
    "Pula podstawowa (1 na awans, tylko umiejętności podstawowe) + bonus klasowy na start.",
  wspolczynnikDoswiadczenia:
    "Odzwierciedla łatwość przyswajania nowej wiedzy przez postać. Wartość otrzymanego na koniec sesji doświadczenia mnożymy przez współczynnik doświadczenia.",
  odpornosc:
    "Odporność jednostki przeciwko obrażeniom magicznym. Chroni przed obrażeniami „Przebijającymi”, ale nie przed „Prawdziwymi”.",
  szybkosc:
    "Inicjatywa Bohatera. Na początku walki rzut 1d20 + Szybkość (1/5 AGY) decyduje o kolejności akcji postaci. Przy remisie gracze wybierają, kto działa pierwszy; jeśli remis dotyczy postaci gracza i NPC, postać gracza działa pierwsza.",
  ruchSzarzaBieg:
    "Odległości, jakie Bohater jest w stanie pokonać przez wykonanie danej akcji.",
  ruch: "Akcja „Ruch” zajmuje 0,5 tury. W jej wyniku postać przemieszcza się o 1+1/10 AGY j. Jako akcja typu „Ruch”, może być wykonana więcej niż raz na turę.",
  szarza:
    "Akcja „Szarża” zajmuje 1 turę. Pozwala przemieścić się do wroga (3+1/10 AGY j.) w zasięg zwarcia, po czym wyprowadzić w niego atak podstawowy (+10 do szansy). Obrażenia zadane przy użyciu „Szarży” są zwiększone o 1/20 AGY. W trakcie szarży postać musi poruszyć się o co najmniej 1 j. i zużywa 1 Kondycji.",
  bieg: "Akcja „Bieg” zajmuje 1 turę. W jej wyniku postać przemieszcza się o 4+1/5 AGY j. Zużywa 1 Kondycji.",
  zasiegStrzalu:
    "Promień, w jakim Bohater może zadawać obrażenia swoją bronią zasięgową (łukiem, kuszą, strzelbą czy różdżką).",
  zasiegRzutu:
    "Promień, w jakim Bohater może zadawać obrażenia swoją bronią miotaną.",
  kondycja:
    "Odporność Bohatera na zmęczenie. Akcje Szarża, Bieg oraz niektóre zdolności wymagają zużycia Kondycji. Regenerujesz 1 punkt Kondycji za minutę odpoczynku.",
  obciazenie:
    "Waga wyposażenia, jaka nie przeszkadza Bohaterowi w funkcjonowaniu. Pancerz obecnie noszony przez postać nie wlicza się do Obciążenia. Każda nadliczbowa jednostka zmniejsza szansę na sukces wszystkich akcji o 5.",
  odwaga:
    "Odporność Bohatera na straszne widoki i sytuacje. Rzut na Odwagę wykonuje się, gdy zostaniesz objęty celem zdolności ze słowem kluczowym „Strach”.",
  odwagaRownanie: "Wyliczane automatycznie: 20 + poziom + 1/2 SPT",

  // Opisy umiejętności (SKILL_REFERENCES).
  "skill:spostrzegawczosc":
    "Wykrywanie zagrożeń, pułapek i ukrytych szczegółów otoczenia.",
  "skill:wyczucie_aury":
    "Pozwala wyczuwać źródła energii magicznej i aurę potężnych istot.",
  "skill:parada": "Reakcyjna obrona w zwarciu przeciw atakom i szarżom.",
  "skill:unik":
    "Reakcyjne unikanie ataków wymagających przemieszczenia na sąsiednie pole.",
  "skill:koncentracja":
    "Odporność umysłu i utrzymanie rzucania zdolności pod presją.",
  "skill:wytrzymalosc":
    "Przeciwstawianie się efektom fizycznym działającym na ciało.",
  "skill:ukrycie": "Skryte poruszanie i znikanie z pola widzenia przeciwników.",
  "skill:sztuki_walki":
    "Chwyty i techniki walki wręcz wykonywane bez użycia broni.",
  "skill:akrobatyka":
    "Koordynacja i zwinność: akrobacje, balans, przeciskanie przez ciasne przejścia.",
  "skill:atletyka":
    "Sprawność fizyczna: dźwiganie, skoki, wspinaczka i wysiłek.",
  "skill:blefowanie":
    "Wprowadzanie innych w błąd i kontrolowanie odbioru własnych działań.",
  "skill:jezdziectwo":
    "Prowadzenie i dosiadanie wierzchowców, także podczas walki.",
  "skill:kuglarstwo":
    "Precyzja dłoni: kradzież kieszonkowa, ukryte ruchy, sztuczki manualne.",
  "skill:majsterkowanie":
    "Naprawa i budowa urządzeń oraz obsługa prostych mechanizmów.",
  "skill:mistycyzm":
    "Wiedza o magii i religii, identyfikacja właściwości magicznych przedmiotów.",
  "skill:odgrywanie_wystepy":
    "Sztuka występu i ekspresji: muzyka, aktorstwo i praca z publicznością.",
  "skill:otwieranie_zamkow":
    "Pokonywanie zamków i zabezpieczeń bez użycia klucza.",
  "skill:pierwsza_pomoc_medycyna":
    "Opatrywanie ran, leczenie oraz wiedza medyczna o chorobach i lekarstwach.",
  "skill:plywanie":
    "Poruszanie się w wodzie i przeciwdziałanie zagrożeniom podczas pływania.",
  "skill:rekodzielnictwo":
    "Tworzenie i naprawa przedmiotów użytkowych oraz prace rzemieślnicze.",
  "skill:przekonywanie_dyplomacja":
    "Negocjacje, mediacje i wpływanie na decyzje rozmówców argumentacją lub charyzmą.",
  "skill:przeszukiwanie":
    "Wyszukiwanie śladów, ukrytych obiektów i cennych zasobów w otoczeniu.",
  "skill:sztuka_przetrwania":
    "Przetrwanie w terenie: orientacja, pozyskiwanie zasobów i radzenie sobie w naturze.",
  "skill:targowanie": "Negocjowanie cen, warunków handlu i opłacalnych umów.",
  "skill:wiedza_o_swiecie":
    "Znajomość historii, geografii i realiów świata przydatna w eksploracji i interakcjach.",
  "skill:zastraszanie_przesluchiwanie":
    "Wywieranie presji psychicznej i wymuszanie informacji lub posłuszeństwa.",
  "skill:zbieranie_informacji":
    "Pozyskiwanie użytecznych informacji z rozmów, kontaktów i obserwacji.",
  "skill:zegluga_nawigacja":
    "Prowadzenie jednostek pływających i wyznaczanie kursu na akwenach.",
  "skill:mistrzostwo_broni_bialej":
    "Premia do działań opartych o walkę wręcz i broń białą.",
  "skill:mistrzostwo_broni_strzeleckiej":
    "Premia do działań opartych o broń strzelecką i dystansową.",
  "skill:sztuka_magiczna":
    "Premia do umiejętności magicznych i skuteczniejszego władania magią.",

  trafienieKrytyczne:
    "Szansa na trafienie krytyczne.\n\nRównanie: 10 + 1/5 PER",
  obrazeniaKrytyczne:
    "Trafienie krytyczne zadaje 150% normalnych obrażeń (x1,5).",
  karaZaStrzalWZwarciu:
    "Wszystkie akcje typu „Strzał” posiadają karę o wartości -20 na sukces za oddanie strzału w zwarciu.",
  modyfikatorTrafieniaZaRozmiarCelu:
    "Modyfikator trafienia zależnie od rozmiaru celu: bardzo mały -10, mały -5, średni 0, duży +5, bardzo duży +10.",
  celowanie:
    "Celowanie zajmuje 0,5 tury i zwiększa szansę na trafienie „Strzału podstawowego” o 10.",
  skupienie:
    "Skupienie zajmuje 1 turę i zwiększa szansę na sukces użycia kolejnej zdolności o 10.",
  akcjaDefensywa:
    "Akcja defensywna zajmuje 1 turę i zwiększa liczbę akcji „Reakcji” do początku kolejnej tury o 1.",
  blok: "Blok ignoruje wszystkie premie i kary do Reakcji. Nieudany Blok nie jest traktowany jako nieudany test dla efektów wyzwalanych niezdaniem testu.",
  atakOkazji:
    "Domyślną akcją Ataku Okazji jest podstawowy atak wręcz. Podstawowy strzał jest dozwolony wyłącznie wtedy, gdy wyraźnie zapewnia go odpowiedni atut.",
  rozbrojenie:
    "Rozbrojenie zajmuje 1 turę. Wykonujesz test przeciwstawny na WS + MBB z celem akcji w zwarciu. Jeśli osiągniesz więcej stopni sukcesu, wytrącasz broń z ręki przeciwnika. Jej podniesienie zajmuje 0,5 tury.",
  uzyciePrzedmiotu:
    "Użycie przedmiotu to akcja typu „Inne”. Dotyczy np. dźwigni, mikstur czy artefaktów. Najczęściej zajmuje 0,5 tury.",
  dobranieZmianaBroni:
    "Dobranie / Zmiana broni zajmuje 0,5 tury. Dobierasz uzbrojenie do rąk z ekwipunku lub z pola obok siebie. Dotychczasową broń możesz schować lub upuścić.",
  punktyPrzeznaczenia:
    "Los się do Ciebie nie uśmiechnął? Punkty przeznaczenia mogą to odmienić! Możesz zużyć punkt przeznaczenia, by przerzucić wynik dowolnego rzutu kostką. Punkty Przeznaczenia odnawiają się co sesję.",
  punktyPrzygotowania:
    "Określają zdolność Bohatera do organizacji swojego czasu na dodatkowe czynności. Niektóre zdolności wymagają zużycia Punktów Przygotowania. Punkty przygotowania regenerują się o świcie każdego dnia.\n\nRównanie: 1 + 1/20 CHA",
  punktyPrzygotowaniaAlchemia:
    "Dodatkowa pula Punktów Przygotowania używana wyłącznie na alchemię (m.in. Herbalizm), wynikająca z decyzji ścieżki Truciciela.\n\nRównanie: 1 + 1/20 INT\nPrzygotowany Truciciel: x2",
  pospolitosc:
    "Pospolitość to próg testu pomyślności poszukiwań. Wynik równy lub niższy od pospolitości daje możliwość znalezienia rośliny. Stopnie sukcesu określają liczbę znalezionych sztuk.",
  stanSkladnika:
    "Ilość składnika w Twoim ekwipunku. To pole wpływa na możliwość warzenia mikstur.",
  herbalizmWydanePunktyPrzygotowania:
    "Wpisz łączną liczbę Punktów Przygotowania wydanych na poszukiwania Herbalizmu. Każde użycie Herbalizmu kosztuje 1 Punkt Przygotowania i trwa 1 godzinę. Ten licznik służy do odblokowywania zadań Zielarza (10/20/40/80).",
  szalenstwo:
    "Podczas swoich podróży, psychika Bohatera może zostać zraniona równie mocno, co jego ciało. Śmierć przyjaciela? Utrata członów drużyny? Niewytłumaczalne zdarzenia? Spotkania z istotami, których moc przekracza wyobrażenia Bohatera? Wiele mroku kryje się w świecie. Postać może w takich sytuacjach musieć wykonać test na Szaleństwo, według tabeli.",

  // Opisy cech.
  ws: "Walka wręcz (WS) odzwierciedla umiejętności postaci w walce bronią białą, jak i bez broni.",
  bs: "Strzelectwo (BS) określa sprawność postaci w posługiwaniu się broniami zasięgowymi, takimi jak: łuk, kusza czy strzelba. Odzwierciedla też celność rzutów istoty.",
  str: "Siła (STR) pozwala postaci na fizyczną manipulację innymi obiektami. Siła zwiększa obrażenia zadawane przez ataki w walce wręcz. Ponadto określa ilość ekwipunku, który postać będzie w stanie unieść.",
  agy: "Zręczność (AGY) jest tym, co pozwala na wykonywanie zwinnych ruchów, unikanie niebezpieczeństw kryjących się w straszliwym świecie, a także na zwinną manipulację przedmiotami. Zręczność zwiększa szybkość postaci w walce, pozwala jej pokonywać większe odległości, a także daje szansę uniknięcia niebezpieczeństw.",
  sta: "Żywotność (STA) determinuje ogólne zdrowie postaci. Determinuje jej wytrzymałość i odporność na niebezpieczeństwa. Każda żywa istota ma przynajmniej 1 Żywotności. Żywotność zwiększa maksymalną pulę zdrowia postaci.",
  int: "Inteligencja (INT) określa zdolność jednostki do myślenia, uczenia się i rozumienia otaczającego ją świata. Osoba inteligenta uczy się o wiele szybciej, przez co zdobywa podczas podróży więcej doświadczenia. Zwiększa ona również szansę na pojęcie tajemnic świata nadprzyrodzonego, dlatego jest ceniona przez wszystkich użytkowników magii.",
  spt: "Duch (SPT) określa zasoby Energii danej osoby. Pozwala na skupienie w najtrudniejszych nawet warunkach, a także na przetrwanie nieszczęść. Duch zwiększa maksymalną ilość Energii, które mogą być wykorzystywane do wykonywania specjalnych umiejętności, a także rzucania zaklęć. Jest niezwykle ceniony przez uzdrowicieli i kapłanów, gdyż świadczy o bliskości osoby z mocami wyższymi.",
  per: "Percepcja (PER) to zdolność do postrzegania świata fizycznego. Percepcja daje szansę na dostrzeżenie zbliżającego się zagrożenia i znalezienie ukrytych przedmiotów. Pozwala również na znalezienie słabszych punktów przeciwnika i zadanie mu dokładnych, morderczych ciosów.",
  cha: "Charyzma (CHA) to umiejętność do interakcji z innymi istotami, zarówno z pojedynczymi istotami, jak i całością społeczeństwa. Osoby charyzmatyczne mogą podporządkowywać innych do swojej woli.",
} as const;

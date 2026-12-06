/**
 * Frozen v1 data for the save migrator only. Never regenerate; never import
 * from sheet code.
 * v1 catalog abilities by v1 id.
 */

export interface V1CatalogAbility {
  name: string;
  description: string;
  isPassive: boolean;
  puCost: number;
}

export const V1_CATALOG_ABILITIES: Readonly<Record<string, V1CatalogAbility>> =
  {
    "origin:aqir:bonusy_dodatkowe:pajeczyna_smierci": {
      name: "Pajęczyna Śmierci",
      description:
        "będąc w odległości 2 j., możesz owinąć cel w lepki kokon. Otrzymuje on 1d6+2 prawdziwych obrażeń i zostaje Spętany na 1 turę. Otrzymanie obrażeń przez cel przerwie Spętanie. Po skończeniu efektu Spętania, cel zostaje spowolniony (1,3). Można użyć raz na godzinę.",
      isPassive: true,
      puCost: 0,
    },
    "origin:aqir:mantydzi:metamorfoza": {
      name: "Metamorfoza",
      description:
        "na poziomie 8-mym możesz wybrać jedną metamorfozę z tabeli. Możesz wybrać dodatkową metamorfozę na poziomach 16-tym i 24-tym.",
      isPassive: true,
      puCost: 0,
    },
    "origin:arakkoa:przeklety_arakkoa:zycie_w_cieniach": {
      name: "Życie w cieniach",
      description:
        "Arakkoa rozpoczynają grę z umiejętnością „Ukrycie (2)”. Po wyjściu z Ukrycia, Arakkoa zyskuje 1 dodatkową akcję reakcji do początku swojej kolejnej tury.",
      isPassive: true,
      puCost: 0,
    },
    "origin:arakkoa:wysocy_arakkoa:dzieci_niebios": {
      name: "Dzieci Niebios",
      description:
        "Arakkoa ma zdolność lotu. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji (m.in. bitewnych).",
      isPassive: true,
      puCost: 0,
    },
    "origin:draenei:armia_swiatlosci:gniew_naaru_aktywna": {
      name: "Gniew Naaru (aktywna)",
      description:
        "zadajesz celowi w zasięgu 10 j. 1d6+2 punktów natychmiastowych obrażeń przebijających. Można użyć trzy razy na dzień – darmowa, pewna akcja „Inne”. Można użyć maksymalnie raz na dwie tury.",
      isPassive: false,
      puCost: 0,
    },
    "origin:draenei:draenei_z_exodaru:dar_naaru_aktywna": {
      name: "Dar Naaru (aktywna)",
      description:
        "przywraca celowi w zasięgu 10 j. 1d6+2 Życia. Można użyć trzy razy na dzień, jako darmowej, pewnej akcji „Inne”. Można użyć raz na dwie tury.",
      isPassive: false,
      puCost: 0,
    },
    "origin:draenei:zlamani:sciezka_przez_cienie_aktywna": {
      name: "Ścieżka przez Cienie (aktywna)",
      description:
        "Złamany ma możliwość wejścia w magiczne Ukrycie. Ukrycie utrzymuje się 10 minut. Można użyć trzy razy dziennie, nie częściej niż raz na godzinę.\n\nCzas rzucania: darmowe\nKoszt: 2 Energii\nSzansa: „Ukrycie” + 20",
      isPassive: false,
      puCost: 0,
    },
    "origin:gnomy:gnomy_gnomereganu:blyskotliwosc": {
      name: "Błyskotliwość",
      description:
        "zwiększa Współczynnik Doświadczenia o 10%. Gnom rozpoczyna z dodatkowym Punktem Umiejętności.",
      isPassive: true,
      puCost: 0,
    },
    "origin:gnomy:gnomy_gnomereganu:spelniony_geniusz": {
      name: "Spełniony Geniusz",
      description:
        "po osiągnięciu poziomu 20-tego, Gnom otrzymuje 1 dodatkowy PU, a jego Inteligencja (INT) i Charyzma (CHA) rosną o 2.",
      isPassive: true,
      puCost: 0,
    },
    "origin:gnomy:gnomy_mechagonu:analiza_bitewna": {
      name: "Analiza Bitewna",
      description:
        "jako darmową akcję możesz rozpocząć skanowanie wybranego celu. Możesz skanować na raz tylko jeden cel. Przez cały ten czas musisz widzieć cel. Po upływie 5 tur (30 sekund) szansa na sukces wszystkich akcji ofensywnych wymierzonych w ten cel wzrasta o 5, a zadawane mu obrażenia rosną o 1. Możesz wtedy zacząć skanować kolejny cel. Analiza celu utrzymuje się 10 minut. Możesz mieć zeskanowane na raz do 3 istot. Jeśli zeskanowany cel wejdzie w Ukrycie, nadal możesz go atakować, jednak z karą -20 na sukces. Dodatkowo, wszelkie testy na „Spostrzegawczość” lub „Przeszukiwanie” wobec zeskanowanego celu mają szanse na sukcez zwiększoną o 15.",
      isPassive: true,
      puCost: 0,
    },
    "origin:jinyu:jinyu_z_pearlfin:nemezis_z_glebin": {
      name: "Nemezis z głębin",
      description:
        "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Nagom.",
      isPassive: true,
      puCost: 0,
    },
    "origin:jinyu:jinyu_z_pearlfin:taniec_ostrzy": {
      name: "Taniec ostrzy",
      description:
        "jeśli w swojej turze przemieściłeś się o co najmniej 4 j., oraz wykonałeś akcję ofensywną, zyskujesz 1 ładunek Zwinności. Możesz posiadać maksymalnie 5 ładunków. Na początku tury, możesz jako darmowa akcja wykorzystać 2 Zwinności by podnieść pierwsze zadawane obrażenia w obecnej turze o 1+1/10 poziomu lub zwiększyć zasięg ruchów o +1/+1/+2 w tej turze.",
      isPassive: true,
      puCost: 0,
    },
    "origin:jinyu:jinyu_z_pearlfin:walczacy_o_przetrwanie": {
      name: "Walczący o przetrwanie",
      description:
        "Jeśli Życie Ankoana spadnie poniżej 1/3 maksymalnej wartości, otrzymuje dodatkową reakcję na turę.",
      isPassive: true,
      puCost: 0,
    },
    "origin:jinyu:origin_1:harmonia_wod": {
      name: "Harmonia Wód",
      description:
        "otrzymuje „Koncentracja (1)”. Po zdaniu testu na Koncentrację, generujesz 1d4-1 Energii / Gniewu i redukujesz Szaleństwo o 1.",
      isPassive: true,
      puCost: 0,
    },
    "origin:jinyu:origin_1:jak_ryba_w_wodzie": {
      name: "Jak ryba w wodzie",
      description:
        "Jinyu rozpoczyna grę z umiejętnością podstawową „Pływanie (3)”. Zwiększa zasięg ruchu w wodzie o +1/+1/+3. Jinyu może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
      isPassive: true,
      puCost: 0,
    },
    "origin:jinyu:origin_1:magia_zrodel": {
      name: "Magia Źródeł",
      description:
        "po skutecznym wykonaniu zdolności w turze, na jej koniec możesz jednokrotnie przywrócić 1 punkt Życia sobie, lub wybranemu sojusznikowi w zasięgu 5 j.",
      isPassive: true,
      puCost: 0,
    },
    "origin:jinyu:origin_1:strumien_swiadomosci": {
      name: "Strumień Świadomości",
      description:
        "Jinyu może zapytać duchy wody o odpowiedź na jasno określone przez siebie pytanie. Pytanie nie powinno tyczyć się wyników określonych akcji, a informacji statycznych (lokacja, tożsamość itp.). Odpowiedź najczęściej pojawi się w formie wizji, nie zawsze łatwej do interpretacji. Nie musi ona zawierać dokładnej odpowiedzi na zadane pytanie. Przeprowadzenie rytuału zajmuje 30 minut i musi odbywać się pod wodą. Możesz przeprowadzić 1 rytuał dziennie.",
      isPassive: true,
      puCost: 0,
    },
    "origin:krasnoludy:klan_czarnorytnych:ognista_krew": {
      name: "Ognista Krew",
      description:
        "zyskujesz możliwość oczyszczenia jednego z negatywnych efektów magicznych, którym jesteś objęty. Jeśli Ci się to uda, regenerujesz 3 punkty Życia. Jest to pewna akcja darmowa „Inne” o koszcie 3 punktów Energii / Gniewu. Można użyć raz na turę.",
      isPassive: true,
      puCost: 0,
    },
    "origin:krasnoludy:klan_dzikiego_mlota:tatuaze_burzy": {
      name: "Tatuaże Burzy",
      description:
        "kiedy posiadasz mniej niż 1/3 swojego maksymalnego Życia, twoja szansa na trafienie krytyczne rośnie o 4%, a zasięg ruchu o +1/+1/+2.",
      isPassive: true,
      puCost: 0,
    },
    "origin:krasnoludy:klan_miedziobrodych:forma_z_kamienia_aktywna": {
      name: "Forma z kamienia (aktywna)",
      description:
        "zwiększa Pancerz krasnoluda o 5. Działa do początku następnej tury krasnoluda. Aktywacja „Formy z kamienia” usuwa z krasnoluda 1 negatywny (wybrany) efekt. Można użyć raz na godzinę, jako darmowej akcji „Inne”.",
      isPassive: false,
      puCost: 0,
    },
    "origin:krolestwo_gilneas:ludzie_z_gilneas:determinacja": {
      name: "Determinacja",
      description:
        "jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” (maksymalnie 7 ładunków). Postać może zużyć (jako darmową akcję) wszystkie zebrane przez siebie ładunki, gdy ma nie zdać wybranego testu, by obniżyć wyrzucony wynik o 2 x liczba ładunków. Obniżenie wartości rzutu nie może wywołać krytycznego sukcesu.",
      isPassive: true,
      puCost: 0,
    },
    "origin:krolestwo_gilneas:worgeni:forma_wilka": {
      name: "Forma Wilka",
      description:
        "przeklęty człowiek może zmieniać swoją formę w Worgena. W tej postaci zasięg jego Szarży i Biegu jest zwiększony o 1, a jego szansa na trafienie krytyczne rośnie o 3%. Jeśli jego ręce są wolne, mogą liczyć się jako naturalne bronie jednoręczne (zwarcie), które zadają 1d6+1/20 AGY obrażeń przy trafieniu. Transformacja jest darmową, pewną akcją. Powrót do formy Człowieka zajmuje 0,5 tury i jest pewną akcją typu „Inne”.",
      isPassive: true,
      puCost: 0,
    },
    "origin:krolestwo_gilneas:worgeni:klatwa_wilka": {
      name: "Klątwa Wilka",
      description:
        "tej istoty nie można wskrzesić jako nieumarłego. Zwiększa szansę na sukces akcji ofensywnych przeciwko Nieumarłym o 5.",
      isPassive: true,
      puCost: 0,
    },
    "origin:ludzie:krolestwo_kul_tiras:walka_w_sztormach": {
      name: "Walka w Sztormach",
      description:
        "na początku tury masz 25% szansy na zignorowanie wybranego efektu spowolnienia, spętania, wyciszenia i ogłuszenia jakim jesteś objęty.",
      isPassive: true,
      puCost: 0,
    },
    "origin:ludzie:krolestwo_stormwind:za_przymierze_aktywna": {
      name: "Za Przymierze! (aktywna)",
      description:
        "zwiększasz szansę na sukces kolejnej akcji swojej i sojuszników w ich najbliższej turze o 10 oraz wartość pierwszych zadanych przez nich i siebie obrażeń o 2. Można użyć raz na godzinę, jako akcji darmowej „Inne”.",
      isPassive: false,
      puCost: 0,
    },
    "origin:ludzie:upadle_krolestwa:silni_duchem": {
      name: "Silni Duchem",
      description:
        "kiedy twoje Życie spadnie poniżej 1/3 wartości maksymalnej, otrzymujesz 1d6+2 Energii / Gniewu, oraz +1 Odporności na Magię do końca walki. Może się aktywować raz na godzinę.",
      isPassive: true,
      puCost: 0,
    },
    "origin:ludzie:upadle_krolestwa:zemsta": {
      name: "Zemsta",
      description:
        "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych przeciwko Nieumarłym.",
      isPassive: true,
      puCost: 0,
    },
    "origin:nagi:origin_1:blask_azshary": {
      name: "Blask Azshary",
      description:
        "Charyzma postaci rośnie o 1+1/10 INT. Raz na minutę możesz przywrócić celowi w zasięgu do 5+1/10 INT j. Energię o wartości 1d4+1/20 CHA (akcja pewna typu „Inne” o czasie rzucania 0,5 tury).",
      isPassive: true,
      puCost: 0,
    },
    "origin:nagi:origin_1:czarodziela": {
      name: "Czarodzieła",
      description:
        "istota otrzymuje dostęp do Czarodzieła. Na początku walki wybierz jedno z nich, a aktywuje się w jej trakcie.",
      isPassive: true,
      puCost: 0,
    },
    "origin:nagi:origin_1:magia_w_zylach": {
      name: "Magia w Żyłach",
      description:
        "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz (z roli), zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
      isPassive: true,
      puCost: 0,
    },
    "origin:nagi:origin_1:postrach_wod": {
      name: "Postrach Wód",
      description:
        "Naga rozpoczyna grę z umiejętnością podstawową „Pływanie (4)”. Zwiększa zasięg ruchu w wodzie o +0/+1/+2. Postać może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
      isPassive: true,
      puCost: 0,
    },
    "origin:nagi:origin_1:wezowe_cialo": {
      name: "Wężowe ciało",
      description:
        "istota nie posiada nóg. Zyskuje efekty z suplementu istoty pełzającej.",
      isPassive: true,
      puCost: 0,
    },
    "origin:nagi:syrena:sila_nazjatar": {
      name: "Siła Nazjatar",
      description:
        "wraz z biegiem lat Myrmidoni stają się potężniejsi. Na poziomach 5, 10, 15, 20 i 25 zyskują +1 STR i +1 STA, jak również rosną o 0,25 m długości. Na poziomie 10-tym wybierz jeden z poniższych efektów: o Czempion – zapewnia +2% szansy na trafienie krytyczne, kiedy postać posługuje się bronią dwuręczną do walki w zwarciu. Trafienie krytyczne zapewnia 1 bonusu do obrażeń kolejnemu atakowi podstawowemu; o Zwiadowca – zapewnia 2 PU na umiejętności podstawowe. Każdy poziom „Sztuki Przetrwania” zapewnia +1 BS, i +1 PER; o Naga Anomalia – postać zyskuje 1 wybraną Mutację, jak również +2 do wybranej Cechy. Na poziomie 20-tym istota staje się duża.",
      isPassive: true,
      puCost: 0,
    },
    "origin:nagi:syrena:wezowe_cialo": {
      name: "Wężowe ciało",
      description:
        "istota nie posiada nóg. Zyskuje efekty z suplementu istoty pełzającej.",
      isPassive: true,
      puCost: 0,
    },
    "origin:nieumarli:bonusy_dodatkowe:nieczysta_regeneracja": {
      name: "Nieczysta Regeneracja",
      description:
        "kiedy wartość Życia istoty spadnie poniżej 1/3 maksymalnej wartości, na początku czterech kolejnych tur przywróci sobie 1d4 punktów Życia. Może się aktywować raz na godzinę.",
      isPassive: true,
      puCost: 0,
    },
    "origin:nieumarli:origin_1:krzyk_banshee": {
      name: "Krzyk Banshee",
      description:
        "wydajesz przeraźliwy krzyk. Wszyscy wrogowie w promieniu 10 j. otrzymają 1d4 prawdziwych obrażeń, a ich szansa na sukces kolejnej akcji spadnie o 15. Można wykonać raz na godzinę, jako darmową, pewną akcję (typ: Inne).",
      isPassive: true,
      puCost: 0,
    },
    "origin:nieumarli:san_layn:determinacja": {
      name: "Determinacja",
      description:
        "jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” (maksymalnie 7 ładunków). Postać może zużyć (jako darmową akcję) wszystkie zebrane przez siebie ładunki, gdy ma nie zdać wybranego testu, by obniżyć wyrzucony wynik o 2 x liczba ładunków. Obniżenie wartości rzutu nie może wywołać krytycznego sukcesu.",
      isPassive: true,
      puCost: 0,
    },
    "origin:nocne_elfy:kaldorei:nocne_istoty": {
      name: "Nocne Istoty",
      description:
        "po zachodzie Słońca, szansa na sukces akcji „Unik”, „Parada” i „Ukrycie” rośnie o 5.",
      isPassive: true,
      puCost: 0,
    },
    "origin:nocne_elfy:kaldorei:nocni_lowcy": {
      name: "Nocni łowcy",
      description:
        "zwiększa szansę na trafienie krytyczne Nocnego Elfa o 2% (4% podczas starć odbywających się po zachodzie Słońca).",
      isPassive: true,
      puCost: 0,
    },
    "origin:nocne_elfy:wysoko_urodzeni:magia_w_zylach": {
      name: "Magia w Żyłach",
      description:
        "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz (z roli), zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
      isPassive: true,
      puCost: 0,
    },
    "origin:nocne_elfy:wysoko_urodzeni:sztuczki": {
      name: "Sztuczki",
      description:
        "otrzymujesz dostęp do Księgi Magii Uniwersalnej Maga i otrzymujesz 2 PU do wydania na zdolności z tejże księgi. Jeśli posiadałeś już do niej dostęp, zamiast tego zyskujesz 3 PU do wydania na zdolności z tejże księgi. Otrzymujesz dodatkowe 1 PU na poziomie 5, 10, 15, 20 i 25.",
      isPassive: true,
      puCost: 0,
    },
    "origin:ogry:mok_nathal:szal_bitewny": {
      name: "Szał bitewny",
      description:
        "otrzymanie obrażeń zwiększa szansę na trafienie krytyczne do końca twojej najbliższej tury o 5% (może się kumulować do 3 ładunków).",
      isPassive: true,
      puCost: 0,
    },
    "origin:ogry:ogry_wojownicy:chodzace_miesnie": {
      name: "Chodzące Mięśnie",
      description:
        "co piąty poziom otrzymujesz 2 punkty Siły (STR) (poziomy: 5, 10, 15, 20, 25).",
      isPassive: true,
      puCost: 0,
    },
    "origin:ogry:ogry_wojownicy:potezne_grzmotniecie": {
      name: "Potężne Grzmotnięcie",
      description:
        "raz na 4 tury masz możliwość wzmocnić swój kolejny atak podstawowy w tej turze. Jeśli trafi cel, zada mu dodatkowo 1d4 obrażeń i odrzuci cel o 1d4 j. do tyłu (o ile jest duży lub mniejszy). Jest to darmowa, pewna akcja „Inne”.",
      isPassive: true,
      puCost: 0,
    },
    "origin:ogry:ogrzy_magowie:glowa_do_magii": {
      name: "Głowa do Magii",
      description:
        "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz (z roli), zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
      isPassive: true,
      puCost: 0,
    },
    "origin:orkowie:bonusy_dodatkowe:buzujaca_krew": {
      name: "Buzująca Krew",
      description:
        "kiedy otrzymujesz obrażenia, generujesz 1 punkt Energii / Gniewu. Może zadziałać maksymalnie raz na turę.",
      isPassive: true,
      puCost: 0,
    },
    "origin:orkowie:orkowie_hordy:lok_tar_ogar": {
      name: "Lok’tar Ogar!",
      description:
        "zwiększasz szansę na sukces kolejnej akcji swojej i sojuszników o 10. Do końca swoich kolejnych tur otrzymujecie odporność na efekty kontroli tłumu. Jest to darmowa, pewna akcja „Inne”. Można użyć raz na godzinę. Można użyć jako reakcji.",
      isPassive: true,
      puCost: 0,
    },
    "origin:orkowie:orkowie_mag_har:ochrona_przodkow": {
      name: "Ochrona Przodków",
      description:
        "prosisz przodków o pomoc. Generujesz 1d6+2 punktów Energii / Gniewu i zwiększasz swoją Odporność na Magię o 5 do początku swojej kolejnej tury. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne”.",
      isPassive: true,
      puCost: 0,
    },
    "origin:orkowie:orkowie_mag_har:szal_bitewny": {
      name: "Szał bitewny",
      description:
        "otrzymanie obrażeń zwiększa szansę na trafienie krytyczne do najbliższego końca twojej tury o 5% (może się kumulować do 2 ładunków).",
      isPassive: true,
      puCost: 0,
    },
    "origin:plemiona_trolli:trolle_amani:pomscic_zul_jina_aktywna": {
      name: "Pomścić Zul’Jina! (aktywna)",
      description:
        "Ty i sojusznicy w promieniu 10 j. możecie wykonać w obecnej / najbliższej turze 1 akcję „Ruch” jako akcję darmową. Dodatkowo po wykonaniu tego ruchu, szansa na sukces kolejnej reakcji rośnie o 10. Można użyć raz na godzinę.",
      isPassive: false,
      puCost: 0,
    },
    "origin:plemiona_trolli:trolle_drakkari:upor_polnocy": {
      name: "Upór Północy",
      description:
        "kiedy obecna wartość Życia Trolla spadnie do 1/3 wartości maksymalnej, jego generacja Energii / Gniewu na początku tury wzrasta o 1.",
      isPassive: true,
      puCost: 0,
    },
    "origin:plemiona_trolli:trolle_farraki:bogowie_piaskow": {
      name: "Bogowie Piasków",
      description:
        "wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:",
      isPassive: true,
      puCost: 0,
    },
    "origin:plemiona_trolli:trolle_gurubashi:berserker": {
      name: "Berserker",
      description:
        "kiedy obecna wartość życia Trolla jest poniżej 1/3 wartości maksymalnej, może otrzymać on dodatkowo 0,5 tury w obecnej turze. Efekt może być aktywowany nie częściej niż 1 raz na godzinę.",
      isPassive: true,
      puCost: 0,
    },
    "origin:smoczy_sluzebnicy:dracthyr:smocze_skrzydla": {
      name: "Smocze Skrzydła",
      description:
        "istota ma zdolność lotu. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji (m.in. bitewnych). Istota nie może zatrzymać się w powietrzu.",
      isPassive: true,
      puCost: 0,
    },
    "origin:smoczy_sluzebnicy:drakonidzi:smocze_luski": {
      name: "Smocze Łuski",
      description:
        "istota otrzymuje 15/+5 szansy na „blok”. Istota posiada 15 szansy na „blok” nawet kiedy jest ogłuszona i nieprzytomna. Po udanym „bloku” kolejne obrażenia zadane przez istotę (ma być wykonany rzut) wzrastają o 2 (1 jeśli „grad” lub „obszarowe”).",
      isPassive: true,
      puCost: 0,
    },
    "origin:smoczy_sluzebnicy:smocze_pomioty:drakoniczna_wiedza": {
      name: "Drakoniczna Wiedza",
      description:
        "kiedy postać ma wykonać test, może wybrać by wykonać rzut 2 razy i wybrać wynik. Efekt może nastąpić 3 razy dziennie.",
      isPassive: true,
      puCost: 0,
    },
    "origin:smoczy_sluzebnicy:smocze_pomioty:istota_czteronozna": {
      name: "Istota czteronożna",
      description:
        "istota wykorzystuje do przemieszczania się czterech kończyn dolnych. Zyskuje efekty z suplementu istoty czworonożnej.",
      isPassive: true,
      puCost: 0,
    },
    "origin:taureni:bonusy_dodatkowe:rozgrzanie": {
      name: "Rozgrzanie",
      description:
        "jeśli w przeciągu tury wydałeś przynajmniej 3 punkty Energii / Gniewu, zyskujesz 1 Odporności na Magię do początku kolejnej tury i regenerujesz 1 punkt Życia. Może wystąpić raz na turę.",
      isPassive: true,
      puCost: 0,
    },
    "origin:taureni:klan_krwawego_kopyta:krzepa": {
      name: "Krzepa",
      description:
        "obrażenia krytyczne zadawane przez postać zostają zwiększone o 1+1/20 STR (nie mnożące się). Zdolności leczące w zakresie wartości krytycznych przywracają dodatkowo 1+1/20 SPT Życia swojemu celowi.",
      isPassive: true,
      puCost: 0,
    },
    "origin:taureni:taureni_wysokogorscy:dar_cenariusa": {
      name: "Dar Cenariusa",
      description:
        "zwiększa bonus do szansy na sukces „Szarży” do 15 (zamiast 10). Zwiększa obrażenia akcji „Szarża” o 1/20 STA.",
      isPassive: true,
      puCost: 0,
    },
    "origin:taureni:taureni_wysokogorscy:duch_echo_re": {
      name: "Duch Echo’re",
      description:
        "możesz wydać 2 punkty Energii, by zwiększyć zasięg ruchów do końca tury o +1/+2/+3 i otrzymać dodatkowo Osłonę o wartości 3 punkty Życia do końca kolejnej tury. Jest to akcja darmowa, którą można użyć raz na cztery tury „Inne”.",
      isPassive: true,
      puCost: 0,
    },
    "origin:vrykule:bonusy_dodatkowe:przegnily_umysl": {
      name: "Przegniły Umysł",
      description: "podnosi wartość Progu Obłędu o 25.",
      isPassive: true,
      puCost: 0,
    },
    "origin:vrykule:bonusy_dodatkowe:wola_nieumarlego": {
      name: "Wola Nieumarłego",
      description:
        "kiedy Nieumarły używa Punktu Przeznaczenia, przywraca sobie (1+1/5 poziomu) d4 brakujących punktów Życia. Jeśli postać wykonuje przerzut wyniku testu na „Koncentrację” i nie zda, wynik liczy się jako jeden stopień sukcesu.",
      isPassive: true,
      puCost: 0,
    },
    "origin:vrykule:klany_burzowych_szczytow:gniew_thorima": {
      name: "Gniew Thorima",
      description:
        "pierwsza instancja obrażeń zadana danemu wrogowi w ciągu godziny zostaje zwiększona o 1d4+1 punktów obrażeń [Błyskawica].",
      isPassive: true,
      puCost: 0,
    },
    "origin:vrykule:nadmorskie_klany:atak_lupiezcy": {
      name: "Atak Łupieżcy",
      description:
        "postać posiada dodatkowy zasób „Łupienie”(maksymalnie 20 ładunków). Postać zaczyna walkę z ilością ładunków równą ilości widzianych przez siebie wrogów w zasięgu do 25 j. Jeśli w ciągu tury postać wykonała rzut na obrażenia, zyskuje na jej koniec dodatkowy 1 ładunek. Za koszt 5 ładunków, postać może wzmocnić jedną ze swoich akcji ofensywnych (nie obszarowe, nie grad), by zwiększyć jej obrażenia o 1d4. Po ukończonej walce, szansa na sukces „Przeszukiwania” w zamiarze ograbienia celu tego ataku rośnie o 10, a ilość znalezionych monet lub podobnych dóbr niemagicznych może być większa nawet o 20%.",
      isPassive: true,
      puCost: 0,
    },
    "origin:wysokie_elfy:bonusy_dodatkowe:tajemna_czystosc": {
      name: "Tajemna Czystość",
      description:
        "trafienie krytyczne lub rzucenie zdolności w zakresie trafienia krytycznego regeneruje 1 punkt Energii. Może przywrócić maksymalnie 1 punkt Energii na turę.",
      isPassive: true,
      puCost: 0,
    },
    "origin:wysokie_elfy:origin_1:pakt_upadku": {
      name: "Pakt Upadku",
      description:
        "Krwawy elf kradnie celowi część siły życiowej. Zadaje celowi 1d6+2 prawdziwych obrażeń i przywraca sobie Energię o tej samej wartości. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne” o zasięgu 10 j.",
      isPassive: true,
      puCost: 0,
    },
    "origin:wysokie_elfy:origin_2:swiatlo_studni": {
      name: "Światło Studni",
      description:
        "przywracasz sobie i wybranemu celowi 1d4+1 Życia. Regenerujesz tyle samo Energii. Można użyć raz na godzinę. Jest to darmowa akcja pewna „Inne” o zasięgu 10 jednostek.",
      isPassive: true,
      puCost: 0,
    },
    "race:aqir:dzieci_pustki": {
      name: "Dzieci Pustki",
      description: "podnosi wartość Progu Obłędu o 25.",
      isPassive: true,
      puCost: 0,
    },
    "race:aqir:wyslannik_przedwiecznych_bogow": {
      name: "Wysłannik Przedwiecznych Bogów",
      description:
        "zwiększa Odporność na Magię o 1. Jeśli masz przynajmniej 33 Szaleństwa, uzyskujesz dodatkowo 4 Szybkości.",
      isPassive: true,
      puCost: 0,
    },
    "race:arakkoa:poliglota": {
      name: "Poliglota",
      description:
        "kiedy jesteś świadkiem rozmowy w języku, którego nie znasz, możesz wykonać rzut na INT+20. Jeśli go zdasz, rozumiesz ogólny przekaz konwersacji.",
      isPassive: true,
      puCost: 0,
    },
    "race:arakkoa:szybka_nauka": {
      name: "Szybka nauka",
      description:
        "przy awansie na poziomy: 2, 4, 6 i 8 otrzymujesz dodatkowy Punkt Umiejętności.",
      isPassive: true,
      puCost: 0,
    },
    "race:draenei:meczenski_zywot": {
      name: "Męczeński Żywot",
      description:
        "otrzymanie obrażeń (z rąk wroga) generuje Ci 1 punkt Energii (lub Gniewu). Może zadziałać maksymalnie 2 razy na turę.",
      isPassive: true,
      puCost: 0,
    },
    "race:eteryczni:cialo_z_energii": {
      name: "Ciało z Energii",
      description:
        "Eteryczni nie mają ciała; składają się z czystej magii i bandaży trzymających ich kształt w ryzach. Zyskują następujące cechy: o Początkowe Życie Eterycznego zmniejsza się o 10. Otrzymuje za to dodatkowe Życie o wartości 1/3 SPT. Jeśli nie posiadasz zasobu Energii (np. z powodu zdolności), co piąty poziom otrzymujesz +2 SPT (poziomy: 5, 10, 15, 20, 25). o Nie możesz stać się Nieumarłym. Nie musisz oddychać ani spać. Musisz spożywać posiłki i pić. o Możesz dostosowywać kształt i rozmiar swojego ciała (+- 40 cm).",
      isPassive: true,
      puCost: 0,
    },
    "race:eteryczni:miedzygwiezdni_handlarze": {
      name: "Międzygwiezdni Handlarze",
      description:
        "możesz zidentyfikować jeden magiczny przedmiot w zasięgu 15 j. w 1 turę (maksymalnie poziomu Artefakt). Efektu można użyć 2 razy na dzień.",
      isPassive: true,
      puCost: 0,
    },
    "race:eteryczni:technomancja": {
      name: "Technomancja",
      description:
        "otrzymujesz oba bonusy poziomu 16 ze ścieżki „Zaklinacza Bojowego”. Jeśli zyskasz te bonusy na późniejszym etapie gry (ze ścieżki), zamiast tego otrzymasz +3 do dwóch wybranych cech i 1 PU.",
      isPassive: true,
      puCost: 0,
    },
    "race:furbolgi:dar_ursoca": {
      name: "Dar Ursoca",
      description:
        "jeśli w ciągu tury zużyłeś przynajmniej 3 Energii / Gniewu, zyskujesz na jej koniec 1 Odporności na Magię do końca swojej następnej tury. Raz na dzień, może wyzwolić z siebie okrzyk, który zwiększy Pancerz wszystkich twoich sojuszników (nie twój) o +1 do początku twojej kolejnej tury.",
      isPassive: true,
      puCost: 0,
    },
    "race:furbolgi:dar_ursola": {
      name: "Dar Ursola",
      description:
        "zyskujesz 2 PU do wydania na zdolności 1-wszego Kręgu z jednej z poniższych Ksiąg: „Ziemi” Szamana, „Odnowienia” Druida lub „Cienia” Kapłana. Na poziomie 10-tym, możesz otrzymać jedną zdolność aktywną 2-giego Kręgu z tej samej Księgi. Jeśli nie masz dostępu do zasobów Energii, twoja Energia równa jest 6+1/5 poziomu.",
      isPassive: true,
      puCost: 0,
    },
    "race:furbolgi:gibka_malpa": {
      name: "Gibka Małpa",
      description:
        "rozpoczyna z umiejętnością „Unik (1)”. Zwiększa szansę na sukces „Uniku” o 3.",
      isPassive: true,
      puCost: 0,
    },
    "race:furbolgi:malpia_ucieczka": {
      name: "Małpia Ucieczka",
      description:
        "możesz wykonać specjalną akcję „Bieg” za 0,5 tury mniej. Jeśli wykorzystasz tą akcję, nie wywołasz ataków okazji, a wszystkie istoty na obszarze rozbłysku wokół punktu początkowego zostają spowolnione (2,1). Małpią Ucieczkę możesz wykonać jedynie jednokrotnie – potem, musisz zjeść 1 porcję dziennego prowiantu, by efektu można było użyć ponownie.",
      isPassive: true,
      puCost: 0,
    },
    "race:furbolgi:zycie_na_drzewach": {
      name: "Życie na drzewach",
      description:
        "kiedy istota wspina się, jej prędkość jest jednakowa z prędkością ruchu. Kiedy wykonujesz test na „Akrobatykę”, wykonujesz 2 rzuty i wybierasz korzystniejszy,",
      isPassive: true,
      puCost: 0,
    },
    "race:gnomy:inzynieria_gnomow": {
      name: "Inżynieria Gnomów",
      description:
        "zyskujesz dostęp do Księgi Technologii. Otrzymujesz za darmo zdolność „Majster” oraz 3 PU do wydania na projekty z tejże Księgi.",
      isPassive: true,
      puCost: 0,
    },
    "race:gnomy:mistrzowie_ucieczki": {
      name: "Mistrzowie Ucieczki",
      description:
        "Gnom może zużyć 2 punkty Energii / Gniewu i 1 Kondycji, by w tej turze nie wywoływać ataków okazji.",
      isPassive: true,
      puCost: 0,
    },
    "race:grummle:farcik": {
      name: "Farcik",
      description:
        "Grummle ma przy sobie „Farciki” – są to bliskie jego sercu drobne przedmioty, które wedle przesądów dają szczęście. Rozpoczynasz grę z 1 Farcikiem. Ważą one 0,05 j. Każdego dnia masz 10% szans na znalezienie swoim węchem kolejnego, do maksymalnie 3. Podczas użycia Punktu Przeznaczenia możesz rzucić 3 kośćmi i wybrać 1 z wyników – efektu można użyć raz za każdy posiadany przy sobie Farcik.",
      isPassive: true,
      puCost: 0,
    },
    "race:grummle:grummlo_plecak": {
      name: "Grummlo-plecak",
      description:
        "obciążenie Grummla zwiększa się o 3+1/5 poziomu. Możesz skrócić akcję „Użycie Przedmiotu” o 0,5 tury kosztem 1 Kondycji. Każdy posiadany Farcik zapewnia 1 użycie efektu dziennie.",
      isPassive: true,
      puCost: 0,
    },
    "race:koboldy:drapieznosc": {
      name: "Drapieżność",
      description:
        "kiedy Gnoll zadaje obrażenia wrogowi (nie w czasie), zyskuje +3% szansy na trafienie krytyczne do końca kolejnej tury (nie kumuluje się). Po zabiciu wroga, który składał się z ciała, możesz poświęcić 5 minut, by pozyskać z pozostałości określoną liczbę dziennych porcji jedzenia (cel mały: 1 porcja, średni: 2 porcje, duży: 4 porcje).",
      isPassive: true,
      puCost: 0,
    },
    "race:koboldy:lek_przed_ciemnoscia": {
      name: "Lęk przed Ciemnością",
      description:
        "Świecunia Kobolda ma 10 punktów „stabilności”. Jeśli płonie, na początku każdej tury odzyskuje 1 punkt. Kiedy Kobold otrzymuje obrażenia (nie w czasie, nie własne), Świecunia traci 1 punkt. Utrata przytomności powoduje utratę 4 punktów. Kiedy Świecunia zgaśnie, potrzeba 1 tury by ją rozpalić. Rozpalona od nowa Świecunia ma 6 punktów stabilności. Kobold otrzymuje modyfikatory, zależne od „stabilności” Świecuni: stabilność od 7 do 10: + 5% szansy na sukces akcji ofensywnych.; stabilność o wartościach od 3 do 6: +1/+1/+2 Ruchu; stabilność od 0 do 2: -10 Odwagi, a na początku każdej tury Kobold musi zdać test na Odwagę – jeśli nie zda, ucieka w panice (efekt „Strach”).",
      isPassive: true,
      puCost: 0,
    },
    "race:koboldy:lupiezca": {
      name: "Łupieżca",
      description:
        "Rozpoczyna z umiejętnością „Przeszukiwanie (1)”. Kiedy wykonujesz rzut na Przeszukiwanie w celu znalezienia cennych przedmiotów w cudzej własności, rzucasz 1 dodatkową kością i wybierasz korzystniejszy wynik.",
      isPassive: true,
      puCost: 0,
    },
    "race:koboldy:swiecunia": {
      name: "Świecunia",
      description:
        "Kobold nie rozstaje się ze swoją Świecunią. Zawsze ma ją na swojej głowie. Kobold musi poświęcić przynajmniej 15 minut dzienne, na zaopatrzenie ją woskowiną ze swoich uszu. Jeśli Świecunia pali się, Kobold zyskuje 10 Odwagi. Na poziomie 1-wszym poznajesz 2 zdolności 1-wszego Kręgu z Księgi Ognia Maga, ale może z nich korzystać tylko, jeśli Świecunia się pali. Świecunia oświetla dodatkowo ciemności, stanowiąc punkt światła. Jeśli nie posiadasz zasobu Energii, wynosi ona 6+1/5 poziomu.",
      isPassive: true,
      puCost: 0,
    },
    "race:koboldy:taktyka_stadna": {
      name: "Taktyka stadna",
      description:
        "jeśli w promieniu 4 j., jest co najmniej 2 innych sojuszników (nie istoty przywołane), Gnoll zyskuje 1 Pancerza, a szansa na sukces akcji „Unik” zwiększa się o 4.",
      isPassive: true,
      puCost: 0,
    },
    "race:kolcobestie:atak_kopytami": {
      name: "Atak kopytami",
      description:
        "Centaur może poświęcić 0,5 tury by wyprowadzić specjalną akcję typu „Atak” przy pomocy swoich kopyt (może zadawać obrażenia krytyczne). Zadaje on obrażenia o wartości 1d4+1/20 STA i szansie na sukces równej WS+MBB+10. Atak ten możesz wykonać jako akcję darmową, po zakończeniu ruchu przy pomocy „Szarży” lub „Biegu”.",
      isPassive: true,
      puCost: 0,
    },
    "race:kolcobestie:dar_agamaggana": {
      name: "Dar Agamaggana",
      description:
        "zwiększa Odporność na Magię o 1. Kiedy istota ma poniżej 1/3 maksymalnego Życia, jej szansa na sukces akcji ofensywnych rośnie o 5.",
      isPassive: true,
      puCost: 0,
    },
    "race:kolcobestie:istota_czteronozna": {
      name: "Istota czteronożna",
      description:
        "istota wykorzystuje do przemieszczania się czterech kończyn dolnych. Zyskuje efekty z suplementu istoty czworonożnej. Prędkość podróży Centaura (niebitewna) wynosić może do 12+1/20 STA + 1/20 AGY km/h.",
      isPassive: true,
      puCost: 0,
    },
    "race:kolcobestie:kolce": {
      name: "Kolce",
      description:
        "Kolcobestia może poświęcić 0,5 tury, by wyprowadzić w cel zasięgu 6 j. specjalny strzał podstawowy jednym ze swoich kolców. Strzał zadaje przy trafieniu 1d6+1/20 STA obrażeń. Szansa na trafienie strzału to 60+poziom. Kiedy jesteś trafiony akcją ofensywną, którą możesz „Uniknąć” lub „Parować”, możesz zamiast tego zużyć reakcję, by wystrzelić w istotę atakującą (o ile jest w zasięgu) jeden z Kolców. Akcja wroga i wystrzelenie kolca dzieją się równolegle i w razie trafień efekty obu tych akcji wchodzą w życie.",
      isPassive: true,
      puCost: 0,
    },
    "race:kolcobestie:konska_predkosc": {
      name: "Końska Prędkość",
      description: "zwiększa zasięg ruchów o +1/+1/+3.",
      isPassive: true,
      puCost: 0,
    },
    "race:kolcobestie:przetrwanie_na_pustkowiach": {
      name: "Przetrwanie na Pustkowiach",
      description:
        "gdy Kolcobestia otrzymuje umiejętność podstawową z rasy lub klasy, może wybrać by zamiast tego zrefundować jej koszt PU. PU z tych umiejętności mogą zostać wykorzystane do zakupienia jedynie innych umiejętności podstawowych. Dodatkowo, rasa ta otrzymuje +2 PU przeznaczone do wydania na umiejętności.",
      isPassive: true,
      puCost: 0,
    },
    "race:kolcobestie:stepowy_lupiezca": {
      name: "Stepowy Łupieżca",
      description:
        "otrzymuje „Przeszukiwanie (1)”. Raz na dzień możesz przerzucić wartość rzutu na tą umiejętność bez użycia Punktu Przeznaczenia.",
      isPassive: true,
      puCost: 0,
    },
    "race:kolcobestie:walka_zaczepna": {
      name: "Walka zaczepna",
      description:
        "istota otrzymuje zdolność „Heroiczny rzut” z księgi Oręża Wojownika. Pierwszy wykonany w ciągu godziny „Heroiczny rzut” nie pobiera kosztu w Punkcie Przygotowania.",
      isPassive: true,
      puCost: 0,
    },
    "race:krasnoludy:mocarna_glowa": {
      name: "Mocarna Głowa",
      description:
        "przy wykonywaniu testów na wpływ alkoholu, rzucasz 2 razy i wybierasz wynik.",
      isPassive: true,
      puCost: 0,
    },
    "race:krasnoludy:pragnienie_odkryc": {
      name: "Pragnienie odkryć",
      description:
        "za każdy przedmiot magiczny, z którego w danej chwili korzysta Krasnolud, jego Duch (SPT) i Żywotność (STA) wzrastają o 1.",
      isPassive: true,
      puCost: 0,
    },
    "race:krolestwo_gilneas:niestygnacy_gniew": {
      name: "Niestygnący gniew",
      description:
        "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Nieumarłym.",
      isPassive: true,
      puCost: 0,
    },
    "race:krolestwo_gilneas:widmo_wilka": {
      name: "Widmo Wilka",
      description:
        "na początku tury, Bohater ma 25 szansy na oczyszczenie 1 negatywnego (wybranego) efektu magicznego, którym jest objęty.",
      isPassive: true,
      puCost: 0,
    },
    "race:ludzie:determinacja": {
      name: "Determinacja",
      description:
        "jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” (maksymalnie 7 ładunków). Postać może zużyć (jako darmową akcję) wszystkie zebrane przez siebie ładunki, gdy ma nie zdać wybranego testu, by obniżyć wyrzucony wynik o 2 x liczba ładunków. Obniżenie wartości rzutu nie może wywołać krytycznego sukcesu.",
      isPassive: true,
      puCost: 0,
    },
    "race:ludzie:wzajemna_nienawisc": {
      name: "Wzajemna nienawiść",
      description:
        "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych przeciwko Orkom.",
      isPassive: true,
      puCost: 0,
    },
    "race:murloki:dlugim_marszem_zycie_jest": {
      name: "Długim marszem Życie jest",
      description:
        "Murlok rozpoczyna grę, jako młody osobnik. Co poziom, wzrost Murloka rośnie dodatkowo o 0,09 metra. Z biegiem czasu dorasta i zdobywa dodatkowe umiejętności:",
      isPassive: true,
      puCost: 0,
    },
    "race:murloki:jak_ryba_w_wodzie": {
      name: "Jak ryba w wodzie",
      description:
        "Murlok rozpoczyna grę z umiejętnością podstawową „Pływanie (3)”. Zwiększa zasięg ruchu w wodzie o +1/+1/+3. Murlok może swobodnie oddychać pod wodą, tak samo jak na lądzie.",
      isPassive: true,
      puCost: 0,
    },
    "race:murloki:sluz": {
      name: "Śluz",
      description:
        "kiedy Murlok otrzymuje obrażenia (nie w czasie), istoty wokół niego zostają spowolnione (1,1). Efekt ten nie kumuluje się.",
      isPassive: true,
      puCost: 0,
    },
    "race:nieumarli:przegnily_umysl": {
      name: "Przegniły Umysł",
      description:
        "podnosi wartość Progu Obłędu o 25. PORZUCENI: UMARŁE ELFY Kiedy Król Lisz zaatakował Quel’Thalas, wiele Wysokich Elfów straciło życie. Obecnie, razem z nieumarłymi ludźmi z Lordaeronu, stanowią „Porzuconych”.",
      isPassive: true,
      puCost: 0,
    },
    "race:nieumarli:wola_nieumarlego": {
      name: "Wola Nieumarłego",
      description:
        "kiedy Nieumarły używa Punktu Przeznaczenia, przywraca sobie (1+1/5 poziomu) d4 brakujących punktów Życia. Jeśli postać wykonuje przerzut wyniku testu na „Koncentrację” i nie zda, wynik liczy się jako jeden stopień sukcesu.",
      isPassive: true,
      puCost: 0,
    },
    "race:niffeni:rzut_smrodkiem": {
      name: "Rzut smrodkiem",
      description:
        "istota może wykonać w cel rzut posiadanym w ekwipunku wyjątkowo śmierdzącym obiektem – akcja może się liczyć jako akcja „strzał” lub „inne”. Trafiony staje się wyjątkowo śmierdzący, otrzymując na 2+1/20 poziomu (Niffena) tury karę do sukcesu akcji o wartości -10+1/5 poziomu (Niffena). Efekt nie może być oczyszczony. Dodatkowo ślad zapachu utrzymuje się na celu, zapewniając Niffenowi bonus +20 do testów na „Sztukę Przetrwania” i „Spostrzegawczość” w celu tropienia i wykrycia celu na okres 1 dnia (lub krócej, jeśli cel się umyje – ocenia Mistrz Gry).\n\nTyp: strzał\nCzas rzucania: 0,5 tury\nZasięg: 6+1/20 STR\nSzansa: 60+poziom",
      isPassive: false,
      puCost: 0,
    },
    "race:niffeni:slepe_jak_krety": {
      name: "Ślepe jak krety",
      description:
        "istota otrzymuje karę -15 do wszystkich testów opartych wyłącznie na zmyśle wzroku. Istota staje się odporna na wszystkie efekty oślepienia (np. „Oślepiające Światło” Paladyna czy „Święte Słowo: Blask” Kapłana).",
      isPassive: true,
      puCost: 0,
    },
    "race:niffeni:tworca_tuneli": {
      name: "Twórca tuneli",
      description:
        "istota jest w stanie wykonywać stabilne tunele przy pomocy silnych łap. Czas wykonania tunelu zależy od kilku czynników (według tabeli).",
      isPassive: true,
      puCost: 0,
    },
    "race:nocne_elfy:dzieci_gwiazd": {
      name: "Dzieci Gwiazd",
      description:
        "co piąty poziom otrzymujesz dodatkowo 2 Ducha (SPT) (poziomy: 5, 10, 15, 20, 25).",
      isPassive: true,
      puCost: 0,
    },
    "race:nocne_elfy:pamiec_wojny_starozytnych": {
      name: "Pamięć Wojny Starożytnych",
      description:
        "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko Demonom.",
      isPassive: true,
      puCost: 0,
    },
    "race:ogry:maczuga_od_kolyski": {
      name: "Maczuga od kołyski",
      description:
        "rozpoczyna z umiejętnością zaawansowaną „Mistrzostwo Broni Białej (1)”. Jeśli już posiadasz (z roli), zamiast tego „MBB (2)”. Jeśli również posiadasz, zyskujesz umiejętność „MBB (3)”.",
      isPassive: true,
      puCost: 0,
    },
    "race:plemie_mrocznej_wloczni:czas_to_pieniadz": {
      name: "Czas to pieniądz",
      description:
        "zwiększa Szybkość o 4. W pierwszej turze walki, zyskujesz dodatkowo 0,5 tury, a zadawane obrażenia rosną o 1. Nie zyskujesz tego bonusu w turze zaskoczenia. Efekt może aktywować się raz na godzinę.",
      isPassive: true,
      puCost: 0,
    },
    "race:plemie_mrocznej_wloczni:inzynieria_goblinow": {
      name: "Inżynieria Goblinów",
      description:
        "zyskujesz dostęp do Księgi Technologii. Otrzymujesz za darmo zdolność „Majster” oraz 3 PU do wydania na projekty z tejże Księgi.",
      isPassive: true,
      puCost: 0,
    },
    "race:plemie_mrocznej_wloczni:niewyparzona_geba": {
      name: "Niewyparzona Gęba",
      description:
        "co piąty poziom otrzymujesz 2 punkty Charyzmy (CHA) (poziomy: 5, 10, 15, 20, 25).",
      isPassive: true,
      puCost: 0,
    },
    "race:plemie_mrocznej_wloczni:patroni_lowcow_cieni": {
      name: "Patroni Łowców Cieni",
      description:
        "wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:",
      isPassive: true,
      puCost: 0,
    },
    "race:plemie_mrocznej_wloczni:trollowa_regeneracja": {
      name: "Trollowa regeneracja",
      description:
        "jeśli troll jest ranny, a nie otrzymał obrażeń w ciągu tej i ostatniej tury, na końcu tury przywraca sobie 1d4-1 punkty Życia (1d2-1 jeśli troll jest nieprzytomny).",
      isPassive: true,
      puCost: 0,
    },
    "race:plemiona_trolli:trollowa_regeneracja": {
      name: "Trollowa regeneracja",
      description:
        "jeśli troll jest ranny, a nie otrzymał obrażeń w ciągu tej i ostatniej tury, na końcu tury przywraca sobie 1d4-1 punkty Życia (1d2-1 jeśli troll jest nieprzytomny).",
      isPassive: true,
      puCost: 0,
    },
    "race:saurokowie:lud_brutali": {
      name: "Lud Brutali",
      description:
        "zyskujesz zasób „Brutalności”, której możesz posiadać od 0 do 7. Zaczynasz walkę z 3 ładunkami „Brutalności”. Jeśli zadałeś wrogowi obrażenia w swojej turze, na jej koniec otrzymujesz 1 ładunek, natomiast jeśli nie zadałeś obrażeń, tracisz 1 ładunek. Postać posiada modyfikatory zależne od posiadanej Brutalności: 0-1: -5% szansy na sukces akcji ofensywnych, -4% na trafienie krytyczne; 2-5: +3% na trafienie krytyczne; 6-7: +5% szansy na sukces akcji ofensywnych, +4% na trafienie krytyczne.",
      isPassive: true,
      puCost: 0,
    },
    "race:saurokowie:zasadzka": {
      name: "Zasadzka",
      description:
        "pierwsza akcja ofensywna wykonana z Ukrycia lub w turze zaskoczenia zadaje obrażenia zwiększone o 3. (1 dla zdolności obszarowych i „grad”).",
      isPassive: true,
      puCost: 0,
    },
    "race:sethrakowie:dzieci_loa_blyskawic": {
      name: "Dzieci Loa Błyskawic",
      description:
        "jeśli w przeciągu tury zużyłeś 3 punkty Energii / Gniewu lub więcej, zyskujesz na jej koniec 1 ładunek „Napięcia”. \nKiedy zbierzesz 3 ładunki, możesz je zużyć, by wywołać u istot na obszarze (4) test na Ogłuszenie (0). \nJest to akcja darmowa „Inne” o zasięgu rzucania równym 4+1/15 SPT+1/20 STA. Ładunki nie są przenoszone między walkami.",
      isPassive: true,
      puCost: 0,
    },
    "race:sethrakowie:toksyna": {
      name: "Toksyna",
      description:
        "trafienia krytyczne zatruwają wroga. Będzie on otrzymywał na początku swojej tury 1 punkt prawdziwych obrażeń przez okres 4 tur. Kolejne trafienia krytyczne odświeżają ten efekt.",
      isPassive: true,
      puCost: 0,
    },
    "race:smoczy_sluzebnicy:dziedzictwo_porzadku": {
      name: "Dziedzictwo Porządku",
      description:
        "zwiększa szansę na sukces Koncentracji o 5. Kiedy postać ma otrzymać Szaleństwo pierwszy raz w ciągu dnia, redukuje jego ilość o 1d4.",
      isPassive: true,
      puCost: 0,
    },
    "race:smoczy_sluzebnicy:moc_aspektow": {
      name: "Moc Aspektów",
      description:
        "wybierz Smocze Stado z tabeli, a otrzymasz jego błogosławieństwo postaci. Otrzymujesz tożsame błogosławieństwa na poziomach 8-mym, 15-tym i 23-cim.",
      isPassive: true,
      puCost: 0,
    },
    "race:taureni:dluga_wedrowka": {
      name: "Długa Wędrówka",
      description:
        "co piąty poziom otrzymujesz 2 Żywotności (STA) (poziomy: 5, 10, 15, 20, 25).",
      isPassive: true,
      puCost: 0,
    },
    "race:tol_vir:dary_wielkiego_ra": {
      name: "Dary Wielkiego Ra",
      description:
        "przed zachodem słońca, szansa na sukces „Koncentracji” i „Odwagi” wzrasta o 5.",
      isPassive: true,
      puCost: 0,
    },
    "race:tol_vir:dziedzictwo_tytanow": {
      name: "Dziedzictwo Tytanów",
      description:
        "za każdy przedmiot magiczny, z którego w danej chwili korzysta Mogu, jego Duch (SPT) wzrasta o 1. Dodatkowo, otrzymuje bonus o wartości 1 Odporności na Magię, jeśli cały jego ekwipunek składa się z przedmiotów magicznych.",
      isPassive: true,
      puCost: 0,
    },
    "race:tol_vir:istota_czteronozna": {
      name: "Istota czteronożna",
      description:
        "istota wykorzystuje do przemieszczania się cztery kończyny dolne. Zyskuje efekty z suplementu istoty czworonożnej. Zasięgi skoków postaci wzrastają o 2.",
      isPassive: true,
      puCost: 0,
    },
    "race:tol_vir:kraina_stworcow": {
      name: "Kraina Stwórców",
      description:
        "za każdy przedmiot magiczny, z którego w danej chwili korzysta Tol’vir, jego Duch (SPT) i Zręczność (AGY) wzrastają o 1.",
      isPassive: true,
      puCost: 0,
    },
    "race:tol_vir:na_cztery_lapy": {
      name: "Na cztery łapy",
      description:
        "powstanie z Powalenia jest akcją darmową. Obrażenia od upadku zmniejszają się o 1/10",
      isPassive: true,
      puCost: 0,
    },
    "race:tol_vir:potega_krola_grzmotu": {
      name: "Potęga Króla Grzmotu",
      description:
        "za każdym razem, kiedy zadajesz wrogowi obrażenia (nie obrażenia w czasie), zyskujesz 1 ładunek „Grzmotu”. Po zebraniu 5 ładunków, możesz przywrócić sobie 1d4 Energii i sprawić, by kolejny trafiony atak podstawowy, strzał podstawowy lub pocisk użyty w tej turze zadały obrażenia zwiększone o 1/15 SPT. Ładunki resetują się każdego dnia.",
      isPassive: true,
      puCost: 0,
    },
    "race:tol_vir:tytaniczni_straznicy": {
      name: "Tytaniczni strażnicy",
      description:
        "zwiększa o 5 szansę na sukces wszystkich akcji ofensywnych wymierzonych przeciwko istotom pustki.",
      isPassive: true,
      puCost: 0,
    },
    "race:tortollanie:mistrzowie_zwojow": {
      name: "Mistrzowie zwojów",
      description:
        "Tortollanin zyskuje dostęp do unikatowej Księgi Inskrypcji. Może wybrać za darmo 2 zwoje 1 Kręgu.",
      isPassive: true,
      puCost: 0,
    },
    "race:tortollanie:pancerna_skorupa": {
      name: "Pancerna Skorupa",
      description:
        "otrzymanie obrażeń (z rąk wroga) daje ładunek „Utwardzenia”. Po zebraniu 6 ładunków, możesz je zużyć, by zwiększyć swój Pancerz o 1 do początku swojej następnej tury. Ładunki resetują się po 10-minutowym okresie bez walki.",
      isPassive: true,
      puCost: 0,
    },
    "race:tortollanie:zolw_dotarl_do_wody": {
      name: "Żółw dotarł do wody!",
      description:
        "Tortollanie mogą oddychać pod wodą. Czują się w niej jak w domu. Otrzymują umiejętność „Pływanie (2)”",
      isPassive: true,
      puCost: 0,
    },
    "race:trolle_zandalari:kraina_bogow": {
      name: "Kraina Bogów",
      description:
        "otrzymujesz „Mistycyzm (1)”. Wybierz Loa, którego czcisz, a otrzymasz Jego błogosławieństwo:",
      isPassive: true,
      puCost: 0,
    },
    "race:trolle_zandalari:trollowa_regeneracja": {
      name: "Trollowa regeneracja",
      description:
        "jeśli troll jest ranny, a nie otrzymał obrażeń w ciągu tej i ostatniej tury, na końcu tury przywraca sobie 1d4-1 punktów Życia (1d2-1 jeśli troll jest nieprzytomny).",
      isPassive: true,
      puCost: 0,
    },
    "race:tuskarrowie:dusza_podroznika": {
      name: "Dusza podróżnika",
      description:
        "za każde 2 jednostki maksymalnego obciążenia zwiększa Ducha (SPT) o 1.",
      isPassive: true,
      puCost: 0,
    },
    "race:tuskarrowie:lowy_w_sniezycy": {
      name: "Łowy w Śnieżycy",
      description:
        "jeśli wróg znajduje się w odległości do 4 j., szansa na trafienie strzałem podstawowym lub rzucenie w niego zaklęcia (poza obszarowymi) zwiększa się o 5, jak również ich obrażenia rosną o 1.",
      isPassive: true,
      puCost: 0,
    },
    "race:tuskarrowie:przetrwanie_w_chlodzie": {
      name: "Przetrwanie w Chłodzie",
      description:
        "co piąty poziom otrzymuje 2 żywotności (STA) (poziomy: 5, 10, 15, 20, 25).",
      isPassive: true,
      puCost: 0,
    },
    "race:tuskarrowie:wielki_apetyt": {
      name: "Wielki apetyt",
      description:
        "jeśli nie jesteś głodny, w pierwszych 4 turach walki (w których twoja energia nie jest równa wartości maksymalnej) regeneracja Energii zwiększa się o 1. Pandaren musi spożywać 1,5x standardowych dziennych porcji prowiantu dziennie.",
      isPassive: true,
      puCost: 0,
    },
    "race:tuskarrowie:znamienici_wielorybnicy": {
      name: "Znamienici Wielorybnicy",
      description:
        "pierwszy atak podstawowy w turze zadaje obrażenia zwiększone o 2, jeśli jest wymierzony w cel duży lub większy.",
      isPassive: true,
      puCost: 0,
    },
    "race:vrykule:heroiczna_saga": {
      name: "Heroiczna Saga",
      description:
        "użycie akcji „Trybu Heroicznego” zwiększa współczynnik doświadczenia postaci do początku następnej sesji o 25% (efekt nie kumuluje się). Na początku każdej sesji postać ma szansę zregenerować jeden ze zniszczonych Punktów Przeznaczenia równą 10+1/2 poziomu %.",
      isPassive: true,
      puCost: 0,
    },
    "race:vulpera:lis_pustyni": {
      name: "Lis Pustyni",
      description: "zwiększa zasięg ruchów o +1/+1/+3.",
      isPassive: true,
      puCost: 0,
    },
    "race:vulpera:mistrzowie_przetrwania": {
      name: "Mistrzowie Przetrwania",
      description:
        "rozpoczyna z umiejętnością „Sztuka Przetrwania (3)”. Rzuty na „Sztukę Przetrwania” mogą się odbywać przy korzystaniu ze Zręczności albo Percepcji (zamiast Żywotności) Jeśli istota poświęci na odpoczynek przynajmniej 10 minut, otrzymuje dodatkowe maksymalne punkty Życia o wartości 1 + 1/5 poziomu + 1/20 AGY (nie kumulują się). Zanikają one po 3 godzinach bez odpoczynku.",
      isPassive: true,
      puCost: 0,
    },
    "race:vulpera:wszystko_sie_upchnie": {
      name: "Wszystko się upchnie",
      description:
        "zwiększa Maksymalne Obciążenie o 4 j. Może przystosować swojego wierzchowca, by zwiększyć jego Udźwig Sprzętu o 25%.",
      isPassive: true,
      puCost: 0,
    },
    "race:wysokie_elfy:magia_w_zylach": {
      name: "Magia w Żyłach",
      description:
        "rozpoczyna z umiejętnością zaawansowaną „Sztuka Magiczna (1)”. Jeśli już posiadasz (z roli), zamiast tego „Sztuka Magiczna (2)”. Jeśli również posiadasz, zyskujesz umiejętność „Sztuka Magiczna (3)”.",
      isPassive: true,
      puCost: 0,
    },
    "race:wysokie_elfy:magiczne_zmysly": {
      name: "Magiczne Zmysły",
      description:
        "co piąty poziom otrzymujesz dodatkowo 2 Percepcji (PER) (poziomy: 5, 10, 15, 20, 25).",
      isPassive: true,
      puCost: 0,
    },
    "race:zarodnikowce:magia_zarodnikow": {
      name: "Magia Zarodników",
      description:
        "zyskujesz dostęp do Wielkiej Księgi Grzybów. Otrzymujesz zdolność „Zgrzybiały Osobnik” z tej księgi, nawet jeśli nie spełniasz warunków, jednak Awanse liczą się dopiero od poziomu 8-mego postaci. Nie możesz wykupić zdolności „Grzyb z Wnętrza” tej księgi. Jeśli nie masz zasobu Energii, otrzymujesz go: wynosi 5+1/5 poziomu.",
      isPassive: true,
      puCost: 0,
    },
    "race:zarodnikowce:rozsianie_zarodnikow": {
      name: "Rozsianie zarodników",
      description:
        "za 0,5 tury wyzwalasz falę usypiających zarodników. Wszystkie istoty w rozbłysku muszą wykonać test na „Uśpienie (0)”. Możesz użyć tego efektu raz na 10 tur, maksymalnie 3 razy dziennie.",
      isPassive: false,
      puCost: 0,
    },
    "race:zarodnikowce:znajomosc_botaniki": {
      name: "Znajomość botaniki",
      description:
        "zyskujesz zdolność „Herbalizm” z Księgi Tajemnic Alchemicznych.",
      isPassive: true,
      puCost: 0,
    },
    "school:chodzacy_po_wietrze:blyskajace_ostrze": {
      name: "Błyskające Ostrze",
      description:
        "Wzmacniasz swój kolejny atak podstawowy przy użyciu miecza, topora lub broni drzewcowej. Zada on dodatkowo 1/20 WS obrażeń. Jeśli trafi on krytycznie (nawet jeśli zostanie zniweczony reakcją lub blokiem), będziesz mógł wyprowadzić w cel 2 szybkie ataki podstawowe, jednak szansa na sukces każdego z nich będzie zmniejszona o 30. Można użyć raz na turę.\n\nTyp: wzmocnienie ataku\nObrażenia: +1/20 WS\nCzas rzucania: darmowe\nKoszt: 4 Energii\nSzansa: WS + MBB",
      isPassive: false,
      puCost: 1,
    },
    "school:chodzacy_po_wietrze:chodzenie_po_powietrzu": {
      name: "Chodzenie po powietrzu",
      description:
        "Akcja bieg pozwala Mnichowi przebiec po pionowej powierzchni. Zabiera jednak wtedy dodatkowy punkt Kondycji. Może zakończyć turę na pionowej powierzchni, jednak jeśli na początku kolejnej tury nie będzie kontynuował tej akcji, zacznie spadać z owej powierzchni.",
      isPassive: true,
      puCost: 0,
    },
    "school:chodzacy_po_wietrze:cios_reki_wloczni": {
      name: "Cios Ręki Włóczni",
      description:
        "Twój kolejny atak podstawowy wyciszy przeciwnika i zmniejsza szansę na sukces jego kolejnej akcji o 10. Wymaga posiadania przynajmniej jednej wolnej ręki. Można użyć raz na 3 tury.\n\nTyp: wzmocnienie ataku, wyciszenie (1)\nCzas rzucania: darmowe\nKoszt: 2 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:chodzacy_po_wietrze:grad_piesci": {
      name: "Grad Pięści",
      description:
        "Wyprowadzasz we wroga serię ciosów. Wymaga posiadania przynajmniej jednej wolnej ręki. Każdy trafiony atak regeneruje 1 Energii. Można użyć maksymalnie raz na turę.\n\nTyp: uderzenie, grad (4)\nObrażenia: 1d8 + 1/20 AGY + 1/20 STR\nCzas rzucania: 0,5 tury\nKoszt: 6 Energii\nSzansa: „Sztuki Walki” + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:chodzacy_po_wietrze:kopniecia_obracajacego_sie_zurawia": {
      name: "Kopnięcia Obracającego się Żurawia",
      description:
        "Zadajesz obrażenia wszystkim wrogom wokół siebie.\n\nTyp: uderzenie, rozbłysk\nObrażenia: 1d6 + 1/10 AGY\nCzas rzucania: 0,5 Tury\nKoszt: 3 Energii\nSzansa: „Sztuki Walki” +10",
      isPassive: false,
      puCost: 2,
    },
    "school:chodzacy_po_wietrze:kopniecie_jak_latajacy_smok": {
      name: "Kopnięcie jak Latający Smok",
      description:
        "Skaczesz z nogą wysuniętą do przodu, przemieszczając się na ogromny dystans i zadając obrażenia wszystkim po drodze. Jeśli zdolność ta trafi krytycznie, regeneruje 1 punkt Energii za każdy trafiony cel. Nie generuje Ataków Okazji. Zdolności można zarówno unikać jak i parować.\n\nTyp: translokacja, uderzenie, przeszycie\nObrażenia: 1d10+1/20 AGY\nCzas rzucania: 0,5 tury\nKoszt: 6 Energii\nZasięg: 4+1/10 AGY\nSzansa: „Sztuki Walki”",
      isPassive: false,
      puCost: 2,
    },
    "school:chodzacy_po_wietrze:kopniecie_wschodzacego_slonca": {
      name: "Kopnięcie Wschodzącego Słońca",
      description:
        "Zadajesz dotkliwe obrażenia celowi silnym kopnięciem. Po wykonaniu ciosu z sukcesem (nawet jeśli nie zadał obrażeń, został zniweczony reakcją czy zablokowany), możesz odskoczyć o 3 jednostki w stronę przeciwną od zaatakowanego wroga nie generując przy tym ataków okazji.\n\nTyp: uderzenie, translokacja\nObrażenia: 1d10+1+1/10 AGY\nCzas rzucania: 1 Tura\nKoszt: 3 Energii\nSzansa: „Sztuki Walki” +10",
      isPassive: false,
      puCost: 1,
    },
    "school:chodzacy_po_wietrze:ognista_piesc": {
      name: "Ognista Pięść",
      description:
        "Wyprowadzasz we wroga atak pięścią, który zadaje zwiększone obrażenia. Można użyć raz na 4 tury. Trafienie wroga atakiem podstawowym (jeśli wykonano rzut na obrażenia) skraca czas ten czas o 1 turę. Wymaga posiadania przynajmniej jednej wolnej ręki. W przypadku niepowodzenia rzutu na szansę lub sukcesie bloku lub akcji reakcji celu, typ akcji nieudanego ataku liczy się jako „Inne”, a limit użycia nie obowiązuje.\n\nTyp: uderzenie\nObrażenia: 2d6+1/20 AGY+1/20 STR\nCzas rzucania: 0,5 Tury\nKoszt: 2 Energii\nSzansa: „Sztuki Walki” +15",
      isPassive: false,
      puCost: 1,
    },
    "school:chodzacy_po_wietrze:pancerz_wiatru": {
      name: "Pancerz Wiatru",
      description:
        "Po wyprowadzeniu trafienia krytycznego (nawet jeśli zostało zniweczone), twój Pancerz wzrasta o 1 do początku twojej następnej tury. Bonus z tej zdolności kumuluje się maksymalnie 2 razy.",
      isPassive: true,
      puCost: 2,
    },
    "school:chodzacy_po_wietrze:polaczenie_duszy": {
      name: "Połączenie Duszy",
      description:
        "Twoja broń zyskuje połączenie z twoją duszą. W momencie wykupienia tej zdolności wybierz jedną z poniższych esencji, która przeniknie z twojego wnętrza i zasili broń. Dodatkowo możesz dematerializować i materializować swoją broń jako darmową akcję (raz na turę). Możesz złączyć z duszą maksymalnie 3 bronie na raz. Połączenie broni z duszą wymaga medytacji i zajmuje co najmniej 30 minut. Jeśli nie korzystasz z żadnej broni, twoje nieuzbrojone ataki czerpią korzyści z wybranego efektu.  Cień: zwiększa szansę na sukces ataku podstawowego o 5. ataki podstawowe zmniejszają skuteczność leczenia otrzymywanego przez cel do końca kolejnej tury Mnicha o 2.  Ogień: pierwsze trafienie atakiem podstawowym w turze zada celowi obrażenia zwiększone o d4.  Woda: cel trafiony atakiem (wykonano rzut na obrażenia) zostaje spowolniony (2,1). Dodatkowo, trafienia krytyczne twoich ataków podstawowych przywracają Ci 2 Energii.  Wiatr: akcja „Celowanie” staje się akcją darmową, którą można wykonać raz na turę. Trafienie krytyczne atakiem podstawowym sprawia, że możesz przemieścić się o 1+1/20 SPT j. w wybranym kierunku (generuje ataki okazji).  Ziemia: niweluje efekty „Pecha” przy rzutach 96-100. Wciąż liczą się jako niepowodzenie.  Błyskawica: trafienia krytyczne twoich ataków wywołują wiązkę błyskawic, która zada celowi 1d4+1 obrażeń przebijających [Błyskawica] i przeskoczy na maksymalnie 2 inne cele w zasięgu 3+1/20 SPT j. od celu ataku.  Światło: ataki podstawowe nakładają na swoje cele ładunek „Światła”. Póki znajduje się on na celu, szansa na sukces akcji ofensywnych twoich sojuszników (nie Mnicha) w ten cel wzrasta o 10. Kiedy istota otrzyma obrażenia od istoty innej niż Mnich, ładunek ulegnie detonacji i znika. Detonacja ładunku zadaje d4 prawdziwych obrażeń. Złamanie Limitu: Prędkość (aktywna) (3 PU) Na 2 tury (wliczając obecną) zyskujesz możliwość powtarzania akcji tego samego typu. W tym czasie, możesz użyć jednej akcji „Ruch” na turę jako akcji darmowej. Można użyć raz na 4 tury.",
      isPassive: true,
      puCost: 3,
    },
    "school:chodzacy_po_wietrze:precyzja_ciecia": {
      name: "Precyzja Cięcia",
      description:
        "Możesz używać akcji „Celowanie”, by zwiększyć szansę na sukces najbliższego ataku podstawowego w tej lub kolejnej turze (zamiast strzału podstawowego). Celowanie zwiększa szansę na trafienie krytyczne „celowanego” ataku podstawowego o 3%.",
      isPassive: true,
      puCost: 1,
    },
    "school:chodzacy_po_wietrze:przeminelo_z_trafieniem_krytycznym": {
      name: "Przeminęło z trafieniem krytycznym",
      description:
        "Wszystkie zdolności, które zadają obrażenia, mogą wywołać trafienie krytyczne (nie działa w przypadku zdolności zapewnianych przez przedmioty). Zdolności typu „grad” nie zadają 150% obrażeń w przypadku trafienia krytycznego, a zamiast tego powodują wyprowadzenie jednego dodatkowego ciosu z serii – może być nadliczbowy (np. zdolność „grad (4)” może wyprowadzić 5 instancji obrażeń).",
      isPassive: true,
      puCost: 3,
    },
    "school:chodzacy_po_wietrze:ruch_to_zdrowie": {
      name: "Ruch to zdrowie",
      description:
        "Jeśli w przeciągu tury przemieściłeś się, na jej koniec otrzymujesz 1 punkt Energii.",
      isPassive: true,
      puCost: 1,
    },
    "school:chodzacy_po_wietrze:statuetka_bialego_tygrysa": {
      name: "Statuetka Białego Tygrysa",
      description:
        "Przywołujesz statuetkę przepełnioną energią Ki. Na koniec tury, statuetka zadaje obrażenia natychmiastowe jednemu wybranemu celowi w zasięgu. Statuetka jest średnia i ma 8 życia. Można kontrolować jednocześnie maksymalnie jedną statuetkę (dowolnego rodzaju).\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nObrażenia: równe atakowi podstawowemu – 2\nKoszt: 4 energii\nZasięg: 10 j.\nZasięg (efektu): 5j.\nCzas działania: 2 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:chodzacy_po_wietrze:turlanie_sie": {
      name: "Turlanie się",
      description:
        "Wykonujesz przekręcenie się i przemieszczasz się na niewielki dystans. Normalnie generuje ataki okazji. Można wykonać maksymalnie 3 razy na turę. Można wykonać będąc Powalonym, jednak za połowę zasięgu.\n\nTyp: translokacja\nCzas rzucania: darmowe\nKoszt: 1 Energii\nZasięg: 1+1/20 AGY\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:chodzacy_po_wietrze:wiatry_krytyczne": {
      name: "Wiatry Krytyczne",
      description: "Zwiększa szansę na Trafienie Krytyczne ataków Mnicha o 4.",
      isPassive: true,
      puCost: 2,
    },
    "school:cien:bomba_umyslu": {
      name: "Bomba Umysłu",
      description:
        "Wystrzeliwujesz we istotę cienie, które oplątują się wokół niego. Po upływie 2 kolejnych tur celu, cienie wyzwolą się, wywołując u celu i wszystkich istot na obszarze rozbłysku wokół niego test na Ogłuszenie (10).\n\nTyp: pocisk, klątwa\nKoszt: 3 Energii\nCzas rzucania: 0,5 tury\nZasięg: 10\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:cien:cien_wejrzenie_w_cienie": {
      name: "Wejrzenie w cienie",
      description:
        "Kapłan pozwala na dostosowanie oczu do widzenia w absolutnej ciemności. Przez kolejne 10 minut, cel może widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.\n\nTyp: wzmocnienie\nZasięg: 15+1/20 PER\nKoszt: 1 Energii, wstrzymuje bazową regenerację Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 15",
      isPassive: false,
      puCost: 0,
    },
    "school:cien:cienisty_stwor": {
      name: "Cienisty Stwór",
      description:
        "Przywołujesz bestię z odmętów Pustki, która przez okres przywołania może atakować twoich wrogów. Można kontrolować maksymalnie 1 Stwora na raz.\n\nTyp: przywołanie\nCzas rzucania: 1 tura\nCzas przywołania: 3+1/20 SPT tur\nKoszt: 6 Energii\nZasięg: 12\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:cien:cisza": {
      name: "Cisza",
      description:
        "Wytwarzasz magiczną strefę, która pochłania wszelki dźwięk. Na początku każdej tury przebywania na obszarze zaklęcia, istoty będą musiały zdać darmowy test na koncentrację albo zostaną Wyciszone na 1 turę. Strefa utrzymuje się przez 10 tur (licząc od kolejnej tury Kapłana, do końca ostatniej tury).\n\nTyp: natychmiastowe, obszarowe (6), wyciszenie (1)\nZasięg: 12+1/10 PER\nKoszt: 4 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:cien:dyspersja": {
      name: "Dyspersja",
      description:
        "Rozpraszasz swoją fizyczną postać. Przez tę i 2 kolejne tury otrzymujesz jedynie 25% obrażeń, ale nie możesz rzucać zdolności ani wykonywać jakichkolwiek akcji ofensywnych. W tym czasie, nie blokujesz przejścia przez pole, oraz jesteś w stanie przechodzić przez przestrzenie dwukrotnie mniejsze od twojej fizycznej postaci.\n\nTyp: natychmiastowe\nKoszt: 3 Energii\nCzas rzucania: darmowe\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:cien:forma_cienia": {
      name: "Forma Cienia",
      description:
        "Uczysz się jednoczyć z mocą cieni. Możesz wzmocnić się poprzez otoczenie swojego ciała mocą pustki. Wejście w formę zajmuje 0,5 tury i jest akcją typu „Inne”. Wyjście z formy zajmuje 1 turę i jest akcją typu „Inne”.  Forma Cienia (wykupienie): Możesz wejść w Formę Cienia (stan). Kiedy się w niej znajdujesz, zyskujesz Ochronę (15), a wszystkie zadawane przez Ciebie obrażenia wzrastają o 1. Przebywanie w formie cienia wstrzymuje regenerację Energii na początku tury.  Ulepszone Zanikanie (3 Awanse): Będąc w „Formie Cieni” możesz podtrzymać „Zanikanie” bez potrzeby wychodzenia z magicznego ukrycia, jednak z normalnym kosztem Energii.  Konwersja Materii (6 Awansów): Zadanie obrażeń w „Formie Cienia” regeneruje Kapłanowi 1d4-1+1/25 Szaleństwa, punktów Życia. Może się aktywować maksymalnie raz na turę.  Aura Nieuchronnej Zagłady (9 Awansów): Odwaga wszystkich wrogów w promieniu 10+1/10 SPT j. od Kapłana w „Formie Cienia” spada o 10+1/8 CHA. Dodatkowo, wejście w „Formę Cienia” staje się akcją darmową, a wyjście z niej zajmuje jedynie 0,5 tury.  Forma Pustki (12 Awansów): Zwiększa bonus do obrażeń zapewniany przez „Formę Cieni” do +3, jednak na początku każdej tury tracisz dodatkowo 1 punkt Energii (jeśli nie masz punktów Energii, tracisz 1 punkt Życia). Dodatkowo „Pocisk Pustki” rzucony w „Formie Pustki” może zadać teraz obrażenia na obszarze (3), a efekt Ochrony zostaje podniesiony do Ochrona (20).",
      isPassive: false,
      puCost: 4,
    },
    "school:cien:kontrola_cieni": {
      name: "Kontrola Cieni",
      description:
        "Możesz kontrolować ruchy cieni na powierzchniach. Cienie będą uginać się do twojej woli przez czas rzucania zaklęcia. Możesz w dowolnym momencie przestać je kontrolować.\n\nTyp: natychmiastowe\nZasięg: 12+1/20 PER\nCzas rzucania: 1 tura\nKoszt: wstrzymuje bazową regenerację Energii na okres kontroli\nSzansa: UM + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:cien:kradziez_mysli": {
      name: "Kradzież Myśli",
      description:
        "Pozwala Ci wejść do umysłu istoty i odczytać jej myśli. Im więcej stopni sukcesu, tym głębsze myśli można odczytać. Jeśli cel spodziewa się ataku, może wykonać rzut przeciwstawny na „Koncentrację”+10 by oprzeć się zdolności – wówczas porównuje się stopnie sukcesu w rzucie na zdolność i Koncentracji celu. Po skutecznym użyciu, cel będzie czuł, że coś się dzieje i może wyczuć rzucającego „Wyczuciem Aury” lub innymi umiejętnościami czy zdolnościami.\n\nTyp: natychmiastowe\nKoszt: 1 Energii\nCzas rzucania: 0,5 tury\nZasięg: 12+1/20 SPT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:cien:krzyk_umyslow": {
      name: "Krzyk Umysłów",
      description:
        "Wysyła pocisk psychicznej energii, który wywołuje u wszystkich wrogów wokół Kapłana test na Odwagę.\n\nTyp: natychmiastowe, rozbłysk, strach (0)\nKoszt: 3 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:cien:macki_pustki": {
      name: "Macki Pustki",
      description:
        "Przywołujesz z innego wymiaru macki, które wystrzeliwują i zadają wrogowi obrażenia prawdziwe i powodują jego spętanie. Po zakończeniu efektu spętania, Macki dalej pozostają na celu powodując jego spowolnienie. Jeśli cel zginie lub straci przytomność będąc pod wpływem spowolnienia lub spętania wywołanych tą zdolnością, Macka wystrzeli w wybrany cel w zasięgu. Jedna Macka może dokonać takiego przeskoku maksymalnie 4 razy.\n\nTyp: pocisk, prawdziwe, spętanie, spowolnienie (1,2), klątwa (2)\nObrażenia: 1d6+1/20 CHA [Cień]\nZasięg: 12+1/20 PER\nKoszt: 4 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:cien:mroczne_wizje": {
      name: "Mroczne Wizje",
      description:
        "Pozwala Ci zsyłać na umysł istoty straszne wizje. W zależności od ilości stopni sukcesu możesz częściowo kontrolować ich treść. Istota musi zdać test na Odwagę. Jeśli zawiedzie, przez kolejne 6+1d6 godzin będzie rozkojarzona (w walce jej szansa na sukces wszystkich akcji będzie obniżona o 5+1/20 INT). Jeśli Wizje były zesłane w czasie snu, będą się utrzymywały 2 razy dłużej. Kapłan musiał spojrzeć danej istocie w oczy (przynajmniej raz w przeciągu 7 dni), by móc zesłać na nią wizje.\n\nKoszt: wstrzymuje regenerację Energii na okres rzucania\nCzas rzucania: 30 minut\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:cien:objecia_wampiryzmu": {
      name: "Objęcia Wampiryzmu",
      description:
        "Kolejna zdolność typu Pocisk lub Natychmiastowe, jaką spróbujesz rzucić, przywróci Ci punkty Życia o wartości 50% zadanych obrażeń (nie uwzględniając Pancerza czy Odporności na Magię). Można użyć raz na turę.\n\nTyp: wzmocnienie\nKoszt: 3 Energii\nCzas rzucania: darmowe\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:cien:pocisk_pustki": {
      name: "Pocisk Pustki",
      description:
        "Potężny pocisk negatywnej Energii, który niszczy materię celu.\n\nTyp: pocisk\nObrażenia: 1d12 + 1/10 SPT [Cień]\nZasięg: 12+1/20 PER\nKoszt: 3 Energii\nCzas rzucania: 1 Tura\nSzansa: UM + 7",
      isPassive: false,
      puCost: 2,
    },
    "school:cien:siec_mysli": {
      name: "Sieć Myśli",
      description:
        "Możesz stworzyć pomiędzy sobą i chętnymi istotami w promieniu do 3 j. połączenie umysłów. Dzięki niemu, możecie porozumiewać się myślami, bez użycia słów. Połączenie pozostaje aktywne do momentu, gdy Kapłan je zakończy lub aż minie 10 minut. W tym czasie, bazowa regeneracja Energii Kapłana zostaje wstrzymana. Połączenie zostaje zakłócone, jeśli między istotami jest warstwa 1 metra kamienia lub ponad 25 cm metalu, jak również jeśli osoba oddali się od innych członków sieci na dystans ponad 100 j. Połączenie nie musi być liczone w prostej linii – może zakręcać w drzwiach, oknach czy szczelinach.",
      isPassive: true,
      puCost: 0,
    },
    "school:cien:slowo_cienia_bol": {
      name: "Słowo Cienia: Ból",
      description:
        "Nakładasz na wroga klątwę, która zadaje mu na początku jego tury 3 punkty prawdziwych obrażeń i zmniejsza szansę na sukces pierwszej akcji w turze o 10. Otrzymuje 1 obrażeń więcej od wszystkich pozostałych akcji ofensywnych rzucającego. Można użyć obok innej akcji typu „Zdolność” w turze. Można użyć raz na 4 tury.\n\nTyp: natychmiastowe, klątwa (4), obrażenia w czasie (4), prawdziwe\nObrażenia: 3 punkty prawdziwych obrażeń [Cień]\nZasięg: 12+1/20 PER\nKoszt: 3 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:cien:slowo_cienia_pustka": {
      name: "Słowo Cienia: Pustka",
      description:
        "Wyciszenie, spowolnienie, spętanie lub wywołanie strachu u wroga za pomocą zdolności z Księgi Cienia zmniejsza koszt użycia następnej zdolności o 1 – jeśli jest to zdolność mogąca zadać obrażenia, ich wartość wzrasta o 1. (Efekt kumuluje się maksymalnie 2 razy).",
      isPassive: true,
      puCost: 1,
    },
    "school:cien:slowo_cienia_smierc": {
      name: "Słowo Cienia: Śmierć",
      description:
        "Wyzwalasz wewnątrz istoty wybuch energii pustki, który razi zarówno jej ciało i duszę. Nie można użyć na istotach nieposiadających duszy czy jej odpowiednika. Jeśli cel straci przytomność w wyniku obrażeń tej zdolności, zdolność podwoi swoje obrażenia. Jeśli cel pozostaje przytomny po otrzymaniu obrażeń tej zdolności, Kapłan otrzyma równowartość tych obrażeń. Jeśli postać używająca zdolności ma mniej niż 50 Punktów Szaleństwa, zdolność wygeneruje jej 1d4+2 punktów Szaleństwa. Można użyć na celu maksymalnie raz na dzień.\n\nTyp: natychmiastowe, przebijające\nObrażenia: 2d6+1/2 poziomu [Cień]\nZasięg: 12+1/20 PER\nKoszt: 8 Energii, 1 Punkt Przygotowania\nCzas rzucania: 0,5 tury\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:cien:slowo_cienia_widmo_spoza_czasu": {
      name: "Słowo Cienia: Widmo spoza Czasu",
      description:
        "Jeśli jedna z twoich zdolności (nie istoty przywołane) zada obrażenia (przynajmniej 1 celowi), zyskujesz 1 ładunek „Widma” (maksymalnie 7 ładunków). Kiedy posiadasz 5 ładunków „Widma”, obrażenia Pocisku Pustki rosną o 1d6+2, a na koniec tury regenerujesz 1d4 Punkt Życia. Niepowodzenie w rzucaniu „Pocisku Pustki” sprawia, że tracisz 2 ładunki „Widma”. Zablokowanie lub uniknięcie tej zdolności, jak również nie rzucenie żadnej zdolności w turze powoduje utratę 1 ładunku „Widma”.",
      isPassive: true,
      puCost: 2,
    },
    "school:cien:szalenstwo_cieni": {
      name: "Szaleństwo Cieni",
      description:
        "Atakujesz umysł wybranej istroty (musi być istotą obdarzoną wolą). Ty i cel wykonujecie przeciwstawny rzut na Ducha (SPT) - jeśli Kapłan osiągnie więcej stopni sukcesu, cel wykona atak lub strzał podstawowy (zależnie od dzierżonej przez siebie broni) w najbliższą istotę i straci 0,5 tury ze swojej najbliższej tury - jeśli cel zdolności sąsiaduje z więcej niż 1 istotą, o wyborze decyduje losowanie. Użycie na celu korzystającym z broni do walki wręcz bez innych istot w zasięgu broni skutkuje utratą 0,5 tury celu bez wykonania ataku. Można objąć jeden cel nie częściej niż raz na 4 tury.\n\nTyp: natychmiastowe\nKoszt: 4 Energii\nCzas rzucania: 0,5 tury\nZasięg: 8+1/20 SPT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:cien:uderzenie_umyslu": {
      name: "Uderzenie umysłu",
      description:
        "Kapłan atakuje umysł wroga. Cel musi wykonać darmowy test na „Koncentrację” – jeśli nie zda, obrażenia zdolności rosną do 150%. Nie działa przeciwko obiektom nieożywionym (w tym Konstruktom). Obrażenia względem Nieumarłych są zmniejszone o połowę.\n\nTyp: natychmiastowe, przebijające\nObrażenia: 1d6+1/15 SPT [Cień]\nZasięg: 12+1/20 PER\nKoszt: 2 Energii\nCzas rzucania: 1 Tura\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:cien:uderzenie_wizji": {
      name: "Uderzenie Wizji",
      description:
        "Kiedy rzucasz „Uderzenie Umysłu”, możesz wybrać, by cel zdał darmowy test na „Koncentrację” z karą -10 na sukces. Jeśli cel nie zda tego testu, wybierasz efekt, jakie „Uderzenie Umysłu” wywrze na umysł celu:  Mroczki przed oczami – cienie zasłaniają pole widzenia celu. Zmniejsza szansę na sukces kolejnej reakcji celu o 15, jak również zmniejsza zasięg strzałów i zdolności celu o 1+1/10 INT jednostek (efekt nie kumuluje się).  Koszmary za plecami – istocie wydaje się, że tuż za jej plecami znajduje się nieznany mu koszmar. Musi wykonać test na Strach (10). Efekt działa raz na cel na 4 tury.  Zapadanie się – istota uważa, że grunt rozmywa się pod jego stopami. Zostaje spowolniony (2,1) (efekt nie kumuluje się).  Depresja – znacząco obniża nastrój istoty. Staje się nerwowa. Zmniejsza szansę na sukces umiejętności interpersonalnych celu o 10 na okres 1 godzinę (efekt nie kumuluje się). Poza tymi efektami, zyskujesz większą kontrolę nad mocą psychiczną. Kostka obrażeń zdolności rośnie do d8 (z d6). Alternatywnie, przy rzucaniu zdolności, możesz wybrać, by cel zdolności nie otrzymał od niej obrażeń, a jedynie mógł być ofiarą efektu „Uderzenia wizji”.",
      isPassive: true,
      puCost: 1,
    },
    "school:cien:uzdrowienie_cieni": {
      name: "Uzdrowienie Cieni",
      description:
        "Koncentrujesz w celu Energię Cienia, która go leczy, lecz zadaje również prawdziwe obrażenia w czasie. Obrażenia w czasie mogą się kumulować.\n\nTyp: natychmiastowe, obrażenia w czasie (2), prawdziwe\nWartość leczenia: 1d12-1+1/20 CHA\nObrażenia: 2 (mogą się kumulować)\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nZasięg: 10+1/20 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:cien:zanikanie": {
      name: "Zanikanie",
      description:
        "Otaczasz się mrokiem. Otrzymujesz +1 Pancerza do początku kolejnej tury. Na początku następnej tury wchodzisz w Ukrycie magiczne. Ukrycie to utrzymuje się maksymalnie przez 5 tur (30 sekund).\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 2 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:cierpienie:agonia": {
      name: "Agonia",
      description:
        "Rzucasz klątwę na wroga, która sprawia, że otrzymuje prawdziwe obrażenia na początku każdej swojej tury.\n\nTyp: natychmiastowe, obrażenia w czasie (3), prawdziwe\nObrażenia: 1d4+1/20 INT [Cień]\nKoszt: 3 Energii\nCzas rzucania: 0,5 tury\nZasięg: 8+1/20 INT\nSzansa: UM+10",
      isPassive: false,
      puCost: 1,
    },
    "school:cierpienie:aura_zepsucia": {
      name: "Aura Zepsucia",
      description:
        "Każdy przeciwnik, który rozpoczyna turę na polach wokół Czarnoksiężnika, otrzymuje klątwę „Zepsucie” na okres 2 tur. „Zepsucie” zadaje obrażenia w czasie na początku tury objętego celu (1/20 INT, prawdziwe). Kolejne nałożenie „Zepsucia” nie powoduje kumulacji efektu klątwy, a jedynie odświeżenie czasu jego trwania. Zdolność „Wyssanie Życia” nakłada na wroga ładunek „Zepsucia”.",
      isPassive: true,
      puCost: 2,
    },
    "school:cierpienie:chmura_cierpienia": {
      name: "Chmura Cierpienia",
      description:
        "Wywołujesz na obszarze eksplozję mieszanki magii Fel i Pustki. Wszystkie istoty na obszarze otrzymują obrażenia przebijające i muszą wykonać darmowy test na „Koncentrację” (Koncentracja - 25). Jeśli go nie zdadzą, zostają objęci zdolnością „Agonia”.\n\nTyp: natychmiastowe, obszarowe (5), przebijające\nObrażenia: 1d6+1/20 INT [Cień]\nKoszt: 5 Energii\nCzas rzucania: 1 tura\nZasięg: 8+1/20 INT\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:cierpienie:cierpienie_podstawy_korzystania_z_rozdzek_i_kosturow": {
      name: "Podstawy korzystania z różdżek i kosturów",
      description:
        "Umożliwia postaci prawidłowe korzystanie z różdżek. Używanie Kostura zwiększa szansę na sukces „Uniku” i „Parady” o 5.",
      isPassive: true,
      puCost: 1,
    },
    "school:cierpienie:cierpienie_studnia_dusz": {
      name: "Studnia Dusz",
      description:
        "Czarnoksiężnik uczy się kontrolować Energię zmarłych dusz. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
      isPassive: true,
      puCost: 2,
    },
    "school:cierpienie:dusza_spaczona_magia_otchlani": {
      name: "Dusza Spaczona Magią Otchłani",
      description:
        "Powodzenie w rzucaniu zdolności zwiększa szansę na sukces pierwszej zdolności (której rzucania podejmiesz się) w kolejnej turze o dodatkowe +5, jak również zwiększa obrażenia tej zdolności o +1.",
      isPassive: true,
      puCost: 1,
    },
    "school:cierpienie:gra_chaosu": {
      name: "Gra Chaosu",
      description:
        "Skracasz czas rzucania następnej zdolności o czasie rzucania 1 tury lub większym której się podejmujesz w tej turze o 0,5 tury. Zmniejsza jednak szansę na sukces tej zdolności o 15. Można użyć nie częściej niż raz na 3 tury.\n\nTyp: wzmocnienie\nKoszt: 1 Energii\nCzas rzucania: darmowe\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:cierpienie:kamien_zycia": {
      name: "Kamień Życia",
      description:
        "Zamykasz energię życiową istoty w postaci kryształu, kosztem jej życia. Można go użyć w celu przywrócenia sobie punktów Życia. Wymaga przeprowadzenia rytuału na istocie rozumnej posiadającej duszę. Nie można mieć przy sobie więcej niż 1+1/10 Poziomu kamieni Życia naraz. Wytworzenie:\n\nTyp: natychmiastowe\nKoszt: zatrzymuje bazową regenerację Energii.\nCzas rzucania: 60 - 1/5 INT minut\nWymaga: unieruchomionego, bezbronnego celu posiadającego duszę\nUżycie:\nTyp: użycie przedmiotu (inne)\nWaga: 0,05 j.\nWartość leczenia: 1d4+1/10 SPT poświęconej istoty\nKoszt: 1 Kamień Życia\nCzas rzucania: 0,5 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:cierpienie:nawiedzenie": {
      name: "Nawiedzenie",
      description:
        "Wysyłasz pocisk mrocznych wizji, które wywołują u wroga test na Odwagę-10.\n\nTyp: natychmiastowe, strach (10)\nKoszt: 3 Energii\nCzas rzucania: 0,5 tury\nZasięg: 6+1/20 INT\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:cierpienie:niestabilne_cierpienie": {
      name: "Niestabilne cierpienie",
      description:
        "Trafienie krytyczne wpływa na zdolność „Wyssanie Życia”: Zadaje 150% obrażeń i nakłada na cel zdolność „Agonia”.",
      isPassive: true,
      puCost: 1,
    },
    "school:cierpienie:oczy_inkwizytora": {
      name: "Oczy Inkwizytora",
      description:
        "Pasywna: Twoim narządem wzroku stają się dwie kule mocy Fel - Oczy Inkwizytora (by wykupić zdolność wymagany brak fizycznego narządu wzroku). Kule nie są fizycznie połączone z twoim ciałem, łączą się jednak z twoim umysłem. Kule te mają średnie około 15 cm i liczą się jako obiekty bardzo małe. Kąt widzenia Oczu Inkwizytora jest niemal identyczny z oryginalnymi oczami. Oczy mogą dzielić z Tobą zajmowane pole, lub oddalić się od Ciebie na odległość maksymalnie 5 j. - mogą swobodnie latać w tym promieniu: przemieszczenie oka jest akcją darmową, jednak nie możesz przemieścić ponownie oka do początku swojej kolejnej tury. Oczy liczą się jako elementy ciała postaci. Akcja ofensywa przeciw oku jest równoznaczna z akcją ofensywną przeciw Czarnoksiężnikowi, jednak z racji na bardzo mały rozmiar obiektu, szansa na sukces akcji typu „atak” i „strzał” mają karę do szansy na trafienie o wartości -10. Jeśli Czarnoksiężnik i jego Oko zostają objęci zdolnością obszarową, efekt nie mnoży się, gdyż liczą się oni jako jedna istota (wyjątek stanowią zdolności, których efekt zależy od ilości pól objętych obszarem, a Oczy nie dzielą aktualnie pola z Czarnoksiężnikiem. Nie można objąć zarówno Oka jak i Czarnoksiężnika efektem zwiększającym liczbę celów objętych efektem (np. „Rozpłatanie” czy „Wielostrzał”, gdyż Czarnoksiężnik i Oko Inkwizytora liczą się jako jedna istota.\n\nAktywna - „Spojrzenie Inkwizytora”: wystrzeliwujesz promień Energii z jednego z Oczu Inkwizytora. Zasięg zdolności jest liczony od obecnej pozycji Oka. Po użyciu tej zdolności (niezależnie od sukcesu rzutu na sukces) z jednego Oka, możesz jako akcję darmową powtórzyć użycie tej zdolności jako akcję darmową i wystrzelić z drugiego Oka Inkwizytora, jednak z szansą na sukces zmniejszoną o -15. Użycie „Spojrzenia Inkwizytora” liczy się jako akcja typu „Inne”. Z pojedynczego Oka można próbować oddać wystrzał nie więcej niż raz na turę.\n\nTyp: pocisk\nObrażenia: 1d6+1/20 INT [Fel] (+1 jeśli cel jest objęty zdolnością „Agonia”)\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nZasięg: 8+1/20 PER\nSzansa: „Spostrzegawczość” + 10",
      isPassive: false,
      puCost: 3,
    },
    "school:cierpienie:pietno_zepsucia": {
      name: "Piętno zepsucia",
      description:
        "Nakłada na wroga piętno. Kiedy otrzymuje on obrażenia, szansa na sukces jego akcji zmniejsza się do końca walki o 1 (Kumuluje się do maksymalnie 10).\n\nTyp: natychmiastowe, klątwa\nKoszt: 4 Energii\nCzas rzucania: darmowe\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:cierpienie:pryzmat_spaczenia": {
      name: "Pryzmat Spaczenia",
      description:
        "Rzucasz na wroga klątwę. Kiedy otrzyma on obrażenia od zdolności Czarnoksiężnika, połowa ich wartości (przed redukcją przez pancerz) zostanie zadana celom w rozbłysku. Efekt nie szkodzi Demonom.\n\nTyp: natychmiastowe, klątwa\nCzas działania: 3 tury\nKoszt: 2 Energii\nCzas rzucania: darmowe\nZasięg: 8+1/20 INT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:cierpienie:upiorna_osobliwosc": {
      name: "Upiorna Osobliwość",
      description:
        "Nakłada na wroga piętno. Jeśli w ciągu tury zadałeś mu przynajmniej 10 obrażeń, na jej koniec regenerujesz 1+1/20 STA Życia. Działa przez 5 tur. Kiedy cel zginie, przywracasz sobie 4 punkty Energii. Efektem może być objęty na raz maksymalnie 1 cel.\n\nTyp: natychmiastowe, klątwa\nKoszt: 3 Energii\nCzas rzucania: darmowe\nSzansa: UM",
      isPassive: false,
      puCost: 3,
    },
    "school:cierpienie:wyssanie_duszy": {
      name: "Wyssanie Duszy",
      description:
        "Pozbawienie wroga przytomności lub zabicie go zdolnością „Wyssanie Życia” przywraca dodatkowo 1d4 Energii. Jeśli używasz „Wyssania Życia” na istotę objętą „Agonią”, „Wyssanie Życia” zada obrażenia zwiększone o 1d4.",
      isPassive: true,
      puCost: 1,
    },
    "school:cierpienie:wyssanie_zycia": {
      name: "Wyssanie Życia",
      description:
        "Wystrzeliwuje magiczny pocisk, który zadaje obrażenia przebijające i przekazuje połowę wartości skradzionego Życia rzucającemu. Wróg musi wykonać darmowy test na „Wytrzymałość” – jeśli nie zda, obrażenia zdolności rosną o +1d4.\n\nTyp: natychmiastowe, przebijające\nObrażenia: 1d6+1/20 INT [Cień]\nKoszt: 3 Energii\nCzas rzucania: 1 tura\nSzansa: UM+10\nZasięg: 6+1/20 SPT",
      isPassive: false,
      puCost: 1,
    },
    "school:cierpienie:zepsuta_dusza": {
      name: "Zepsuta Dusza",
      description:
        "Powodzenie w rzuceniu zdolności zwiększa szansę na sukces pierwszej zdolności (której rzucania podejmiesz się) w następnej turze o 5.",
      isPassive: true,
      puCost: 1,
    },
    "school:cierpienie:zepsuta_sciezka": {
      name: "Zepsuta Ścieżka",
      description:
        "Wybierasz 3 punkty w zasięgu zdolności, które nie są zajmowane przez żadną istotę lub obiekt. Wytwarzasz na nich piętno widoczne tylko dla Ciebie. Kiedy jakaś istota wejdzie w jeden z punktów, wszystkie 3 punkty wybuchną energią zepsucia, stając się centrum obszaru (3). Wszystkie istoty na tych obszarach otrzymają obrażenia natychmiastowe przebijające, jak również zostaną objęte efektem obrażeń w czasie, który zadawać im będzie obrażenia przebijające przez 2 tury. Obrażenia różnych piętn nie kumulują się.\n\nTyp: natychmiastowe, przebijające, obrażenia w czasie (2)\nObrażenia (detonacja): 1d8+1/15 INT [Fel]\nObrażenia (w czasie): 1d4+1/20 INT [Cień]\nKoszt: 5 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM+5\nZasięg: 10",
      isPassive: false,
      puCost: 2,
    },
    "school:cierpienie:ziarno_zepsucia": {
      name: "Ziarno Zepsucia",
      description:
        "Kiedy trafiasz przeciwnika akcją ofensywną, możesz przekląć go (do użycia raz na turę). Obejmujesz go efektem obrażeń w czasie (1), który zada 1 punkt obrażeń prawdziwych na początku jego tury. Pierwsza kolejna akcja celu (nie reakcja) będzie miała szansę na sukces zmniejszoną o 5.",
      isPassive: true,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:cios_rycerza_smierci": {
      name: "Cios Rycerza Śmierci",
      description:
        "Twój „Cios Krzyżowca” otrzymuje jeden z bonusów (zależny od bonusu ze ścieżki poziomu 11-tego): Moc Krwi – „Cios w Serce”: Jeśli atak wzmocniony „Ciosem Krzyżowca” trafi cel (nie zostanie sparowany lub zablokowany), Rycerz Śmierci regeneruje 1 punkt Życia (2 punkty Życia w przypadku broni dwuręcznej). Trafienie krytyczne atakiem podstawowym wzmocnionym „Ciosem Krzyżowca” przywraca dodatkowo 1 punkt Życia. Moc Mrozu – „Mroźny Cios”: Usuwa koszt Energii „Ciosu Krzyżowca”. Jeśli cel trafiony „Ciosem Krzyżowca” opuści twoją strefę kontroli, możesz wyprowadzić w niego atak okazji bez kosztu reakcji. Jeśli cel zostanie trafiony tym atakiem okazji, zatrzyma się, a jego prędkość ruchów do początku jego następnej tury zostanie ustawiona na 0 (o ile jest duży lub mniejszy). Moc Nieczysta – „Cios Plagi”: Cios Krzyżowca staje się akcją darmową, której użycia można podjąć jedynie raz na turę, a szansa na sukces zdolności jest mniejsza o 10. Zmniejsza bonus do obrażeń zapewniany przez „Cios Krzyżowca” o 1. Trafiony atak wzmocniony „Ciosem Krzyżowca” przywraca Rycerzowi Śmierci 1 punkt Energii.",
      isPassive: true,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:cios_smierci": {
      name: "Cios Śmierci",
      description:
        "Wzmacniasz swój kolejny atak podstawowy mrocznymi mocami. Trafienie tym ciosem sprawia, że przywracasz sobie 2 punkty Życia i Energii. Szansa na trafienie krytyczne tego ciosu jest zwiększona o 15%. Jeśli cios trafi krytycznie, otrzymasz dodatkowo Osłonę o wartości 1/15 SPT + 1/15 STA do początku swojej następnej tury (jeśli objęty już jesteś osłoną, zwiększy się ona o tę wartość). Można użyć maksymalnie raz na turę.\n\nTyp: wzmocnienie ataku\nCzas rzucania: darmowa\nKoszt: 4 Mocy Runicznej\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:czarna_ksiega_smierci:czarna_ksiega_smierci_mroczna_sztuka_kontroli_zmarlych":
      {
        name: "Mroczna Sztuka Kontroli Zmarłych",
        description:
          "Zyskujesz możliwość ożywienia zwłok w sposób alternatywny. Możesz sprawić, by zwłoki nie rozpadały się po upływie 10 minut, a zamiast tego utrzymywały się dopóki Rycerz Śmierci jest przytomny. Za każde przywołane w ten sposób Ożywione Zwłoki, maksymalna Energia Rycerza Śmierci jest zmniejszona o 2. Po zniszczeniu Ożywionych Zwłok, Maksymalna Energia wraca do normy, jednak Energia obecna pozostaje na swoim poziomie. Możesz kontrolować w ten sposób maksymalnie 1+1/5 poziomu Ożywionych Zwłok.",
        isPassive: true,
        puCost: 0,
      },
    "school:czarna_ksiega_smierci:czarna_ksiega_smierci_oczy_ciemnosci": {
      name: "Oczy Ciemności",
      description:
        "Pozwala na dostosowanie oczu postaci do widzenia w absolutnej ciemności. Przez kolejne 10 minut, możesz widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.\n\nTyp: wzmocnienie\nKoszt: 1 Energii, wstrzymuje bazową regenerację Energii\nCzas rzucania: 0,5 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 0,
    },
    "school:czarna_ksiega_smierci:czarna_ksiega_smierci_ozywienie_zwlok": {
      name: "Ożywienie zwłok",
      description:
        "Przelewasz w pobliskie zwłoki zebraną Moc Runiczną, powołując je do służby jako Ożywione Zwłoki. Są mało stabilne i rozpadają się po niedługim czasie. Jeśli masz wystarczającą ilość zasobów, możesz wskrzesić na raz nawet 2+1/20 SPT zwłok (szansa na sukces akcji zmniejszona o 5 za każde dodatkowe zwłoki jakie chcesz reanimować).\n\nTyp: przywołanie\nCzas rzucania: 1 tura\nCzas przywołania: 10 minut\nKoszt: 2 Energii, 2 Mocy Runicznej (za 1 ożywione zwłoki)\nZasięg: 5+1/20 SPT\nSzansa: UM+10 (-5 za każde dodatkowe zwłoki)",
      isPassive: false,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:czarna_ksiega_smierci_studnia_dusz": {
      name: "Studnia Dusz",
      description:
        "Rycerz Śmierci uczy się kontrolować Energię dusz zmarłych. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
      isPassive: true,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:czarna_ksiega_smierci_walka_oburacz": {
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:glod_ostrza": {
      name: "Głód Ostrza",
      description:
        "Kiedy trafiasz wroga krytycznie, możesz dopłacić 2 punkty Mocy Runicznej, by zadać mu dodatkowo 1d8+1/20 SPT obrażeń przebijających [Śmierć] (obrażenia liczą się jako osobny efekt natychmiastowy). Zadaje 3-krotnie więcej obrażeń, jeśli cel traci przytomność, a jeśli cel umrze od tego ciosu, przywracasz sobie 2 punkty Mocy Runicznej.",
      isPassive: true,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:krwawy_pakt": {
      name: "Krwawy Pakt",
      description:
        "Rycerz Śmierci może rzucać swoje zdolności za koszt punktów Życia (zamiast Energii). Koszt jest w tym przypadku zwiększony o jedną (1) jednostkę.",
      isPassive: true,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:moc_runiczna": {
      name: "Moc Runiczna",
      description:
        "Rycerz Śmierci zyskuje dodatkowy zasób w postaci Mocy Runicznej (MR). Postać może mieć maksymalnie 6 punktów tego zasobu. Każdą walkę zaczynasz z połową maksymalnej Mocy Runicznej. Na koniec każdej tury walki generujesz 1 punkt Mocy Runicznej.",
      isPassive: true,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:mroczne_porazenie": {
      name: "Mroczne Porażenie",
      description:
        "Zdolność „Święte Porażenie” otrzymuje jeden z bonusów (zależny od bonusu ze ścieżki poziomu 11-tego): Moc Mrozu – „Ugryzienie Zimy”: zdolność „Święte Porażenie” zadaje obrażenia zwiększone o 1/15 INT, ale koszt jej użycia wzrasta o 1 Energii. Jeśli cel zdolności jest spowolniony, zdolność ma 40% szansy na zadanie 150% obrażeń i wygenerowanie dodatkowego ładunku „Lodowych Sopli” (rzut na sukces zdolności w zakresie od 01 do 40). Zdolności można użyć z sukcesem nie częściej niż raz na 3 tury. Moc Nieczysta – „Fala Zarazy”: wartość Pancerza celu trafionego przez „Święte Porażenie” (wykonany rzut na obrażenia) zostaje zmniejszona o 1 do początku kolejnej tury Rycerza Śmierci (redukcja Pancerza nalicza się po otrzymaniu obrażeń, więc nie obejmuje jeszcze obrażeń od tej zdolności). Na początku swojej kolejnej tury cel trafiony przez „Święte Porażenie” otrzyma 1d4+1/10 poziomu obrażeń prawdziwych. Zdolności można użyć z sukcesem nie częściej niż raz na 3 tury.",
      isPassive: true,
      puCost: 2,
    },
    "school:czarna_ksiega_smierci:natarcie_lodowca": {
      name: "Natarcie Lodowca",
      description:
        "Trafienie pojedynczego wroga przy pomocy ataku podstawowego dwa razy w przeciągu tury (wykonane zostały rzuty na obrażenia), powoduje generację 1 ładunku „Lodowych Sopli”.",
      isPassive: true,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:nieczysta_aura": {
      name: "Nieczysta Aura",
      description:
        "Wrogowie, którzy sąsiadują z Rycerzem Śmierci, mają swój Pancerz zredukowany o 1. Sojusznicy, którzy sąsiadują z Rycerzem Śmierci, regenerują pasywnie 1 punkt Życia na początku swojej tury. Efekt działa dopóki Rycerz Śmierci jest przytomny.",
      isPassive: true,
      puCost: 2,
    },
    "school:czarna_ksiega_smierci:ostateczne_unicestwienie": {
      name: "Ostateczne Unicestwienie",
      description:
        "Zdolność „Unicestwienie” otrzymuje jeden z bonusów (zależny od bonusu ze ścieżki poziomu 11-tego): Moc Krwi – „Rzeźnia”: jeśli cel został trafiony „Unicestwieniem” (wykonano rzut na obrażenia), Rycerz Śmierci odzyskuje 1d6 punktów Życia (wartość z kości z rzutu na obrażenia zdolności). Moc Mrozu – „Okrutny Mróz”: „Unicestwienie” może zostać jako akcja darmowa wzmocnione zdolnością „Cios Krzyżowca”. Cel trafiony „Unicestwieniem” (wykonano rzut na obrażenia) zostaje spowolniony (2,1).",
      isPassive: true,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:reka_cieni": {
      name: "Ręka Cieni",
      description:
        "Próbujesz przyciągnąć do siebie cel (duży lub mniejszy) wbrew jego woli. Wykonujesz przeciwstawny rzut na szansę zdolności przeciw „Wytrzymałości” celu. Za każdy stopień przewagi w teście, przyciągasz przeciwnika o 1j. w twoją stronę.\n\nTyp: natychmiastowe\nCzas rzucania: darmowe\nKoszt: 3 Energii, 1 Mocy Runicznej\nZasięg: 6+1/20 SPT\nSzansa: UM+15",
      isPassive: false,
      puCost: 2,
    },
    "school:czarna_ksiega_smierci:runy_smierci": {
      name: "Runy Śmierci",
      description:
        "Pasywna: Zwiększa maksymalną ilość Mocy Runicznej o 4. Za każdym razem, kiedy w promieniu 10 j. ginie istota (posiadająca duszę), generujesz dodatkowy punkt (1) Energii Runicznej. Aktywna: Chwytasz duszę wroga który stracił przytomność jednak nadal żyje, zadając jej dotkliwe obrażenia przebijające. Można użyć 1 raz na cel na dzień.\n\nTyp: natychmiastowe, przebijające\nObrażenia: 1d12+1/10 SPT [Śmierć]\nCzas rzucania: darmowe\nKoszt: 2 Energii\nZasięg: 3\nSzansa: UM+20",
      isPassive: false,
      puCost: 2,
    },
    "school:czarna_ksiega_smierci:sciezka_mrozu": {
      name: "Ścieżka Mrozu",
      description:
        "Otacza Cię przeraźliwe Zimno. Na okres działania zdolności zamrażasz całą wodę w promieniu 3 jednostek od siebie. W przypadku zamrażania powierzchni większych akwenów, grubość pokrywy lodowej wynosi 1 metr.\n\nTyp: wzmocnienie\nCzas rzucania: 0,5 tury\nCzas działania: 10 tur (można przedłużać jako akcję darmową, bez potrzeby rzutu na sukces akcji)\nKoszt: 5 Energii\nSzansa: UM+15",
      isPassive: false,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:sekrety_zza_grobu": {
      name: "Sekrety zza Grobu",
      description:
        "Daje dostęp do Drzewka talentów Rycerza Śmierci. Gracz sam wybiera, z którego z Drzewek (swojego czy Rycerza Śmierci) talent wybierze na danym poziomie. Możliwa jest zmiana do 2 wcześniej wybranych talentów w przypadku, jeśli wybór Ścieżki Rycerza Śmierci wystąpił po poziomie 5.",
      isPassive: true,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:tarcza_antymagiczna": {
      name: "Tarcza Antymagiczna",
      description:
        "Kiedy twoje życie spadnie poniżej 25% wartości maksymalnej, otrzymujesz Tarczę Antymagiczna. Tarcza może pochłonąć wszystkie obrażenia magiczne (łącznie z prawdziwymi) do wartości 10+1/5 SPT, jak również chroni przed efektami kontroli tłumu. Utrzymuje się do początku następnej tury Rycerza Śmierci. Może aktywować się raz na godzinę.",
      isPassive: true,
      puCost: 2,
    },
    "school:czarna_ksiega_smierci:unicestwienie": {
      name: "Unicestwienie",
      description:
        "Postać wyprowadza bezwzględny cios w walce wręcz, który jest niemożliwy do zniweczenia blokiem czy reakcją. Każdy trafiony atak podstawowy (wykonano rzut na obrażenia) zwiększa szansę na sukces najbliższego użycia tej zdolności o +5, jak również zmniejsza koszt jej Energii o 1 (bonusy mijają po 1 minucie bez wyprowadzenia ataku podstawowego).\n\nTyp: uderzenie\nObrażenia: 1d6+6 [fizyczne]\nCzas rzucania: darmowe\nKoszt: 8 Energii, 2 Życia, 1 Mocy Runicznej\nSzansa: WS + MBB – 30",
      isPassive: false,
      puCost: 2,
    },
    "school:czarna_ksiega_smierci:wir_smierci": {
      name: "Wir Śmierci",
      description:
        "Modyfikator obrażeń twoich ataków bronią jednoręczną do walki wręcz korzystającej z Siły rośnie do +1/15 STR (zamiast być równy +1/20 STR). Jeśli korzystasz z dwóch broni jednoręcznych, możesz zwiększyć koszt Ciosu Krzyżowca o 2 Energii, by ten objął swoim efektem ataki obiema z broni.",
      isPassive: true,
      puCost: 1,
    },
    "school:czarna_ksiega_smierci:wstega_smierci": {
      name: "Wstęga Śmierci",
      description:
        "Wysyłasz we wroga pocisk Energii, która zadaje mu obrażenia prawdziwe i przywraca Ci ilość punktów Życia równą zadanym obrażeniom.\n\nTyp: pocisk, prawdziwe\nObrażenia: 1d8+1/20 SPT [Śmierć]\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii, 5 Mocy Runicznej\nZasięg: 6+1/20 SPT\nSzansa: UM+15",
      isPassive: false,
      puCost: 2,
    },
    "school:czarna_ksiega_smierci:zamarzniete_pustkowia": {
      name: "Zamarznięte Pustkowia",
      description:
        "Otaczasz się lodowatą wichurą. Wszystkie istoty na sąsiednich polach otrzymują na początku swojej tury obrażenia przebijające. Jeśli otrzyma jednorazowo 4 lub więcej obrażeń od tej zdolności, jego szansa na sukces kolejnej akcji spada o 10. Utrzymuje się maksymalnie 3 tury (licząc od kolejnej tury rycerza, do końca ostatniej tury).\nPodczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.\n\nTyp: natychmiastowe, Podtrzymywane (3), przebijające\nCzas rzucania: darmowe\nObrażenia: 1d4+1/20 SPT [Lód]\nKoszt: 4 Energii, 1 Mocy Runicznej (aktywacja) / 1 Mocy Runicznej (podtrzymywanie)\nSzansa: UM+15 (aktywacja), UM+25 (na początku każdej tury podtrzymania)",
      isPassive: false,
      puCost: 2,
    },
    "school:czarna_ksiega_smierci:zbeszczeszczajace_objecia": {
      name: "Zbeszczeszczające Objęcia",
      description:
        "Zdolność „Konsekracja” otrzymuje jeden z bonusów (zależny od bonusu ze ścieżki poziomu 11-tego): Moc Krwi – „Zagotowanie Krwi”: zdolność „Konsekracja” nie jest już zdolnością działającą na obszar (4), a zamiast tego jest zdolnością typu rozbłysk (która działa jednak jedynie na wybrane przez Rycerza Śmierci cele). Czas rzucania „Konsekracji” zostaje skrócony do 0,5 tury, a jej koszt zmniejszony o 1 Energii za każdy trafiony cel. Każda istota trafiona „Konsekracją” zwiększa obrażenia kolejnego trafionego ataku podstawowego o +1 (efekt kumuluje się do maksymalnie +5 i utrzymuje się do 1 minuty). Moc Nieczysta – „Śmierć i Rozkład”: zwiększa obszar „Konsekracji” do obszarowe (7). Wszystkie cele, które otrzymały obrażenia od zdolności otrzymują na początku 3 swoich kolejnych tur 1/15 SPT punktów obrażeń prawdziwych (kolejne nałożenia efektu odświeżają czas działania, wartość obrażeń natomiast nie kumuluje się). Zmniejsza koszt Energii „Konsekracji” o 2 punkty.",
      isPassive: true,
      puCost: 1,
    },
    "school:demonologia:demoniczna_sila": {
      name: "Demoniczna Siła",
      description:
        "Wzmacnia przywołane przez Ciebie demony, zwiększając ich szanse na sukces w tej turze o 10. Można użyć raz na turę.\n\nTyp: wzmocnienie\nKoszt: 3 Energii\nCzas rzucania: darmowa\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:demonologia:demoniczne_przejscie": {
      name: "Demoniczne Przejście",
      description:
        "Czarnoksiężnik otwiera portal do pobliskiego punktu. Przez owe przejście może przejść każdy (działa w obie strony). Użycie portalu w celu przejścia przez niego zajmuje 0,5 tury. Osoba przechodząca przez portal musi wykonać rzut na Koncentrację. Jeśli go nie zda, zostaje otumaniona od nadmiaru Energii Fel zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej. Przez najbliższe 3 tury (począwszy od tej) jej szansa na sukces wszystkich akcji zostanie zmniejszona o 5. Portal utrzymuje się do końca walki. Może być otwarte na raz maksymalnie jedno Demoniczne Przejście.\n\nTyp: portal\nCzas rzucania: darmowa\nKoszt: 4 Energii\nZasięg pierwszego portalu: 5+1/20 INT\nZasięg drugiego portalu: 12+1/10 INT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:demonologia:demoniczny_pocisk": {
      name: "Demoniczny Pocisk",
      description:
        "Pocisk Demonicznej Energii, który zadaje dodatkowo 1d4 punkty obrażeń, za każde 2 demony, przez Ciebie kontrolowane.\n\nTyp: pocisk\nObrażenia: 1d4+1/20 INT [Fel]\nKoszt: 3 Energii\nCzas rzucania: 1 tura\nZasięg: 8+1/20 PER\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:demonologia:imp_lozja": {
      name: "Imp-lozja",
      description:
        "Ciskasz pocisk magicznej energii, który zadaje prawdziwe obrażenia. Przywołuje Impy w liczbie równej zadanym obrażeniom (nie więcej niż 4 Impy). Impy utrzymują się przez 2 tury. Impy pojawiają się przy celu trafienia. Jeśli cel uniknie trafienia, następuje rzut na przywołanie samych Impów w odległości maksymalnego zasięgu zdolności.\n\nTyp: pocisk, prawdziwe, przywołanie\nObrażenia: 1d4+1/20 INT [Fel]\nKoszt: 4 Energii\nCzas rzucania: 1 tura\nZasięg: 6+1/20 INT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:demonologia:mistrzostwo_przywolania_pomniejszego_demona": {
      name: "Mistrzostwo Przywołania Pomniejszego Demona",
      description:
        "Wiedza Czarnoksiężnika pozwala mu przywoływać Pomniejsze Demony z ich pełną siłą. Każdy ze standardowych Pomniejszych Demonów otrzymuje dodatkowe bonusy: 1. Szef Impów – zwiększa Maksymalne Życie o +4, a jego Energię o +2. Szansa na sukces ataku i strzału podstawowego tego demona rośnie o +10, jeśli swoje bonusy zapewnia mu „Odwaga w liczbie”. 2. Sukkub – zwiększa Maksymalne Życie o +4, zasięg ruchów o +1/+1/+3, jak również szansę na trafienie ataku podstawowego o +5. Zwiększa szansę na sukces „Uwiedzenia” do 70% (zamiast 55%). 3. Strażnik Gniewu – zwiększa Maksymalne Życie o +7, Pancerz o +1, a szanse na sukces ataku podstawowego o +10. „Natarcie Legionu” pozwala na wyprowadzenie 3 darmowych ataków podstawowych (zamiast 2), a kara do obrażeń nakładana przez tą zdolność zmniejsza się do -1. 4. Strażnik Spaczenia – zwiększa Maksymalne Życie o +8, Pancerz o +1, obrażenia ataku podstawowego o +2, a szansę na trafienie krytyczne o +6%. Trafienie ataku podstawowego w zakresie połowy wartości trafienia krytycznego zadaje 200% obrażeń (zamiast 150%). 5. Ogar Spaczenia – zwiększa Maksymalne Życie o +6, Odporność na Magię o +2 a szansę na trafienie ataku podstawowego o +5. Szansa na sukces „Łowcy Magów” rośnie do 45% (zamiast 30%), a próg dodatkowych efektów wzrasta do 01-15 (zamiast 01-10). Po udanym pożarciu zaklęcia wroga, kolejny atak podstawowy Ogara Spaczenia (w tej lub kolejnej turze) może zadać swojemu celowi +1d4+1 punktów obrażeń [Fel]. 6. Wędrowiec Pustki – zwiększa Maksymalne Życie o +12, wartość bloku do 20% (zamiast 15%), jak również obrażenia ataku podstawowego do 1d6+2 (zamiast 1d4+1). Dodatkowo, wiedza na temat mieszkańców Wirującej Otchłani pozwala Czarnoksiężnikowi przywoływać jako swoje Pomniejsze Demony dodatkowe istoty, które poszerzają pulę wyboru. Przy losowaniu przyzwanego Pomniejszego Demona postać rzuca 1d10 i wybiera z całości puli: 7. Biesun 8. Mo’arg Inżynier 9. Bestia Spaczenia 10. Nietoperz Spaczenia",
      isPassive: true,
      puCost: 2,
    },
    "school:demonologia:oko_kilrogga": {
      name: "Oko Kilrogga",
      description:
        "Przywołujesz Oko Kilrogga, które jest twoim zwiadowcą. Jego wzrok jest twoim wzrokiem. Możesz kontrolować na raz maksymalnie 1 Oko. Kontrola Oka to akcja darmowa. Odwołanie Oka przed czasem zajmuje 0,5 tury (akcja Inna).\n\nTyp: przywołanie\nKoszt: 2 Energii + 1 Energii na początku każdej tury\nCzas przywołania: 10 minut (60 tur)\nCzas rzucania: 1 tura\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:demonologia:ponury_pakt": {
      name: "Ponury Pakt",
      description:
        "Odsyłasz przyjaznego Demona z powrotem do Wirującej Pustki. Otrzymujesz osłonę o wartości aktualnego życia Demona. Osłona utrzymuje się przez okres 5 tur (licząc od kolejnej tury czarnoksiężnika, do końca ostatniej tury). Demon nie mógł wykonać akcji w tej turze.\n\nTyp: natychmiastowe\nKoszt: 2 Energii\nZasięg: 6+1/20 INT\nCzas rzucania: 0,5 tury\nSzansa: UM+15",
      isPassive: false,
      puCost: 1,
    },
    "school:demonologia:ponury_rumak": {
      name: "Ponury Rumak",
      description:
        "Przywołujesz Ponurego Rumaka, które może być twoim Wierzchowcem. Jego wzrok jest twoim wzrokiem. Demon nie pozwala innym istotom, by go ujeżdżały, chyba, że Czarnoksiężnik wydał mu inne polecenie. Po zniknięciu Demona, Maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się.\n\nTyp: przywołanie\nKoszt: zmniejsza maksymalną Energię na czas przywołania o 3\nCzas przywołania: do odwołania (1 tura (Akcja typu „Inne”)) lub do snu / utraty przytomności\nCzas rzucania: 1 minuta\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:demonologia:przywolanie_impa_kawalerzysty": {
      name: "Przywołanie Impa Kawalerzysty",
      description:
        "Przywołujesz Impa Kawalerzystę, który w momencie przywołania wykona wykonać w dowolny cel w swoim zasięgu ruchów akcję „Szarża”. Za każdym razem, gdy któryś z twoich Impów trafia cel, obniża to koszt użycia następnego „Przywołania Impa Kawalerzysty” o 1. Imp utrzymuje się 2 tury (licząc od kolejnej tury czarnoksiężnika, do końca ostatniej tury). Można użyć maksymalnie raz na 3 tury.\n\nTyp: przywołanie\nKoszt: 5 Energii\nCzas rzucania: darmowe\nZasięg: 3+1/20 INT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:demonologia:przywolanie_impow": {
      name: "Przywołanie Impów",
      description:
        "Otwierasz portal do Wirującej Pustki i przywołujesz 1d4 Impów. Impy utrzymują się przez 2 tury. Po rzuceniu szansy na sukces możesz dopłacić 2 Energii i zużyć dodatkowe 0,5 tury, by przywołać o 2 Impów więcej.\n\nTyp: przywołanie\nKoszt: 2 Energii\nCzas rzucania: 0,5 tury\nZasięg: 4+1/20 INT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:demonologia:przywolanie_pomniejszego_demona": {
      name: "Przywołanie Pomniejszego Demona",
      description:
        "Przywołujesz Pomniejszego Demona, który będzie Ci towarzyszył, aż do odwołania lub do uśnięcia / utraty przytomności przez Czarnoksiężnika. Można kontrolować jednego Pomniejszego Demona na raz. Demon jest losowy, zależny od rzutu (1d6). Rzut w zakresie 01-15 przy próbie przywołania pozwala na wybór Demona. Możesz rzucać tę zdolność przez 1 minutę – po tym czasie możesz wybrać, jaki Demon się ukaże. Po zniknięciu Demona, Maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się. 1. Szef Impów 2. Sukkub 3. Strażnik Gniewu 4. Strażnik Spaczenia 5. Ogar Spaczenia 6. Wędrowiec Pustki\n\nTyp: przywołanie\nCzas rzucania: 1 tura / 1 minuta\nCzas przywołania: do odwołania (1 tura (Akcja typu „Inne”)) lub do snu / utraty przytomności\nKoszt: zmniejsza maksymalną Energię na czas przywołania o 3\nZasięg: 3\nSzansa: UM + 15",
      isPassive: false,
      puCost: 2,
    },
    "school:demonologia:przywolanie_wiekszego_demona": {
      name: "Przywołanie Większego Demona",
      description:
        "Czarnoksiężnik sięga swoją mocą do samych czeluści Wirującej Pustki, by wezwać Większego Demona, który będzie towarzyszył mu przez okres 10 minut. Wybierasz jednego z poniższych Demonów: 1. Imp-ulsywna Matka 2. Inkwizytor 3. Mroczny Patrzący 4. Imp-erator 5. Strażnik Zagłady\n\nTyp: przywołanie\nKoszt: 15 Energii, 1 Kamień Życia\nCzas rzucania: 1 tura\nZasięg: 3+1/20 INT\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:demonologia:przyzwanie_poteznego_infernala": {
      name: "Przyzwanie Potężnego Infernala",
      description:
        "Na wybrany punkt spada z Niebios Potężny Infernal, zadając obrażenia obszarowe i mając szansę na ogłuszenie. Przywołuje Potężnego Infernala na okres 1d4+1/20 INT tur. Jest on pod twoją kontrolą. Można kontrolować jedynie jednego Potężnego Infernala na raz. Potem będzie ci towarzyszył, aż do powrotu do Wirującej Pustki.\n\nTyp: przywołanie, pocisk, obszarowe (3), ogłuszenie (10)\nObrażenia: 1d10+2+1/10 INT [Fel]\nKoszt: 10 Energii\nCzas rzucania: 1 Tura\nZasięg: 10+1/20 INT\nSzansa: UM",
      isPassive: false,
      puCost: 3,
    },
    "school:demonologia:rytual_komunikacji_z_wirujaca_otchlania": {
      name: "Rytuał Komunikacji z Wirującą Otchłanią",
      description:
        "Doświadczenie w Mocy Fel i kontaktach z Demonami umożliwia Ci komunikację z Wirującą Otchłanią. Po 30 minutowym przygotowaniu, możesz wysłać wiadomość głosową prosto do Wymiaru Wirującej Otchłani. Możesz próbować nadać ją do konkretnego Demona lub „w eter”. Demon, który usłyszy wiadomość może odpowiedzieć Ci, a nawet wdać się w konwersację.\n\nTyp: natychmiastowe\nKoszt: 2 Punkty Przygotowania, 15 Energii + brak regeneracji Energii w czasie komunikacji\nCzas rzucania: 30 minut\nSzansa: pewne",
      isPassive: false,
      puCost: 0,
    },
    "school:demonologia:wybuchowa_imp_reza": {
      name: "Wybuchowa Imp-reza",
      description:
        "Wysyłasz jednego z przywołanych przez siebie Impów, by wysadził się w cel, zadając mu obrażenia. Można użyć raz na turę. Powoduje zniknięcie użytego Impa w przypadku powodzenia zdolności. Imp nie mógł wykonać innej akcji w tej turze.\n\nTyp: pocisk\nObrażenia: 1d8+1/10 INT [Fel]\nKoszt: 3 Energii\nCzas rzucania: darmowe\nZasięg: 3 jednostki od Impa\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:dyscyplina:blogoslawiona_gorliwosc": {
      name: "Błogosławiona Gorliwość",
      description:
        "Skupiasz energię swojej wiary, by twoja następna zdolność, jaką użyjesz w tej turze miała czas rzucania skrócony o 0,5 tury, a jej zasięg użycia (o ile nie jest to zdolność typu „Uderzenie”) zostaje zwiększony o 3 j.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 1 Energii + 1 Punkt Przygotowania\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:dyscyplina:duchowe_przewodzenie": {
      name: "Duchowe Przewodzenie",
      description:
        "Kiedy twój sojusznik wykonuje test na sukces umiejętności podstawowej, o której próbie podjęcia wiesz, możesz go dotknąć i pobłogosławić, zwiększając jego szansę na sukces o 10. Można użyć nie częściej niż raz na minutę.",
      isPassive: false,
      puCost: 0,
    },
    "school:dyscyplina:dyscyplina_podstawy_korzystania_z_rozdzek_i_kosturow": {
      name: "Podstawy korzystania z różdżek i kosturów",
      description:
        "Umożliwia postaci prawidłowe korzystanie z różdżek. Używanie Kostura zwiększa szansę na sukces „Uniku” i „Parady” o 5.",
      isPassive: true,
      puCost: 1,
    },
    "school:dyscyplina:dyscyplina_samodyscyplina": {
      name: "Samodyscyplina",
      description:
        "Zwiększa odwagę o 10. Zdanie testu na odwagę przywraca 1d4 punkty Energii.",
      isPassive: true,
      puCost: 1,
    },
    "school:dyscyplina:kontrola_nad_soba": {
      name: "Kontrola nad sobą",
      description:
        "Gdy zniszczona zostanie osłona zapewniona przez „Słowo Mocy: Tarcza” lub „Słowo Mocy: Bariera”, Kapłan odzyskuje ładunek „Kontroli” (maksymalnie 5). Kiedy Kapłan posiądzie 5 ładunków „Kontroli”, będzie mógł je zużyć, by przerzucić swój dowolny rzut.",
      isPassive: true,
      puCost: 1,
    },
    "school:dyscyplina:krzyz_plomieni": {
      name: "Krzyż Płomieni",
      description:
        "Zadaje obrażenia na planie Krzyża o wymiarach 3x3. Kapłan przywraca sobie 1d(liczba zranionych wrogów) punktów Energii.\n\nTyp: natychmiastowe\nObrażenia: 1d4+1/10 SPT [Moc Święta]\nZasięg: 8\nKoszt: 3 Energii\nCzas rzucania: 1 tura\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:dyscyplina:odnowienie": {
      name: "Odnowienie",
      description:
        "Kiedy ty lub sojusznik objęty „Słowem Mocy: Tarcza” lub „Słowem Mocy: Bariera” rozpoczynacie turę, regenerujecie 1d4 punkty Życia.",
      isPassive: true,
      puCost: 2,
    },
    "school:dyscyplina:pokuta": {
      name: "Pokuta",
      description:
        "Kapłan skupia Siłę swojej Woli, zadając wrogowi obrażenia pociskiem Świętej Mocy. Możesz też użyć na sojuszniku, by przywrócić mu ilość Życia równą obrażeniom zdolności. Można użyć raz na 3 tury.\n\nTyp: pocisk, grad (3)\nObrażenia: 1d6+1/20 SPT [Moc Święta]\nZasięg: 8\nKoszt: 3 Energii\nCzas rzucania: 1 Tura\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:dyscyplina:sila_ducha": {
      name: "Siła Ducha",
      description:
        "Zbierasz wokół sojusznika (lub siebie) moc magiczną, która na początku jego najbliższej tury uwolni się i odepchnie wszystkie pobliskie istoty (duże lub mniejsze) o 1d4+1/20 SPT jednostek od celu zdolności. Można użyć raz na 4 tury. Efekt tej zdolności nie generuje wobec odrzuconych celów ataków okazji.\n\nTyp: wzmocnienie\nZasięg: 10\nKoszt: 3 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:dyscyplina:slowo_mocy_bariera": {
      name: "Słowo Mocy: Bariera",
      description:
        "Otaczasz sojuszników na obszarze tarczą mocy, które zapewnia im osłonę. Osłona utrzymuje się 3 tury (licząc od kolejnej tury każdego celu, do końca ostatniej tury).\n\nTyp: natychmiastowe, obszarowe (5), osłona\nWartość: 1d6+1+1/20 SPT\nZasięg: 10\nKoszt: 6 Energii\nCzas rzucania: 1 tura\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:dyscyplina:slowo_mocy_hart": {
      name: "Słowo Mocy: Hart",
      description:
        "Zwiększasz maksymalne Życie wszystkich sojuszników na obszarze o 2+1/20 SPT na okres 10 minut.\n\nTyp: wzmocnienie, obszarowe (5)\nZasięg: 10\nKoszt: 4 Energii\nCzas rzucania: 1 tura\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:dyscyplina:slowo_mocy_nagana": {
      name: "Słowo Mocy: Nagana",
      description:
        "Wzmacniasz swoją kolejną „Pokutę” lub „Porażenie”. Zadadzą one dodatkowe obrażenia i przebiją cel, zadając obrażenia wrogowi znajdującemu się za nim. Można użyć raz na turę.\n\nTyp: wzmocnienie, przeszycie (1)\nObrażenia dodatkowe: 1+1/20 SPT\nCzas rzucania: darmowe\nKoszt: 4 Energii (Pokuta) / 2 Energii (Porażenie)\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:dyscyplina:slowo_mocy_tarcza": {
      name: "Słowo Mocy: Tarcza",
      description:
        "Obejmujesz sojusznika Boską opieką. Zapewniasz mu osłonę, która pochłonie przychodzące obrażenia. Utrzymuje się przez 3 tury (licząc od kolejnej tury Kapłana, do końca ostatniej tury).\n\nTyp: natychmiastowe\nWartość: 1d8+1+1/10 SPT\nZasięg: 10\nKoszt: 3 Energii\nCzas rzucania: 1 Tura\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:dyscyplina:slowo_mocy_zapal": {
      name: "Słowo Mocy: Zapał",
      description:
        "Przepełniasz cel uświęconą motywacją, a jego ruchy zostają przyspieszone. Cel zyskuje na czas działania zdolności dodatkowe 0,5 tury na turę.\n\nTyp: wzmocnienie\nZasięg: 6\nKoszt: 6 Energii\nCzas rzucania: 1 tura\nCzas działania: 3 tury\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:dyscyplina:umocnienie": {
      name: "Umocnienie",
      description:
        "Jeśli wszystkie 3 pociski „Pokuty” trafią w cel, otrzyma on dodatkowo 1d6 obrażeń prawdziwych, a wszystkie cele objęte „Znakiem Pokutnika” otrzymają dodatkowo 2 punkty Energii.",
      isPassive: true,
      puCost: 2,
    },
    "school:dyscyplina:wieksza_pokuta": {
      name: "Większa Pokuta",
      description:
        "Obrażenia zdolności „Pokuta” rosną do 1d8+1/20 SPT. Awanse (6): Obrażenie zdolności „Pokuta” rosną do 1d10+1/20 SPT.",
      isPassive: true,
      puCost: 0,
    },
    "school:dyscyplina:zarzut": {
      name: "Zarzut",
      description:
        "Zadajesz wrogowi dotkliwe obrażenia i zmniejszasz Jego szanse na sukces wszystkich akcji w kolejnej turze o 15. Można użyć raz na 4 tury.\n\nTyp: natychmiastowe, klątwa (1)\nObrażenia: 1d10+1/10 CHA [Moc Święta]\nZasięg: 8\nKoszt: 4 Energii\nCzas rzucania: 1 tura\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:dyscyplina:znak_pokutnika": {
      name: "Znak Pokutnika",
      description:
        "Objęcie sojusznika działaniem zdolności „Słowa Mocy: Tarcza”, „Słowa Mocy: Bariera” i „Słowa Mocy: Blask” zapewnia ładunek Znaku Pokutnika na celu, który utrzymuje się przez 2 tury (licząc od kolejnej tury Kapłana, do końca ostatniej tury). Kiedy zadajesz obrażenia wybranemu wrogowi przy pomocy „Pokuty”, przywracasz Życie wszystkim celom objętym „Znakiem Pokutnika” o wartość 2+1/20 SPT za każde uderzenie „Pokuty”.",
      isPassive: true,
      puCost: 2,
    },
    "school:dzikosc:dzika_furia": {
      name: "Dzika Furia",
      description:
        "Skaczesz pomiędzy celami będącymi w zasięgu, zadając każdemu z nich ataki podstawowe. Można zaatakować w ten sposób maksymalnie 3+1/10 AGY celów. Wymaga przebywania w formie Kota lub Niedźwiedzia. Skoki nie generują ataków okazji. Zasięg skoku liczy się do celu najbliższego ataku (pierwszy atak od siebie, kolejne od poprzedniego celu). Można doskakiwać do celów obok których nie ma wolnego pola, o ile pozostaje nad nim przestrzeń, zdolna pomieścić użytkownika. Ostatni cel zdolności musi mieć obok siebie wolne pole.\n\nTyp: uderzenie, translokacja\nObrażenia: atak podstawowy [fizyczne]\nKoszt: 5 Energii\nZasięg skoku: 2+1/10 AGY (Forma Kota) lub 2+1/15 AGY (Forma Niedźwiedzia)\nCzas rzucania: 1 tura\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:dzikosc:dzika_regeneracja": {
      name: "Dzika Regeneracja",
      description:
        "Regenerujesz 10% swojego maksymalnego Życia (zaokrąglane do góry) na początku 3 kolejnych tur. Nie kumuluje się.\n\nTyp: wzmocnienie\nKoszt: 6 Energii\nCzas rzucania: darmowe\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:dzikosc:dziki_ryk": {
      name: "Dziki ryk",
      description:
        "Zwiększasz obrażenia zadawane przez kolejny atak podstawowy swój oraz twoich sojuszników w zasięgu.\nUżycie wymaga przebywania w jednej ze Zwierzęcych Form. Można użyć raz na 4 tury.\n\nTyp: natychmiastowe, okrzyk\nBonus: 1+1/20 AGY\nZasięg: 5+1/20 CHA\nCzas rzucania: darmowe\nKoszt: 5 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:dzikosc:dzikosc": {
      name: "Dzikość",
      description:
        "Zadaje obrażenia magiczne równe atakowi podstawowemu w obecnej formie. Użycie wymaga przebywania w Formie Kota lub Formie Niedźwiedzia.\n\nTyp: pocisk\nObrażenia: atak podstawowy [natura]\nKoszt: 3 Energii\nCzas rzucania: 0,5 tury\nZasięg: 3\nSzansa: WS + MBB",
      isPassive: false,
      puCost: 1,
    },
    "school:dzikosc:dzikosc_zamaszysty_cios": {
      name: "Zamaszysty cios",
      description:
        "Twój kolejny atak podstawowy zada obrażenia dodatkowym celom będącym w zwarciu (jednemu za każde dwa stopnie sukcesu). Użycie wymaga przebywania w Formie Kota lub Formie Niedźwiedzia.\n\nTyp: wzmocnienie ataku\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:dzikosc:forma_jelenia": {
      name: "Forma Jelenia",
      description:
        "Przemieniasz się w szybkiego Jelenia, który sprawnie przemieszcza się po polu walki, a jeszcze skuteczniej w czasie długich podróży. Powrót do postaci bazowej zabiera 0,5 tury.\n\nTyp: transformacja\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne\nŻycie: forma bazowa\nDodatkowy pancerz: brak\nObrażenia: 1d6+1/20 STA [fizyczne]\nNie można używać zdolności. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych\nprzedmiotów z ekwipunku.\n\nForma Jelenia (Podróżna):\nUdźwig jeźdźca: </= średni\nZasięg Ruchów: 5/8/13\nUdźwig sprzętu: +4 j.\n\nInne efekty:\n„Potężna Szarża” (pasywna) – bonus obrażeń od Szarży wynosi 1d4+1/10 AGY (zamiast standardowego modyfikatora obrażeń)\n\n„Stały rozmiar” (pasywna) – istota liczy się jako duża (niezależnie od pierwotnego rozmiaru Druida).\n\n„Forma podróżna” (pasywna) – jeśli zasięgi ruchów postaci są równe lub większe zasięgom ruchów tej transformacji, podczas przemiany postać zyskuje zamiast ich bonus do zasięgów ruchu o wartości +1/+2/+4.\n\nWszystkie juki i przedmioty znajdujące się na udźwigu Druida w tej formie spadają na ziemię, kiedy ten wychodzi z tej formy.\nJeśli Druid wychodzi z tej formy, kiedy inna istota dosiada go, istota dosiadająca musi wykonać test na Akrobatykę – jeśli nie zda zostaje powalony na ziemię i otrzymuje 1d4 obrażeń prawdziwych.",
      isPassive: false,
      puCost: 0,
    },
    "school:dzikosc:forma_kota": {
      name: "Forma Kota",
      description:
        "Przemienia Druida w postać drapieżnego Kota, który jest niezwykle niebezpieczny. Powrót do postaci bazowej zabiera 0,5 tury.\n\nTyp: transformacja\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne\nŻycie: forma bazowa\nObrażenia: 1d10+1/15 AGY [fizyczne]\nZasięg ruchów: +0/+0/+1\nMożna wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku.",
      isPassive: false,
      puCost: 1,
    },
    "school:dzikosc:forma_morsa": {
      name: "Forma Morsa",
      description:
        "Przemienia Druida w postać grubego morsa, który jest w stanie zwinnie poruszać się pod wodą, jak również wstrzymać oddech na godzinę. Powrót do postaci bazowej zabiera 1 turę.\n\nTyp: transformacja\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne\nŻycie: forma bazowa\nDodatkowy pancerz: +1\nObrażenia: brak\nZasięg ruchów: +2/+3/+5 (w wodzie) -1/-2/-3 (na lądzie)\nNie można wykonywać zdolności. Można rozmawiać i używać umiejętności. Nie można używać broni ani\ninnych przedmiotów z ekwipunku. ",
      isPassive: false,
      puCost: 1,
    },
    "school:dzikosc:forma_niedzwiedzia": {
      name: "Forma Niedźwiedzia",
      description:
        "Przemienia Druida w postać potężnego Niedźwiedzia, który jest niezwykle wytrzymały. Powrót do postaci bazowej zabiera 0,5 tury.\n\nTyp: transformacja\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne\nŻycie: forma bazowa + 2\nDodatkowy pancerz: +2\nObrażenia: 1d6+1/15 STR [fizyczne]\nZasięg ruchów: -1/+1/+1\nMożna wykonywać jedynie zdolności z księgi Dzikości oraz typu „Inne”. Można rozmawiać i używać umiejętności. Nie można używać broni ani innych przedmiotów z ekwipunku. ",
      isPassive: false,
      puCost: 1,
    },
    "school:dzikosc:forma_wrony": {
      name: "Forma Wrony",
      description:
        "Przemienia Druida w postać skrzydlatej wrony, który jest w stanie latać. Zasięg lotu na turę jest równy zasięgowi Biegu+1. Za każdą turę zakończoną w locie Druid zużywa 1 punkt Kondycji. Powrót do postaci bazowej zabiera 0,5 tury.\n\nTyp: transformacja\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne\nŻycie: forma bazowa\nObrażenia: 1d4+1/20 AGY\nZasięg ruchów: -/-/+1 (w powietrzu) -1/-/- (na lądzie)\nNie można wykonywać zdolności i rozmawiać. Można używać umiejętności nie wymagających mowy. Nie można używać broni ani innych przedmiotów z ekwipunku. Rozmiar Wrony to 1/2 rozmiaru pierwotnego Druida. Można przenosić przedmioty o masie do 1+1/20 STR jednostek.\n\nAwanse (3): Postać przywykła do lotów na większe odległości. W sytuacjach poza walką, koszt Kondycji utrzymania się w locie spada do 1 na minutę.\nAwanse (6): W sytuacjach poza walką koszt Kondycji utrzymania się w locie spada do 1 na godzinę",
      isPassive: false,
      puCost: 1,
    },
    "school:dzikosc:jednosc_z_natura": {
      name: "Jedność z naturą",
      description:
        "Zapewnia 1 punkt Odporności na Magię.\nAtaki podstawowe pod postacią Kota zadają teraz: obrażenia broni (bazowe) +1d4+1/10 AGY.\nZwiększa bonus za pancerz z postaci Niedźwiedzia z 2 do 3, oraz bonus Życia do +5, a także obrażenia od ataku podstawowego do 1d10+1/10 STR.\n\nAwanse (3): postać może użyć zdolności „Zamaszysty Cios” jako akcji darmowej, jednak z kosztem zwiększonym do 2 punktów Energii i 1 punktu Kondycji. ",
      isPassive: true,
      puCost: 3,
    },
    "school:dzikosc:mocarne_uderzenie": {
      name: "Mocarne Uderzenie",
      description:
        "Doskakujesz do wroga i wyprowadzasz w niego silne uderzenie, które zadaje mu dotkliwe obrażenia.\nZdolność ta może zadawać obrażenia krytyczne, a szansa na nie jest zwiększona o +10%. W przypadku trafienia cel musi wykonać test na Ogłuszenie (10) – w przypadku porażki na zdanie tego testu (o ile jest duży lub mniejszy), zostaje on odrzucony o 1 j. do tyłu (+1 j. za każde 2 stopnie porażki na teście).\nMożna użyć raz na 4 tury. Wymaga przebywania w formie Kota lub Niedźwiedzia.\n\nTyp: uderzenie, ogłuszenie (1)\nObrażenia: atak podstawowy + 1/15 STA [fizyczne]\nKoszt: 5 Energii\nZasięg doskoku: 2+1/10 AGY\nCzas rzucania: 0,5 tury\nSzansa: WS + MBB - 10",
      isPassive: false,
      puCost: 2,
    },
    "school:dzikosc:mowca_zwierzat": {
      name: "Mówca zwierząt",
      description:
        "Bliskie obcowanie ze zwierzętami pozwala Ci nie tylko przybrać ich formę, ale też zrozumieć ich języki.\nMożesz użyć na sobie mocy natury, by przez wybrany przez Ciebie okres czasu rozumieć mowę napotkanych zwierząt kręgowych.\nW tym okresie nie posiadasz jednak bazowej regeneracji Energii.\nZwierzęta będą udzielać Ci informacji według swojej własnej inteligencji, wiedzy, jak również okoliczności, lecz ich wstępne nastawienie będzie w większości przypadków pozytywne",
      isPassive: false,
      puCost: 0,
    },
    "school:dzikosc:pazur": {
      name: "Pazur",
      description:
        "Zwiększasz wartość Pancerza oraz wzmacniasz kolejny atak podstawowy do końca swojej kolejnej tury. Zdolności można użyć tylko podczas przebywania w jednej ze Zwierzęcych Form.\n\nTyp: wzmocnienie, wzmocnienie ataku\nDodatkowe obrażenia: 1+1/20 AGY\nDodatkowy pancerz: 1+1/20 STA\nKoszt: 2 Energii\nCzas rzucania: 0,5 tury\nSzansa: WS + MBB + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:dzikosc:prowokujacy_ryk": {
      name: "Prowokujący Ryk",
      description:
        "Wydajesz z siebie okrzyk, który prowokuje wrogów wokół Ciebie.\n\nTyp: natychmiastowe, okrzyk, prowokacja (2)\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nZasięg: 3+1/20 CHA\nSzansa: CHA+25",
      isPassive: false,
      puCost: 2,
    },
    "school:dzikosc:tarcza_zywej_kory": {
      name: "Tarcza Żywej Kory",
      description:
        "Otaczasz się osłoną z żywej kory. Otrzymujesz osłonę utrzymującą się przez maksymalnie 2 kolejne tury.\nZdolności tej można użyć w turze obok innej zdolności. Można użyć tylko w zwierzęcej formie.\n\nTyp: wzmocnienie, osłona\nOsłona: 1d6+1/20 SPT\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nSzansa: UM+15",
      isPassive: false,
      puCost: 2,
    },
    "school:dzikosc:wejscie_w_cienie": {
      name: "Wejście w cienie",
      description:
        "Będąc w formie Kota zwiększa szansę na sukces akcji „Ukrycie” o 10. Pierwszy atak podstawowy po wyjściu z ukrycia zadaje dodatkowo 2 obrażenia.",
      isPassive: true,
      puCost: 1,
    },
    "school:dzikosc:zelaznokora_skora": {
      name: "Żelaznokora skóra",
      description:
        "Otrzymanie obrażeń (w formie Kota lub Niedźwiedzia) zwiększa wartość pancerza do początku kolejnej tury Druida o 1 (kumuluje się maksymalnie do 2).",
      isPassive: true,
      puCost: 2,
    },
    "school:dzikosc:znak_klow_i_pazurow": {
      name: "Znak Kłów i Pazurów",
      description:
        "Na początku walki wybierasz cel (nie siebie). Jego obrażenia od ataku podstawowego rosną o 1/20 AGY druida.",
      isPassive: true,
      puCost: 3,
    },
    "school:fortyfikacja:barykada_kuloodporna": {
      name: "Barykada kuloodporna",
      description:
        "Kiedy sprzymierzona postać znajdująca się na polu przyległym do Rozkładanej Barykady wykonuje „Unik” przeciwko akcji typu „strzał” lub „pocisk”, może wybrać by zamiast przemieścić się na inne pole, móc pozostać na zajmowanym polu. Postać znajdująca się w strefie ochrony Rozkładanej Barykady może wybrać, by użyć „Uniku” jako darmowej reakcji, jednak szansa na sukces takiego użycia „Uniku” jest zredukowany o -20 (jednak nie więcej niż do połowy standardowej szansy na sukces tej reakcji).",
      isPassive: true,
      puCost: 2,
    },
    "school:fortyfikacja:cios_techniczny": {
      name: "Cios Techniczny",
      description:
        "Postać wyprowadza dokładne uderzenie we wroga w zwarciu. Obrażenia zdolności rosną o +1 za każdy nadliczbowy stopień sukcesu osiągnięty w rzucie na szansę zdolności.\n\nTyp: uderzenie\nObrażenia: obrażenia ataku podstawowego + 1\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: WS + MBB + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:fortyfikacja:ekspertyza_obrony": {
      name: "Ekspertyza obrony",
      description:
        "Postać może czerpać korzyści z dzierżenia dwóch tarcz, by zwiększyć swoje możliwości defensywne – kiedy postać wykonuje akcję „blok”, a szanse na sukces bloku tarcz różnią się, postać wybiera z której tarczy korzysta. Tarcza dzierżona przez Majstra staje się bronią jednoręczną o obrażeniach 1d4+1/20 INT. Jeśli postać nie przemieściła się w ciągu tury lub zakończyła turę na polu przyległym do Rozkładanej Barykady, a dzierży 2 tarcze, jej szansa na blok do końca kolejnej tury wzrasta do wartości średniej z obu tarcz z bonusem +5%. Postać dzierżąca 2 tarcze liczy się dla sojuszników chroniących się za nią, jako „Rozstawiana Barykada”, zapewniając im strefę ochrony od strzałów i pocisków, jak również umożliwia korzystanie z innych efektów wymagających znajdowania się za Barykadą.",
      isPassive: true,
      puCost: 2,
    },
    "school:fortyfikacja:ekspertyza_w_tworzeniu_barykad": {
      name: "Ekspertyza w tworzeniu barykad",
      description:
        "„Projekt: Rozkładana Barykada” tworzony przez Majstra wymaga kosztu części zredukowanego do 5 srebra (zamiast 30 srebra). Czas budowy Rozkładanej Barykady zostaje skrócony do 1 godziny, a czas naprawy do 30 minut. Waga Rozkładanej Barykady stworzonej przez Majstra jest zredukowana o -2 j..\n\nKRĄG II",
      isPassive: true,
      puCost: 1,
    },
    "school:fortyfikacja:energia_w_defensywie": {
      name: "Energia w defensywie",
      description:
        "Po sukcesie akcji „blok” postać może wybrać, by zregenerować 1 punkt Energii lub 1 punkt Kondycji.",
      isPassive: true,
      puCost: 1,
    },
    "school:fortyfikacja:generacja_pedu": {
      name: "Generacja Pędu",
      description:
        "Ataki podstawowe wyprowadzone przy użyciu broni dwuręcznej do walki w zwarciu zadają od teraz obrażenia równe 1d12+1/10 STR. Kiedy postać trafia atakiem podstawowym lub „Ciosem Technicznym” z wykorzystaniem broni dwuręcznej (wykonano rzut na obrażenia), może wydać 2 punkty Energii, by skrócić czas rzucania kolejnej zdolności typu pocisk lub natychmiastowe o 0,5 tury.",
      isPassive: true,
      puCost: 2,
    },
    "school:fortyfikacja:mechanizm_stacja_fortyfikacji": {
      name: "Mechanizm: Stacja fortyfikacji",
      description:
        "Postać rozstawia maszynę, która wzmacnia możliwości defensywne sojuszników w zasięgu (włączając Majstra). Mechanizm ma 20 punktów Życia, 4 punkty Pancerza i ma rozmiar „średni”. Po upływie czasu działania Mechanizmu kończy się zasilanie efektu stacji (mechanizm przestaje działać), jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki mechanizm nie został zniszczony, Majster odzyskuje 1 punkt Złomu.\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nZasięg: 3 j.\nKoszt: 2 Energii, 1 Złom\nSzansa: Majsterkowanie + 15\nCzas działania: 5 tur\nEfekt: zwiększa wartość Pancerza sojuszników w zasięgu o +1 do początku następnej tury Majstra.\nSzansa na aktywację efektu: 67% Zasięg efektu: 3+1/20 INT\nZasięg efektu: 3+1/20 INT",
      isPassive: false,
      puCost: 1,
    },
    "school:fortyfikacja:podstawy_obrony": {
      name: "Podstawy obrony",
      description: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      isPassive: true,
      puCost: 1,
    },
    "school:fortyfikacja:pole_prowokujace": {
      name: "Pole Prowokujące",
      description:
        "Postać otacza się aurą technologicznego pola, które sprawia, że wrogowie będą preferować ją za cel swoich ataków. Każda istota w zasięgu w momencie użycia zostaje sprowokowana. Efekt aktywuje się dodatkowo na początku kolejnej tury Majstra.\n\nTyp: natychmiastowe, prowokacja (1), efekt powtórny (1)\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nZasięg: 3+1/20 INT\nSzansa: Majsterkowanie + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:fortyfikacja:projekt_mech_plecak": {
      name: "Projekt: Mech-Plecak",
      description:
        "Postać konstruuje wyjątkowe urządzenie, które może przyczepić do swoich pleców. Wytworzenie tego Mechanizmu wymaga 3 godzin czasu i 4 j. Złomu. Mechanizm waży bazowo 2 j.. Przy wytworzeniu postać może określić plan ogólny Mech-Plecaka (wybierz 1 z poniższych):\n- Mechaniczne ramiona – postać zyskuje 2 mechaniczne ramiona (najczęściej zakończone masywnymi szczypcami), które liczą się jako bronie jednoręczne do walki w zwarciu. Obrażenia ataku podstawowego ramieniem wynoszą 1d8+1/15 INT. Po zaatakowaniu celu w walce wręcz atakiem podstawowym, postać może wykonać dodatkowy atak podstawowy jednym z mechanicznych ramion.\n- Platforma strzelnicza – postać zyskuje dostęp do mechanizmu, do którego jest w stanie przytwierdzić broń zasięgową i móc z niej strzelać tak, jakby była trzymana w ręce Majstra. Broń zapewnia bonusy do cech i efektów tak, jak przedmioty ze standardowego ekwipunku postaci, a zasięg jej strzału podstawowego jest zwiększony o +1/20 INT.\n- Urządzenia zakłócające – plecak generuje zakłócenia wokół postaci, jak również jest w stanie wytworzyć pole kamuflażu. Postać zyskuje efekt Ochrona (10), jak również bonus do Ukrycia o wartości +5+1/5 INT. Kiedy postać staje się celem akcji ofensywnej typu „Strzał” lub „Pocisk”, a nie posiada już dostępnej reakcji pozwalającej wykonać „Unik”, postać może zapłacić 3 punkty Energii, by móc wykonać w danej turze nadliczbową reakcję. Efekt może nastąpić maksymalnie raz na turę, nie częściej niż 1/20 INT razy na minutę. Awanse (4): kiedy postać otrzymuje obrażenia, które miałyby sprowadzić, że straciłaby przytomność, może\n\naktywować mechanizm wbudowany w Mech-Plecak, by otrzymać Osłonę o wartości (1+1/15 INT)d4 + 10, która utrzymuje się do początku kolejnej tury Majstra. Aktywacja tego efektu jest darmową reakcją, która doprowadza do całkowitego zniszczenia Mech-Plecaka.",
      isPassive: true,
      puCost: 3,
    },
    "school:fortyfikacja:przelamanie_defensywy": {
      name: "Przełamanie defensywy",
      description:
        "Jeśli wróg zniweczył „Cios Techniczny” Majstra przy pomocy „Parady” lub „bloku”, Majster ma szansę przełamać się przez część defensywny celu. Jeśli rzut na szansę na sukces zdolności osiągnął więcej stopni sukcesu niż wrogi rzut na „Paradę”/„blok”, wróg otrzymuje połowę standardowych obrażeń od tej akcji ofensywnej (zamiast całkowicie negować obrażenia od tej akcji ofensywnej). Awanse (4): zwiększa szansę na sukces „Ciosu Technicznego” o +1/5 INT.",
      isPassive: true,
      puCost: 1,
    },
    "school:fortyfikacja:technologia_opancerzenia": {
      name: "Technologia opancerzenia",
      description:
        "Postać zyskuje możliwość korzystania z pancerzy lekkich. Zwiększa Maksymalne Życie postaci o +1/5 INT.",
      isPassive: true,
      puCost: 0,
    },
    "school:fortyfikacja:tryby_generatora_personalnego": {
      name: "Tryby generatora personalnego",
      description:
        "Postać zyskuje bonusy zależne od aktualnego poziomu Energii: Poziom Energii 100%: zwiększa zasięg ruchów postaci o +1/+2/+3; postać jest odporna na efekt „spowolnienie”; postać zyskuje +10 bonusu do testów na „Wytrzymałość” w celu przeciwdziałania „Ogłuszeniu”. Poziom Energii 67% i wyższy: zwiększa obrażenia ataku podstawowego postaci o +1/20 STA; zwiększa wartość osłony „Bariery Energii” o +1/20 SPT; obrażenia, zasięg i szansa na trafienie krytyczne zdolności „Genialny Strzał” rosną o +1/15 SPT. Poziom Energii pomiędzy wyższy niż 33% i niższy niż 67%: redukuje koszt „Genialnego Strzału” i „Ciosu Technicznego” o 1 punkt Energii, jak również zwiększa ich szansę na sukces o +5. Szansa na aktywację efektów Mechanizmów z Ksiąg Majstra wzrasta o +5%. Poziom Energii 33% i niższy: na koniec tury postać regeneruje 1d4+1 punkt Energii; szansa na sukces ataków podstawowych, strzałów podstawowych i wszystkich zdolności jest mniejsza o -10, a szansa na trafienie krytyczne postaci o -5%.",
      isPassive: true,
      puCost: 4,
    },
    "school:fortyfikacja:uderzenie_pneumatyczne": {
      name: "Uderzenie Pneumatyczne",
      description:
        "Postać wyprowadza potężne uderzenie, zadając obrażenia fizyczne głównemu celowi w zasięgu ataku podstawowego, jak również wszystkim wrogom na obszarze rozbłysku wokół Majstra (obrażenia dla głównego celu nie kumulują się). Główny cel musi wykonać rzut na Wytrzymałość – jeśli go nie zda, zostanie ogłuszony. Można użyć nie częściej niż raz na 4 tury.\n\nTyp: uderzenie, ogłuszenie (0), rozbłysk\nObrażenia (główny cel): 2d6+1/10 STR+1/15 INT (broń dwuręczna) / 2d4+1/20 STR+1/15 INT (broń jednoręczna)\nObrażenia: (obszar rozbłysku): 2d4+1/15 INT\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii, 3 Kondycji\nSzansa: WS + MBB",
      isPassive: false,
      puCost: 2,
    },
    "school:fortyfikacja:ufortyfikowane_stacje": {
      name: "Ufortyfikowane stacje",
      description:
        "Mechanizmy z Ksiąg Majstra zyskują dodatkowo +5 punktów Życia. Kiedy Mechanizm ma otrzymać obrażenia od akcji ofensywnej, która ma objąć więcej niż 1 cel, Majster może wykonać jako darmowa reakcja o koszcie 1 Energii rzut na „Majsterkowanie” z karą -10 – jeśli Majster osiągnie sukces, Mechanizm otrzymuje tylko połowę obrażeń od akcji ofensywnej. Efekt darmowej reakcji może się aktywować nie częściej niż raz na turę na każdy z aktywnych Mechanizmów.",
      isPassive: true,
      puCost: 2,
    },
    "school:fortyfikacja:wojna_okopowa": {
      name: "Wojna okopowa",
      description:
        "Kiedy Majster znajduje się na polu przyległym do Rozkładanej Barykady, zasięg jego strzału podstawowego i zdolności typu „strzał” i „pocisk” wzrasta o +1, a ich obrażenia o +1. Kiedy postać wykonuje akcję „Celowanie” na polu przyległym do „Rozkładanej Barykady” może zapłacić 1 punkt Kondycji, by wykonać ją jako akcję darmową, która zwiększa dodatkowo szansę na trafienie krytyczne kolejnego strzału podstawowego o +2 %.\n\nKRĄG III",
      isPassive: true,
      puCost: 2,
    },
    "school:fortyfikacja:zasieki": {
      name: "Zasieki",
      description:
        "Kiedy wróg wchodzi na pole przyległe do Rozstawianej Barykady stworzonej przez Majstra, musi wykonać on darmowy rzut na „Unik” (nie wywołujący przemieszczenia) – jeśli nie zda, otrzymuje natychmiastowe obrażenia prawdziwe o wartości 1d4-1+1/5 poziomu Majstra.",
      isPassive: true,
      puCost: 1,
    },
    "school:furia:demoralizujacy_okrzyk": {
      name: "Demoralizujący Okrzyk",
      description:
        "Zmniejsza szansę na sukces kolejnej akcji wrogów w zasięgu o 10.\n\nTyp: natychmiastowe, okrzyk, klątwa\nCzas rzucania: darmowe\nKoszt: 1 Triumfu\nZasięg: 3+1/20 CHA\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:furia:furia_gniew": {
      name: "Gniew",
      description:
        "Energia wojownika zamienia się w Gniew. Poza walką Gniew zawsze wynosi 0. Maksymalna ilość Energii to maksymalna ilość Gniewu. Wojownik generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataków podstawowych, a także na początku każdej tury walki.",
      isPassive: true,
      puCost: 1,
    },
    "school:furia:furia_walka_oburacz": {
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
    },
    "school:furia:gniewne_uderzenia": {
      name: "Gniewne Uderzenia",
      description:
        "Uderzasz wroga w zwarciu. Jeśli zostanie on trafiony przez tę zdolność (niezależnie czy zniweczy atak czy nie), Wojownik generuje 4 punkty Gniewu. Można użyć raz na 4 tury. Można użyć w turze obok ataku podstawowego.\n\nTyp: uderzenie\nObrażenia: 1d8+1/20 STR\nCzas rzucania: 0,5 tury\nKoszt: brak\nSzansa: WS+MBB",
      isPassive: false,
      puCost: 1,
    },
    "school:furia:grad_ciosow": {
      name: "Grad Ciosów",
      description:
        "W tej turze możesz wykonać 3 darmowe ataki podstawowe przy użyciu broni (trzymanej w jednej ręce, do walki w zwarciu). Szansa na trafienie każdego z tych ataków jest mniejsza o 30. Można użyć raz na 4 tury.\n\nTyp: wzmocnienie\nCzas rzucania: 0,5 tury\nKoszt: 1 punkt Przygotowania, 2 Gniewu\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:furia:krwawy_szal": {
      name: "Krwawy Szał",
      description:
        "Zadajesz sobie prawdziwe obrażenia. Generujesz 1d4 + 1/20 STR punktów Gniewu. Można użyć raz na turę.\n\nTyp: natychmiastowe, prawdziwe\nCzas rzucania: darmowe\nKoszt: 4 punkty Życia\nSzansa: 75% (porażka zabiera cały koszt Życia)",
      isPassive: false,
      puCost: 2,
    },
    "school:furia:kulturystyka": {
      name: "Kulturystyka",
      description:
        "Wojownik jest niezrównanym siłaczem. Otrzymuje dodatkowe bonusy zależne od wartości swojej Siły (STR).\n30 STR: Kiedy wykonujesz rzut na atletykę, możesz wybrać by rzucić 2 razy i skorzystać z lepszego rzutu. Efekt może wystąpić maksymalnie raz na godzinę.\n35 STR: Możesz zużyć dodatkowo 2 punkty Kondycji, by twoja akcja „Szarża” zadała podwójne obrażenia przeszkodom, takim jak drzwi czy ściany.\n40 STR: Zwiększa Maksymalne Obciążenie Wojownika o 4 j.\n45 STR: Możesz używać 2 rzutów i wybierać korzystniejszy, przy każdym rzucie na sukces „Atletyki”, a nie tylko raz na godzinę.",
      isPassive: true,
      puCost: 0,
    },
    "school:furia:masywne_ciecie": {
      name: "Masywne Cięcie",
      description:
        "Usuwa karę do szansy na trafienie oraz trafienie krytyczne „Rozpłatania”, oraz zmniejsza koszt użycia dla broni dwuręcznej do 3 Gniewu.",
      isPassive: true,
      puCost: 0,
    },
    "school:furia:podwojna_satysfakcja": {
      name: "Podwójna satysfakcja",
      description:
        "Trafienie pojedynczego wroga przy pomocy ataku podstawowego dwa razy w przeciągu tury (wykonane zostały rzuty na obrażenia), powoduje generację dodatkowo 1 punktu Gniewu.",
      isPassive: true,
      puCost: 1,
    },
    "school:furia:pragnienie_juchy": {
      name: "Pragnienie Juchy",
      description:
        "Na początku walki wybierasz cel swojej niepohamowanej Furii (pojedynczego wroga). Kiedy zadajesz mu obrażenia lub otrzymujesz je od niego, zyskujesz ładunek „Juchy”. Mając 7 ładunków, możesz je zużyć, generując w ten sposób 2 punkty Gniewu i przywracając sobie 5 punktów Życia. Kiedy cel padnie nieprzytomny lub zginie, możesz przenieść efekt na innego wroga.",
      isPassive: true,
      puCost: 2,
    },
    "school:furia:pragnienie_zmiazdzenia": {
      name: "Pragnienie Zmiażdżenia",
      description:
        "Kiedy skupiasz swoją furię na celu, nie liczy się czy jest to lekko opancerzony mag czy też olbrzymi smok. Kiedy zużywasz ładunki „Juchy” możesz wybrać, by zamiast otrzymać punkty Gniewu móc z większą łatwością przebijać się przez ciężko uzbrojone cele – dla 4 twoich kolejnych akcji ofensywnych, które zadadzą celowi obrażenia (wykonano rzut na obrażenia), wartość Pancerza celu będzie liczyła się jako 4 (chyba, że wartość Pancerza celu jest mniejsza).",
      isPassive: true,
      puCost: 1,
    },
    "school:furia:rozplatanie": {
      name: "Rozpłatanie",
      description:
        "Po trafieniu wroga atakiem podstawowym z 4 stopniami sukcesu możesz zużyć 4 Gniewu (broń dwuręczna)/2 Gniewu (broń jednoręczna), by wykonać darmowy atak podstawowy w jednego wroga graniczącego zarówno z tobą, jak i celem ataku. Dodatkowy atak z tego efektu może aktywować się wyłącznie raz na turę, oraz jego szansa na trafienie oraz szansa na trafienie krytyczne są przepołowione.\n\nTyp: pasywna",
      isPassive: true,
      puCost: 1,
    },
    "school:furia:stan_berserkera": {
      name: "Stan Berserkera",
      description:
        "Za każdym razem, gdy otrzymujesz obrażenia, generujesz 1 punkt Gniewu. Na raz może być aktywny 1 stan.\n\nTyp: stan\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:furia:szal_zemsty": {
      name: "Szał Zemsty",
      description:
        "Kiedy ktoś zada ci obrażenia w zwarciu, możesz wykonać w ten cel darmowy atak podstawowy w swojej najbliższej turze. Atak ten zadaje dodatkowo +1/5 poziomu obrażeń, jednak szansa na jego sukces jest mniejsza o 25. Może się aktywować 1 raz na kolejkę inicjatywy.",
      isPassive: true,
      puCost: 2,
    },
    "school:furia:ulepszony_stan_berserkera": {
      name: "Ulepszony Stan Berserkera",
      description:
        "Zwiększa zasięg ruchów o +1/+1/+2 i Szybkość o +3. Kiedy jesteś w Stanie Berserkera i masz 6 Gniewu lub więcej, twoje ataki podstawowe zadają +1 obrażeń, a na koniec tury regenerujesz 2 punkty Życia.",
      isPassive: true,
      puCost: 3,
    },
    "school:furia:uscisk_giganta": {
      name: "Uścisk Giganta",
      description:
        "Wojownik może używać dwóch broni dwuręcznych, jednak ich przelicznik obrażeń z Siły pozostaje taki, jak przy korzystaniu z broni jednoręcznej (bazowo +1/20 STR). Dla interakcji z innymi efektami i zdolnościami, bronie te liczą się jako jednoręczne (m.in. przy ustalaniu kosztów gniewu niektórych zdolności).",
      isPassive: true,
      puCost: 2,
    },
    "school:furia:wielocios": {
      name: "Wielocios",
      description:
        "Twój kolejny atak podstawowy przy użyciu broni trafia dodatkowe cele będące w zwarciu (1 + 1 dodatkowy cel za każdy poziom sukcesu w rzucie na atak). Maksymalnie można trafić 4 cele. Można nałożyć na 2 bronie naraz (za podwójny koszt Gniewu).\n\nTyp: wzmocnienie ataku\nCzas rzucania: 0,5 tury\nKoszt: 5 Gniewu (broń dwuręczna)/ 3 Gniewu (broń jednoręczna)\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:gorzelnik:antalek": {
      name: "Antałek",
      description:
        "Pasywna: Na plecach możesz nosić Antałek wypełniony najwybitniejszymi trunkami. Zaczerpnięcie z Antałka jest możliwe nawet, jeśli ręce Mnicha są zajęte. Aktywna: Mnich pije ze swojego Antałka, zapewniając sobie osłonę. Co trzecie użycie tej zdolności w okresie krótszym niż 10 minut wywołuje test na „Mocną Głowę”. Osłona utrzymuje się przez 2 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury). Ponowne użycie „Antałka” w tym okresie powoduje zastąpienie starej osłony nową.\n\nTyp: inne, osłona\nWartość osłony: 2d4 + 1/15 STA\nKoszt: 1 Energii, 0,25 litra gorzałki\nCzas rzucania: 0,5 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:gorzelnik:bycze_zycie": {
      name: "Bycze Życie",
      description: "Zwiększa maksymalną Energię o 1+1/15 STA.",
      isPassive: true,
      puCost: 1,
    },
    "school:gorzelnik:cios_gasimy_swiatlo": {
      name: "Cios „Gasimy Światło”",
      description:
        "Wzmacniasz siłę kolejnego ciosu swoją masą. Ma on szansę ogłuszyć cel. Wymaga korzystania z kostura, maczugi lub broni drzewcowej.\n\nTyp: uderzenie, ogłuszenie (0)\nObrażenia: obrażenia broni + 1/20 STA\nCzas rzucania: 0,5 Tury\nKoszt: 3 Energii\nSzansa: WS + MBB",
      isPassive: false,
      puCost: 1,
    },
    "school:gorzelnik:czysty_umysl_brak_zmartwien": {
      name: "Czysty umysł, brak zmartwień",
      description:
        "Jeśli nie posiadasz żadnych Punktów Szaleństwa, zyskujesz 1 dodatkowy Punkt Przeznaczenia, a szansa na sukces wszystkich zdolności i ataków podstawowych wzrasta o 3.",
      isPassive: true,
      puCost: 1,
    },
    "school:gorzelnik:dar_byka": {
      name: "Dar Byka",
      description:
        "Na początku walki pozwala zwiększyć maksymalną wartość Życia wybranego sojusznika o 1+1/10 STA Gorzelnika. Nie można użyć na sobie. Działa do końca walki. Kiedy cel „Daru Byka” zostaje zaatakowany, a Mnich znajduje się na polu przyległym do atakującego, może wyprowadzić w niego darmowy atak podstawowy (niemożliwy do zablokowania czy zniweczenia reakcją). Efekt może aktywować się maksymalnie raz na turę. Zdolności obszarowe nie aktywują tego efektu.",
      isPassive: true,
      puCost: 3,
    },
    "school:gorzelnik:dlugi_zasieg": {
      name: "Długi zasięg",
      description:
        "Jeśli Mnich używa broni dwuręcznej, jest w stanie zadawać atak celowi w zasięgu 2,5 jednostki tak, jakby ten znajdował się z nim w zwarciu (o ile pomiędzy nimi nie stoi inny cel). Nie może on jednak wykonywać akcji Ataku Okazji przeciwko celom nie będącym w zwarciu.",
      isPassive: true,
      puCost: 1,
    },
    "school:gorzelnik:lotnik_na_podwojnym_gazie": {
      name: "Lotnik na podwójnym gazie",
      description:
        "Jeśli Mnich w ciągu ostatniej minuty był objęty osłoną wywołaną przez zdolności z księgi Gorzelnika, obrażenia od upadku zmniejszone są o połowę.",
      isPassive: true,
      puCost: 0,
    },
    "school:gorzelnik:mityczna_glowa": {
      name: "Mityczna głowa",
      description:
        "Logiczne ilości trunku nie wpływają już negatywnie na Gorzelnika. Najpotężniejsze trunki natomiast lub absurdalna ilość słabszych, cały czas mogą wpływać na niego niekorzystnie, jednak wyniki rzutów na ich skutek są zmniejszone o 20. Od teraz, co czwarte (nie co trzecie) użycie „Antałka” w okresie 10 minut, powoduje test na „Mocną Głowę”.",
      isPassive: true,
      puCost: 0,
    },
    "school:gorzelnik:napojenie": {
      name: "Napojenie",
      description:
        "Unieruchamiasz przeciwnika i wlewasz w niego alkohol ze swojego antałka. Wybrany wróg musi wykonać test na „Mocną Głowę”. Kolejne użycia na tym samym celu powodują test na „Mocną Głowę” trudnejszy do zdania o 5, ale nie kumulują efektów – natomiast wyrzucenie efektu gorszego dla celu nadpisuje obecny. Jeśli wynik jest korzystniejszy dla celu, nic się nie dzieje. Cel musi być w stanie spożywać napoje, być istotą organiczną, oraz rozmiaru dużego lub mniejszego. Wróg zostaje spowolniony gorzałką.\n\nTyp: dotyk, spowolnienie (2,1)\nCzas rzucania: 1 tura\nKoszt: 2 Energii, 0,4 litra gorzałki\nSzansa: Sztuki Walki + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:gorzelnik:nie_odplywamy": {
      name: "Nie odpływamy!",
      description:
        "Możesz używać Punktów Przygotowania, by móc przerzucać nieudane testy na Koncentrację.",
      isPassive: true,
      puCost: 1,
    },
    "school:gorzelnik:niekonczacy_sie_antalek": {
      name: "Niekończący się Antałek",
      description:
        "W antałku Gorzelnika nigdy nie zabraknie dla niego trunku. Działa tylko, gdy pije się bezpośrednio z antałka, nie można przelewać ani magazynować alkoholu poza nim.",
      isPassive: true,
      puCost: 0,
    },
    "school:gorzelnik:obrot_na_druga_nozke": {
      name: "Obrót na drugą nóżkę",
      description:
        "Uderza wszystkich pobliskich wrogów pociskami Energii, odsuwa ich od siebie o 1 jednostkę (jeśli rozmiar istot jest duży lub mniejszy). Ma szansę na ogłuszenie celu.\n\nTyp: pocisk, rozbłysk, ogłuszenie (-10)\nObrażenia: 1d4 + 1/10 STA [Natura]\nKoszt: 4 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:gorzelnik:ognisty_oddech": {
      name: "Ognisty Oddech",
      description:
        "Wypijasz ognisty trunek, po czym zioniesz płomieniami we wrogów.\n\nTyp: pocisk, stożek\nObrażenia: 1d6 + 1/20 STA [Ogień] (podwójne w przypadku celów spowolnionych gorzałką)\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii, 0,15 litra trunku\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:gorzelnik:oplucie_gorzalka": {
      name: "Oplucie Gorzałką",
      description:
        "Pijesz część swojego trunku i opluwasz nim obszar. Oblani wrogowie są spowolnieni gorzałką na 2 tury.\n\nTyp: pocisk, obszarowe (3), spowolnienie (2,2)\nCzas rzucania: 0,5 tury\nZasięg: 6\nKoszt: 1 Energii, 0,2 litra trunku\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:gorzelnik:przeskok": {
      name: "Przeskok",
      description:
        "Akcja „Szarża” pozwala na przeskok za wroga (jeśli zakończona sukcesem, przeskok możliwy nad wrogiem rozmiaru bardzo dużego (3x3) lub mniejszego). Wykonana w taki sposób powoduje spowolnienie celu (1,1).",
      isPassive: true,
      puCost: 1,
    },
    "school:gorzelnik:rownowaga_gorzelnika": {
      name: "Równowaga Gorzelnika",
      description:
        "Zwiększa szansę na akcji „Koncentracja” Gorzelnika o 5. Zdanie testu na „Koncentrację” daje Ci osłonę o wartości 1d4+1 do początku twojej następnej tury.",
      isPassive: true,
      puCost: 2,
    },
    "school:gorzelnik:statuetka_czarnego_wolu": {
      name: "Statuetka Czarnego Wołu",
      description:
        "Przywołujesz statuetkę przepełnioną energią Ki. Statuetka zwiększa pancerz sojuszników w zasięgu o 1 i oraz zapewnia +10 do „Wytrzymałości” i „Koncentracji”. Statuetka jest średnia, ma 10 Życia i 3 Pancerza. Można kontrolować jednocześnie maksymalnie jedną statuetkę (dowolnego rodzaju).\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nZasięg: 10 j.\nZasięg (efektu): 5 j.\nCzas działania: 2 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:gorzelnik:styl_pijanego_mistrza": {
      name: "Styl Pijanego Mistrza",
      description:
        "Gorzelnik zyskuje Ochronę (5). Utrudnia sukces reakcji wobec ataków Gorzelnika o 10.",
      isPassive: true,
      puCost: 2,
    },
    "school:gorzelnik:szybki_lyk": {
      name: "Szybki Łyk",
      description:
        "Zaczerpujesz pośpiesznie ze swojego Antałka. Zyskujesz niewielką osłonę do początku twojej kolejnej tury.\n\nTyp: wzmocnienie\nWartość osłony: 1d4 + 1/20 STA\nKoszt: 1 Energii, 0,1 litra gorzałki, 1 kondycji\nCzas rzucania: darmowe\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:gorzelnik:trzep_przez_leb": {
      name: "Trzep Przez Łeb!",
      description:
        "Uderzasz wroga swoim antałkiem oraz oblewasz go swoim alkoholem, spowalniając go gorzałką. Obrażenia zwiększają się o +2 za każdy 1 litr alkoholu użytego z antałka w tej walce. (maksymalnie +6).\n\nTyp: uderzenie, spowolnienie (2,2)\nObrażenia: 1d6 + 1/20 STR + 1/20 STA\nKoszt: 2 Energii, 0,15 litra gorzałki\nCzas rzucania: 0,5 tury\nSzansa: WS + MBB + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:gorzelnik:uzdrawiajacy_eliksir": {
      name: "Uzdrawiający Eliksir",
      description:
        "Użycie „Antałka” przywraca dodatkowo Mnichowi 1d4 punktów Życia. Dodatkowo zwiększa ono szansę na sukces kolejnego akcji ofensywnej Mnicha o 10 (bonus ten nie kumuluje się).",
      isPassive: true,
      puCost: 2,
    },
    "school:harmonia_zywiolow:blaganie_do_zywiolow": {
      name: "Błaganie do Żywiołów",
      description:
        "Zbliżasz się coraz bardziej do Duchów Żywiołów. Zyskujesz możliwość wezwania ich na pomoc z konkretną prośbą. Zyskujesz możliwość zamiany zdolności z puli zapewnianej przez „Moc Duchów” o łącznej wartości do 3 PU. Po użyciu, nie można użyć ponownie tej zdolności do kolejnego wschodu Słońca.\nTyp: natychmiastowe\nKoszt: 4 Energii\nCzas rzucania: 0,5 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 0,
    },
    "school:harmonia_zywiolow:duch_przodkow": {
      name: "Duch Przodków",
      description:
        "Twoja bliskość z przodkami pozwala przywoływać duchy zmarłych. Zdolność ma 2 zastosowania:\n Przywrócenie – istota, która zmarła nie wcześniej niż 1 godzinę temu, ma możliwość powrotu do Życia (jeśli jej dusza jest do tego chętna) – musisz znajdować się przy ciele zmarłego. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Aby wykonać Przywrócenie, Szaman powinien użyć 1 Kryształu Magicznego jako katalizatora.\n Wezwanie Czcigodnego Przodka – prosisz ducha zmarłej istoty o przybycie. Musisz wywołać ducha poprzez jeden z warunków: znasz jego imię, znajdujesz się blisko miejsca jego śmierci / pochówku, posiadasz przedmiot ważny dla zmarłego. Im więcej z tych warunków spełniasz, tym większa szansa, że Duch przybędzie (jednak decyzja zawsze jest w rękach Mistrza Gry, gdyż nie każdy Duch chce być wezwanym). Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.\nTyp: natychmiastowe/przywołanie, dotyk\nCzas rzucania: 10 minut\nKoszt: 8 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:harmonia_zywiolow:duch_wilka": {
      name: "Duch Wilka",
      description:
        "Szaman przemienia się w Ducha Wilka. W tej formie nie może rozmawiać, ani używać zdolności. Obrażenia ataków podstawowych w tej formie to 1d8 + 1/20 INT + 1/20 SPT, a zasięg ruchów to 5/7/12. W turze wejścia w tą formę, postać może wykonać pojedynczą akcję „Ruch” jako akcję darmową, która nie generuje ataków okazji. W tej formie możesz wykonywać akcję typu atak wielokrotnie w trakcie tury. Wyjście z formy Ducha Wilka zajmuje 0,5 tury (akcja „Inne”). Będąc w formie Ducha Wilka, możesz przedłużyć jej czas działania bez wychodzenia z niej, dopłacając jedynie koszt Energii.\nTyp: transformacja\nCzas rzucania: 1 tura\nKoszt: 6 Energii\nCzas działania: 10 minut\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:harmonia_zywiolow:harmonia_zywiolow_przywolanie_zywiolaka": {
      name: "Przywołanie Żywiołaka",
      description:
        "Prosisz Duchy Żywiołów o przybycie. Wybierasz, którego z nich chcesz wezwać. Utrzymuje się przez 10 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury). Żywiołak będzie silniejszy, jeśli poznasz tajniki 3 Kręgu z danej księgi. Żywiołak wspiera Cię według twoich poleceń. Można kontrolować jednego z Żywiołaków tej zdolności na raz. Możesz odwołać przywołanego Żywiołaka (0,5 tury). Dostępne Duchy Żywiołów to:\n1. Żywiołak Powietrza\n2. Żywiołak Wody\n3. Żywiołak Ognia\n4. Żywiołak Ziemi\nTyp: przywołanie\nKoszt: 6 Energii\nCzas rzucania: 1 Tura\nZasięg: 3+1/20 INT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:harmonia_zywiolow:harmonia_zywiolow_zaklinanie": {
      name: "Zaklinanie",
      description:
        "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      isPassive: true,
      puCost: 1,
    },
    "school:harmonia_zywiolow:harmonia_zywiolow_zasoby_rytualne": {
      name: "Zasoby Rytualne",
      description:
        "Masz możliwość przesunięcia jednego ze swoich Punktów Przygotowania do Puli Rytualnej. Można użyć raz na dzień. Wymaga to skupienia się i poświęcenia na tą czynność 30 minut (spędzonych na medytacji). Po osiągnięciu poziomu 20, zyskujesz możliwość używania tej zdolności maksymalnie 2 razy na dzień. Pula Rytualna: specjalne Punkty Przygotowania, które nie resetują się na początku każdego dnia. Można posiadać maksymalnie 15 Punktów Przygotowania w tej Puli. Punkty z tej puli nie mogą być używane do zasilenia zdolności o czasie rzucania krótszym niż 30 minut.",
      isPassive: true,
      puCost: 1,
    },
    "school:harmonia_zywiolow:moc_duchow": {
      name: "Moc Duchów",
      description:
        "Szaman zyskuje o 1 mniej PU przy awansie na kolejne poziomy. W zamian, zyskuje pulę Punktów Umiejętności (3+poziom) do wykorzystania na zdolności aktywne z dostępnych dla siebie Ksiąg. Zdolności poznane w ten sposób reprezentują moc wspierających Szamana Duchów, a nie jego własną siłę. Szaman może, podczas rytualnej modlitwy (zajmującej co najmniej 1 godzinę w całkowitym skupieniu), wymieniać dowolnie te zdolności aktywne.",
      isPassive: true,
      puCost: 1,
    },
    "school:harmonia_zywiolow:moc_i_sila": {
      name: "Moc i Siła",
      description:
        "Użycie zdolności zwiększa obrażenia od twojego następnego ataku podstawowego o 1+1/20 SPT. Może się kumulować maksymalnie 4 razy. Porażka na trafienie nie zużywa ładunków, ale udana reakcja celu tak.",
      isPassive: true,
      puCost: 2,
    },
    "school:harmonia_zywiolow:orez_zywiolow": {
      name: "Oręż Żywiołów",
      description:
        "Podwaja czas działania „Kruszyskalnego Oręża”, „Oręża Ognistego Języka” i „Oręż Fal Oceanów”.",
      isPassive: true,
      puCost: 1,
    },
    "school:harmonia_zywiolow:pierwotne_wyladowanie": {
      name: "Pierwotne wyładowanie",
      description:
        "Wystrzeliwujesz moc samej esencji żywiołów w wybranego wroga. Zdolność ta liczy się jako zdolność każdej księgi Żywiołu. Otrzymuje również dodatkowe efekty, w zależności od twojej bliskości z danym żywiołem (posiadasz odpowiedni talent poziomu 10-tego):\n• Mistrzostwo Żywiołów: Ogień – zwiększa kostkę obrażeń do 1d12.\n• Mistrzostwo Żywiołów: Powietrze – zwiększa zasięg zdolności o 5 j.\n• Mistrzostwo Żywiołów: Ziemia – zdolność obejmuje teraz obszar 2x2 (obszarowe (2))\n• Mistrzostwo Żywiołów: Woda – zdolność nakłada Spowolnienie (1,1) oraz leczy za 1d4+1 sojuszników w odległości 3 j. od celu/obszaru\nTyp: pocisk\nObrażenia: 1d10+1/10 INT\nCzas rzucania: 1 tura\nKoszt: 3 Energii\nZasięg: 10+1/20 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:harmonia_zywiolow:piesn_zywiolow": {
      name: "Pieśń Żywiołów",
      description:
        "Zwiększa szansę na trafienie krytyczne twojego kolejnego ataku podstawowego o 25.\nTyp: wzmocnienie ataku\nCzas rzucania: darmowe\nKoszt: 1 Punkt Przygotowania\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:harmonia_zywiolow:pocisk_zywiolow": {
      name: "Pocisk Żywiołów",
      description:
        "Wystrzeliwujesz pocisk z Żywiołu, z którym jesteś najbardziej związany (posiadasz odpowiedni talent poziomu 10-tego). Jeśli jesteś związany z więcej niż 1 Żywiołem, możesz wybrać, jaki efekt wybierasz, lub wybrać efekt łączony. Zdolności liczą się jako pochodzące z księgi żywiołu zawartego w opisie. Można użyć raz na 10 tur. Każdy wybrany talent „Mistrzostwa Żywiołów” skraca czas odnowienia o 1 turę.\nTyp: pocisk (lub natychmiastowe, jeśli zaznaczono w opisie efektu)\nCzas rzucania: 0,5 tury\nKoszt: 6 Energii\nZasięg: 10+1/20 PER\nSzansa: UM\nEfekty podstawowe:\n Nawał Burzy (Powietrze) – posyłasz w cel furię wichury i błyskawic. Zadajesz przy trafieniu 3d6+1/20 INT obrażeń [Powietrze] i odrzucasz trafiony cel (duży lub mniejszy) o 2d4 j.\n Dziki Pirowybuch (Ogień) – posyłasz najpotężniejszą kulę Ognia. Zadaje 4d4+4+1/10 INT obrażeń [Ogień]. Za każdą 4 wyrzuconą na kości d4 w pierwotnym rzucie dorzucasz kolejną d4. Wyniki dodatkowych kości mogą generować kolejne rzuty dodatkowymi kośćmi.\n Szczelina (Ziemia) – fala sejsmiczna rozchodzi się w linii o szerokości 3 j. i długości równej zasięgowi, w wybranym przez Szamana kierunku, zadając wszystkim istotom na swoim obszarze 2d8+1/20 INT obrażeń [Ziemia]. Dodatkowo na obszarze powstaje gruzowisko, która stanowi wyjątkowo trudny teren. Ruch na dystansie 1 j. przez gruzowisko wymaga poświęcenia aż 3 j. normalnego ruchu.\n Fala Przypływu (Woda) – zadaje wybranemu celowi 1d8+1/10 INT obrażeń [Natura] i przywraca wszystkim sojusznikom w zasięgu rozbłysku wokół niego tyle samo brakujących punktów Życia.\nEfekty łączone:\n Furia Słoneczna (Powietrze + Ogień) – na wrogów spadają z nieba siarczyste promienie plazmy. Zadają obrażenia na obszarze (3) o wartości 2d6+6+1/20 INT [Powietrze, Ogień]. Cele, które otrzymały obrażenia od tej zdolności otrzymują karę -2 do pancerza do końca kolejnej tury Szamana.\n Erupcja Wulkaniczna (Ogień + Ziemia) – na obszarze (5) eksploduje podłoże skalne. Wszystkie istoty na obszarze otrzymują 3d4+4 obrażeń natychmiastowych [fizyczne, Ogień, Ziemia]. Ze szczelin w strzaskanej ziemi wylewa się Magma, pokrywając ten sam obszar. Każda istota, która zaczyna na nim turę lub przez niego przechodzi, otrzymuje 1d4+1 natychmiastowych obrażeń prawdziwych [Ogień, Ziemia] i zostaje spowolniona (2,1). Efekt Magmy utrzymuje się przez 5 minut (50 tur) – po tym czasie Magma stygnie i zamienia się z powrotem w kamień.\n Grząskie Błota (Ziemia + Woda) – wytwarzasz na obszarze strefę błota, którego łączna powierzchnia musi być równa obszarowi 9+1/10 SPT pól. Przynajmniej 1 pole błota musi znajdować się w odległości do 1,5 j. od Szamana, a każde pole błota musi łączyć się przynajmniej z jednym innym polem błota. Każda istota przechodząca przez pole z błotem zostaje spowolniona (2,2), a jej szansa na sukces wszystkich akcji spada o 15 do początku jego kolejnej tury. Błoto utrzymuje się przez 10 minut (100 tur).\n Pole Statyczne (Woda + Powietrze) – w powietrzu wokół Ciebie czuć elektryczność. Wszyscy wrogowie Szamana w promieniu równym zasięgowi zdolności otrzymują na koniec jego tury 1d4+1 obrażeń prawdziwych natychmiastowych [Natura, Powietrze]. Efekt utrzymuje się 6 tur i przez cały czas jest wycentrowany na Szamanie.\n Burza Piaskowa (Powietrze + Ziemia) – wzbijasz ogromne tumany kurzu i pyłu, które pokrywają obszar (7), zadając 2d4+1/20 INT obrażeń natychmiastowych [Powietrze, Ziemia] wszystkim wrogom w zasięgu i powodując utrudnione widzenie na obszarze – wszystkie istoty w jej obrębie mogą próbować wejść w „Ukrycie”. Burza szaleje na terenie przez 3 tury – zdolność ma Efekt Powtórny (3).\n Gejzer (Woda + Ogień) – z gruntu bucha wrząca woda pod ogromnym ciśnieniem. Zadaje przy trafieniu 2d10+1/10 INT [Natura, Ogień] na obszarze (3), odrzucając wszystkie cele (duże lub mniejsze) poza obszar efektu zdolności. Jeśli odrzucenie jest niemożliwe, zadaje obrażenia prawdziwe.",
      isPassive: false,
      puCost: 3,
    },
    "school:harmonia_zywiolow:prowokujaca_oslona": {
      name: "Prowokująca Osłona",
      description:
        "Kiedy rzucasz na siebie „Tarczę Błyskawic”, „Tarczę Orzeźwiających Wód” lub „Tarczę Ziemi”, wszyscy wrogowie na obszarze rozbłysku wokół Ciebie zostają sprowokowani (2).",
      isPassive: true,
      puCost: 1,
    },
    "school:harmonia_zywiolow:rytual_komunikacji": {
      name: "Rytuał Komunikacji",
      description:
        "Szaman ma możliwość komunikowania się z duchami pobliskich żywiołów. Wypełniając 30-minutowy Rytuał, może poprosić o przybycie pobliskiego ducha danego Żywiołu. Duch nie musi stawić się na wezwanie.\nTyp: przywołanie\nKoszt: 1 Punkt Przygotowania\nCzas rzucania: 30 minut\nSzansa: pewne",
      isPassive: false,
      puCost: 0,
    },
    "school:harmonia_zywiolow:totemiczna_synergia": {
      name: "Totemiczna Synergia",
      description:
        "Możesz wykonać akcję typu Zdolność 2 razy na turę w przypadku, gdy obie zdolności mają przywołać Totem.",
      isPassive: true,
      puCost: 2,
    },
    "school:harmonia_zywiolow:zly_urok": {
      name: "Zły urok",
      description:
        "Zamienia cel w żabę o rozmiarze odpowiadającym przemienionej istocie. Przemieniony cel może się jedynie przemieszczać z prędkością (2/-/5). Może używać reakcji, jednak ma szansę na ich sukces zmniejszoną o 20. Nie może wykonywać akcji ofensywnych, używać zdolności czy mówić. Może wykonywać interakcje z przedmiotami, o ile nie wymagają one chwytnych dłoni. Otrzymanie obrażeń przez cel zniesie efekt przemiany. W momencie rzucenia zdolności i na koniec każdej swojej tury, cel wykonuje rzut na „Koncentrację”. Jeśli powiedzie, efekty zaklęcia zostają zniesione.\nZaklęcie to działa dużo skutecznej na prostaczków (brana jest pod uwagę różnica INT rzucającego i celu, jak również poziom celu). Poniższa tabelka przedstawia zmienne i ich wpływ:\nINT (celu)\nINT(rzucającego)\nEfekt\nMaksymalne Życie (celu)\npoziom (rzucającego)\nEfekt\n≥2\nBrak modyfikatorów do rzutu na „Koncentrację”\n≥ 15\nCel rzuca na „Koncentrację” 2 razy i wybiera lepszy wynik\n> 0,5 i < 2\nCel zyskuje karę do rzutu na „Koncentrację” o wartości -10\n> 3 i < 15\nCel wykonuje pojedynczy rzut na „Koncentrację”\n≤ 0,5\nCel zyskuje karę do rzutu na „Koncentrację” o wartości -20\n≤3\nCel rzuca na „Koncentrację” 2 razy i wybiera gorszy wynik\nJeśli zdolność użyta została poza walką na celu niespodziewającym się tego, cel wykonuje jedynie rzut wstępny na „Koncentrację”, a następnie powtarza rzut jedynie co minutę (zamiast co turę). Przez cel niespodziewający się rozumiemy taki, który nie ma obecnie powodów do niepokoju o swój dobrostan –przykładowo będzie to strażnik stojący spokojnie na nocnej warcie, ale nie gwardzista wyczekujący intruzów w czasie oblężenia.\nTyp: przemiana\nCzas rzucania: 1 tura\nKoszt: 6 Energii\nZasięg: 6+1/20 INT\nCzas działania: 2+1/10 INT minut\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:harmonia_zywiolow:znak_zywiolow": {
      name: "Znak Żywiołów",
      description:
        "Co czwarta (4) użyta zdolność sprawia, że twój kolejny atak podstawowy (jeśli trafi) przywróci Ci 1d4 Energii.",
      isPassive: true,
      puCost: 2,
    },
    "school:inzynieria_ogolna:ekspercka_naprawa_metalu": {
      name: "Ekspercka Naprawa Metalu",
      description:
        "Pierwsze użycie zdolności „Naprawa Metalu” w ciągu minuty jest akcją darmową. Wartość uzdrowienia zdolności rośnie dodatkowo o +1 za każdy nadliczbowe 2 stopnie sukcesu.",
      isPassive: true,
      puCost: 2,
    },
    "school:inzynieria_ogolna:mecha_zwierzak": {
      name: "Mecha-Zwierzak",
      description:
        "Postać tworzy małego, robotycznego towarzysza, którym możesz sterować i wydawać mu polecenia. Może samodzielnie chodzić i pływać, ale nie latać. Mecha-Zwierzak ma 15 punktów Życia, 3 punkty Pancerza i ma rozmiar „mały”. Zwierzak ma możliwość podstawowego zrozumienia komend, ale nie jest w stanie mówić – może jedynie potwierdzać, lub zaprzeczać na zadane pytania. Niepowodzenie w rzucie tworzy Mechazwierzaka, jednak ma on wbudowaną wadę sprzętową (ocenia Mistrz Gry). Mecha-zwierzak dezaktywuje się po 24 godzinach, chyba, że zostanie zasilony – kosztem 1 Złomu i 5 minut czasu.\n\nTyp: przywołanie\nCzas rzucania: 60-1/2 INT minut\nKoszt: wstrzymuje bazową regenerację energii, 1 Złom\nSzansa: Majsterkowanie + 20",
      isPassive: false,
      puCost: 2,
    },
    "school:inzynieria_ogolna:mistrz_recyklingu": {
      name: "Mistrz Recyklingu",
      description:
        "Po zakończonej walce postać ma możliwość przeszukać pole bitwy w poszukiwaniu pozostałości po użytym przez siebie sprzęcie. Postać musi poświęcić na powyższe czynności przynajmniej 5 minut. Za każdy użyty przez siebie w czasie walki przedmiot zużywalny z Księgi Technologii postać wykonuje rzut d100 – jeśli wyrzuci wartość w zakresie 5+1/20 INT, generuje ona 1 punkt Złomu.",
      isPassive: true,
      puCost: 0,
    },
    "school:inzynieria_ogolna:naprawa_metalu": {
      name: "Naprawa Metalu",
      description:
        "Majster przeprowadza szybką konserwację i wzmocnienie metalowych i technologicznych elementów celu. Na 1+1/20 INT tur pancerz celu wzrasta o +1. Aby użyć na postaci, musi ona mieć elementy metalowe lub przynajmniej 1 element pancerza lekkiego/płytowego. Jeśli cel jest konstruktem, pojazdem lub konstrukcją, zostaje ona dodatkowo uzdrowiona o 2d4+1/15 INT.\n\nTyp: natychmiastowe\nCzas rzucania: 0,5 tury\nZasięg: 1,5 j.\nKoszt: 1 Energii\nSzansa: Majsterkowanie + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:inzynieria_ogolna:natychmiastowa_generacja_czesci": {
      name: "Natychmiastowa generacja części",
      description:
        "Postać efektywnie wykorzystuje czas i zasoby, by wygenerować dodatkowy Złom. W przypadku sukcesu zdolności postać generuje 1 j. Złomu, jak również +1 dodatkową jednostkę za każde 2 nadliczbowe stopnie sukcesu. W przypadku rzutu w zakresie szansy na trafienie krytyczne, postać generuje dodatkowo 1 j. Lepszego Złomu.\n\nTyp: natychmiastowe\nCzas rzucania: 1 minuta\nKoszt: 1 Punkt Przygotowania\nSzansa: Majsterkowanie",
      isPassive: false,
      puCost: 1,
    },
    "school:inzynieria_ogolna:podkrecenie_stacji": {
      name: "Podkręcenie Stacji",
      description:
        "Postać skupia swoje technologiczne wysiłki na jednym z Mechanizmów z Ksiąg Majstra znajdującym się obecnie na polu bitwy. Przy sukcesie zdolności Mechanizm aktywuje swój efekt w tej turze 1 dodatkowy raz (bez konieczności wykonywania rzutu na szansę Mechanizmu). Jeśli efektem Mechanizmu ponownie zostanie objęty ten sam cel, efekty działania mogą się kumulować. Można użyć nie częściej niż raz na 3 tury.\n\nTyp: natychmiastowe\nCzas rzucania: darmowe\nKoszt: 6 Energii\nZasięg: 10+1/20 INT\nSzansa: Majsterkowanie",
      isPassive: false,
      puCost: 3,
    },
    "school:inzynieria_ogolna:recykling_golemow": {
      name: "Recykling Golemów",
      description:
        "Jeśli postać pokona przeciwnika, który jest Konstruktem/odnajdzie jego pokonane szczątki, może poświęcić 10 minut, by spróbować pozyskać z nich cenne materiały. Postać musi wykonać rzut na Mistycyzm (z ewentualnym modyfikatorem nadanym przez Mistrza Gry) – jeśli zda, otrzymuje 1 Złom. W przypadku porażki\n\nnie można pomocnie próbować wykonać akcji. W przypadku większości Konstruktów akcję można wykonać jednokrotnie, jednak wyjątkowo masywne konstrukcje mogą pozwalać na próbę pozyskania Złomu wielokrotnie (ocenia Mistrz Gry).",
      isPassive: true,
      puCost: 0,
    },
    "school:inzynieria_ogolna:wiekszy_zlom": {
      name: "Większy Złom",
      description:
        "Postać zyskuje dostęp do dodatkowego zasobu/przedmiotu – „Lepszy Złom”. Każdy „punkt” Lepszego Złomu waży 0,15 j.. Na początku każdego dnia postać generuje 1 punkt Lepszego Złomu. Postać może wykorzystywać Lepszy Złom w podobny sposób, jak zwykłego Złomu. Każdy wykorzystany punkt Lepszego Złomu pokrywa zapotrzebowanie na zasoby o koszcie 50+INT srebra.",
      isPassive: true,
      puCost: 1,
    },
    "school:inzynieria_ogolna:zaawansowana_robotyka": {
      name: "Zaawansowana robotyka",
      description:
        "W czasie tworzenia „Mecha-zwierzaka” możesz zamontować dodatkowe moduły, wydając dodatkowo 1 Złomu. Wybierz jeden z poniższych efektów, jakim objęty będzie Mecha-Zwierzak: 1.\n\n2. 3. 4. 5.\n\nŁadunek autodestrukcji – montujesz w zwierzaku „Projekt: Granat”, który możesz aktywować gdy jesteś w odległości do 10j. od niego (0,5 tury, szansa: „Majsterkowanie”), lub wydać Mechazwierzakowi polecenie wykonania konkretnej sekwencji ruchów, a następnie wybuch (0,5 tury, pewna akcja). Moduł latający – Mecha-zwierzak zyskuje zdolność do lotu. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji (m.in. bitewnych). Tele-wizjery – z użyciem „Projekt: Gogle Cud” możesz oglądać w czasie rzeczywistym co widzi Mecha-zwierzak. Przełączenie wizji (ze swojej na Mecha-zwierzaka i odwrotnie) jest akcją darmową o pewnym sukcesie, możliwą do wykonania raz na turę. Obudowa kamuflująca – możesz aktywować kamuflaż na zwierzaku, by zwiększyć jego szansę na „Ukrycie” o 30 na kolejne 10 minut. Aktywacja jest akcją darmową, o szansie na „Majsterkowanie”, którą można wykonać 1/20 INT razy dziennie. Realistyczna obudowa – Mecha-Zwierzak wygląda niemal nieodróżnialnie od zwykłego zwierzęcia, na bazie którego jest zbudowany. Mecha-Zwierzak posiada bonus +30 na „Odgrywanie i występy” w celu udawania zwykłego zwierzęcia.",
      isPassive: true,
      puCost: 0,
    },
    "school:inzynieria_ogolna:zawodowy_inzynier": {
      name: "Zawodowy Inżynier",
      description:
        "Postać zyskuje dostęp do „Księgi Technologii”. Zyskuje zdolność „Majster” z tej księgi, jak również pulę 3 PU do wydania na inne zdolności z tej księgi. Postać może użyć 1 Punktu Przygotowania, by w ciągu 1 godziny czasu móc wykonać przedmioty z Księgi Technologii, których standardowe wytworzenie zajęłoby do 90+INT minut. Awanse (3): postać zyskuje +1 Punkt Przygotowania. Awanse (6): koszt „części” potrzebnych do wytworzenia przedmiotów z Księgi Technologii jest zredukowany o 20+1/2 INT %. Awanse (9): postać zyskuje +1 dodatkowy Punkt Przygotowania. Awanse (12): użycie Punktu Przygotowania w celu szybszego wykonania przedmiotów w ramach tej zdolności wymaga jedynie 45 minut (zamiast 1 godziny).",
      isPassive: true,
      puCost: 1,
    },
    "school:inzynieria_ogolna:zlom": {
      name: "Złom",
      description:
        "Pasywna: Postać zyskuje dostęp do dodatkowego zasobu/przedmiotu – „Złom”. Każdy „punkt” Złomu waży 0,15 j.. Na początku każdego dnia postać generuje 1/15 INT j. Złomu (symbolizuje to ogólną zaradność Majstra w znajdywaniu materiałów w otaczającym świecie czy pasywny dostęp do zasobów postaci). Podczas tworzenia przedmiotów z Księgi Technologii postać może wybrać, by zamiast użyć wymaganych zasobów (części, miedzi, żelaza, pyłu magicznego i/lub Kryształu magicznego) wykorzystać do stworzenia przedmiotu Złom. Każdy wykorzystany punkt Złomu pokrywa zapotrzebowanie na zasoby o koszcie 20+1/5 INT srebra. Podczas tworzenia przedmiotów można wybrać, by przy pomocy Złomu pokryć całe zapotrzebowanie na składniki lub zrobić to tylko częściowo. Jeśli wartość przedmiotu jest mniejsza niż wartość wykorzystanego Złomu, nadliczbowa „wartość” zostaje zamieniona na zasób „części” o adekwatnej wartości. Złom jest również zasobem wykorzystywanym do użycia niektórych zdolności z Ksiąg Majstra. Aktywna: postać może wybrać, by zezłomować posiadany przed siebie przedmiot, by wygenerować dodatkowy punkt Złomu. Postać niszczy 1 element pancerza (pancerz lekki lub płytowy), tarczę lub broń, by wygenerować 1 punkt Złomu.\n\nTyp: Inne\nCzas rzucania: 10 minut\nSzansa: 91%",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_dominacji:krytyk_wewnetrzny": {
      name: "Krytyk Wewnętrzny",
      description:
        "Wyrzucenie wartości w zakresie trafienia krytycznego na sukces zdolności którą obierasz siebie na cel, umożliwia użycie dowolnej zdolności ofensywnej za 0,5 tury natychmiast po wykonaniu pierwotnej zdolności, z podwojonym kosztem Energii.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_dominacji:kryzys_egzystencjalny": {
      name: "Kryzys Egzystencjalny",
      description:
        "Trafienia krytyczne oddziałują na zdolności zadające obrażenia typu „Cień”. Nie podnoszą jednak obrażeń, a zmniejszają szanse akcji celu o 10 w jego kolejnej turze. (nie kumuluje się).",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_dominacji:manipulacja_podswiadomoscia": {
      name: "Manipulacja Podświadomością",
      description:
        "Koncentrację\n\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nKoszt: 4 Energii\nZasięg: 8+1/10 INT\nSzansa: UM-5",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_dominacji:mentalne_wyzwolenie": {
      name: "Mentalne Wyzwolenie",
      description:
        "Usuwa 1 wybrany negatywny efekt ze sprzymierzonego celu. Jeśli był objęty efektem mentalnym (np. Strach, Prowokacja, Wyciszenie, inne do oceny Mistrza Gry), cel odzyskuje 1d4 Życia i Energii.\n\nTyp: natychmiastowe, oczyszczenie\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nZasięg: 10\nSzansa: UM+10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_dominacji:nadciagajaca_zaglada": {
      name: "Nadciągająca Zagłada",
      description:
        "Zsyłasz na wybraną istotę katastroficzne, przytłaczające wizje. Na początku swojej tury, otrzymuje 1+1/20 INT obrażeń prawdziwych. Ilość obrażeń zwiększa się o 1 z każdą kolejną instancją.\n\nTyp: natychmiastowe, obrażenia w czasie (4)\nObrażenia: 1+1/20 INT\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nZasięg: 8+1/20 INT\nSzansa: UM+5",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_dominacji:natarcie_umyslu": {
      name: "Natarcie Umysłu",
      description:
        "Koncentrację\n\nTyp: reakcja, natychmiastowe, prawdziwe\nObrażenia: 1d4+1/20 SPT\nKoszt: 2 Energii\nZasięg: 10+1/10 INT\nSzansa: UM+10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_dominacji:okropne_urojenie": {
      name: "Okropne Urojenie",
      description:
        "Koncentrację\n\nTyp: natychmiastowe\nObrażenia: 1d8+1/10 SPT [Cień]\nCzas rzucania: 1 tura\nZasięg: 10\nSzansa: pewne\nKoszt: 3 Energii",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_dominacji:psychiczny_atak": {
      name: "Psychiczny Atak",
      description:
        "Atakujesz cel czystą siłą twojego umysłu. Jednocześnie możesz objąć zdolnością do 1/10 INT celów w zasięgu, z dodatkowym kosztem Energii.\n\nTyp: pocisk\nObrażenia: 1d8+1/10 SPT\nCzas rzucania: 1 tura\nKoszt: 2 Energii (za każdy cel)\nZasięg: 7+1/10 INT\nSzansa: UM+5",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_dominacji:smierc_ego": {
      name: "Śmierć Ego",
      description:
        "Strachu\n\nTyp: natychmiastowe, wzmocnienie\nCzas rzucania: 1 tura\nKoszt: 2 Energii\nZasięg: 10\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_dominacji:wsparcie_mentalne": {
      name: "Wsparcie Mentalne",
      description:
        "Moc wchodzenia istotom do głowy może być użyta nie tylko do mieszania w umysłach wrogów, ale też by wzmacniać morale sojuszników. Cel otrzymuje +10 do wszystkich akcji i 1 Odporności na Magię do końca swojej kolejnej tury, jak również zyskuje Osłonę.\n\nTyp: wzmocnienie, osłona\nWartość osłony: 1d4+1/20 INT\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nZasięg: 10\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_dominacji:zamglenie_umyslu": {
      name: "Zamglenie umysłu",
      description:
        "Koncentrację\n\nTyp: natychmiastowe, klątwa (2)\nCzas rzucania: 1 tura\nKoszt: 5 Energii\nZasięg: 10\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_harpunnika:furia_pogromcy": {
      name: "Furia Pogromcy",
      description:
        "Możesz wejść w stan furii zrównoważonej z ekstremalną koncentracją. W czasie trwania efektu wyprowadzenie ataku podstawowego w cel duży lub większy z sukcesem (wykonano rzut na obrażenia) zwiększa obrażenia kolejnej zdolności o +1/20 STR + 1/20 PER (efekt nie kumuluje się). Efekt trwa 3 tury (wliczając turę rzucenia).\n\nTyp: wzmocnienie\nCzas rzucania: darmowy\nKoszt: 2 Energii, 2 Gniewu, 4 Kondycji\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_harpunnika:harpun_i_tarcza": {
      name: "Harpun i Tarcza",
      description:
        "Wykonanie z sukcesem ataku podstawowego (niezależnie od reakcji celu) zwiększa obrażenia kolejnego „Grzmotnięcia Tarczą” o +1/20 STR. Szansa na trafienie krytyczne wpływa na „Grzmotnięcie Tarczą” sprawiając jednak, że zamiast zadawać 150% obrażeń, przywraca Wojownikowi +1 Energii, jak również zwiększa wartość Pancerza Wojownika o +1 do początku kolejnej tury.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_harpunnika:mistrzowski_rzut": {
      name: "Mistrzowski Rzut",
      description:
        "” Możesz zwiększyć obrażenia kolejnego „Heroicznego Rzutu” (wykonanego w tej lub kolejnej turze).\n\nTyp: wzmocnienie\nObrażenia: +1d4-1+1/20 PER\nCzas rzucania: darmowy\nKoszt: 2 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_harpunnika:poskromienie_wroga": {
      name: "Poskromienie Wroga",
      description:
        "Harpunnik wykorzystuje swoją determinację, by zwiększyć obrażenia kolejnego ataku podstawowego jaki wyprowadzi z sukcesem we wroga. Koszt zdolności jest zależny od twojej klasy.\n\nTyp: wzmocnienie ataku\nObrażenia: +1d4-1+1/20 PER\nCzas rzucania: darmowy\nKoszt: 3 Energii (Wojownik)/4 Energii (inna klasa)\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_harpunnika:rzut_harpunem": {
      name: "Rzut Harpunem",
      description:
        "Rzucasz swoim harpunem w cel. Zadajesz mu dotkliwe obrażenia przy trafieniu. Po trafieniu możesz zdecydować czy wyrywasz harpun z celu (zadaje dodatkowe obrażenia i wraca do twojej ręki), czy naprężasz łańcuch i ciągniesz przykuty cel w swoją stronę. Jeśli złapany cel chce wyrwać się z Harpuna, cel i postać wykonują test przeciwstawny na Siłę (d100+STR) – jeśli cel ma więcej stopni sukcesu, uwalnia się on z uścisku. Harpun pozostaje w celu do momentu wyrwania przez rzucającego lub do uwolnienia się przez cel. Cel nie może poruszać się w stronę przeciwną do rzucającego. Można wykonać akcje „przyciągania” 2 razy w ciągu tury. Akcja rzutu:\n\nTyp: strzał\nObrażenia wstępne: równe obrażeniom Harpuna\nCzas rzucania: 0,5 tury\nZasięg rzutu: 5+1/20 STR\nKoszt (baza): 1 Kondycji (wstępne) + 1 za każdy przeciwstawny rzut na utrzymanie celu\nSzansa na trafienie: 60+poziom\nAkcja wyrwania:\nTyp: Inne\nObrażenia wyrwania: 1d4+1/20 STR [prawdziwe]\nCzas wyrywania: 0,5 tury\nKoszt (wyrwanie): 2 Gniewu, 1 Energii\nSzansa: 91%\nAkcja przyciągnięcia:\nTyp: Inne\nZasięg przyciągnięcia: 1+1/20 STR\nCzas rzucania: 0,5 tury\nKoszt przyciągnięcia: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_harpunnika:zasoby_morz": {
      name: "Zasoby Mórz",
      description:
        "Zyskujesz dodatkowy zasób – Energię lub Gniew (w zależności od obecnie posiadanego zasobu). Jego maksymalna wartość jest równa 6+1/5 SPT. Bazowo twoja Energia jest pełna i na początku każdej tury generujesz 1 punkt Energii. Poza walką Gniew zawsze wynosi 0. Harpunnik generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataków podstawowych, a także na początku każdej tury walki. Utrzymanie Stopy na Pokładzie (aktywna/pasywna) Aktywna: Możesz wykonać darmowy test na „Wytrzymałość”, który sprawia, że trudniej przesunąć Cię z miejsca. Przeciwko kolejnej akcji lub efektowi, który ma Cię odrzucić (w tej lub kolejnej turze), wykonujesz 2 rzuty przeciwstawne i wybierasz korzystniejszą wartość, a jeśli akcja odrzucająca nie zakłada, że można oprzeć się jej efektowi, zyskujesz możliwość wykonania rzutu na „Wytrzymałość”-10 (bez dodatkowej kostki), by oprzeć się jej efektowi.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_kosmosu:kolapsar": {
      name: "Kolapsar",
      description:
        "Wzmacniasz swój następny „Tajemny Wybuch” mocą zapadającej się gwiazdy. Zada ona obrażenia przebijające, które dodatkowo będą wzmocnione o +2d4 obrażeń.\n\nTyp: wzmocnienie, przebijające\nObrażenia: +2d4 [Magia Tajemna]\nCzas rzucania: darmowa\nKoszt: 1 KM\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_kosmosu:manipulacja_energia_prozni": {
      name: "Manipulacja Energią Próżni",
      description:
        "Wytwarzasz obszar zmienionej energii próżni, w którego centrum znajdujesz się (w momencie wytworzenia, obszar nie przesuwa się jednak wraz z ruchami Konstelara). Granice obszaru stanowią niestabilne fluktuacje Magii Tajemnej – każda istota, która pragnie wejść lub opuścić strefę, musi zdać test na Wytrzymałość – jeśli nie zda otrzymuje 3d6+1/20 INT natychmiastowych obrażeń przebijających, jeśli zaś zda otrzymuje połowę tych obrażeń. Sam obszar wewnątrz, może być przez Ciebie zmodyfikowany – przy rzuceniu, wybierz 2 z poniższych efektów, by objąć nimi wnętrze obszaru: - wszystkie istoty zaczynające swoją turę na obszarze strefy, regenerują dodatkowo 1 punkt Energii - wszystkie istoty zaczynające swoją turę na obszarze strefy, tracą 1 punkt Energii (nie dotyczy Konstelara) - wszystkie istoty zaczynające swoją turę na obszarze strefy, zyskują spowolnienie (1,1) (nie dotyczy Konstelara) - na początku każdej kolejki inicjatywy na obszarze strefy dochodzi do wybuchu energii tajemnej. Każda obecna istota musi wykonać test na „Koncentrację” - jeśli nie zda, otrzymuje 2d4 natychmiastowych obrażeń prawdziwych, jeśli zda otrzymuje połowę tej wartości (nie dotyczy Konstelara) - zmniejsza szansę na sukces wszystkich akcji i reakcji (z wyjątkiem reakcji darmowych, jak np. „blok”) istot przebywających na obszarze o -15 (nie dotyczy Konstelara) Jeśli Konstelar opuści obszar zdolności przed jej zakończeniem, zdolność przestaje działać.\n\nTyp: natychmiastowe, obszarowe (33)\nCzas rzucania: 1 tura\nCzas działania: 1 minuta\nKoszt: 2 KM, 6 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_kosmosu:plaszcz_mglawicy": {
      name: "Płaszcz Mgławicy",
      description:
        "Otaczasz się niebiańską opoką, która zapewnia Ci 15% szansy na blok lub zwiększa twoją obecną szansę na blok o +7%.\n\nTyp: natychmiastowe, wzmocnienie\nCzas rzucania: 1 tura\nCzas działania: 1 godzina\nKoszt: 2 KM, 4 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_kosmosu:podroze_przez_wielka_ciemnosc_miedzy_swiatami": {
      name: "Podróże przez Wielką Ciemność między Światami",
      description:
        "Twoja „Teleportacja” i „Portal” mogą prowadzić do dowolnego znanego Ci miejsca w Stworzeniu. Niezależnie od dystansu, koszt użycia „Portalu” i wymagany przez niego test na „Koncentrację” lub „Wytrzymałość” odpowiadają Stopniowi 1. tej zdolności. Jeśli chcesz objąć tymi zdolnościami inną planetę lub inny wymiar, czas rzucania tych zdolności wydłuża się o minutę.",
      isPassive: true,
      puCost: 0,
    },
    "school:ksiega_kosmosu:supernowa": {
      name: "Supernowa",
      description:
        "(jeśli wykupiono „Tajemną Eksplozję (aktywna)” koszt wykupienia zdolności jest obniżony o 1 PU) Zbierasz energię kosmosu, by imitować wybuch gwiazdy. Zdolność po użyciu posiada 3 etapy: po użyciu, zadajesz natychmiastowe obrażenia prawdziwe na obszarze rozbłysku. Następnie, do swojej kolejnej tury pokrywasz się oślepiającym światłem dającym Ochronę (10). Na początku kolejnej tury, znikasz, niczym upadła gwiazda – możesz wykonać darmowy test na „Ukrycie”, nawet na otwartym terenie (Ukrycie magiczne, maksymalnie 30 sekund).\n\nTyp: natychmiastowe, rozbłysk, ochrona (10)\nObrażenia: 1d8+1/10 INT [Magia Tajemna]\nCzas rzucania: 1 tura\nKoszt: 1 KM, 4 Energii\nSzansa: UM-5",
      isPassive: false,
      puCost: 3,
    },
    "school:ksiega_kosmosu:ucielesnienie_magii_tajemnej": {
      name: "Ucieleśnienie Magii Tajemnej",
      description:
        "Zmniejsza koszt Energii wszystkich zdolności (z twojej pierwotnej klasy) o 1. Zwiększa o +1 wartość obrażeń ze zdolności zadających obrażenia od Mocy Tajemnej. Zyskujesz nowy zasób – Kosmiczną Moc (KM), który to zasób jest wykorzystywany do używania niektórych potężnych zdolności z Księgi Kosmosu. Ilość Kosmicznej Mocy równa jest 1/5 INT. Na początku każdego dnia, regenerujesz 1d4+1 punktów KM. KRĄG III (dostęp do zdolności z tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne po osiągnięciu poziomu 20-tego)",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_kosmosu:wywyzszenie_konstelara": {
      name: "Wywyższenie Konstelara",
      description:
        "Twoje ciało staje się złożone jedynie z Mocy Tajemnej. Od tej pory nie masz wartości Punktów Życia; za każdym razem, kiedy otrzymujesz obrażenia, zmniejszają one twoją wartość Punktów Energii. Zyskujesz nowy wzór na Energię, który równy jest: 1/5 STA + 1/5 SPT + (poziom x (SPT + STA)) / 20 + 10 (mały) lub 12 (średni) lub 14 (duży). Wszystkie zdolności i efekty, które przywracają punkty Życia, zamiast tego przywracają Ci Energię, jednak jedynie 50% wartości (jeśli efekt przywróciłby Ci 12 Życia, przywróci zamiast tego 6 Energii, minimum 1). Nie musisz (i nie możesz) jeść, pić, spać ani oddychać. Ilekroć umrzesz na Planie Rzeczywistym, twoja esencja wraca do Wymiaru Porządku, skąd może zostać przywołana (1 Punkt Przygotowania, 30 minut czasu) przez Przyjazną Ci postać z Sztuką Magiczną na poziomie 3 (możesz odmówić przywołania). Masz możliwość iluzorycznego zachowania swojej pierwotnej formy organicznej – wejście lub wyjście z formy organicznej zajmuje 0,5 tury. Będąc w formie organicznej, szanse wszystkich akcji oraz reakcji są zmniejszone o 10. Iluzję wyczuć mogą jedynie istoty posiadające „Wyczucie Aury (3)”, zdając specjalny rzut przeciwstawny przeciw Ukryciu + 20 postaci konstelara.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_krwi:choroba_hemolityczna": {
      name: "Choroba Hemolityczna",
      description:
        "Zsyłasz na istotę żywą (nie: Konstrukt, Nieumarły, Demon, Istota Pustki) straszliwą chorobę. Na początku każdego dnia, Maksymalne Życie celu będzie się zmniejszało o 3. Kiedy ktoś chce oczyścić cel ze zdolności, musi wykonać przeciwstawny rzut na UM. Istota z większą liczbą stopni sukcesu wygrywa, a w przypadku wygranej Kapłana Krwi, wszystkie kolejne próby oczyszczenia choroby do końca dnia będą skutkowały otwarciem dodatkowych ran i zadaniem przeklętej istocie 2 punktów obrażeń prawdziwych. Rzucanie tej zdolności na cel wymaga wpatrywania się w niego przez przynajmniej minutę. Nie wymaga się żadnych gestów albo słów.\n\nTyp: natychmiastowe, klątwa\nZasięg rzucenia zdolności: 8+1/20 CHA\nCzas rzucania: 10 tur (1 minuta)\nKoszt: 10 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_krwi:desperacka_regeneracja": {
      name: "Desperacka Regeneracja",
      description:
        "Jeśli kończysz turę z Życiem poniżej połowy Maksymalnej wartości, regenerujesz 1 punkt Życia.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_krwi:infekcja": {
      name: "Infekcja",
      description:
        "Wybierasz cel. Na początku swojej tury będzie on otrzymywał 1 punkt prawdziwych obrażeń. Efekt utrzymuje się przez 10 tur. Kiedy istota zakażona otrzyma obrażenia inną zdolnością z Księgi Krwi, przeniesie ten efekt na wszystkie istoty na obszarze rozbłysku wokół siebie. Istoty te zostają zainfekowane na 10 tur. Rzucający Kapłan jest odporny na zainfekowanie tą zdolnością.\n\nTyp: klątwa, natychmiastowe, obrażenia w czasie (10), prawdziwe\nObrażenia: 1 [Śmierć]\nZasięg: 8+1/20 CHA\nKoszt: 7 Energii\nCzas rzucania: 1 tura\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_krwi:krwawa_forma": {
      name: "Krwawa Forma",
      description:
        "Kiedy otrzymujesz obrażenia, możesz przemienić się w kałużę krwi. Obrażenia, które aktywowały zdolność są zmniejszone o 50% (po redukcji przez pancerz). Po aktywacji, jesteś w formie płynnej, w której możesz pozostać przez maksymalnie 2 kolejne tury (wyjście automatyczne na początku tury 3 od wejścia) lub wyjść w dowolnym momencie w swojej turze jako akcje darmową. Będąc w formie kałuży, nie możesz komunikować się, atakować, strzelać, używać umiejętności ani zdolności. Nie możesz zostać też wybrany jako cel ataków, strzałów i zdolności, a obrażenia od ofensywnych akcji obszarowych zostają zmniejszone o 50%. W tej formie nie zajmujesz pola, jednak żeby wyjść z tej formy musisz znajdować się na polach niezajmowanych. Jeśli efekt kończy się na polach okupowanych przez inne istoty/obiekty, Kapłan otrzymuje 2d6+4 obrażeń prawdziwych i pojawia się w najbliższej wolnej przestrzeni. Zdolność ta może się aktywować nie częściej niż raz na godzinę, maksymalnie 3 razy na dzień.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_krwi:krwawa_schizma": {
      name: "Krwawa Schizma",
      description:
        "Możesz używać w ciągu tury wielokrotnie akcji typu zdolność.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_krwi:krwawe_duchy": {
      name: "Krwawe Duchy",
      description:
        "Wytwarzasz 3 Upiorne Maski. Możesz użyć 0,5 tury ze swojej tury, by wydać polecenie wszystkim kontrolowanym Maskom (Maski wymagają stymulacji poleceniem co turę, inaczej pozostają nieaktywne). Zdolności można użyć raz na 5 tur. Przywołane Maski utrzymują się przez 3 tury. Maski nie mogą oddalić się od Ciebie na więcej niż 8+1/20 CHA jednostek.\n\nTyp: przywołanie\nZasięg: 2 j.\nCzas rzucania: 1 tura\nKoszt: 6 Energii, 6 Życia\nSzansa: UM",
      isPassive: false,
      puCost: 3,
    },
    "school:ksiega_krwi:krwawe_ozywienie": {
      name: "Krwawe Ożywienie",
      description:
        "Możesz wskrzesić martwą istotę – niezależnie od czasu jaki minął od jej śmierci. Do wskrzeszenia potrzebne są pozostałości ciała. Istota powraca do świata żywych mając 25% swojego maksymalnego Życia. Otrzymuje ona 1d6 Szaleństwa i efekt „Skażony”. Efekt ten można usunąć jedynie zdolnością Wskrzeszenie – jeśli cel umarł „niedawno”, wtedy powraca do życia, jeśli zaś Wskrzeszenie użyte zostanie na stare zwłoki, ożywieniec zostaje zniszczony i nie może zostać ożywiony tą zdolnością przez kolejny dzień.  „Skażony” – na koniec każdej tury, otrzymuje 1d4-1 punkty obrażeń prawdziwych (nie otrzymuje ich, kiedy jest obejmowany rytuałem zdolności „Wskrzeszenie”). Szansa na sukces wszystkich zdolności jest zmniejszona o 10. Kiedy życie istoty spada do 0, umiera ona zamiast zostać nieprzytomna.\n\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nKoszt: 6 Energii, 7 Życia\nSzansa: UM – 15",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_krwi:krwawe_zwierciadlo": {
      name: "Krwawe Zwierciadło",
      description:
        "Kapłan może wytworzyć na dowolnej powierzchni odbijającej światło Krwawe Zwierciadło. By to uczynić musisz pozostawić na wybranej powierzchni (z intencją) kroplę swojej krwi i w myślach wypowiedzieć modlitwę. W momencie wytworzenia, Zwierciadło jest nieaktywne. Jeśli posiadasz dwa zwierciadła, możesz je aktywować. Kiedy zwierciadła są aktywne, łączy je portal. Można obserwować otoczenie za bliźniaczym zwierciadłem (wydaje się jakby widok był delikatnie zamglony), jak również przejść w całości lub częścią ciała (np. wystawić rękę). Średnica Zwierciadła musi pozwalać na wykonanie określonego ruchu przez jego obręb. Niemożliwym jest wysłanie przez zwierciadło zdolności natychmiastowych lub pocisk, lecz uderzenia czy strzały mogą przeniknąć przez powierzchnię Zwierciadła. Nie można mieć wytworzonych więcej niż 2 Zwierciadeł na raz. Aktywowane zwierciadło utrzymuje się przez minutę, lecz można je zamknąć wcześniej darmową akcją. Raz aktywowane zwierciadła zużywają się i trzeba je wytworzyć na nowo. Wytworzenie zwierciadła\n\nTyp: natychmiastowe\nKoszt: 1 Życia\nCzas rzucania: 1 tura\nZasięg: zwarcie z powierzchnią, która ma stać się zwierciadłem\nSzansa: UM (akcja „Skupienie” zwiększa szansę na sukces tej akcji o 30 (zamiast o 10))\nInne: Zwierciadło można aktywować maksymalnie przez następne 24 godziny.",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_krwi:krwawy_fetysz": {
      name: "Krwawy Fetysz",
      description:
        "Możesz wytworzyć laleczkę-podobiznę danej istoty, która będzie z nią pewien sposób związana magicznie. Potrzebne składniki do jej wytworzenia są warte 5 srebra, lecz poza nimi potrzeba również kropli krwi wskazanej istoty. Wytworzenie laleczki zajmuje 10 minut. Przy wytworzeniu Fetysza, rzuć 2d100 i zapisz wyniki. Kiedy istota, której krew zawiera laleczka, zdaje test (wykonuje rzut d100), możesz (po zobaczeniu wyniku jej rzutu) podjąć decyzję o zamianie go na jedną z dwóch wartości wyrzuconych przy tworzeniu Fetysza – jest to twoja reakcja. Po użyciu Fetysza w ten sposób, laleczka zaczyna spalać się w niewielkim, czerwonym magicznym płomieniu – zostaje zniszczona. Możesz mieć wytworzony na raz maksymalnie 1 Krwawy Fetysz. Wytworzenie Fetysza\n\nTyp: „Inne”\nKoszt: materiały warte 5 srebra, kropla krwi istoty\nCzas rzucania: 10 minut\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_krwi:krwawy_strumien": {
      name: "Krwawy Strumień",
      description:
        "Posyłasz strumień swojej skoncentrowanej Krwi, która zadaje obrażenia przebijając wrogów w linii.\n\nTyp: pocisk, przeszycie (5)\nObrażenia: 1d8+1/15 SPT [Krew]\nCzas rzucania: 1 tura\nKoszt: 2 Energii, 5 Życia\nZasięg: 8+1/20 CHA\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_krwi:nova_krwi": {
      name: "Nova Krwi",
      description:
        "Uwalniasz rozbłysk swojej krwi, który zadaje obrażenia wszystkim celom wokół Ciebie.\n\nTyp: natychmiastowe, rozbłysk\nObrażenia: 1d10+1/15 SPT [Krew]\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii + 5 Życia\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_krwi:orez_rytualny_pralata": {
      name: "Oręż Rytualny Prałata",
      description:
        "Jeśli nosisz pełen ekwipunek pancerza lekkiego, twoje ataki podstawowe zadają obrażenia z modyfikatora z Ducha (SPT zamiast STR czy PER). Dodatkowo w zależności od rodzaju broni, zyskujesz określone bonusy: o Sztylet – trafione ataki podstawowe nakładają na swój cel klątwę, która zadaje celowi na początku jego tury 2 punkty prawdziwych obrażeń (efekt nie kumuluje się). o Maczuga – jeśli trafisz atakiem z 4 stopniami sukcesu, atak zada obrażenia magiczne przebijające. o Miecz – sukces akcji „Parada” regeneruje Ci 1 punkt Życia. o Topór – możesz zużyć 2 punkty Życia (w kiedy cel został trafiony i nie zniweczył ataku reakcją czy blokiem), by zwiększyć obrażenia ataku o 1d6.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_krwi:pocisk_krwi": {
      name: "Pocisk Krwi",
      description:
        "Wystrzeliwujesz we wroga pocisk ze swojej krwi pod wielką prędkością. Zadaje 150% obrażeń celom w odległości do 3 jednostek.\n\nTyp: pocisk\nObrażenia: 1d10+1/15 SPT [Krew]\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii + 3 Życia\nZasięg: 8+1/20 CHA\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_krwi:sciezka_krwawych_bostw": {
      name: "Ścieżka Krwawych Bóstw",
      description:
        "Daje dostęp do Drzewka talentów Krwawego Kultysty. Gracz sam wybiera, z którego z Drzewek (Kapłana czy Krwawego Kultysty) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_krwi:slowo_krwi_karmazynowa_oslona": {
      name: "Słowo Krwi: Karmazynowa Osłona",
      description:
        "Wyrywasz część krwi z ciała wybranej istoty. Zadajesz jej obrażenia prawdziwe, lecz jeśli w ich wyniku nie straci przytomności, zyska ona osłonę utrzymującą się przez 2 kolejne tury tej istoty. Nie można użyć na Konstruktach czy istotach przywołanych. W przypadku wielokrotnego użycia, osłona nie kumuluje się.\n\nTyp: natychmiastowe\nObrażenia: 1d4+1/20 SPT [Krew]\nWartość (osłony): trzykrotność zadanych obrażeń\nZasięg: 8+1/20 CHA\nKoszt: 1 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_krwi:slowo_krwi_karmazynowa_zaraza": {
      name: "Słowo Krwi: Karmazynowa Zaraza",
      description:
        "Wypuszczasz na obszar zatrutą krew. Wszystkie istoty na obszarze zostają zatrute i będą otrzymywać obrażenia w czasie na początku swoich tur.\n\nTyp: natychmiastowe, obszarowe (5), obrażenia w czasie (3), prawdziwe\nObrażenia: 1d4+1/20 SPT [Krew]\nCzas rzucania: 1 tura\nKoszt: 4 Energii, 5 Życia\nZasięg: 8+1/20 CHA\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_krwi:slowo_krwi_rowna_wymiana": {
      name: "Słowo Krwi: Równa wymiana",
      description:
        "Możesz przelać celowi w zasięgu wybraną wartość punktów Życia w przedziale od 1 do 8+1/20 SPT. Możesz również pobrać od chętnego celu punkty Życia i przelać je sobie.\n\nTyp: natychmiastowe\nZasięg: 8+1/20 CHA\nKoszt: 1 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_krwi:zlodziej_mojo": {
      name: "Złodziej Mojo",
      description:
        "Kiedy w promieniu do 7+1/20 CHA istota ginie lub traci przytomność, twoja Kula Krwi regeneruje sobie 6 punktów Życia (o ile jest przywołana).",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_magii_chaosu:aura_plomieni": {
      name: "Aura Płomieni",
      description:
        "Otaczasz się Aurą Płomieni, która na koniec tury zadaje obrażenia prawdziwe wszystkim istotom wokół Ciebie.\nPodczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.\n\nTyp: wzmocnienie, prawdziwe, rozbłysk, Podtrzymywane (5)\nObrażenia: 1/20 INT [Fel]\nCzas rzucania: 0,5 tury (aktywacja); darmowa (podtrzymanie)\nKoszt: 2 Energii (aktywacja) +1 Energii na początku każdej tury (podtrzymanie)\nSzansa: UM + 10 (aktywacja), UM + 20 (na początku każdej tury – podtrzymanie)",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_magii_chaosu:ciecia_chaosu": {
      name: "Cięcia Chaosu",
      description:
        "Skaczesz pomiędzy celami będącymi w zasięgu, wykonując w każdego z nich ataki podstawowe (osobny rzut na trafienie za każdy atak). Można zaatakować w ten sposób maksymalnie 1+1/10 AGY celów. Nie można skoczyć ponownie do tego samego celu podczas jednego użycia. Skoki nie generują ataków okazji. Zasięg skoku liczy się do celu najbliższego ataku (pierwszy atak od siebie, kolejne od poprzedniego celu). Można doskakiwać do celów obok których nie ma wolnego pola, o ile pozostaje nad nim przestrzeń, zdolna pomieścić użytkownika. Ostatni cel zdolności musi mieć obok siebie wolne pole.\n\nTyp: uderzenie, translokacja\nObrażenia: równe atakowi podstawowemu [fizyczne]\nKoszt: 7 Energii (broń dwuręczna), 4 (broń jednoręczna)\nZasięg skoku: 2+1/10 AGY\nCzas rzucania: 1 tura\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_magii_chaosu:demoniczny_ped": {
      name: "Demoniczny Pęd",
      description:
        "Kolejna akcja „Bieg” (w tej turze) wymaga jedynie 0,5 tury. Można użyć raz na turę. Kolejny atak podstawowy po wykonaniu tej akcji „Bieg” zyskuje bonusy jednakowe, jak te zapewniane przez Szarżę.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 3 Energii, 1 punkt Kondycji\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_magii_chaosu:demoniczny_skok": {
      name: "Demoniczny Skok",
      description:
        "Pasywna: zwiększa zasięg „Skoku w dal” o 1/15 AGY, a „Skoku wzwyż” o 1/20 AGY. Aktywna: Postać skacze, po czym spada na ziemię w innym miejscu, zadając obrażenia wszystkim celom na obszarze rozbłysku w miejscu lądowania (można uniknąć). Demoniczny Skok nie generuje ataków okazji.\n\nTyp: Translokacja, rozbłysk\nObrażenia: 1d8+1/20 INT [fizyczne]\nZasięg: 3+1/10 AGY\nCzas rzucania: 1 tura\nKoszt: 2 Energii, 2 Kondycji\nSzansa: umiejętność „Atletyka”+10 lub „Akrobatyka”+10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_magii_chaosu:esencja_demona": {
      name: "Esencja Demona",
      description:
        "„Forma Demona” zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:  Mistrzostwo Zniszczenia – kiedy znajdujesz się w „Formie Demona”, obrażenia wszystkich twoich zdolności rosną o +2, a twoja szansa na trafienie krytyczne rośnie o +2%.  Mistrzostwo Cierpienia – „Forma Demona” zapewnia +1d4 Pancerza (zamiast +1), a koszt Kondycji wejścia w nią zostaje usunięty.  Postrach Wirującej Otchłani – kiedy znajdujesz się w „Formie Demona” wykonanie akcji „Ruch”, „Szarża” lub „Bieg” zapewnia dodatkową reakcję do początku następnej tury.  Strzelec wyborowy – kiedy znajdujesz się w „Formie Demona”, zasięg i obrażenia twojego strzału podstawowego wzrastają o 2.  Mistrz Przetrwania – kiedy znajdujesz się w „Formie Demona” i używasz dwóch broni jednoręcznych, użycie „Ciosu Mangusty” nakłada wzmocnienie jednocześnie na obie bronie. Jeśli używasz broni dwuręcznej, zwiększa bonus do obrażeń „Ciosu Mangusty” do +1/8 AGY.  Władca Bestii – kiedy twój towarzysz znajduje się w „Zwierzęcej Formie Demona”, zyskuje 2 Pancerza, a jego zasięg ruchów zwiększa się o +1/+2/+2.",
      isPassive: true,
      puCost: 0,
    },
    "school:ksiega_magii_chaosu:klatwa_slabosci": {
      name: "Klątwa Słabości",
      description:
        "Osłabiasz wroga swoją magią. W najbliższej turze, wszystkie jego obrażenia będą zmniejszone o 1+1/5 poziomu. Można objąć jeden cel nie częściej niż raz na 4 tury.\n\nTyp: natychmiastowe\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nZasięg: 10+1/20 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_magii_chaosu:ksiega_magii_chaosu_walka_oburacz": {
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce (jako akcja darmowa, do końca tury). Dodatkowy atak może wystąpić maksymalnie raz na turę.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_magii_chaosu:mrok_z_wnetrza": {
      name: "Mrok z Wnętrza",
      description:
        "Łowca Demonów zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:  Mistrzostwo Zniszczenia – zwiększa szansę na trafienie krytyczne postaci o 3%, a jej Inteligencję (INT) o +4. Kiedy użyjesz z sukcesem zdolność typu „Pocisk” lub „Natychmiastowe” możesz dopłacić 2 punkty Energii i 1 Kondycji, by zwiększyć jej obrażenia o 1d4.  Mistrzostwo Cierpienia – zwiększa maksymalne Życie postaci o 10. Cele objęte twoją „Agonią” lub „Zepsuciem” zadają Ci obrażenia zmniejszone o 1 punkt (ze wszystkich źródeł) (jeśli cel jest objęty obydwoma efektami, wartość otrzymywanych obrażeń jest zmniejszona o 2).  Postrach Wirującej Otchłani – zwiększa Walkę Wręcz (WS) postaci o +3, a jej Umiejętności Magiczne (UM) o +5. Na początku walki możesz wydać 3 punkty Energii, by zwiększyć swoją Szybkość na czas jej trwania o +4.  Strzelec wyborowy – zwiększa Strzelectwo (BS) postaci o 4. Trafienie krytyczne strzału podstawowego skraca czas użycia kolejnej akcji „Celowanie” o 0,5 tury (skrócenie czasu użycia kumuluje się).  Mistrz Przetrwania – zwiększa Zręczność (AGY) postaci o 3. Utrata przytomności lub śmierć celu twojego ataku podstawowego w twojej turze pozwala wykonać natychmiastową, darmową akcję „Szarża” w cel w zasięgu, o koszcie Kondycji zwiększonym o 3.  Władca Bestii – zwiększa maksymalne Życie zwierzęcego towarzysza o 5. Po akcji „Szarża” lub „Bieg”, towarzysz otrzymuje dodatkową reakcję do wykorzystania do swojej następnej tury.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_magii_chaosu:nova_spaczenia": {
      name: "Nova Spaczenia",
      description:
        "Zbierasz wokół siebie Energię Fel, która zwiększa twój Pancerz o 1 do początku następnej tury. Na początku twojej następnej tury Upadła Magia uwalnia się i zadaje obrażenia wszystkim istotom wokół ciebie.\n\nTyp: wzmocnienie, natychmiastowe, rozbłysk\nObrażenia: 1d8+1/20 INT [Fel]\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_magii_chaosu:ostrza_wyrzeczen": {
      name: "Ostrza Wyrzeczeń",
      description:
        "Bonus ataku do broni dwuręcznych zmienia się na 1/10 STA, a jednoręcznych na 1/20 AGY (zamiast poprzedniego modyfikatora do obrażeń z cechy). Rzucenie zdolności sprawia, że twój kolejny skuteczny atak podstawowy (zadano obrażenia) zada dodatkowo 1d4-1+1/20 INT obrażeń (nie kumuluje się).",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_magii_chaosu:ostrzal_spaczonej_magii": {
      name: "Ostrzał Spaczonej Magii",
      description:
        "Wystrzeliwujesz w cel serię pocisków z energii Fel. Jeśli co najmniej 3 z nich zadadzą obrażenia celowi (wykonano rzut na obrażenia), możesz wyprowadzić w ten cel darmowy atak podstawowy (w tej lub następnej turze). Za każdym razem, kiedy zadajesz obrażenia atakiem podstawowym (wykonano rzut na obrażenia), zmniejsza koszt Energii kolejnego „Ostrzału Spaczonej Magii” o 1 (efekt resetuje się po minucie poza walką).\n\nTyp: pocisk, grad (4)\nObrażenia: 1d8+1/10 INT\nCzas rzucania: 0,5 tury\nKoszt: 10 Energii\nZasięg: 10+1/20 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_magii_chaosu:promien_zaglady": {
      name: "Promień Zagłady",
      description:
        "Wystrzeliwujesz promień Fel, który zadaje obrażenia wszystkim w linii. W pierwszej turze zbierasz w sobie Energię, natomiast w kolejnych turach zadajesz wszystkim celom w ustalonej przez Ciebie wcześniej linii dotkliwe obrażenia. Istoty duże i większe, przez które promień przechodzi na wylot otrzymują 150% obrażeń. Przemieszczenie się przerywa efekt podtrzymania.\nPodczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.\n\nTyp: pocisk, przeszycie, Podtrzymywane (2)\nObrażenia: 1d12+1+1/10 INT [Fel]\nZasięg: 5+1/20 PER\nCzas rzucania: 0,5 tury (przygotowanie) / 1 tura (aktywacja i podtrzymywanie)\nKoszt: 4 Energii (aktywacja) / 3 Energii (podtrzymywanie)\nSzansa: UM (aktywacja), UM+10 (podtrzymywanie)",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_magii_chaosu:serce_demona": {
      name: "Serce Demona",
      description:
        "W twojej Piersi płonie ogień Fel. Za każdym razem, kiedy otrzymujesz obrażenia, żywi się on twoim Życiem. Jeśli w ciągu walki utraciłeś 20 punktów Życia, wyzwalasz wokół siebie wybuch, który zadaje 1d6 prawdziwych obrażeń wszystkim sąsiadom (rozbłysk) i regenerujesz 1d4-1 punktów Energii. Efekt może aktywować się wielokrotnie w ciągu walki.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_magii_chaosu:slad_duszy": {
      name: "Ślad Duszy",
      description:
        "Ataki i zdolności Łowcy Demonów ranią też duszę celu. Pozostawia po sobie ślad niczym krwawienia, który jest w stanie wyczuć Łowca Demonów, nawet z odległości wielu kilometrów. Tropienie celu, który był przez Ciebie zraniony w okresie do 7 dni staje się łatwiejsze. Szansa na sukces umiejętności rośnie o 1/2 SPT, lub SPT jeśli cel był demonem.",
      isPassive: true,
      puCost: 0,
    },
    "school:ksiega_magii_chaosu:szarza_nienawisci": {
      name: "Szarża Nienawiści",
      description:
        "Podczas wykonywania „Szarży”, masz możliwość użyć jednej zdolności (o czasie rzucania 0,5 tury) jako akcji darmowej z podwojonym kosztem Energii. Szansa na sukces tej zdolności, spada o 20.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_magii_chaosu:wieczne_lowy": {
      name: "Wieczne Łowy",
      description:
        "Daje dostęp do Drzewka talentów Łowcy Demonów. Gracz sam wybiera, z którego z Drzewek (swojego czy Łowcy Demonów) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_magii_chaosu:wola_lamiaca_przeznaczenie": {
      name: "Wola Łamiąca Przeznaczenie",
      description:
        "Kiedy używasz punktu przeznaczenia, rzucasz na nowy wynik 2 razy i wybierasz korzystniejszy rezultat. Awanse (5): Zyskujesz dodatkowy Punkt Przeznaczenia.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_magii_chaosu:wypalone_oczy": {
      name: "Wypalone Oczy",
      description:
        "Wizje Legionu otworzyły Ci umysł, lecz pozbawiły wzroku. Nauczyłeś się jednak kontrolować Energię Fel, by móc spoglądać na świat za pomocą magii. Twoja bazowa Percepcja (PER) spada o 15. Za każdy wykupiony poziom umiejętności „Wyczucie Aury”, twoja Percepcja rośnie o 10. Zyskujesz widzenie w Całkowitej Ciemności na 20 j., ale nie rozpoznajesz kolorów – cały świat postrzegasz w odcieniach zieleni.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_magii_chaosu:wzmocnienie_postrzegania": {
      name: "Wzmocnienie Postrzegania",
      description:
        "Wypuszczasz w otaczające Cię środowisko Falę Fel, polepszając twój „wzrok” wobec wszystkich obiektów i istot w zasięgu jej wpływu. Do końca tury, twoja szansa na trafienie wrogów przy pomocy ataku podstawowego jest większa o 10+1/10 INT. Niepowodzenie na rzucie pochłania cały koszt Energii. Można używać by wykryć Ukryte cele w zasięgu. Można użyć raz na turę.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 1 Energii\nZasięg: 10+1/10 INT\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_manewrow_jezdzieckich:cwal": {
      name: "Cwał",
      description:
        "Zdolność „Galop” może kumulować się do 3 razy. Jeździec może wybrać, aby nie przyspieszać ponad zwykły galop. Bieg wierzchowca zużywa dodatkowy punkt kondycji za każdy poziom kumulacji powyżej 1.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_manewrow_jezdzieckich:galop": {
      name: "Galop",
      description:
        "Na końcu każdej tury w której wierzchowiec jest objęty zdolnością „Kłus”, zasięg jego ruchów zwiększa się o dodatkowe +1/+1/+2 a szansa na trafienie jego lub jeźdźca spada o 7. Efekt kończy się na początku tury, jeżeli jeździec nie użyje ponownie „Kłusu” (bonus nie kumuluje się). KRĄG III (dostęp do zdolności z tej księgi nie wymaga wyboru talentu na poziomie 10-tym, a zamiast tego są one dostępne po osiągnięciu poziomu 10-tego)",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_manewrow_jezdzieckich:jezdziecka_koordynacja": {
      name: "Jeździecka koordynacja",
      description:
        "Jeździec dopasowuje swoje ruchy tak, aby mniej męczyć wierzchowca w trakcie ruchu. Maksymalna Kondycja dosiadanego wierzchowca zwiększa się o 1/10 AGY jeźdźca.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_manewrow_jezdzieckich:jezdziecki_unik": {
      name: "Jeździecki unik",
      description:
        "Kiedy jeździec jest celem akcji ofensywnej której da się uniknąć, może zdecydować by dosiadany wierzchowiec wykonał swoją reakcje. W przypadku powodzenia, razem przemieszczają się na sąsiednie pole a jeździec korzysta z efektów udanego uniku.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_manewrow_jezdzieckich:klus": {
      name: "Kłus",
      description:
        "Jeździec poświęca całą turę na wydawanie poleceń wierzchowcowi (zamiast połowy), aby zwiększyć zasięg jego ruchów o +1/+1/+3.\n\nTyp: inne\nCzas rzucania: 1 tura\nSzansa: Pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_manewrow_jezdzieckich:pelne_oddanie": {
      name: "Pełne oddanie",
      description:
        "Zwiększa bonus do odwagi zapewniany przez „Wierność” o dodatkowe 5. Panikujący wierzchowiec nie zrzuca już jeźdźca. Wciąż można dobrowolnie zeskoczyć z normalną karą.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_manewrow_jezdzieckich:skok_przez_gnoma": {
      name: "Skok przez gnoma",
      description:
        "Wierzchowiec w trakcie swojej akcji biegu, może przeskoczyć nad istotą mniejszą od siebie, z którą nie sąsiaduje w momencie rozpoczynania ruchu. Nie generuje przy tym ataków okazji. Jeździec w trakcie skoku musi wykonać test na „Jeździectwo”+10. Niepowodzenie spowoduje upadek jeźdźca (nie wierzchowca) w miejscu skoku, oraz pozwoli wrogowi wyprowadzić ataki okazji. Skok można wykonać maksymalnie 1 raz na turę.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_manewrow_jezdzieckich:swoboda_w_siodle": {
      name: "Swoboda w siodle",
      description: "Zmniejsza karę na wykonywanie „Uników” na koniu o 10.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_manewrow_jezdzieckich:wiernosc": {
      name: "Wierność",
      description:
        "Zwiększa bonus do „Odwagi” zapewniany przez zdolność „Zaufanie” o dodatkowe 5. Całość bonusu otrzymuje również jeździec.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_manewrow_jezdzieckich:zaufanie": {
      name: "Zaufanie",
      description:
        "Kiedy dosiadasz wierzchowca, jego szansa na „Odwagę” wzrasta o 15.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_mocy_tajemnych:blysk": {
      name: "Błysk",
      description:
        "Czarodziej używa swojej tajemnej sztuki, by przenieść się w mgnieniu oka w niedalekie miejsce, nie bliżej niż 5j. od miejsca użycia. Nie generuje ataków okazji. Można użyć będąc Powalonym.\n\nTyp: translokacja, natychmiastowe\nZasięg: 5+1/20 INT\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mocy_tajemnych:ciasteczka_magiczne": {
      name: "Ciasteczka Magiczne",
      description:
        "Wytwarza magiczne ciastka, które kiedy spożyte, zwiększają Maksymalną Energię o 1+1/20 INT Energii przez 30 minut. Ciastka znikają po godzinie. Przy zjedzeniu więcej niż 1 ciastka, efekty nie kumulują się.\n\nTyp: przywołanie\nCzas rzucania: 1 tura\nKoszt: 3 Energii\nIlość wytwarzanych ciasteczek: 1d4+1\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mocy_tajemnych:ewokacja": {
      name: "Ewokacja",
      description:
        "Dzięki mistrzostwu w swojej dziedzinie, Czarodziej potrafi wyczuć subtelny przepływ Mocy Tajemnej przez otaczający go świat. Raz na godzinę, Mag może wykonać rytuał, który przywraca mu wartość zasobów energii równą jego INT.\n\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mocy_tajemnych:ksiega_mocy_tajemnych_podstawy_korzystania_z_rozdzek_i_kosturow":
      {
        name: "Podstawy korzystania z różdżek i kosturów",
        description:
          "Umożliwia postaci prawidłowe korzystanie z różdżek. Używanie Kostura zwiększa szansę na sukces „Uniku” i „Parady” o 5.",
        isPassive: true,
        puCost: 1,
      },
    "school:ksiega_mocy_tajemnych:mistrzostwo_energii": {
      name: "Mistrzostwo Energii",
      description:
        "Za każdym razem, kiedy udaje Ci się rzucić zdolność „Tajemny Wybuch”, otrzymujesz poziom kumulacji „Przeładowania”, maksymalnie do 4 ładunków. Każdy ładunek „Przeładowania” zwiększa obrażenia zadawane przez kolejny „Tajemny Wybuch” o 1d8, lecz podwaja także koszt Energii tej zdolności. Użycie Tajemnych Pocisków usuwa wszystkie ładunki „Przeładowania” i przywraca 2d(obecna ilość ładunków) Energii. Niepowodzenie w rzucie na „Tajemny Wybuch” usuwa wszystkie obecne ładunki.",
      isPassive: true,
      puCost: 3,
    },
    "school:ksiega_mocy_tajemnych:oslona_mocy_tajemnych": {
      name: "Osłona Mocy Tajemnych",
      description:
        "Mag otacza wybrany cel (nie siebie) magiczną osłoną. Tarcza ta całkowicie chroni przed obrażeniami na okres 1 tury. Za każde 3 punkty obrażeń, jakie przyjęła na siebie tarcza (przed redukcją przez pancerz), rzucający Mag traci 1 punkt Energii.\n\nTyp: reakcja / natychmiastowe, reaktywne\nCzas rzucania: reakcja / 0,5 tury\nKoszt: 2 Energii + 1 Energii za każde 3 obrażeń przyjętych przez tarczę\nCzas działania: do początku tury celu tarczy / do początku tury maga\nZasięg: 10+1/10 INT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mocy_tajemnych:polimorfia": {
      name: "Polimorfia",
      description:
        "Zamienia cel w owcę (będącą wielkości oryginalnego celu). Cel musi być istotą organiczną. Otrzymanie obrażeń przez cel lub próba zmiany lokalizacji celu przez osoby inne niż sam cel znosi efekt. Efekt utrzymuje się przez 1d10+1/10 INT minut. Będąc w formie owcy, istota może jedynie wykonywać ruchy 3/-/-. W momencie rzucenia zdolności i na koniec każdej swojej tury, cel wykonuje rzut na „Koncentrację”. Jeśli powiedzie, efekty zaklęcia zostają zniesione. Zaklęcie to działa dużo skutecznej na prostaczków (brana jest pod uwagę różnica INT rzucającego i celu, jak również poziom celu). Poniższa tabelka przedstawia zmienne i ich wpływ: INT (celu) INT(rzucającego) Efekt Maksymalne Życie (celu) poziom (rzucającego) Efekt ≥2 Brak modyfikatorów do rzutu na „Koncentrację” ≥ 15 Cel rzuca na „Koncentrację” 2 razy i wybiera lepszy wynik > 0,5 i < 2 Cel zyskuje karę do rzutu na „Koncentrację” o wartości -10 > 3 i < 15 Cel wykonuje pojedynczy rzut na „Koncentrację” ≤ 0,5 Cel zyskuje karę do rzutu na „Koncentrację” o wartości -20 ≤3 Cel rzuca na „Koncentrację” 2 razy i wybiera gorszy wynik Jeśli zdolność użyta została poza walką na celu niespodziewającym się tego, cel wykonuje jedynie rzut wstępny na „Koncentrację”, a następnie powtarza rzut jedynie co minutę (zamiast co turę). Przez cel niespodziewający się rozumiemy taki, który nie ma obecnie powodów do niepokoju o swój dobrostan –przykładowo będzie to strażnik stojący spokojnie na nocnej warcie, ale nie gwardzista wyczekujący intruzów w czasie ataku na jego twierdzę.\n\nTyp: przemiana\nCzas rzucania: 1 tura\nKoszt: 4 Energii\nZasięg: 6+1/20 INT\nCzas działania: 1d10+1/10 INT minut\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mocy_tajemnych:portal": {
      name: "Portal",
      description:
        "Najpotężniejsze zaklęcie translokacji. Mag otwiera portal do wybranej przez siebie, odwiedzonej już lokacji. Przez owe przejście może przejść każdy (działa w obie strony). Portal może pozostać otwarty maksymalnie przez 1 minutę. Po zamknięciu Portalu Mag rzuca dodatkowo 1d12 – jeśli wynik rzutu będzie równy lub mniejszy niż ilość użyć „Portalu” w ciągu ostatniego dnia, zdolności tej nie będzie można użyć przez kolejne 4+1d4 godziny. Portal stanowi wir energii tajemnej, przez środek którego można dostrzec bardzo rozmyty obraz strony przeciwnej – wszystkie testy na spostrzegawczość na dostrzeżenie czegoś przez portal odbywają się z modyfikatorem -40, a nawet w razie sukcesu pozyskane informacje są dość ogólnikowe. Koszt utworzenia portalu różni się w zależności od dystansu (poszczególne dystanse opisano jako „stopnie” – im większy zasięg, tym wyższy stopień, a co za tym idzie większy koszt energii, większa szansa na otępienie, jak również ewentualne wymaganie wykorzystania dodatkowych zasobów. W czasie, gdy portal jest otwarty, Energia Maga nie regeneruje się, ani nie może zostać przywrócona. Osoba przechodząca przez portal musi wykonać rzut na Koncentrację lub Wytrzymałość (wybór rzucającego, z odpowiednim modyfikatorem zależnym od stopnia zdolności). Jeśli go nie zda, jest otumaniona od nadmiaru Energii Magicznej zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej. W najbliższym okresie czasu osoba taka, będzie posiadała karę -10 do wszystkich testów. Czas efektu kumuluje się w przypadku kolejnych porażek w teście.\n\nTyp: portal\nDystans: miejsce, które odwiedził już Mag (dokładny zasięg zależny od „stopnia”)\nCzas rzucania: 1 minuta\nZasięg: 5+1/20 INT\nDługość efektu otępienia: (1 x ilość stopni porażki) godzin\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mocy_tajemnych:pryzmat_arkanum": {
      name: "Pryzmat Arkanum",
      description:
        "Wytwarzasz na wybranym polu magiczny pryzmat, który przekształca magię tajemną. Posiada on 12 Życia, 3 odporności na magię i ma rozmiar mały. Możesz rzucić na pryzmat „Tajemne Pociski”, by oprócz zadania mu obrażeń spowodować, że każdy trafiony pocisk zmieni się kolejno w „Tajemny Wybuch”, „Lodowy Pocisk”, i „Kulę Ognia”, rzucane z miejsca pryzmatu. Te zaklęcia objęte są wszelkimi efektami pasywnymi maga. W przypadku dodatkowych instancji obrażeń, kolejność się powtarza (po Kuli Ognia rzucany jest Tajemny Wybuch). Jednocześnie istnieć może maksymalnie 1/20 INT pryzmatów.\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nCzas działania (po stworzeniu): 5 tur\nKoszt: 5 energii\nZasięg: 3+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mocy_tajemnych:przyspieszenie_fazowe": {
      name: "Przyspieszenie Fazowe",
      description:
        "Zwiększa Zręczność (AGY) Maga o 3. Kiedy rzucisz „Tajemny Wybuch” lub „Tajemne Pociski”, masz możliwość wykonania jednej akcji „Ruch” jako akcji darmowej.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_mocy_tajemnych:skupienie_magii": {
      name: "Skupienie Magii",
      description:
        "Pasywna: Zapewnia dodatkowo 1 Punkt Przygotowania. Aktywna: Mag skupia magię tajemną zwiększając swoją szansę na trafienie krytyczne o 1+1/10 INT %. Trafienie krytyczne wpływa na zdolności Maga – zamiast jednak zwiększać wartość obrażeń do 150%, zapewnia w przypadku rzucenia zdolności w ich zakresie bonus do obrażeń (tej zdolności) o wartości +3, a w przypadku zdolności typu „grad”, zwiększa ilość instancji o 1.\n\nTyp: wzmocnienie\nCzas rzucania: 1 minuta\nCzas działania: 10 minut\nKoszt: 1 Punkt Przygotowania\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mocy_tajemnych:tajemna_eksplozja": {
      name: "Tajemna Eksplozja",
      description:
        "Wyzwalasz z siebie magiczną energię i zadajesz obrażenia wszystkim wrogom dookoła Ciebie.\n\nTyp: natychmiastowe, rozbłysk\nObrażenia: 1d6+1/10 INT [Magia Tajemna]\nCzas rzucania: 1 tura\nKoszt: 3 Energii\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mocy_tajemnych:tajemne_mistrzostwo": {
      name: "Tajemne Mistrzostwo",
      description:
        "Pasywnie zwiększa twoją maksymalną Energię o 2. Ponadto zwiększa ono szansę na sukces umiejętności „Wyczucie Aury” o 10.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_mocy_tajemnych:tajemne_pociski": {
      name: "Tajemne pociski",
      description:
        "Mag wystrzeliwuje w cel trzy magiczne pociski. Jeśli przynajmniej 2 pociski sięgnęły celu (rzut na obrażenia został wykonany), przywraca 1 punkt Energii.\n\nTyp: pocisk, grad (3)\nObrażenia: 1d6+1/20 INT\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 8+1/20 INT\nSzansa: UM - 5",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mocy_tajemnych:tajemny_wybuch": {
      name: "Tajemny Wybuch",
      description:
        "Mag wywołuje wybuch czystej Mocy Tajemnej.\n\nTyp: natychmiastowe\nObrażenia: 1d8+1+1/20 INT [Magia Tajemna]\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 5+1/20 INT\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mocy_tajemnych:teleportacja": {
      name: "Teleportacja",
      description:
        "Potężniejsza wersja błyśnięcia. Pozwala Magowi na przeniesienie się na dużo większy dystans. Czas rzucania można wydłużyć się do 5 tur, by szansa na zdolność stała się pewna.\n\nTyp: translokacja\nDystans: (1/5 INT) km, lub niedawno odwiedzone miejsce (max. 1 dzień temu)\nCzas rzucania: 2 tury / 5 tur\nKoszt: 3 Energii\nSzansa: UM + 10 (x2) / pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mocy_tajemnych:wieksze_tajemne_pociski": {
      name: "Większe tajemne pociski",
      description:
        "Pasywna: Jeśli cel „Tajemnych Pocisków” lub „Większych Tajemnych Pocisków” ma 4 punkty Pancerza lub więcej, wartość jego Pancerza względem tych zdolności liczy się jako 3. Aktywna: Mag wystrzeliwuje w cel trzy potężne magiczne pociski. Za każdy trafiony pocisk (wykonano rzut na obrażenia), Mag regeneruje 2 punkty Energii. Można użyć raz na 4 tury.\n\nTyp: pocisk, grad (3)\nObrażenia: 2d6+1/15 INT\nCzas rzucania: 1 tura\nKoszt: 8 Energii\nZasięg: 14+1/20 INT\nSzansa: UM – 15",
      isPassive: false,
      puCost: 3,
    },
    "school:ksiega_mocy_tajemnych:zaklecie_spowalniajace": {
      name: "Zaklęcie spowalniające",
      description:
        "Mag zaburza upływ czasu celu. Cel straci 0,5 tury w swojej najbliższej turze. Można użyć nie częściej niż raz na 4 tury.\n\nTyp: natychmiastowe, klątwa\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nZasięg: 5+1/20 INT\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mocy_tajemnych:zebranie_magii": {
      name: "Zebranie Magii",
      description:
        "Wzmacniasz zmysły istoty Magią Tajemną. Zyskuje ona na czas działania efektu +5% szansy na „Spostrzegawczość” i +2% szansy na trafienie krytyczne. Można objąć na raz maksymalnie 1 cel. Można użyć na sobie. Zdolność przestanie działać w momencie, gdy Energia użytkownika się skończy, lub jeśli użyto na sojuszniku, w momencie gdy dzieli was więcej niż wynosi maksymalny zasięg zdolności.\n\nTyp: wzmocnienie\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii + 1 Energii za każdą kolejną turę (liczy się co koniec tury Maga)\nSzansa: UM + 5\nZasięg: 8+1/20 INT",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_moczarow:bagienna_fala": {
      name: "Bagienna Fala",
      description:
        "Uwalniasz ze swojej dłoni falę bagiennych toksyn, które zadają obrażenia przebijające wszystkim istotom w stożku. Trafieni wrogowie muszą zdać test na Wytrzymałość – jeśli nie zdadzą, otrzymują karę -20 na sukces kolejnej akcji ofensywnej (w swojej najbliższej turze), a jeśli nie zdadzą z co najmniej 4 stopniami porażki, tracą 0,5 tury ze swojej najbliższej tury (zamiast kary do szans).\n\nTyp: natychmiastowe, stożek, przebijające\nObrażenia: 1d6+1/20 STA + 1/15 SPT [Natura]\nCzas rzucania: 1 tura\nKoszt: 8 Energii\nSzansa: UM - 10",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_moczarow:bagienna_wola_walki": {
      name: "Bagienna Wola Walki",
      description:
        "Moc natury przepełnia twojego Żywiołaka Moczarów. Zyskuje on dodatkowe 0,5 tury w tej turze. Można użyć raz na godzinę. Jeśli posiadasz poziom 10-ty, można użyć 1 dodatkowy raz na godzinę, a jeśli na poziomie 13tym wybrałeś bonus ze ścieżki „Ale bagienna ta istota!”, ilość użyć tej zdolności (na godzinę) staje się równa 2+1/15 STA. Dodatkowo, jeśli posiadasz poziom 17-ty, w turze użycia „Bagiennej Woli Walki” Żywiołak Moczarów zyskuje 1 dodatkową akcję reakcji.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_moczarow:bagienny_podmuch": {
      name: "Bagienny Podmuch",
      description:
        "Wytwarzasz podmuch błota i toksycznych, bagiennych gazów, który posyłasz we wskazanego wroga. Wróg trafiony w zakresie trafienia krytycznego musi wykonać darmowy test na „Wytrzymałość” – jeśli nie zda, otrzymuje obrażenia zwiększone o 1d6 i nakłada spowolnienie (1,1).\n\nTyp: pocisk\nObrażenia: 1d6+1d10 SPT [Natura]\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nZasięg: 8+1/20 SPT\nSzansa: UM + 5\nWitalność Moczarów (pasywna/aktywna)",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_moczarow:bagno_nie_traci": {
      name: "Bagno nie traci!",
      description:
        "Kiedy twój Żywiołak Moczarów umiera, zyskujesz +0,5 tury do wykonania w najbliższej turze (lub w obecnej, jeśli Żywiołak padł w czasie jej trwania).",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_moczarow:blotnisty_gejzer": {
      name: "Błotnisty Gejzer",
      description:
        "Skupiasz energię moczarów w danej lokalizacji, która jest terenem wodnym lub ziemnym (nie można użyć np. na litej skale, w powietrzu itp.). Na początku twojej najbliższej tury, wszystkie istoty na obszarze (i na wysokości do 20 j./metrów nad nim) otrzymają obrażenia od erupcji błotnistego gejzeru.\n\nTyp: natychmiastowe, obszarowe (3)\nObrażenia: 3d6+1/15 SPT [Natura]\nCzas rzucania: 1 tura\nKoszt: 8 Energii\nZasięg: 10+1/20 PER\nSzansa: UM – 10",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_moczarow:forma_krokoliszka": {
      name: "Forma Krokoliszka",
      description:
        "Przemienia postać w przerażającego krokoliszka, który specjalizuje się w walce w wodzie i na wybrzeżu. Krokoliszek jest istotą dużą. Powrót do postaci bazowej zabiera 1 turę.\n\nTyp: transformacja\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_moczarow:forma_zaby": {
      name: "Forma Żaby",
      description:
        "Przemienia postać w ogromną żabę, która jest wytrzymała i doskonale nadaje się do walki z przeciwnikami małymi i mniejszymi. Żaba jest istotą dużą. Powrót do postaci bazowej zabiera 1 turę.\n\nTyp: transformacja\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_moczarow:glebia_mulu": {
      name: "Głębia Mułu",
      description:
        "Zwiększa obrażenia „Bagiennego Podmuchu”, „Bagiennej Fali” i „Błotnistego Gejzeru” o 1d6-1. Jeśli twój Duch (SPT) jest większy lub równy 50, twoja „Bagienna Fala” nie wywołuje u sojuszników testu na Wytrzymałość.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_moczarow:kompost": {
      name: "Kompost",
      description:
        "Niszczysz kontrolowanego przez Ciebie Żywiołaka Moczarów. Otrzymujesz do początku następnej tury Osłonę o wartości jego obecnych punktów Życia + 1/15 SPT. Żywiołak musi znajdować się w zasięgu. Żywiołak mógł wykonać w tej kolejce inicjatywy swoje akcje. Przy niepowodzeniu na rzut zdolności, Żywiołak i tak zostaje zniszczony, postać nie otrzymuje jednak osłony.\n\nTyp: pocisk\nCzas rzucania: darmowe\nKoszt: 1 Energii\nZasięg: 8+1/20 SPT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_moczarow:krew_orzezwia_moczary": {
      name: "Krew orzeźwia moczary",
      description:
        "Kiedy Żywiołak Moczarów zadaje obrażenia istocie, której wartość Życia jest równa lub mniejsza 1/3 jej wartości maksymalnej, Żywiołak może przywrócić 1 punkt Energii sobie lub innej istocie w promieniu do 6 j. Efekt może przywrócić maksymalnie 2 punkty Energii na turę. Błoto Ostateczne (pasywna / aktywna) (4 PU) Pasywna: ilekroć zadajesz obrażenia w cel, który jest spowolniony, te obrażenia są zwiększone o X wartości spowolnienia (X, Y). Zdolność nie daje korzyści, jeśli cel jest odporny na spowolnienie. Aktywna: Wytwarzasz strefę błota, która spowalnia wszystkie cele na obszarze (nie licząc rzucającego i jego Żywiołaka Moczarów) (1,1) – efekt ten odświeża się co turę, o ile cel nie jest objęty innymi efektami spowolnienia. Jeśli istota była już spowolniona przed użyciem tej zdolności, wartość i czas tego spowolnienia (1,1) są dodawane do wartości spowolnienia, jakim objęty jest już cel.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_moczarow:krew_uzdrawia_moczary": {
      name: "Krew uzdrawia moczary",
      description:
        "Kiedy Żywiołak Moczarów zadaje obrażenia istocie, której wartość Życia jest równa lub mniejsza 1/3 jej wartości maksymalnej, Żywiołak regeneruje sobie 1 punkt brakującego Życia. Efekt może przywrócić maksymalnie 2 punkty Życia na turę.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_moczarow:sila_stwora": {
      name: "Siła Stwora",
      description:
        "Zwiększa Atletykę Żywiołaka Moczarów do Atletyka (3), co zwiększa szansę na sukces tej umiejętności istoty o +20. Na poziomach 10-tym i 17-tym postaci, szansa na sukces ataku podstawowego Żywiołaka wzrasta o +5.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_moczarow:totemy_duchow_natury": {
      name: "Totemy Duchów Natury",
      description:
        "Zdolność ma różne efekty, w zależności od twojej klasy: Druid nie może przemieniać się w formy bez korzystania z przygotowanego specjalnego totemu. Niektóre totemy zapewniają dodatkowe bonusy swoim formom. Magia totemu zużywa się przy użyciu. Możesz tworzyć totemy dla form, które poznałeś (wykupione). Szaman może użyć specjalnego totemu nasyconego mocą zwierząt, do przyzwania dowolnego totemu ze swoich zdolności, zapewniając totemowi, poza podstawowymi efektami, określone bonusy. Totem Żaby i Totem Krokoliszka nie wpływają na przyzywane totemy, natomiast umożliwiają przemianę w formy dostępne w tej księdze. Przygotowanie konkretnego amuletu konkretnego zwierzęcia wymaga 1 Punkt Przygotowania i 30 minut wolnego czasu. Masa pojedynczego totemu to 0,2 j. Rodzaj Totemu Bonus Druida Bonus Szamana Totem Umożliwia przemianę w „Formę Niedźwiedzia”. Zwiększa Życie totemu o 5+1/20 SPT niedźwiedzia Zwiększa bonus do maksymalnych punktów i 1/20 SPT Pancerza. życia formy z +2 do +8. Totem kota Umożliwia przemianę w „Formę Kota”. Postawienie totemu zadaje 1d6+1/20 Będąc w tej formie, zyskujesz 1 dodatkową SPT obrażeń w rozbłysku wokół akcję reakcji na turę. totemu. Totem wrony Umożliwia przemianę w „Formę Wrony”. Totem unosi się nad ziemią. Może Będąc w tej formie, zyskujesz +10 szansy na przesunąć się o 2 j. na turę w „Ukrycie” i na „Spostrzegawczość”. wybranym kierunku. Totem jelenia Umożliwia przemianę w „Formę Jelenia”. Zwiększa zasięg postawienia totemu Zwiększa wartość obrażeń ataku podstawowego o 5 j. Sojusznicy rozpoczynający turę w tej formie do 1d8+1/20 STA (zamiast 1d6+1/20 w rozbłysku wokół totemu, dostają STA). Zapewnia bonus do maksymalnych bonus +1/+1/+2 do zasięgu ruchów. punktów życia tej formy o wartości +3. Totem morsa Umożliwia przemianę w „Formę Morsa”. Istoty w zasięgu 5 j. wokół totemu Przedłuża czas oddychania pod wodą do 3 mogą oddychać pod wodą. godzin w tej formie. Zyskujesz +15 szansy na „Spostrzegawczość”, „Sztukę Przetrwania” oraz dodatkowe +1 pancerza kiedy postać jest pod wodą. Totem żaby Umożliwia przemianę w „Formę Żaby”. Umożliwia przemianę w „Formę Żaby”. Za 0,5 tury, możesz skakać na zasięg 5 j., zadając 1d4+1/20 STA w rozbłysku wokół miejsca lądowania. Totem krokoliszka Umożliwia przemianę w „Formę Krokoliszka”. Umożliwia przemianę w „Formę Krokoliszka”. Znosi wszystkie kary dostępne w tej formie.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_moczarow:wiekszy_zwierzecy_totem": {
      name: "Większy Zwierzęcy Totem",
      description:
        "Przelewasz moc w jeden z Totemów, które posiadasz. Następny Totem jakiego użyjesz do przemiany sprawi, że twoja zwierzęca forma otrzyma dodatkowo +5 Życia i 1 dodatkową reakcję na turę. Totem nie powodujący przemiany, otrzymuje zamiast tego +10 Życia i aktywuje swój efekt dwukrotnie w tej turze.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 3 Energii, 1 Punkt Przygotowania\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_moczarow:witalnosc_moczarow": {
      name: "Witalność Moczarów",
      description:
        "Pasywna: kiedy używasz Punktu Przeznaczenia, by przerzucić wynik testu na „Wytrzymałość”, wykonujesz 2 rzuty i wybierasz korzystniejszy wynik. Aktywna: Wzywasz moc Moczarów i otaczasz się osłoną, która utrzymuje się przez maksymalnie 3 tury. (licząc od kolejnej tury rzucającego, do końca ostatniej tury).\n\nTyp: wzmocnienie, osłona\nWartość Osłony: 1d6+1/20 SPT\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mrozu:lodowa_kula": {
      name: "Lodowa Kula",
      description:
        "Tworzysz na niezajętej pozycji w zasięgu Lodową Kulę. Utrzymuje się ona 3 tury, jest rozmiaru małego. Na końcu każdej tury zadaje 1 punkt obrażeń na obszarze rozbłysku wokół siebie. Generuje Magowi 1 ładunek „Lodowych Sopli” za każdy zraniony cel. Kula może się przemieszczać (począwszy od kolejnej tury od przywołania) o 3 j. na turę – nie przenika ona przez przeszkody czy istoty. Można użyć raz na 10 tur.\n\nTyp: przywołanie, natychmiastowe, prawdziwe\nCzas rzucania: darmowe\nCzas działania: 3 tury\nKoszt: 5 Energii\nZasięg: 10+1/10 PER\nSzansa: UM +10",
      isPassive: false,
      puCost: 3,
    },
    "school:ksiega_mrozu:lodowa_lanca": {
      name: "Lodowa Lanca",
      description:
        "Tworzysz i wystrzeliwujesz lancę, która zadaje obrażenia wrogowi i celowi za nim. Efekt przeszycia jest niwelowany, jeśli pierwszy cel zablokuje Lancę blokiem. Mag może jej używać również jako dwuręcznej broni do walki wręcz; wtedy dodaje +1/10 INT do reakcji „Parady”.\n\nTyp: pocisk, przeszycie (1)\nObrażenia: 1d12+1/10 INT [Lód]\nObrażenia (wręcz): 1d6+1/10 INT+1/10 STR\nCzas rzucania: 1 tura\nKoszt: 3 Energii\nZasięg: 12+1/20 INT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mrozu:lodowa_tarcza": {
      name: "Lodowa Tarcza",
      description:
        "Mag otacza się lodową powłoką. Zapewnia ona dodatkowy pancerz, jak i spowalnia każdego kto zaatakuje go w zwarciu (trafienie).\n\nTyp: stan, reaktywne, spowolnienie (2,2)\nPancerz: +1\nCzas rzucania: 1 tura\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mrozu:lodowe_pociski": {
      name: "Lodowe pociski",
      description:
        "(jeśli wykupiono „Tajemne pociski (aktywna)”, koszt wykupienia zdolności jest obniżony o 1 PU) Mag wystrzeliwuje w cel trzy magiczne pociski. Jeśli przynajmniej 2 pociski sięgnęły celu (rzut na obrażenia został wykonany), przywraca 2 punkt Energii. Jeśli wszystkie 3 trafiły w cel (wykonano rzut na obrażenia), generujesz dodatkowo 1 ładunek „Lodowych Sopli”.\n\nTyp: pocisk, grad (3), spowolnienie (1,1)\nObrażenia: 1d8-1+1/20 INT [Lód]\nCzas rzucania: 1 tura\nKoszt: 2 Energii\nZasięg: 10+1/20 INT\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mrozu:lodowe_sople": {
      name: "Lodowe Sople",
      description:
        "Za każdym razem, gdy uda Ci się rzucić zaklęcie Księgi Mrozu, zyskujesz 1 ładunek „Lodowych Sopli” (do maksymalnie pięciu sopli, znikające po minucie poza walką). Kiedy zbierzesz pięć ładunków, możesz aktywować Lodowe Sople, jako darmową akcję, by wystrzelić w wybranego wroga wszystkie 5 sopli. Wystrzelenie lodowych sopli nie generuje dodatkowego ładunku lodowych sopli.\n\nTyp: pocisk, grad (5)\nObrażenia: 1d4+1/10 INT [Lód]\nCzas rzucania: darmowa\nKoszt: brak\nZasięg: 7+1/20 INT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mrozu:lodowe_wlocznie": {
      name: "Lodowe Włócznie",
      description:
        "Jeśli wróg zostanie trafiony przez przynajmniej 3 pociski wystrzelone przez „Lodowe Sople” w przeciągu jednej tury, generujesz automatycznie 2 ładunki „Lodowych Sopli”, a w kolejnej turze twoje zdolności zadadzą obrażenia zwiększone o 1/20 INT. Awanse (5): podnosi wartość obrażeń „Lodowych Sopli” do 1d6+1/10 INT (zamiast 1d4+1/10 INT).",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_mrozu:lodowy_blok": {
      name: "Lodowy Blok",
      description:
        "Kiedy jesteś atakowany, zamiast wykonywać Unik lub Paradę, możesz zamknąć się w lodzie, co zapewnia potężną osłonę. Istota pozostaje zamrożona (przez co nie może wykonywać większości akcji) do momentu zniszczenia osłony lub do momentu rozmrożenia się, co zajmuje 0,5 tury i liczy się jako pewna akcja „Inne”. W czasie zamrożenia, zdolności typu „stan” nie działają, jednak nie zostają przerwane. Zdolności można użyć również jako akcji o czasie rzucania 0,5 tury. Efekt może być użyty dopiero po 3 turach od wyjścia ze stanu zamrożenia, by nie doprowadzić do hipotermii – jeśli używany jest częściej, użycie powoduje otrzymanie przez Maga 3d6+6 prawdziwych obrażeń. Będąc zamrożonym istota widzi i słyszy otaczający świat w ograniczonym stopniu – kara -30 do testów na „Spostrzegawczość”. Istota pozostająca zamrożona przez dłuższy czas zaczyna cierpieć na efekty hipotermii (o ile jest istotą żywą) – efekty zależne od czasu:  Dłużej niż minuta – po rozmrożeniu postać zyskuje karę -10 na sukces wszystkich akcji na godzinę.  Dłużej niż godzina – do końca dnia zmniejsza wartość Maksymalnego Życia istoty o 25%. Postać zyskuje do końca dnia karę -10 na sukces wszystkich akcji.  Dłużej niż 6 godzin – metabolizm postaci zaczyna spowalniać: kara do „Spostrzegawczości” rośnie do -45. Może podejmować próbę wyjścia z „Zamrożenia jedynie raz na godzinę”, jednak by akcja powiodła się Mag musi zdać test na „Wytrzymałość” (każda kolejna próba nakłada karę -10 do sukcesu, jednak szansa nie może być mniejsza niż 10%). Po wyjściu z zamrożenia efekty jak przy wyjściu po godzinie.  Dłużej niż dzień – postać wchodzi w stan zbliżony do hibernacji. Nie może sama próbować wyjść z efektu zamrożenia. Nieodpowiednie wydobycie istoty z efektu może zakończyć się dotkliwym urazem lub nawet jej śmiercią. Efekty po wyjściu zależne od czasu i okoliczności – oceniane przez Mistrza Gry.\n\nTyp: reakcja / wzmocnienie, osłona\nOsłona: 15+INT\nKoszt: 3 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mrozu:lodowy_pocisk": {
      name: "Lodowy Pocisk",
      description:
        "Pocisk chłodu, który przy trafieniu zadaje obrażenia i spowalnia cel.\n\nTyp: pocisk, spowolnienie (1,2)\nObrażenia: 1d8+1/10 INT [Lód]\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 7+1/20 INT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mrozu:nova_mrozu": {
      name: "Nova Mrozu",
      description:
        "Uwalniasz rozbłysk mroźnej Energii, który powoduje spętanie wszystkich istot znajdujących się na obszarze 3 j. wokół Maga. Otrzymanie obrażeń przez spętany cel przerywa efekt. Przez następną turę (po ukończeniu efektu spętania) cel jest dodatkowo spowolniony.\n\nTyp: natychmiastowe, spętanie (1), spowolnienie (1,2)\nZasięg efektu: 3 j.\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nSzansa: UM + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mrozu:pierscien_lodu": {
      name: "Pierścień Lodu",
      description:
        "Tworzysz na ziemi magiczny krąg przepełniony magią lodu. Zadaje dotkliwe obrażenia oraz powoduje spętanie istot stojących na jego obrzeżach, jednak nie w środku. Cele zajmujące więcej niż 1 pole otrzymują dodatkowo 50% obrażeń za każde nadliczbowe pole kręgu, które zajmują. Pojedyncza istota może otrzymać maksymalnie 200% obrażeń.\n\nTyp: natychmiastowe, pierścień (3), spętanie, spowolnienie (2,1)\nObrażenia: 1d10+4+1/10 INT [Lód]\nCzas rzucania: 1 tura\nKoszt: 9 Energii\nZasięg: 10+1/10 INT\nSzansa: UM – 10",
      isPassive: false,
      puCost: 3,
    },
    "school:ksiega_mrozu:podmuch_zimna": {
      name: "Podmuch Zimna",
      description:
        "Zadajesz obrażenia wszystkim celom w stożku i spowalniasz ich.\n\nTyp: natychmiastowe, stożek, spowolnienie (2,1)\nObrażenia: 1d8+1/10 INT [Lód]\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mrozu:rozbicie_zamrozenia": {
      name: "Rozbicie Zamrożenia",
      description:
        "Pochłania efekty spowolnienia nałożone na wrogów przez moc Maga i zadaje im prawdziwe obrażenia. Można użyć maksymalnie raz na turę.\n\nTyp: natychmiastowe, prawdziwe\nObrażenia: 1d4+1/20 INT [Lód]\nCzas rzucania: darmowe\nKoszt: 2 Energii\nZasięg: 10+1/20 INT\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mrozu:wzmocnione_spowolnienie": {
      name: "Wzmocnione spowolnienie",
      description:
        "Wszystkie efekty spowolnienia, jakie nakładasz, trwają o 1 turę dłużej.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_mrozu:zamarzniecie": {
      name: "Zamarznięcie",
      description:
        "Mag używając swojej mocy sprawia, że woda na danym obszarze zamarza. Maksymalnie może zamrozić 1/5 obszar do 1/5 INT j.\n\nTyp: natychmiastowe, obszarowe (do 1/5 INT)\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nZasięg: 10+1/20 INT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_mrozu:zamiec": {
      name: "Zamieć",
      description:
        "Mag przywołuje z niebios lodowe kolce, które spadają na wrogów. Dodatkowo towarzyszy im mroźny wiatr, który spowalnia wrogów. Efekt samoistnie podtrzymuje się w kolejnej turze.\n\nTyp: pocisk, obszarowe (4), spowolnienie (2,1), efekt powtórny (1)\nObrażenia: 1d4+1/10 INT [Lód]\nCzas rzucania: 1 tura\nKoszt: 5 Energii\nZasięg: 7+1/20 INT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_mrozu:zywiolak_mrozu": {
      name: "Żywiołak Mrozu",
      description:
        "Mistrz magii chłodu przywołuje potężnego Żywiołaka, który od teraz walczyć będzie u Jego boku przez ograniczony czas. Żywiołak ma dostęp do zdolności „Lodowy pocisk”. Można kontrolować maksymalnie 1 Żywiołaka. Jeśli nie kontrolujesz w danej chwili Żywiołaka, trafienie wroga „Lodowym soplem” zmniejsza koszt następnego użycia Żywiołaka Mrozu o 1 Energii. Kiedy „Kula Lodu” lub atak podstawowy Żywiołaka zadają wrogowi obrażenia, generuje Magowi 1 ładunek „Lodowych Sopli”.\n\nTyp: przywołanie\nCzas rzucania: 1 tura\nKoszt: 10 Energii\nZasięg: 3+1/20 INT\nSzansa: UM – 10\nCzas przywołania: 10 minut",
      isPassive: false,
      puCost: 3,
    },
    "school:ksiega_ognia:deszcz_meteorow": {
      name: "Deszcz Meteorów",
      description:
        "Na początku kolejnej tury maga, na obszarze wycentrowanym na nim, spadną z niebios ogniste głazy. Każda istota w obszarze otrzyma dotkliwe obrażenia, oraz może zostać ogłuszona. Mag może wpływać na trajektorię meteorytów, aby uchronić do 1/10 INT istot przed trafieniem (w tym siebie), wykonując za każdą z nich test na UM-15. Deszcz można podtrzymać kolejną turę kosztem połowy energii oraz nie zużywając punktu przygotowania, jednak próba uchronienia każdego z pól staje się wtedy trudniejsza o 15.\nPodczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.\n\nTyp: pocisk, obszarowe (9), Podtrzymywane (1), ogłuszenie (-10)\nObrażenia: 1d10+4+1/10 INT\nCzas rzucania: 1 tura\nKoszt: 6 Energii, 1 Punkt Przygotowania (aktywacja) / 3 Energii (podtrzymywanie)\nSzansa: UM-15",
      isPassive: false,
      puCost: 3,
    },
    "school:ksiega_ognia:ksiega_ognia_ognista_tarcza": {
      name: "Ognista Tarcza",
      description:
        "Pierwsze obrażenia od wroga, jaki otrzymasz w danej turze, spowodują wystrzelenie w atakującego Ognistego Pocisku (o ile jest w zasięgu).\n\nTyp: stan, pocisk, reaktywne\nObrażenia: 1d6+1/20 INT obrażeń\nCzas rzucania: 1 tura\nZasięg (Ognistego Pocisku): 10\nSzansa (aktywacji stanu): pewne\nSzansa (Ognistego Pocisku): UM+10",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_ognia:ksiega_ognia_ognisty_cios": {
      name: "Ognisty Cios",
      description:
        "Otaczasz swoją broń płomieniami. Zwiększają one obrażenia kolejnego ataku podstawowego, a trafiony cel musi wykonać test na Wytrzymałość; jeśli go nie zda, zostanie odrzucony o 1d4 jednostki (odrzucenie działa na istoty rozmiaru: duży lub mniejsze). Jeśli wzmocnioną bronią jest „Lodowa Lanca”, trafiony cios spowoduje dodatkowo spowolnienie celu (2,2).\n\nTyp: wzmocnienie ataku\nObrażenia dodatkowe: 1d4+1+1/20 INT [Ogień]\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_ognia:ksiega_ognia_runa_ognia": {
      name: "Runa Ognia",
      description:
        "Tworzysz na ziemi (1 pole) ognistą pułapkę. Kiedy jakikolwiek cel (poza samym Magiem) wejdzie w to pole, Runa wybuchnie i zada dotkliwe obrażenia celowi i wszystkim jego sąsiadom. Runa utrzymuje się przez 10 tur. (licząc od kolejnej tury maga, do końca ostatniej tury).\n\nTyp: natychmiastowe, pułapka\nObrażenia: 1d10+1/10 INT [Ogień]\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nZasięg: 8+1/20 PER\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_ognia:ksiega_ognia_spopielenie": {
      name: "Spopielenie",
      description:
        "Cel wybucha od środka. Otrzymuje obrażenia przebijające.\n\nTyp: natychmiastowe, przebijające\nObrażenia: 1d8+1/20 INT [Ogień]\nCzas rzucania: 0,5 tury\nKoszt: 6 Energii\nZasięg: 3+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_ognia:kula_ognia": {
      name: "Kula Ognia",
      description:
        "Wystrzeliwujesz we wroga pocisk ognia.\n\nTyp: pocisk\nObrażenia: 1d12+1/10 INT [Ogień]\nCzas rzucania: 1 tura\nKoszt: 2 Energii\nZasięg: 12+1/20 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_ognia:nagrzewanie": {
      name: "Nagrzewanie",
      description:
        "Rzuty w zakresie trafienia krytycznego przy rzucaniu zdolności zwiększają Inicjatywę Maga do końca obecnej walki o 1, oraz dają Magowi ładunek „Nagrzania”. Kiedy masz 3 ładunki możesz je zużyć, zwiększyć swoją szansę na trafienie krytyczne o 10% na 3 kolejne tury. Efekt ten nie kumuluje się.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_ognia:ogniste_pociski": {
      name: "Ogniste pociski",
      description:
        "(jeśli wykupiono „Tajemne pociski (aktywna)” koszt wykupienia zdolności jest obniżony o 1 PU) Mag wystrzeliwuje w cel pięć magicznych pocisków Jeśli przynajmniej 3 pociski sięgnęły celu (rzut na obrażenia został wykonany), przywraca 3 punkty Energii.\n\nTyp: pocisk, grad (5)\nObrażenia: 1d6+1/20 INT\nCzas rzucania: 1 tura\nKoszt: 3 Energii\nZasięg: 10+1/20 INT\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_ognia:ostrze_zywego_ognia": {
      name: "Ostrze Żywego Ognia",
      description:
        "Dodatkowe obrażenia zapewniane przez „Płomienne Ostrze” wzrastają do 1d4+1/20 INT (zamiast 1+1/20 INT).",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_ognia:piromania": {
      name: "Piromania",
      description:
        "Trafienia krytyczne wpływają teraz na zdolności Księgi Ognia, a twoja szansa na trafienie krytyczne rośnie o 4%. Zamiast zwiększać obrażenia, powodują jednak możliwość objęcia celów, które otrzymały od zdolności obrażenia zdolnością „Podpalenie” (akcja pewna, darmowa i bez kosztu Energii). Pierwotne obrażenia „Podpalenia” rzuconego dzięki „Piromanii” kumulują się z obrażeniami zdolności, która wywołała „Piromanię”, dzięki czemu nie przechodzą powtórnie przez Pancerz czy Odporność na Magię. Awanse (4): zwiększa obrażenia zdolności „Podpalenie” do 2d4+1+1/20 INT (zamiast 1d4+1+1/20 INT). Awanse (8): zwiększa obrażenia zdolności „Podpalenie” do 2d4+1+1/15 INT (zamiast 2d4+1+1/20 INT).",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_ognia:pirowybuch": {
      name: "Pirowybuch",
      description:
        "Pirowybuch to najpotężniejszy pocisk magiczny, jaki większość Magów jest w stanie wytworzyć. Tajniki tego zaklęcia są przekazywane tylko doświadczonym adeptom sztuki magicznej, gdyż moc, jaką daje Magowi to zaklęcie jest niewyobrażalna.\n\nTyp: pocisk\nObrażenia: 1d10+5+1/5 INT [Ogień]\nCzas rzucania: 1 tura\nKoszt: 6 Energii\nZasięg: 15+1/10 PER\nSzansa: UM – 10",
      isPassive: false,
      puCost: 3,
    },
    "school:ksiega_ognia:plomien_feniksa": {
      name: "Płomień Feniksa",
      description:
        "Mag otacza się płaszczem płomieni. Otrzymuje bonus +2 do Odporności na Magię. Na początku dwóch kolejnych tur tracisz po 1 punkt Odporności na Magię i możesz wystrzelić w cel w zasięgu pocisk ognia (jako akcja darmowa), który zada obrażenia przy trafieniu celu. Jeśli pocisk ten trafi cel (wykonano rzut na obrażenia), wybucha i może trafić swoimi odłamkami w 2 inne cele w zasięgu do 3 j. od pierwotnego celu zdolności (odłamki zadają obrażenia prawdziwe). Zdolności tej można użyć jedynie raz na 3 tury. Jeśli w tej lub poprzedniej turze wyprowadziłeś trafienie krytyczne lub rzuciłeś na sukces zdolności w zakresie trafienia krytycznego (niezależnie czy wykonano rzut na obrażenia), możesz użyć tej zdolności obok innej zdolności w turze (niezależnie od ograniczeń akcji na turę).\n\nTyp: wzmocnienie, pocisk, natychmiastowe\nCzas rzucania: 0,5 tury\nKoszt: 5 Energii\nSzansa (główna zdolność): pewne\nObrażenia (pierwotny pocisk): 1d8+1/10 INT [Ogień]\nObrażenia (odłamek): 1d4+1 [Ogień, prawdziwe]\nZasięg (pocisk): 10+1/20 PER\nSzansa (pocisk): UM+ 5",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_ognia:plomienne_ostrze": {
      name: "Płomienne Ostrze",
      description:
        "Po przemieszczeniu się o przynajmniej 5 j., twój kolejny atak podstawowy zada dodatkowo 1+1/20 INT obrażeń (nie kumuluje się). Bonus utrzymuje się do 3 tur.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_ognia:podpalenie": {
      name: "Podpalenie",
      description:
        "Podpalasz ogniem wroga. Otrzymuje obrażenia w momencie rzucenia zdolności, jak również na początku 2 swoich kolejnych tur.\n\nTyp: natychmiastowy, obrażenia w czasie (2)\nObrażenia: 1d4+1+1/20 INT [Ogień]\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nZasięg: 12+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_ognia:przyzwanie_feniksa": {
      name: "Przyzwanie Feniksa",
      description:
        "Posyłasz w niebo Ognistego Feniksa. W momencie przywołania wykona on lot od Ciebie na wskazaną pozycję w zasięgu, obejmując wszystkie cele w linii (szerokość 2 j.) zdolnością „Podpalenie” (typ: pocisk). Obrażenia zadawane przez „Ognisty Pocisk” Feniksa liczą się jako zdolności Maga, więc czerpią wszystkie benefity z jego zdolności pasywnych.\n\nTyp: przywołanie, pocisk\nCzas rzucania: 1 tura\nCzas przywołania: 6 tur\nKoszt: 7 Energii + 1 Punkt Przygotowania\nZasięg: 10\nSzansa: UM",
      isPassive: false,
      puCost: 3,
    },
    "school:ksiega_ognia:uderzenie_plomieni": {
      name: "Uderzenie Płomieni",
      description:
        "Cały obszar staje w morzu płomieni. Możesz zmniejszyć obszar o 1, jednak razem z tym zmniejszasz szansę na sukces zdolności o 5. Możesz zmniejszyć maksymalnie 3 razy (do obszaru 4).\n\nTyp: natychmiastowe, obszarowe (7)\nObrażenia: 1d10+1/10 INT [Ogień]\nCzas rzucania: 1 tura\nKoszt: 7 Energii\nZasięg: 10+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_ognia:wypalenie_rany": {
      name: "Wypalenie rany",
      description:
        "Zamykasz rany celu mocą ognia i przywracasz mu część Życia.\n\nTyp: natychmiastowe\nLeczenie: 1d4+1/20 INT\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nZasięg: 5+1/20 INT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_paktow:duchowe_transakcje": {
      name: "Duchowe Transakcje",
      description:
        "Zyskujesz dodatkowy zasób – Szczodrość Pracodawcy (SP). Możesz posiadać do 1/10 INT + 1/10 PER tego zasobu. Na początku każdego dnia odzyskujesz 1 punkt SP (jeśli INT + PER >/= 70, odzyskujesz zamiast tego 2 punkty SP).",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_paktow:obrot_kruczkow_prawnych": {
      name: "Obrót Kruczków Prawnych",
      description:
        "Jeśli na koniec dnia masz przynajmniej 2 niewykorzystane Punkty Przygotowania, otrzymujesz dodatkowo 1 punkt Szczodrości Pracodawcy.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_paktow:umowa_mniejszy_usmiech_losu": {
      name: "Umowa: Mniejszy Uśmiech Losu",
      description:
        "Istota która podpisała Umowę otrzymuje szansę, że los uśmiechnie się do niej bardziej niż zwykle. Kiedy wykonasz rzut na sukces, możesz wybrać by obniżyć wartość rzutu o 5. Efekt może wywołać trafienie krytyczne; może zanegować efekty krytycznej porażki. Efektu można użyć tylko raz, maksymalnie w ciągu kolejnych 24 godzin.\n\nTyp: większa klątwa\nKoszt: 1 SP\nCzas rzucania: darmowe\nCzas działania: 24 godziny\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_paktow:umowa_nieczysta_tarcza": {
      name: "Umowa: Nieczysta Tarcza",
      description:
        "Istota która podpisała Umowę otrzymuje ochronę od najcięższych ran. Kiedy życie istoty spada do 1/3 Maksymalnych punktów Życia lub poniżej, automatycznie aktywuje się Osłona o wartości 10 punktów Życia. Efekt może aktywować się raz. Umowa działa przez 24 godziny.\n\nTyp: większa klątwa, osłona\nKoszt: 2 SP\nCzas rzucania: darmowe\nCzas działania: 24 godziny\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_paktow:umowa_nieodparty_czar": {
      name: "Umowa: Nieodparty czar",
      description:
        "Istota która podpisała Umowę wydaje się wyjątkowo charyzmatyczna dla rozmówców. Pakt sprawia, że istota wydaje się swoim rozmówcom (z pierwszego wrażenia) bardziej przyjazna i godna zaufania, oraz otrzymuje bonus +5 do wszystkich umiejętności interpersonalnych (Blefowanie, Odgrywanie & Występy, Przekonywanie & Dyplomacja, Targowanie, Wiedza o Świecie, Zastraszanie & Przesłuchiwanie, Zbieranie Informacji)\n\nTyp: większa klątwa\nKoszt: 2 SP\nCzas rzucania: darmowe\nCzas działania: 24 godziny\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_paktow:umowa_nieskrepowanie": {
      name: "Umowa: Nieskrępowanie",
      description:
        "Istota która podpisała Umowę zyskuje siłę fizyczną i mentalną od Patrona. Przez kolejne 24 godziny, istota może próbować zdjąć z siebie efekt kontroli tłumu jako darmowa akcja/reakcja, z szansą zwiększoną o +10. Można użyć tego efektu 3 razy w ciągu trwania paktu.\n\nTyp: większa klątwa\nKoszt: 1 SP\nCzas rzucania: darmowe\nCzas działania: 24 godziny\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_paktow:umowa_obietnica_mniejszej_ochrony": {
      name: "Umowa: Obietnica Mniejszej Ochrony",
      description:
        "Istota podpisuje Umowę, na mocy której Prawnik zobowiązuje się bronić jej i zaleczać jej rany. W czasie trwania Umowy, Czarnoksiężnik może rzucać na tą istotę „Mniejsze Nieczyste Uzdrowienie”. Czarnoksiężnik zobowiązuje się utrzymywać się wartość Życia swego interesanta na jak najwyższym poziomie i postępować najlepiej jak potrafi, by ten uniknął śmierci.\n\nTyp: większa klątwa\nKoszt: 1 SP\nCzas rzucania: darmowe\nCzas działania: 24 godziny\nSzansa: pewne\nMniejsze nieczyste Uzdrowienie\nUzdrawiasz cel w zasięgu korzystając ze swojej Energii i siły życiowej. Można użyć jedynie na celu objętym\n„Umowa: Obietnica Mniejszej Ochrony (aktywna)”.\nTyp: natychmiastowe\nWartość leczenia: 1d4+1/15 INT\nKoszt: 2 Energii, 1 Życia\nCzas rzucania: 0,5 tury\nZasięg: 10+1/20 INT\nSzansa: 91%",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_paktow:umowa_ochrona_osobista": {
      name: "Umowa: Ochrona Osobista",
      description:
        "Istota która podpisała Umowę zobowiązuje się chronić Prawnika, utrzymywać się wartość Życia swego interesanta na jak najwyższym poziomie i postępować najlepiej jak potrafi, by ten uniknął śmierci. W zamian, otrzymuje +5 do wszystkich cech, a efekty leczące rzucone przez podpisującego na Czarnoksiężnika zwiększone są 1. Jeśli podpisujący celowo skrzywdzi Czarnoksiężnika, otrzymuje większą klątwę – poza utratą bonusów, zyskuje -5 do wszystkich cech, a czas trwania Paktu wydłuża się do czasu nieokreślonego.\n\nTyp: większa klątwa\nKoszt: 2 SP\nCzas rzucania: darmowe\nCzas działania: 24 godziny\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_paktow:umowa_pomniejsza_zmiana_wygladu": {
      name: "Umowa: Pomniejsza Zmiana Wyglądu",
      description:
        "Osoba, która podpisała Umowę może zmienić swój wygląd na kolejne 24 godziny. Nie może zmienić rasy, ani płci. Może zmienić cechy takie jak: fryzurę, zarost, rysy twarzy, stopień umięśnienia (bez wpływu na STR czy STA), wzrost (w zakresie +/- 20 cm), wagę (w zakresie +/- 20 kg), karnacja. Przemiana nie jest Iluzją, a efektem magicznym, który pozostawia na celu aurę mrocznej magii (Cienie) w czasie działania (do wykrycia wymagane „Wyczucie Aury (3)”).\n\nTyp: większa klątwa\nKoszt: 1 SP\nCzas rzucania: darmowe\nCzas działania: 24 godziny\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_paktow:umowa_pomniejsze_wsparcie_fortuny": {
      name: "Umowa: Pomniejsze Wsparcie Fortuny",
      description:
        "Istota która podpisała Umowę otrzymuje bonus +10 do wszystkich rzutów na „Targowanie” na kolejne 24 godziny. W tym okresie, może wykonać 1 przerzut testu na „Targowanie” bez kosztu Punktów Przeznaczenia.\n\nTyp: większa klątwa\nKoszt: 1 SP\nCzas rzucania: darmowe\nCzas działania: 24 godziny\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_paktow:umowa_zmiana_wygladu": {
      name: "Umowa: Zmiana Wyglądu",
      description:
        "Istota która podpisała Umowę może zmienić swój wygląd na kolejne 24 godziny. Może zmienić cechy takie jak: rasa, płeć, głos, fryzurę, zarost, rysy twarzy, stopień umięśnienia (bez wpływu na STR czy STA), wzrost (w zakresie +/- 50 cm), wagę (w zakresie +/- 50 kg), karnacja. Przemiana nie jest Iluzją, a efektem magicznym, który pozostawia na celu aurę mrocznej magii (Cienie) w czasie działania (do wykrycia wymagane „Wyczucie Aury (3)”).\n\nTyp: większa klątwa\nKoszt: 3 SP\nCzas rzucania: darmowe\nCzas działania: 24 godziny\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_pojedynkow:bron_na_kazda_okazje": {
      name: "Broń na każdą okazję",
      description:
        "Liczne przygody nauczyły Cię, że różne bronie są dobre na różne okazje. Waga każdej broni znajdującej się na twoim wyposażeniu jest przez ciebie odczuwana jako jedynie połowa wartości realnej. Wymiana broni staje się akcją darmową, którą wykonać możesz maksymalnie raz na turę.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_pojedynkow:cios_w_gardlo": {
      name: "Cios w gardło",
      description:
        "Twój kolejny atak podstawowy wyciszy trafiony cel, a w przypadku trafienia krytycznego dodatkowo nałoży on efekt Ogłuszenie (0). Po sukcesie tej zdolności nie może być ona użyta na celu ponownie przez 4 tury.\n\nTyp: wzmocnienie ataku, Wyciszenie (1), Ogłuszenie (0)\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii/Gniewu\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_pojedynkow:ekspercka_walka_oburacz": {
      name: "Ekspercka Walka Oburącz",
      description:
        "Kiedy postać korzystająca z dwóch broni jednoręcznych do walki wręcz ma wyprowadzić Kontratak, może dopłacić dodatkowo 1 Kondycji i Gniewu, by móc również wykonać atak podstawowy bronią trzymaną w drugiej ręce. Ten dodatkowy atak jest objęty wszystkimi modyfikatorami standardowymi dla zdolności „Kontratak”. Efekt można aktywować nie częściej niż raz na turę.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_pojedynkow:finta": {
      name: "Finta",
      description:
        "Postać może wybrać, by nie wyprowadzać dodatkowego ataku z „Walki Oburącz” lub „Szybkiego Ataku”, by zyskać do początku kolejnej tury bonus +1 do Pancerza, zapewnić sobie Ochronę (10), jak również zwiększyć szansę na sukces ataków okazji i ataków ze zdolności „Kontratak” o +5.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_pojedynkow:ksiega_pojedynkow_samodyscyplina": {
      name: "Samodyscyplina",
      description:
        "Zwadźca koncentruje się na swojej sile przeżycia, aby odzyskać część sił witalnych.\n\nTyp: natychmiastowe\nLeczenie: 1d4+1/20 STA\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii, 2 Gniewu\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_pojedynkow:ksiega_pojedynkow_walka_oburacz": {
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać atak podstawowy bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_pojedynkow:ksiega_pojedynkow_zamaszysty_cios": {
      name: "Zamaszysty Cios",
      description:
        "Zwadźca wyprowadza serię ciosów w przeciwnika i 2 wybranych wrogów, którzy sąsiadują zarówno z celem, jak i samym Łotrem. Wykonuje osoby rzut na trafienie dla każdego z celów. Cel, który otrzyma obrażenia od tej zdolności, będzie doświadczał kary o wartości -15 do szansy na sukces ataków podstawowych i zdolności typu „uderzenie” wyprowadzanych w Zwadźcę.\n\nTyp: wzmocnienie ataku\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_pojedynkow:natarcie": {
      name: "Natarcie",
      description:
        "Zwadźca doskakuje do przodu, wykonując atak w jednego z przeciwników.\n\nTyp: uderzenie, translokacja\nObrażenia: równe obrażeniom ataku podstawowego\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nZasięg: 2+1/20 AGY\nSzansa: WS + MBB",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_pojedynkow:pozycja_bojowa": {
      name: "Pozycja Bojowa",
      description:
        "Ataki podstawowe Łotra generują 1 punkt Gniewu więcej.\n\nTyp: stan\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_pojedynkow:pozycja_obronna": {
      name: "Pozycja Obronna",
      description:
        "Otrzymujesz dodatkową akcję reakcji na turę.\n\nTyp: stan\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_pojedynkow:rytm_walki": {
      name: "Rytm Walki",
      description:
        "Zwadźca wczuwa się w rytm walki, zdobywając na okres 3 tur (wliczając turę rzucania) bonusy: +5 szansy na trafienie ataku podstawowego, +3% szansy na trafienie krytyczne.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nCzas trwania 3 tury\nKoszt: 4 Energii i 4 Gniewu\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_pojedynkow:temperament": {
      name: "Temperament",
      description:
        "Postać zyskuje dodatkowy zasób – Gniew. Zwadźca generuje 1 punkt Gniewu za każdym razem, gdy zadaje obrażenia w walce wręcz przy użyciu ataku podstawowego. Maksymalna ilość Gniewu to 6. Poza walką Gniew zawsze wynosi 0.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_pojedynkow:w_slaby_punkt": {
      name: "W słaby punkt",
      description:
        "Łotr wyprowadza atak, aby zaatakować punkt witalny. Uderzenie to może zadać obrażenia krytyczne, które liczą się dla niego jako 200%. Przy zadaniu obrażeń, generuje 1 punkt Gniewu, a 2 punkty przy trafieniu krytycznym.\n\nTyp: uderzenie\nObrażenia: 1d12 + 1/15 AGY\nCzas rzucania: 0,5 tury\nKoszt 3 Gniewu\nSzansa WS + MBB + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_pojedynkow:walecznosc": {
      name: "Waleczność",
      description:
        "Zwadźca wykorzystuje swoją determinację, by wyprowadzić szybki atak we wroga.\n\nTyp: uderzenie\nObrażenia: 1d8+1/20 AGY\nCzas rzucania: darmowy\nKoszt: 3 Gniewu\nSzansa: WS + MBB + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_pojedynkow:wytracenie_z_rownowagi": {
      name: "Wytrącenie z równowagi",
      description:
        "Wzmacniasz twój kolejny atak podstawowy. Jeśli trafi cel (wykonano rzut na obrażenia), jego szansa na trafienie Łotra będzie obniżona o 10.\n\nTyp: wzmocnienie ataku\nCzas rzucania: darmowy\nKoszt: 2 Energii, 1 Gniewu\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_tarczownika:defensywne_nastawienie": {
      name: "Defensywne nastawienie",
      description:
        "Po udanym „Bloku”, otrzymujesz Osłonę o wartości 1/15 CHA do końca twojej najbliższej tury.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_tarczownika:fala_pokoju": {
      name: "Fala Pokoju",
      description:
        "Zakazu agresji\n\nTyp: pocisk, stożek, klątwa\nCzas rzucania: 1 tura\nKoszt: 3 Energii\nSzansa: UM+15",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_tarczownika:krytyczna_obrona": {
      name: "Krytyczna obrona",
      description:
        "Jeżeli wykonasz paradę w zakresie 1-10, wszystkie obrażenia jakie otrzymasz do końca twojej następnej tury zostają zmniejszone o połowę (po redukcji przez pancerz).",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_tarczownika:ksiega_tarczownika_ognista_tarcza": {
      name: "Ognista tarcza",
      description:
        "Paladyn napełnia swoją tarczę energią sprawiając, że staje ona w płomieniach. Na koniec każdej tury postać może zadać 1 prawdziwych obrażeń celowi znajdującemu się w zwarciu.\n\nTyp: stan, pocisk, reaktywne\nObrażenia: 1d6+1/20 INT obrażeń\nCzas rzucania: 1 tura\nZasięg (Ognistego Pocisku): 10\nSzansa (aktywacji stanu): pewne\nSzansa (Ognistego Pocisku): UM+10",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_tarczownika:niegodziwe_narzedzia_dwie_tarcze_sprawiedliwosci":
      {
        name: "Niegodziwe narzędzia: Dwie tarcze sprawiedliwości",
        description:
          "Paladyn odrzuca możliwość dzierżenia jakichkolwiek broni poza tarczą. Trzymanie broni nie będącej tarczą zadaje Paladynowi 1d4 obrażeń prawdziwych [Moc Święta] pod koniec jego tury. Tarcza podniesiona przez Tarczownika staje się bronią jednoręczną, która zadaje 1d4 + 1/20 SPT obrażeń. Możesz korzystać z dwóch tarcz, wówczas szansa na blok to średnia wartość bloku obu tarcz +5%. Przy trafionym ataku jedną z tarczy, możesz wykonać atak drugą z tarczy w ten sam cel.",
        isPassive: true,
        puCost: 1,
      },
    "school:ksiega_tarczownika:niegodziwe_narzedzia_wielka_tarcza_opieki": {
      name: "Niegodziwe narzędzia: Wielka Tarcza Opieki",
      description:
        "Paladyn odrzuca możliwość dzierżenia jakichkolwiek broni poza tarczą. Trzymanie broni nie będącej tarczą zadaje Paladynowi 1d4 obrażeń prawdziwych [Moc Święta] pod koniec jego tury. Jakakolwiek tarcza podniesiona przez Tarczownika zostaje świetliście rozszerzona, stając się bronią dwuręczną zadającą 1d6 + 1/20 SPT obrażeń. Szansa na paradę jest obliczana za pomocą średniej wartości Walki Wręcz (WS) i Ducha (SPT) (zamiast WS).",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_tarczownika:powidok_potegi": {
      name: "Powidok potęgi",
      description:
        "Tarczownik tworzy magiczną replikę swojej tarczy o wymiarach 3x1. Replika samoistnie co turę porusza się o 2 j. w stronę w którą została użyta, zadając 1d8+1/10 SPT obrażeń wrogom przez których przenika. Nie można użyć w trakcie działania Ściany mocy.\n\nTyp: Pocisk\nZasięg: 12+1/10 PER\nCzas rzucania: 1 tura\nKoszt: 4 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_tarczownika:przekazanie_ochrony": {
      name: "Przekazanie ochrony",
      description:
        "Tarcza rozpada się na drobne elementy, które otaczają twoje ciało zapewniając +2 pancerza oraz zamieniając twoje ręce w bronie jednoręczne zadające 1d6+1/10 SPT obrażeń. W tym stanie nie możesz blokować ani korzystać z innych zdolności.\nPodczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.\n\nTyp: Wzmocnienie, Podtrzymywane (10)\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii na turę\nSzansa: UM+10",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_tarczownika:przeplyw_mocy": {
      name: "Przepływ mocy",
      description:
        "Jeżeli sojusznik jest w zwarciu z Tarczownikiem, jego szansa na sukces akcji ofensywnych zwiększa się o 1+1/5 CHA Tarczownika.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_tarczownika:sciana_mocy": {
      name: "Ściana mocy",
      description:
        "Tarczownik stawia tarczę na ziemi, rozszerzając ja do rozmiarów 3x1 j. Ściana zatrzymuje wszystkie pociski, strzały i wybuchy z obu stron. Wojownik nie może się ruszać ani atakować w trakcie działania umiejętności. Umiejętność dezaktywuje się, jeżeli tarcza otrzyma więcej niż 2 x SPT obrażeń. Podtrzymywanie tarczy nie pobiera energii. Można użyć raz na 10 minut.\nPodczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.\n\nTyp: Natychmiastowe, Podtrzymywane (3)\nKoszt: 5 Energii\nSzansa: Pewne\nCzas rzucania: 1 Tura",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_tarczownika:sciezka_tarczy": {
      name: "Ścieżka Tarczy",
      description:
        "Daje dostęp do Drzewka talentów Tarczownika. Gracz sam wybiera, z którego z Drzewek (Paladyna czy Tarczownika) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_tarczownika:skrzydla_sprawiedliwosci": {
      name: "Skrzydła sprawiedliwości",
      description:
        "Rozkładasz świetliste skrzydła i delikatnie unosisz się nad ziemię. Skrzydła rozciągają się na 2 j. z twojej prawej i lewej strony, przekierowując w Tarczownika wszystkie wrogie strzały i pociski przechodzące przez skrzydła. Obrażenia od przechwyconych strzałów i pocisków są zmniejszone o 1/20 CHA.\n\nObrażenia od przechwyconych strzałów i pocisków są zmniejszone o 1/20 CHA.\nTyp: Wzmocnienie\nKoszt: 5 Energii\nCzas rzucania: 0,5 tury\nCzas trwania: 2 tury\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_tarczownika:swiatlo_pokory": {
      name: "Światło Pokory",
      description:
        "(brak kosztu PU) Tarczownik uczy się skuteczniej bronić swoich sojuszników przed wrogimi atakami. Zwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d8+1/10 CHA. Awanse (4): Zwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d10+1/10 CHA. Awanse (8): Zwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d12+1/10 CHA.",
      isPassive: true,
      puCost: 0,
    },
    "school:ksiega_tarczownika:swietliste_polaczenie": {
      name: "Świetliste połączenie",
      description:
        "Łączysz się z sojusznikiem. Jeżeli otrzyma obrażenia (z rąk wroga), regenerujesz 1 Energii. Jeśli ty otrzymasz obrażenia (z rąk wroga), sojusznik ten zregeneruje 1 Energii. Połączenie zostanie zerwane, jeśli istoty nim objęte oddalą się o 12 j. od siebie.\n\nTyp: wzmocnienie, dotyk\nZasięg (aktywacja): dotyk\nZasięg (połączenia): 12 j.\nCzas rzucania: 1 tura\nCzas działania: 1 godzina\nKoszt: 4 Energii\nSzansa: UM+10",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_tarczownika:swietliste_przechwycenie": {
      name: "Świetliste przechwycenie",
      description:
        "Paladyn za pomocą świetlistej energii osłabia lub niszczy pocisk przelatujący w jego zasięgu. Obrażenia pocisku zmniejszają się o 1d6+1/10 CHA. Tarczownik nie może próbować osłabić i uniknąć tego samego pocisku. Przechwycenie następuje po „Uniku” pierwotnego celu, o ile jest on w zasięgu zdolności.\n\nTyp: reakcja\nKoszt: 3 Energii\nZasięg: 1,5 j.\nSzansa: UM+5",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_tarczownika:w_miejscu_ucisnionych": {
      name: "W miejscu uciśnionych",
      description:
        "Poświata światłości otacza wybranego sojusznika i tarczownika. Do początku kolejnej tury tarczownika, wszystkie obrażenia, które ma otrzymać cel, przekierowywane są na Ciebie. Dodatkowo otrzymujesz na ten okres 1/20 CHA Odporności na Magię. Można użyć raz na 4 tury.\n\nTyp: Wzmocnienie\nZasięg: 7\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nSzansa: UM+10",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_tarczownika:wigor_tarczownika": {
      name: "Wigor Tarczownika",
      description:
        'Tarczownik zyskuje określone bonusy, zależne od wartości Żywotności (STA):  30 STA: Jeśli wykonujesz test na "Atletykę", możesz użyć Żywotności zamiast Siły jako bazy  35 STA: Jeżeli ktoś próbuje przejść przez pole zajęte przez Tarczownika, rzut odbywa się z karą -15  40 STA: Zwiększa maksymalne Obciążenie Tarczownika o 3 j.  45 STA: Jeżeli w trakcie szarży Tarczownik przebył 4 j. w prostej linii, szarża zadaje obrażenia zwiększone o 1  50 STA: Jeśli wykonujesz test na "Sztuki Walki", możesz użyć Żywotności jako bazy  55 STA: Otrzymujesz +2 Maksymalnego Życia',
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_tarczownika:zakonczenie_konfliktu": {
      name: "Zakończenie konfliktu",
      description:
        "Tarczownik skupia się na konkretnym przeciwniku. Szansa na sparowanie ataków celu zwiększa się o 20 do kolejnej tury tarczownika. Udane sparowanie liczy się jako próba rozbrojenia przeciwnika. Dodatkowo, cel wykonuje darmowy test na „Wytrzymałość”. Jeśli go nie zda, zostanie odepchnięty o 1 j. do tyłu (o ile jest duży lub mniejszy). Nie możesz wykonywać akcji ofensywnych wobec tego celu do końca swojej kolejnej tury. Można użyć tylko raz na jednym przeciwniku w ciągu walki. Można użyć maksymalnie raz na turę.\n\nTyp: wzmocnienie\nKoszt: 3 Energii\nCzas rzucania: darmowe\nSzansa: Pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ksiega_technologii:majster": {
      name: "Majster",
      description:
        "Umożliwia naprawę uszkodzonych mechanizmów (rzut na „Majsterkowanie”, które czerpie z INT (zamiast AGY) + odpowiedni modyfikator zależny od czasu i zaawansowania uszkodzonej maszynerii).",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_technologii:znawca_metali": {
      name: "Znawca metali",
      description:
        "Umożliwia poszukiwanie metali (żelazo, miedź). Wykonujesz rzut na PER+20 lub STA+20 za każde 3 godzin poszukiwań i 1 Punkt Przygotowania. Za każdy stopień sukcesu znajdujesz jedną jednostkę miedzi, oraz dodatkowo 1 jednostkę żelaza za każde 2 osiągnięte stopnie sukcesu. Korzystanie z kopalni daje bonus +30 do tego testu.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_zaklinania:ksiega_zaklinania_odczarowanie": {
      name: "Odczarowanie",
      description:
        "Umożliwia niszczenie przedmiotów przenikniętych Energią magiczną. W wyniku odczarowania powstaje: z Przedmiotu magicznego – 1d4 Magicznego Pyłu; z Artefaktu – 1d4 Magicznych Kryształów; z Relikwii – 1 Serce Magii, 1d4 Magicznych Kryształów. Odczarowanie 1 przedmiotu zajmuje 0,5 godziny. Zaklęcie: Rozwój",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_zmierzchu:dziedzictwo_czarnego_imperium": {
      name: "Dziedzictwo Czarnego Imperium",
      description:
        "Szaman wymusza na Żywiołach swoją wolę – czy to poprzez starożytne pakty, czy też łamanie ich woli za pomocą przedwiecznych inkantacji. Wszystkie modyfikatory z Inteligencji (INT) z pozostałych ksiąg Szamana są zamienione na średnią wartość Ducha i Charyzmy (1/2 (SPT+CHA)).",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_zmierzchu:granica_poczytalnosci": {
      name: "Granica Poczytalności",
      description:
        "Kiedy poziom postaci Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może zwiększyć się powyżej tego poziomu. Zamiast tego, za każdym razem, kiedy masz otrzymać kolejne punkty Szaleństwa, wykonujesz Trudny Test na Szaleństwo. Jeśli go zdasz, otrzymasz 1 punkt prawdziwych obrażeń za każdy nadliczbowy punkt Szaleństwa. Jeśli nie zdasz natomiast tego testu, szansa na sukces wszystkich akcji do końca dnia spada o 5 (kumuluje się). Pierwsze 5 Punktów Szaleństwa każdego dnia nie wymaga wykonywania testów, o ile ich źródłem są zdolności i efekty Szamana, a nie czynniki zewnętrzne.",
      isPassive: true,
      puCost: 3,
    },
    "school:ksiega_zmierzchu:inkantacja_wezwania": {
      name: "Inkantacja Wezwania",
      description:
        "Szaman ma możliwość komunikowania się z duchami pobliskich żywiołów. Wypełniając 30-minutowy Rytuał, może zmusić do przybycia pobliskiego ducha danego Żywiołu – przy czym jego forma jest najczęściej jedynie eteryczna. Jeśli Duch nie chce udzielać odpowiedzi na pytania, Kultysta Zmierzchu może zmusić go do odpowiedzi wykonując z nim przeciwstawny rzut: UM Kultysty przeciwko Koncentracji ducha żywiołu.\n\nTyp: przywołanie\nKoszt: 1 Punkt Przygotowania\nCzas rzucania: 30 minut\nSzansa: pewne",
      isPassive: false,
      puCost: 0,
    },
    "school:ksiega_zmierzchu:krzyki_zywiolow": {
      name: "Krzyki Żywiołów",
      description:
        "Do końca tury zwiększa szansę na trafienie krytyczne o +10%.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 1 Punkt Przygotowania, +2 Szaleństwa\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_zmierzchu:ksiega_zmierzchu_przywolanie_zywiolaka": {
      name: "Przywołanie Żywiołaka",
      description:
        "Przywołujesz Duchy Żywiołów. Wybierasz, którego z nich chcesz wezwać. Utrzymuje się przez 10 tur. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Żywiołak będzie silniejszy, jeśli poznasz tajniki 3 Kręgu z danej księgi. Żywiołak wspiera Cię według twoich poleceń. Możesz odwołać przywołanego Żywiołaka (0,5 tury). Dostępne Duchy Żywiołów to: 1. Żywiołak Powietrza 2. Żywiołak Wody 3. Żywiołak Ognia 4. Żywiołak Ziemi\n\nTyp: przywołanie\nKoszt: 6 Energii\nCzas rzucania: 1 Tura\nZasięg: 3+1/20 INT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_zmierzchu:ksiega_zmierzchu_zaklinanie": {
      name: "Zaklinanie",
      description:
        "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_zmierzchu:ksiega_zmierzchu_zasoby_rytualne": {
      name: "Zasoby Rytualne",
      description:
        "Masz możliwość przesunięcia jednego ze swoich Punktów Przygotowania do Puli Rytualnej. Można użyć raz na dzień. Wymaga to skupienia się i poświęcenia na tą czynność 30 minut (spędzonych na medytacji). Po osiągnięciu poziomu 20, zyskujesz możliwość używania tej zdolności maksymalnie 2 razy na dzień. Pula Rytualna: specjalne Punkty Przygotowania, które nie resetują się na początku każdego dnia. Można posiadać maksymalnie 15 Punktów Przygotowania w tej Puli. Punkty z tej puli nie mogą być używane do zasilenia zdolności o czasie rzucania krótszym niż 30 minut.",
      isPassive: true,
      puCost: 1,
    },
    "school:ksiega_zmierzchu:nagiecie_woli_zywiolow": {
      name: "Nagięcie Woli Żywiołów",
      description:
        "Twoje mroczne komendy mogą zmusić Duchy do usłuchania niemal każdego rozkazu. W turze rzucenia tej zdolności z sukcesem masz możliwość używania 1 wybranej zdolności aktywnej z dostępnych Ci Ksiąg, która nie została przez Ciebie wykupiona. Zdolności można użyć nie częściej niż raz na 4 tury.\n\nTyp: natychmiastowe\nKoszt: 1 Energii, +1 Punkt Szaleństwa\nCzas rzucania: darmowe\nSzansa: Zastraszanie & Przesłuchiwanie + 5",
      isPassive: false,
      puCost: 0,
    },
    "school:ksiega_zmierzchu:przywolanie_furiata": {
      name: "Przywołanie Furiata",
      description:
        "Przeprowadzasz rytuał, który ma na celu wyzwolenie rozgniewanego Ducha Żywiołu spod dominacji tytanicznych uzurpatorów. Powstały Furiat nie jest bezpośrednio kontrolowany przez Szamana. Furiat nie ma określonego czas przywołania – utrzymuje się do momentu, gdy jego Życie nie spadnie do 0. Żywiołaki tego typu są agresywne w stosunku do istot innych niż żywiołaki tego samego żywiołu. Przebywanie w obszarze odpowiednim dla danego Żywiołu, skraca czas rzucania do 10 minut i obniża koszt do 1 Punkt Przygotowania. Furiat zyskuje dodatkowe bonusy zależne od swego Żywiołu.  Powietrze – Furiat może powtarzać w swojej turze akcje jednego typu. Zwiększa zasięg ruchów o +1/+2/+3. Przywołanie ułatwia przebywanie w obszarze burzy lub wichury, a także na szczytach najwyższych gór.  Woda – Furiat zyskuje +2 Odporności na Magię. Ataki podstawowe istoty wywołują spowolnienie (1,2), a Pocisk Gniewu wywołuje test na Wytrzymałość celu – jeśli nie zda, cel zostaje spętany. Przywołanie jest łatwiejsze w podwodnych głębinach, w okolicach wirów wodnych, czy w czasie powodzi.  Ogień – zwiększa obrażenia ataku podstawowego o +2. Istota może zadawać obrażenia kryt. z szansą 15%. Przywołanie ułatwia przebywanie w bezpośredniej okolicy aktywnego wulkanu lub w obszarze pożaru.  Ziemia – zwiększa Pancerz Furiata o +1, jak również jego Maksymalne Życie o +10. Przywołanie ułatwia przebywanie w masywnych podziemnych korytarzach, sieciach jaskiń.\n\nTyp: przywołanie\nCzas rzucania: 30 minut\nKoszt: ustawia Energię na 50% wartości maksymalnej na cały czas rzucania, 2 Punkty Przygotowania\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_zmierzchu:wypietrzenie": {
      name: "Wypiętrzenie",
      description:
        "Uderzasz w ziemię lub podłoże wykonane z metalu, nasycając je energią mroku i żywiołów. Wysyłasz falę energii (liczącą się jako pocisk) w linii o długości równej zasięgowi zdolności i szerokości 3 j. (jeśli rzucający jest istotą średnią lub mniejszą) lub 4 j. (jeśli rzucający jest istotą dużą lub większą). Fala uderzeniowa zadaje obrażenia i pozostawia obszar strzaskania, który spowalnia wszystkie istoty, które zaczynają na nim swoją turę. Na początku kolejnej tury Szamana obszar ulega nagłemu wypiętrzeniu, zadając wszystkim istotom będącym na nim 2d4 obrażeń prawdziwych natychmiastowych (Cień) i przyciągając istoty o 1d4 j. (średnie lub mniejsze) lub 1 j. (duże) w stronę pierwotnego użycia zdolności przez Szamana. Efekt przyciągnięcia nie działa na istoty bardzo duże lub większe.\n\nTyp: uderzenie, pocisk, spowolnienie (2,1), natychmiastowe\nObrażenia (pierwotne): 2d8+1/20 STR + 1/20 SPT (fizyczne)\nKoszt: 10 Energii\nCzas rzucania: 0,5 tury\nZasięg: 5+1/20 STR + 1/20 SPT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ksiega_zmierzchu:wyzwolone_zywiolaki": {
      name: "Wyzwolone Żywiołaki",
      description:
        "Podwaja czas utrzymywania się wszystkich Żywiołaków. Twoje żywiołaki zyskują +10 maksymalnego Życia. Zyskujesz możliwość przywołania Żywiołaka na nieokreślony czas (do snu bądź utraty przytomności), jednak zmniejsza to maksymalną Energię o 4 przez cały czas, kiedy istota jest przywołana.",
      isPassive: true,
      puCost: 2,
    },
    "school:ksiega_zmierzchu:znak_czarnego_imperium": {
      name: "Znak Czarnego Imperium",
      description:
        "Co czwarty (4) trafione ataki podstawowe (niezależnie od reakcji celu) sprawiają, że twoja kolejna zdolność ofensywna (jeśli trafi cel, niezależnie od reakcji celu) przywróci Szamanowi 1d4 Życia.",
      isPassive: true,
      puCost: 2,
    },
    "school:magia_uniwersalna:iluzja": {
      name: "Iluzja",
      description:
        "Wytwarzasz iluzoryczny obiekt o rozmiarach do 1/20 INT metra3. Iluzja nie może się przemieszczać ani wydawać dźwięków. Iluzja utrzymuje się do 1/10 INT godzin lub do momentu wyłączenia Iluzji przez Maga, jego zaśnięcia, utraty przytomności bądź śmierci. Przez ten czas zatrzymana jest regeneracja Energii maga.\n\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nKoszt: 2 Energii\nZasięg: 8+1/20 INT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:magia_uniwersalna:lewitacja": {
      name: "Lewitacja",
      description:
        "Dotykasz chętną istotę (lub obiekt nieożywiony o masie do 2xINT) sprawiając, że będzie ona unosiła się do 2 metrów nad powierzchnią ziemi przez okres do 2 minut (Mag może wcześniej zakończyć ten efekt). W razie upadku z wysokości, powoduje wyhamowanie i brak otrzymania obrażeń (musi być czas na rzucenie zaklęcia w trakcie upadku). Można użyć na sobie. Mag może poświęcić 0,5 tury, aby poruszyć osobą/obiektem z prędkością 1/20 INT j. na turę. Można kontrolować na raz 1/10 INT zaklęć „Lewitacji”. Postać unosząca się nad ziemią, nie może wykonywać akcji ofensywnych. Regeneracja Energii celu jest wstrzymana przez czas trwania efektu.\n\nTyp: wzmocnienie, dotyk\nKoszt: 1 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:magia_uniwersalna:magia_uniwersalna_kontrola_plomieni": {
      name: "Kontrola Płomieni",
      description:
        "Zyskujesz możliwość wpływania poprzez Moc Tajemną na otaczające Cię niemagiczny ogień. Możesz używać tej zdolności na poniższe sposoby:\n• Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.\n• Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.\n• Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.\n• Możesz zapalić pochodnię, koksownik lub inny przedmiot z gotowym łatwopalnym paliwem.\nTyp: natychmiastowe\nCzas rzucania: 0,5 tury\nKoszt: brak\nZasięg: 12 j.\nSzansa: pewne",
      isPassive: false,
      puCost: 0,
    },
    "school:magia_uniwersalna:magia_uniwersalna_kontrola_wiatru": {
      name: "Kontrola Wiatru",
      description:
        "Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczające Cię powietrze. Możesz używać tej zdolności na poniższe sposoby:\n• Możesz stworzyć podmuch wiatru zdolny do poniesienia ze sobą obiektu o masie do 1 kilograma, lub przewrócenia obiektu o masie o 10 kilogramów. Podmuch może zatrzasnąć lub otworzyć drzwi, zgasić pochodnie lub zerwać część liści z drzewa.\n• Możesz wywołać wicher, który odepchnie wybraną przez Ciebie istotę o 1 jednostkę (metr). Jest to efekt typu pocisk, a więc można go unikać.\n• Możesz osłabiać istniejący wiatr niemagiczny lub zmienić delikatnie jego trasę.\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 10\nSzansa: pewna",
      isPassive: false,
      puCost: 0,
    },
    "school:magia_uniwersalna:magia_uniwersalna_kontrola_wody": {
      name: "Kontrola Wody",
      description:
        "Zyskujesz możliwość wpływania poprzez magię tajemną na otaczającą Cię niemagiczną wodę. Możesz używać tej zdolności na poniższe sposoby:\n• Możesz sprawić, że woda na polu 1 j. ochłodzi się lub ociepli o 10 stopni.\n• Możesz sprawić, że woda o objętości max. 1 metra sześciennego na polu powierzchni maksymalne metra kwadratowego rozstąpi się z niego na okoliczne pola, pozostawiając jedynie ślad wilgoci. Woda wróci na miejsce po upływie minuty lub wcześniej, jeśli Mag sobie tego zażyczy.\n• Możesz sprawić, by woda nad powierzchnią o polu 1 metra sześciennego zaczęła się skraplać, wywołując powstanie rosy / mżawki (zależnie od stopnia wilgotności powietrza).\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 10\nSzansa: pewna",
      isPassive: false,
      puCost: 0,
    },
    "school:magia_uniwersalna:magia_uniwersalna_swietlik": {
      name: "Świetlik",
      description:
        "Tworzysz kulę Światła, która oświetla obszar w zasięgu 3 j. od źródła. Świetlik zajmuje 1 j. , jest rozmiaru małego i może być przemieszczany przez maga (jednokrotnie w turze jako darmowa akcja).\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nZasięg: 6+1/20 SPT\nSzansa: UM + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:magia_uniwersalna:magia_uniwersalna_zaklinanie": {
      name: "Zaklinanie",
      description:
        "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      isPassive: true,
      puCost: 1,
    },
    "school:magia_uniwersalna:naprawa": {
      name: "Naprawa",
      description:
        "Zyskujesz możliwość wpływania naprawy uszkodzonych obiektów, których dotykasz. Im większe uszkodzenie, tym dłużej czasu należy poświęcić na naprawę (scalenie pojedynczego przerwanego ogniwa w łańcuchu może zająć 6 sekund, a naprawa wyważonych drzwi np. minutę). Jeśli w uszkodzonym przedmiocie brakuje części, musisz mieć materiał potrzebny do jej uzupełnienia. Przedmiot naprawiany jest według twojej wizji – jeśli w uszkodzonym fragmencie był element, o istnieniu którego nie wiesz, zostanie naprawiony według stanu twojej wiedzy. Nie możesz naprawić przedmiotów, których konstrukcji nie rozumiesz. Aby ocenić, czy przedmiot został poprawnie odtworzony, możesz wykonać test na Rękodzielnictwo.",
      isPassive: true,
      puCost: 0,
    },
    "school:magia_uniwersalna:plecak_bez_dna": {
      name: "Plecak bez dna",
      description:
        "Możesz chować przedmioty w swoim ekwipunku w ponadwymiarowej, magicznej przestrzeni, o ile zmieszczą się w twoim plecaku. Możesz w ten sposób unieść przedmioty nie licząc ich do swojego maksymalnego obciążenia, kosztem maksymalnej energii. Każda uniesiona tym sposobem 1 j. obciążenia zmniejsza maksymalną energię maga o 3.",
      isPassive: true,
      puCost: 1,
    },
    "school:magia_uniwersalna:rozproszenie": {
      name: "Rozproszenie",
      description:
        "Mag skupia się na mocy otaczającej daną istotę i próbuje ją rozproszyć. Wysyła magiczny pocisk, który nie zadaje obrażeń, ale niszczy czary otaczające cel. Pocisk może usunąć w ten sposób pozytywny efekt magiczny wzmacniający cel lub negatywny efekt z sojusznika. Można użyć w 1 turze obok innego zaklęcia.\n\nTyp: pocisk, oczyszczenie\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nZasięg: 6+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:magia_uniwersalna:specjalizacja_w_iluzjach": {
      name: "Specjalizacja w Iluzjach",
      description:
        "Zdolność „Iluzja” zyskuje 4 alternatywne możliwości użycia:\n1.\nWiększa iluzja – Wytwarzasz bardziej zaawansowany iluzoryczny obiekt. Zwiększa maksymalny rozmiar iluzji do 1/10 INT metra3 oraz umożliwia jej poruszanie i wydawanie dźwięków według mentalnych rozkazów Maga. Zmiana cech iluzji zajmuje 0,5 tury (akcja typu „Inne”).\n2. Magiczne przebranie – Możesz zmienić wygląd swój lub wybranego sojusznika, aby upodobnić go do innej istoty. Pod wpływem zaklęcia, szansa na sukces umiejętności „Odgrywanie & Występy” (użytej w celu podszywania się), wzrasta o maksymalnie 1/3 INT rzucającego. Efektywność zaklęcia jest mniejsza przy drastycznych zmianach wyglądu (np. próba upodobnienia centaura do ogra), a jego skuteczność ocenia Mistrz Gry.\n3. Iluzoryczny kamuflaż – Możesz zmienić wygląd ciała i ekwipunku tak, aby nadać im kolory zbliżone do otoczenia. Można użyć na sobie lub sojuszniku. Pod wpływem zaklęcia, szansa na sukces umiejętności „Ukrycie” wzrasta o maksymalnie 1/3 INT rzucającego. Efektywnosć zaklęcia jest większa w bardziej jednorodnych lokacjach (np. na polanie, w przeciwieństwie do miasta), a jego skuteczność ocenia Mistrz Gry.\n4. Lustrzane Odbicia - Możesz wygenerować 1d4 Lustrzanych Odbić. Koszt użycia zdolności w tym celu jest większy o 2. Każde Lustrzane Odbicie ma 1 punkt Życia i znika po otrzymaniu obrażeń. Wszystkie odbicia wyglądają jak idealne kopie rzucającego, dokładnie odzwierciedlając jego akcje, nie zadają jednak obrażeń i nie wywołują żadnych efektów. Iluzje nie mogą fizycznie oddziaływać na świat zewnętrzny, oraz są odporne na efekty mentalne. Utrzymuje się do 2+1/20 INT tur lub do momentu zakończenia Iluzji przez Maga. Przez ten czas wstrzymuje bazową regenerację Energii. Do odróżnienia odbicia od rzeczywistej postaci wymagane jest zdanie testu posiadając „Wyczucie Aury (3)”. Test jest darmowy oraz odbywa się oraz z szansą +10 jeżeli przeciwnik znajdzie się w odległości 7 j. od iluzji.",
      isPassive: true,
      puCost: 2,
    },
    "school:magia_uniwersalna:telekineza": {
      name: "Telekineza",
      description:
        "Zyskujesz możliwość przemieszczania przedmiotów siłą swojej woli i energią magiczną. Możesz przesuwać przedmioty o masie do 3 j. wagi. Zasięg twojej telekinezy to 10+1/5 poziomu j. odległości. Przedmiot można przesunąć maksymalnie o 1/20 INT jednostek co turę.",
      isPassive: true,
      puCost: 0,
    },
    "school:magia_uniwersalna:ukazanie_mysli": {
      name: "Ukazanie Myśli",
      description:
        "Zyskujesz możliwość ukazania swoich myśli w formie hologramu z energii magicznej (ma barwę odpowiednią dla typu energii używanej przez rzucającego). Obraz znika, kiedy rzucający przestanie się na nim skupiać.\n\nTyp: przywołanie\nCzas rzucania: 1 tura\nKoszt: 4 Energii\nZasięg: 3\nSzansa: UM + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:magia_uniwersalna:utworzenie_krysztalow_komunikacji": {
      name: "Utworzenie Kryształów Komunikacji",
      description:
        "Umożliwia utworzenie pary związanych ze sobą kryształów. Kryształ pozwala na przesyłanie myślą wiadomości, które będą możliwe do odczytu przy użyciu drugiego z kryształów. Wiadomości wysłane przez kryształ będą możliwe do odczytu przez dobę, po czym z niego znikną. Przesył wiadomości jest natychmiastowy. Do odczytu wiadomości wymagana jest Sztuka Magiczna (1), ale do wysłania potrzebna jest Sztuka Magiczna (2).\n\nTyp: przywołanie\nCzas rzucania: 2 godziny\nSzansa: pewne\nKoszt: 2 kryształy magiczne, wstrzymuje regenerację Energii.",
      isPassive: false,
      puCost: 2,
    },
    "school:magia_uniwersalna:utworzenie_krysztalu_many": {
      name: "Utworzenie Kryształu Many",
      description:
        "Możesz przemienić Pył Magiczny na specjalny kryształ. Użycie Kryształu zużywa go i przywraca istocie używającej 1d4+2 Energii. Użycie kryształu zajmuje 0,5 tury i może być wykonane przez każdą istotę ze Sztuką Magiczną na poziomie 1 lub wyższym. Przerwanie wytwarzania w trakcie powoduje utratę Magicznego Pyłu.\nCzas rzucania: 5 minut\nSzansa: pewne\nKoszt: wstrzymuje regenerację Energii.",
      isPassive: false,
      puCost: 2,
    },
    "school:magia_uniwersalna:wyczarowanie_jedzenia": {
      name: "Wyczarowanie Jedzenia",
      description:
        "Skupiasz otaczającą cię magię, by wytworzyć 1/15 INT jednodniowych porcji prowiantu. Może przyjąć dowolną formę wysnutą przez wyobraźnię Maga. Najczęściej nie jest to wykwintne danie, jednak jest pożywne. By ocenić jakość wytworzonego prowiantu, możesz wykonać test UM+10 i ocenić stopnie sukcesu bądź porażki.\n\nTyp: natychmiastowe\nCzas rzucania: 10 minut\nKoszt: wstrzymuje bazową regenerację energii na czas rzucania zdolności, 1 punkt przygotowania\nZasięg: zwarcie\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:magia_uniwersalna:wyczarowanie_napoju": {
      name: "Wyczarowanie Napoju",
      description:
        "Skupiasz otaczającą cię magię na pustym naczyniu (do 10 litrów), by wypełniło się czystą wodą pitną.\n\nTyp: natychmiastowe\nCzas rzucania: 10 minut\nKoszt: wstrzymuje bazową regenerację energii na czas rzucania zdolności\nZasięg: 5 j.\nSzansa: pewne\nAwanse (5): Możesz stworzyć bardziej wytworne napoje jak np. leżakowane wino czy orzeźwiający sok.\nWypicie wytwornego napoju zapewnia +5 do szans na umiejętności podstawowe na kolejne 20 minut.",
      isPassive: false,
      puCost: 1,
    },
    "school:mistrzostwo_cieni:cienista_dlon": {
      name: "Cienista dłoń",
      description:
        "Możesz użyć magii Cieni, by otworzyć niewielki portal magiczny do wybranej zacienionej lokacji w promieniu do 10 j. Łotr nie musi widzieć tej lokacji, jednak musi być świadomy jej pozycji w przestrzeni. Przykładami takich lokacji są cień pod murem, ale też m.in. wnętrze cudzej torby czy kieszeni. Przez portal wejściowy przełożyć można tylko dłoń, na maksymalną odległość 20 cm. Po przejściu przez portal, przybiera ona formę niewidzialnej energii magicznej – nie może bezpośrednio uszkodzić lub zranić celu za portalem. Podniesione za portalem przedmioty będą dla obserwatora widoczne jako lewitujące i mogą być przesuwane powoli. Portal może pozostać otwarty maksymalnie przez 30 sekund. W tym czasie Łotr nie może się ruszać, ani wykonywać innych czynności, bez wcześniejszego wyciągnięcia ręki z portalu. Zdolności tej można użyć nie częściej niż raz na godzinę.",
      isPassive: true,
      puCost: 0,
    },
    "school:mistrzostwo_cieni:cieniste_rozprucie": {
      name: "Cieniste Rozprucie",
      description:
        "Wykonujesz potężne cięcie, przepełnione energią cieni. Wyzwolona energia po skutecznym ataku daje ci Osłonę, jeśli przeciwnik straci przytomność, albo zadaje Ci obrażenia prawdziwe, jeśli tak się nie stanie.\n\nTyp: uderzenie, osłona, prawdziwe\nObrażenia (uderzenie): 2d10+1/10 SPT\nOsłona/obrażenia prawdziwe: 1d8 +1/20 SPT\nCzas rzucania: darmowe\nKoszt: 4 Energii, 4 ładunki Zabójczej Kombinacji\nSzansa: WS+MBB+5",
      isPassive: false,
      puCost: 0,
    },
    "school:mistrzostwo_cieni:cios_w_plecy": {
      name: "Cios w plecy",
      description:
        "Pierwszy atak podstawowy po wyjściu z Ukrycia, zadaje dodatkowo 1+1/20 WS obrażeń. Efektu można użyć przez maksymalnie 2 tury od wyjścia z Ukrycia.",
      isPassive: true,
      puCost: 1,
    },
    "school:mistrzostwo_cieni:gwiazdy_cieni": {
      name: "Gwiazdy Cieni",
      description:
        "Rzucasz we wroga trzema shurikenami. Możesz się przemieszczać w czasie rzucania o 2+1/10 AGY j. (generuje Ataki Okazji).\n\nTyp: pocisk, grad (3), translokacja\nObrażenia: 1d6+1/20 PER [Cień]\nKoszt: 1 Energii\nZasięg: 6+1/20 PER\nCzas rzucania: 1 tura\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:mistrzostwo_cieni:kolekcjoner_kosci": {
      name: "Kolekcjoner Kości",
      description:
        "Mistrz Cieni kolekcjonuje kości swoich wrogów. Czerpie on siłę z pozostałości duszy ofiary. Otrzymuje on 1/10 najwyższej statystyki zmarłej ofiary. Może czerpać siłę jednocześnie z maksymalnie 5 kości. Do oceny statystyki potrzebny jest Mistycyzm (2). Łotr musiał brać udział w zabójstwie.",
      isPassive: true,
      puCost: 3,
    },
    "school:mistrzostwo_cieni:kombinacja": {
      name: "Kombinacja",
      description:
        "Co trzecia użyta przez Ciebie zdolność z kosztem Energii (w ciągu maksymalnie minuty), ma ten koszt obniżony o 3 punkty.",
      isPassive: true,
      puCost: 2,
    },
    "school:mistrzostwo_cieni:kradziez_cienia": {
      name: "Kradzież Cienia",
      description:
        "Znikasz z obecnego miejsca i chowasz się w cieniu swojego przeciwnika, odsłaniając jego słabe punkty, powodując zmniejszenie jego pancerza o 50%, szanse na trafienie go zwiększają się o 10, a szansa na trafienie krytyczne wobec niego zwiększona jest o 5 do początku twojej następnej tury. Można użyć tylko z ukrycia. W czasie trwania efektu nie możesz wykonywać akcji, ale nie możesz być również celem akcji ofensywnych (dalej możesz otrzymać obrażenia obszarowe) i nieprzerwanie znajdujesz się w Ukryciu. Na początku twojej następnej tury, wyskakujesz z cienia pojawiając się na wybranym polu obok celu, wyprowadzając pewny atak podstawowy, który zada pewne obrażenia krytyczne.\n\nTyp: translokacja, uderzenie, klątwa (1)\nCzas rzucania: 1 tura\nObrażenia: obrażenia ataku podstawowego (150%)\nKoszt: 2 Energii, 4 ładunki Zabójczej Kombinacji\nZasięg: 8+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 0,
    },
    "school:mistrzostwo_cieni:mistrzostwo_cieni_oczy_ciemnosci": {
      name: "Oczy Ciemności",
      description:
        "Pozwala na dostosowanie oczu postaci do widzenia w absolutnej ciemności. Przez kolejne 10 minut, możesz widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.\n\nTyp: wzmocnienie\nKoszt: 1 Energii, wstrzymuje bazową regenerację Energii\nCzas rzucania: 0,5 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 0,
    },
    "school:mistrzostwo_cieni:mroczne_serce": {
      name: "Mroczne Serce",
      description:
        "Zwiększa szansę na sukces akcji „Ukrycie” o 5. Kiedy postać rozpoczyna turę w Ukryciu, regeneruje 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
    },
    "school:mistrzostwo_cieni:ostrze_nocy": {
      name: "Ostrze Nocy",
      description:
        "Wzmacnia kolejny atak podstawowy mocą Cienia. Przebije on część punktów pancerza celu i nałoży na cel klątwę, która pochłonie 4+1/10 SPT leczenia, które cel ma przyjąć. Klątwa utrzymuje się do początku kolejnej tury łotra lub do momentu, kiedy pochłonie odpowiednią wartość leczenia. Nie można wzmocnić jednego ataku tą zdolnością oraz „Złowieszczym Ciosem”.\n\nTyp: wzmocnienie ataku\nWartość Przebicia: 50% pancerza celu\nCzas rzucania: darmowe\nKoszt: 3 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 0,
    },
    "school:mistrzostwo_cieni:przejscie_przez_cienie": {
      name: "Przejście przez Cienie",
      description:
        "Przemieszczasz się wśród Cieni. Możesz przenikać przez istoty na swojej drodze. Otrzymują one prawdziwe obrażenia niemożliwe do uniknięcia. Opuszczenie strefy kontroli wroga nie generuje ataków okazji.\n\nTyp: translokacja, prawdziwe\nObrażenia: 1d6+1/20 PER [Cień]\nZasięg: 3+1/20 SPT\nKoszt: 3 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:mistrzostwo_cieni:smierc_z_wysoka": {
      name: "Śmierć z wysoka",
      description:
        'Wykonujesz zwinny manewr zadając natychmiastowe obrażenia w rozbłysku, następnie wyskakujesz i rzucasz się na cel w zasięgu, wykonując w niego atak podstawowy, z szansą na trafienie krytyczne zwiększoną o 10. Każdy cel trafiony przez rozbłysk liczy się jako 1 atak na poczet zdolności pasywnych "Skrytobójca" i "Szybki Atak". Wyskok nie generuje Ataków Okazji.\n\nTyp: uderzenie, translokacja, rozbłysk, natychmiastowe\nObrażenia (rozbłysk): 1d6+1/20 AGY\nObrażenia (doskok): obrażenia broni\nCzas rzucania: 0,5 tury\nKoszt: 4 ładunki Zabójczej Kombinacji, 2 Kondycji\nZasięg: 2+1/10 AGY\nSzansa: WS+MBB+10 (rozbłysk), szansa na atak podstawowy (doskok)',
      isPassive: false,
      puCost: 0,
    },
    "school:mistrzostwo_cieni:szybki_i_ciemny": {
      name: "Szybki i Ciemny",
      description:
        "Zwiększa Szybkość Łotra o 3. Zwiększa zasięg ruchów podczas przebywania w Ukryciu o +1/+1/+2.",
      isPassive: true,
      puCost: 2,
    },
    "school:mistrzostwo_cieni:taniec_cieni": {
      name: "Taniec Cieni",
      description:
        "Otaczasz się cieniami, które rozmywają twój obraz. Zyskujesz 15% szansy na blok nadchodzących obrażeń, a wszystkie twoje akcje ofensywne są o 15 trudniejsze do uniknięcia. Ciosy wzmocnione „Ostrzem Nocy” zadają w tym okresie +1/10 SPT obrażeń. Można użyć raz na godzinę.\n\nTyp: wzmocnienie\nBlok: +15%\nCzas działania: 3 tury\nKoszt: 3 Energii, 1 Punkt Przygotowania\nCzas rzucania: darmowe\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:mistrzostwo_cieni:wachlarz_ostrzy": {
      name: "Wachlarz Ostrzy",
      description:
        "Ciskasz ostrzami zrodzonymi z Cieni w obszar 1x3 j., z centrum na polu przyległym do łotra, zadając obrażenia wszystkim obecnym tam celom. Zadanie obrażeń co najmniej dwóm wrogom refunduje koszt Energii tej zdolności.\n\nTyp: pocisk\nObrażenia: 1d8+1/10 PER [Cień]\nZasięg: 3 j.\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:mistrzostwo_cieni:wachlarz_zatrutych_ostrzy": {
      name: "Wachlarz Zatrutych Ostrzy",
      description:
        "Użycie „Wachlarza Ostrzy” obejmuje cele wybranym efektem z „Trucizn na bronie”.",
      isPassive: true,
      puCost: 0,
    },
    "school:mistrzostwo_cieni:zabojcza_kombinacja": {
      name: "Zabójcza Kombinacja",
      description:
        "Na koniec każdej tury, w której udało Ci się użyć zdolności aktywnej oraz zadać obrażenia, otrzymujesz ładunek „Zabójczej Kombinacji”, maksymalnie do 4. Możesz użyć 2 ładunki, by zmniejszyć koszt następnej zdolności o 4 Energii. Dodatkowo, przy odblokowaniu Kręgu III, otrzymujesz dostęp do potężnych zdolności zużywających 4 ładunki „Zabójczej Kombinacji”.",
      isPassive: true,
      puCost: 2,
    },
    "school:mistrzostwo_cieni:zabojczy_wir": {
      name: "Zabójczy Wir",
      description:
        "Wykonujesz obrót, wykonując wściekłe, szybkie ataki wszystkimi brońmi jakie trzymasz w rękach. Każdą bronią jaką trzymasz, możesz wykonać 4+1/10 PER ataków lub strzałów podstawowych w cele w zasięgu danej broni. Każda broń nie może wyprowadzić więcej niż 1 atak/strzał w 1 cel.\n\nTyp: uderzenie, strzał\nObrażenia: równe obrażeniom używanych broni\nCzas rzucania: 1 tura\nKoszt: 4 ładunki Zabójczej Kombinacji\nZasięg: rozbłysk (broń do walki wręcz), zasięg broni (broń do walki zasięgowej)\nSzansa: pewne",
      isPassive: false,
      puCost: 0,
    },
    "school:mistrzostwo_cieni:zlowieszczy_cios": {
      name: "Złowieszczy cios",
      description:
        "Wzmacnia kolejny atak podstawowy mocą Cienia. Przebije on część punktów pancerza celu.\n\nTyp: wzmocnienie ataku\nWartość Przebicia: 50% pancerza celu\nCzas rzucania: darmowe\nKoszt: 2 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:mistrzostwo_cieni:znak_zniwiarza": {
      name: "Znak Żniwiarza",
      description:
        "Oznaczasz cel upiornym piętnem Mrocznej Energii. Obrażenia od kolejnego ataku podstawowego lub strzału podstawowego Łotra są zwiększone do 150% (całość liczy się jako obrażenia od Cienia). Można użyć z ukrycia. Nie inicjalizuje walki. Znak utrzymuje się na celu przez 2 tury (licząc od kolejnej tury Łotra, do końca ostatniej tury).\n\nTyp: natychmiastowa, klątwa\nEnergia: 3 Energii\nCzas rzucania: 0,5 tury\nZasięg: 5+1/20 PER\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:mistrzostwo_cieni:znikniecie": {
      name: "Zniknięcie",
      description:
        "Znikasz wśród Cieni. Wchodzisz w Ukrycie magiczne. Ukrycie magiczne może trwać maksymalnie 30 minut. Musisz znajdować się przynajmniej 2 j. od wroga.\n\nTyp: wzmocnienie\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: Ukrycie + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:ochrona:blogoslawienstwo_wolnosci": {
      name: "Błogosławieństwo Wolności",
      description:
        "Znosisz z wybranego celu (nie siebie) większość efektów kontroli tłumu (ogłuszenie, spowolnienie, strach, wyciszenie, spętanie). Dodatkowo cel ten otrzymuje odporność na te efekty do końca kolejnej tury Paladyna. Jeśli zdjęto z powodzeniem choć jeden negatywny efekt, cel otrzymuje również +10 bonusu szansy na reakcje na ów okres, jak również zostaje uzdrowiony o 1d4+1/20 CHA punktów Życia.\n\nTyp: wzmocnienie\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:ochrona:charyzmatyczna_osobowosc": {
      name: "Charyzmatyczna Osobowość",
      description:
        "Jeśli nie zdasz testu na „Blefowanie”, możesz przerzucić rzut bez używania Punktu Przeznaczenia. Efekt może wystąpić nie częściej niż raz na godzinę.",
      isPassive: true,
      puCost: 0,
    },
    "school:ochrona:dar_krolow": {
      name: "Dar Królów",
      description:
        "Na początku walki wybierasz jednego ze swoich sprzymierzeńców (nie siebie). Zapewniasz mu bonus +5 do wszystkich cech. Utrata przytomności przez Paladyna przerywa efekt. Po odzyskaniu przytomności, Paladyn może (jako akcję darmową) ponownie wybrać cel tej zdolności.",
      isPassive: true,
      puCost: 2,
    },
    "school:ochrona:doskok": {
      name: "Doskok",
      description:
        "Możesz wykonać akcję „Szarża” do sprzymierzeńca. Zamiast atakować go, dajesz mu dodatkową akcję reakcji do początku jego kolejnej tury. Akcja ma 91% szansy na sukces. Istnieje 50% szansy na refundację 0,5 tury.",
      isPassive: true,
      puCost: 1,
    },
    "school:ochrona:konsekracja": {
      name: "Konsekracja",
      description:
        "Zadajesz prawdziwe obrażenia wszystkim wrogom na obszarze.\n\nTyp: natychmiastowe, obszarowe (4), efekt powtórny (2), prawdziwe\nObrażenia: 1d4+1/20 SPT [Moc Święta]\nCzas rzucania: 1 tura\nZasięg: 4+1/20 PER\nKoszt: 5 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ochrona:mlot_prawosci": {
      name: "Młot Prawości",
      description:
        "Wyprowadzasz we wroga uderzenie swoją bronią wzmocnioną Światłem. Zadaje celowi obrażenia. Jeśli cel otrzymał w przeciągu 2 ostatnich tur Paladyna obrażenia od Konsekracji, uderzenie to wyzwala dodatkową falę, która zadaje obrażenia prawdziwe [natychmiastowe] wszystkim celom w stożku (obejmującym cel uderzenia) i sprawia, że muszą zdać test na „Koncentrację” albo zostaną wyciszeni. Dla określenia typu wykonywanej akcji jest to „uderzenie”. Można użyć nie częściej niż raz na 3 tury.\n\nTyp: uderzenie, natychmiastowe, stożek, prawdziwe, wyciszenie (1)\nObrażenia (uderzenie): 1d8+1/15 CHA [fizyczne]\nObrażenia (stożek): 1d6+1/20 SPT [prawdziwe] [Moc Święta]\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nSzansa: WS + MBB",
      isPassive: false,
      puCost: 2,
    },
    "school:ochrona:modlitwa_obroncy": {
      name: "Modlitwa Obrońcy",
      description:
        "Nakłada na ciebie efekt „Wiernego Obrońcy”. Kiedy następnym razem otrzymasz obrażenia, efekt ten zniknie i uleczy Cię. Zdolność można użyć tylko na sobie. Efekt nie kumuluje się. Można użyć raz na turę.\n\nTyp: natychmiastowe\nWartość leczenia: 1d6+1/15 STA\nCzas rzucania: darmowe\nKoszt: 5 Energii\nSzansa: UM+15",
      isPassive: false,
      puCost: 2,
    },
    "school:ochrona:niezachwiana_wiara": {
      name: "Niezachwiana Wiara",
      description:
        "Umacniasz swój pancerz przy pomocy Świętego Światła. Twój pancerz rośnie na okres 2+1/15 SPT tur.\n\nTyp: wzmocnienie\nWartość pancerza: 1/20 CHA\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:ochrona:niezachwiany_obronca": {
      name: "Niezachwiany obrońca",
      description:
        "Jeżeli nie wykonałeś w turze żadnej akcji typu „ruch”, „szarża”, „bieg” lub zdolności typu „translokacja”, otrzymujesz ładunek „Niezachwianego obrońcy”. Kiedy zbierzesz 3 ładunki możesz je zużyć, by sprawić, że do początku kolejnej tury ty i sojusznicy przebywający w promieniu do 1,5 j. wokół Ciebie otrzymali +2 Pancerza. Jeśli sojusznik przestanie być z tobą w zwarciu, traci ten efekt.",
      isPassive: true,
      puCost: 1,
    },
    "school:ochrona:niezlamany_duch": {
      name: "Niezłamany Duch",
      description:
        "Święty wojownik całkowicie powierza swój los Światłości. Nie boi się już niczego. Automatycznie zdaje wszystkie testy na Strach. Dodatkowo kiedy twoje Życie ma spaść do 0 lub poniżej, przytomność tracisz dopiero na koniec twojej następnej tury (o ile nie zostałeś uzdrowiony). Efekt może się aktywować raz na godzinę.",
      isPassive: true,
      puCost: 2,
    },
    "school:ochrona:obronca_ucisnionych": {
      name: "Obrońca Uciśnionych",
      description:
        "Paladyn otacza się blaskiem sprawiedliwości i męczeństwa. Wszyscy wrogowie zostają sprowokowani na 3 tury (z karą do testu o wartości -10) lub do momentu opuszczenia przez którąś ze stron zwarcia. Można podjąć próbę użycia zdolności maksymalnie 1 raz na turę.\n\nTyp: natychmiastowe, rozbłysk, prowokacja (3)\nCzas rzucania: darmowe\nKoszt: 3 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:ochrona:ochrona_podstawy_obrony": {
      name: "Podstawy obrony",
      description: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      isPassive: true,
      puCost: 1,
    },
    "school:ochrona:ochrona_przed_falszywymi_bogami": {
      name: "Ochrona przed fałszywymi bogami",
      description:
        "Pasywna: Podnosi Odporność na Magię celu „Daru Królów” o 1.\nAktywna: Daje Paladynowi oraz wszystkim wybranym celom na obszarze, znaczącą odporność na wrogie zaklęcia. Wartość Odporności na Magię zostaje zwiększona o 10+1/2 CHA do końca następnej tury Paladyna. Można użyć raz na godzinę.\n\nTyp: natychmiastowe, obszarowe (4)\nCzas rzucania: 0,5 tury\nKoszt: 5 Energii\nZasięg: 4+1/10 CHA\nSzansa: UM - 5",
      isPassive: false,
      puCost: 3,
    },
    "school:ochrona:przelamanie_ochrony": {
      name: "Przełamanie Ochrony",
      description:
        "Wzmacniasz swój kolejny atak podstawowy. Będzie on o 10+1/5 SPT trudniejszy do zablokowania (blok, unik, parada i inne akcje reakcji). Porażka w rzucie na sukces zabiera cały koszt Energii.\n\nTyp: wzmocnienie ataku\nCzas rzucania: darmowa\nKoszt: 2 Energii\nSzansa: UM + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:ochrona:swiatlo_mnie_broni": {
      name: "Światło Mnie Broni!",
      description: "Zapewnia +1 odporności na magię.",
      isPassive: true,
      puCost: 1,
    },
    "school:ochrona:swiety_cel_tyra": {
      name: "Święty Cel Tyra",
      description:
        "Wybierasz sprzymierzony cel, w którego dobro wierzysz. Ilekroć otrzyma on obrażenia, zyskujesz 1 ładunek „Obrońcy Niewinnych”. Ilekroć cel zdolności zada obrażenia, tracisz wszystkie ładunki „Obrońcy Niewinnych”.\n\nTyp: natychmiastowe, wzmocnienie\nCzas rzucania: 0,5 tury\nCzas działania: 1/5 CHA tur\nKoszt: 4 Energii\nZasięg: 10+1/10 CHA\nSzansa: pewne\nObrońca Niewinnych - każdy ładunek zwiększa obrażenia kolejnego ataku podstawowego Paladyna o +1, szansę na trafienie ataku o +5, jak również szansę na trafienie krytyczne owego ataku o +2%. Wyprowadzenie z sukcesem ataku podstawowego (wykonano rzut na obrażenia) pochłania wszystkie ładunki zdolności.",
      isPassive: false,
      puCost: 1,
    },
    "school:ochrona:tarcza_swiatlosci": {
      name: "Tarcza Światłości",
      description:
        "Rzucasz swoją tarczą w wybranego wroga. Tarcza wiedziona mocą Światłości powraca po chwili do twojej ręki.\n\nTyp: pocisk\nObrażenia: 1d8+1/20 SPT [Moc Święta]\nCzas rzucania: 1 tura\nZasięg: 5+1/20 SPT\nKoszt: 2 Energii (wymaga posiadania tarczy na wyposażeniu)\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ochrona:ulepszona_tarcza_swiatlosci": {
      name: "Ulepszona Tarcza Światłości",
      description:
        "Zwiększa obrażenia „Tarczy Światłości” o +1/20 CHA. „Tarcza Światłości” może odbić się w dodatkowy cel za każde 2 nadliczbowe stopnie sukcesu. Może się odbić się maksymalnie do dwóch dodatkowych celów. Tarcza nie może wielokrotnie uderzyć w ten sam cel. Awanse (4): raz na 8 tur możesz użyć „Tarczy Światłości” jako akcji darmowej. Każda wykonana z sukcesem w obszarze „Uświęconego Gruntu” reakcja „Parada”, „Wytrzymałość” lub „Blok” skraca ten czas o 1 turę.",
      isPassive: true,
      puCost: 1,
    },
    "school:ochrona:ustapienie_przed_prawda": {
      name: "Ustąpienie przed Prawdą",
      description:
        "Akcja „Szarży” zakończona sukcesem, powoduje odepchnięcie wroga do tyłu o 1d3 j. (cel musi być duży albo mniejszy).",
      isPassive: true,
      puCost: 1,
    },
    "school:ochrona:uswiecony_grunt": {
      name: "Uświęcony Grunt",
      description:
        "Zdolność „Konsekracja” tworzy na swoim obszarze strefę uświęconego gruntu, która utrzymuje się przez 2 kolejne tury Paladyna. Strefa stanowi trudny teren dla Demonów, Nieumarłych i istot Pustki. Kiedy Paladyn znajduje się w tej strefie, otrzymuje +1 Odporności na Magię i +3% szansy na „blok” (jeśli korzysta z tarczy). Awanse (3): kiedy postać znajduje się na obszarze „Uświęconego Gruntu”, wykonany z sukcesem „blok” skraca czas następnego użycia (w tej lub następnej turze) „Niezachwianej Wiary”, „Ciosu Krzyżowca” lub „Świętego Światła” o 0,5 tury (efekt ten może aktywować się nie częściej niż raz na turę). Awanse (5): dla Demonów, Nieumarłych i istot Pustki strefa stanowi wyjątkowo trudny teren; zwiększa też obszar zdolności Konsekracja do obszarowe (5). Awanse (7): pozostawiona na obszarze „Uświęconego Gruntu” święta energia wywołuje świetliste wyładowania. Na początku każdej tury, którą Paladyn rozpoczyna na obszarze „Uświęconego Gruntu”, może on wytworzyć 2 impulsy energii, które zadadzą 2 wybranym celom w obszarze 1d4+1 obrażeń prawdziwych [Moc Święta] – jeśli celem jest sojusznik (nie Nieumarły, nie Demon, nie Istota Pustki) może zostać zamiast tego uzdrowiona o tożsamą wartość.",
      isPassive: true,
      puCost: 1,
    },
    "school:ochrona:wieksza_modlitwa_obroncy": {
      name: "Większa Modlitwa Obrońcy",
      description:
        "Niezachwiana wola Paladyna czyni z niego doskonałego obrońcę i wzór wytrwałości, nawet w obliczu ran. Zmniejsza koszt „Modlitwy Obrońcy” do 4 punktów Energii. Awanse (4): Zwiększa wartość uzdrowienia z „Modlitwy Obrońcy” do 1d8+1/15 STA. Awanse (8): Zwiększa wartość uzdrowienia z „Modlitwy Obrońcy” do 1d10+1/15 STA.",
      isPassive: true,
      puCost: 2,
    },
    "school:ochrona:wiekszy_dar_krolow": {
      name: "Większy Dar Królów",
      description:
        "Kiedy wybierasz cel „Daru Królów”, możesz wybrać jeden z efektów poniżej:  Dar Ocalenia: jeśli wartość punktów Życia celu ma spaść poniżej 0, aktywuje się osłona o wartości 4d4+4 Życia, która przyjmie obrażenia w pierwszej kolejności. Osłona utrzymuje się do początku tury celu. Efekt może aktywować się nie częściej niż raz na 10 tur.  Dar Mądrości: kiedy Paladyn otrzymuje z rąk wroga obrażenia, cel „Daru Królów” regeneruje 1 punkt Energii (maksymalnie 1 punkt Energii na turę).  Dar Mocy: cel zadaje obrażenia zwiększone o +1 względem Nieumarłych, Demonom i Istotom Pustki.",
      isPassive: true,
      puCost: 2,
    },
    "school:odnowienie:cierniste_pociski": {
      name: "Cierniste Pociski",
      description:
        'Wypuszczasz we wroga pociski stworzone z żywych roślin. Pozostawia na wrogu 2 „Nasionka".\n\nTyp: pocisk\nObrażenia: 1d10+1/10 SPT [Natura]\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nZasięg: 10\nSzansa: UM + 5',
      isPassive: false,
      puCost: 1,
    },
    "school:odnowienie:dar_dzikich_ostepow": {
      name: "Dar Dzikich Ostępów",
      description:
        "Wzmacniasz wybranego sojusznika, zapewniając mu osłonę oraz zwiększając zadawane przez niego obrażenia od ataków podstawowych na okres 2 tur.\n\nTyp: natychmiastowe, wzmocnienie\nCzas rzucania: 0,5 tury\nWartość osłony: 1d6+1/10 SPT\nZwiększenie obrażeń: 1+1/20 STA\nKoszt: 4 Energii\nZasięg: 10\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:odnowienie:dar_natury": {
      name: "Dar Natury",
      description:
        "Natura udziela celowi swoją oczyszczającą moc. Zdejmujesz z celu jeden (wybrany) negatywny efekt magiczny, klątwę, obrażenia w czasie lub chorobę.\n\nTyp: dotyk, oczyszczenie\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:odnowienie:gwaltowny_wzrost": {
      name: "Gwałtowny wzrost",
      description:
        "Pobudzasz tkanki celu do szybszej regeneracji. Przywracasz sojusznikowi punkty Życia. Użyte na roślinach powoduje jej szybsze dojrzewanie. Im większa roślina, tym więcej użyć potrzeba do osiągnięcia widocznych efektów. Użyte na starszych roślinach przywraca im część sił witalnych.\n\nTyp: natychmiastowe\nLeczenie: 1d8-1+1/10 SPT\nCzas rzucania: 1 tura\nKoszt: 4 Energii\nZasięg: 10\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:odnowienie:krag_zycia": {
      name: "Krąg Życia",
      description:
        "Tworzysz krąg z połyskującej, życiodajnej energii, uzdrawiając zarówno sojuszników jak i wrogów, o ile są istotami żywymi. Pierścień pozostaje w miejscu na kolejnej dwie tury Druida. Jeśli jednostka objęta jest zdolnością w momencie rzucania lub po przekroczeniu pola pierścienia w późniejszych turach, dane pole znika, przywracając punkty życia istocie (nie Nieumarły, nie Konstrukt). Dana jednostka może zniszczyć wiele pól w jednej turze, jednak odzyskanie życia może wystąpić maksymalnie (1+1/10 Poziomu celu) razy na turę. Nieumarli nie odzyskują życia, lecz zużywają pole. Konstrukty nie oddziałują z Kręgiem Życia.\n\nTyp: natychmiastowe, pierścień (5)\nWartość leczenia: 1d6+1/20 SPT\nKoszt: 5 Energii\nZasięg: 10+1/20 PER\nCzas rzucania: 1 tura\nCzas działania: 2 tury\nSzansa: UM - 5",
      isPassive: false,
      puCost: 2,
    },
    "school:odnowienie:nasionka": {
      name: "Nasionka",
      description:
        'Druid rozkłada ręce i wypuszcza dookoła nasiona przepełnione mocą natury. Może rozdzielić je na cele w zasięgu – zarówno sojuszników, jak i wrogów (można użyć na sobie). Na raz, nie możesz nałożyć na 1 cel więcej niż 5 Nasionek. Nasionka mogą zostać „oczyszczone" ze swojego celu. Jeśli na 1 celu znajdują się przynajmniej 3 Nasionka, 3 Nasionka zostają automatycznie zużyte, by wywołać 1 z poniższych efektów (wybiera Druid):\nZrośnięcie Ran – przywraca istocie 1d4+1 Życia.\nWrośnięcie w Ciało – zadaje istocie 1d4+1 obrażeń prawdziwych.\nLotki – zwiększa zasięg ruchów celu do końca jej najbliższej tury o +1/+1/+2.\nZakorzenianie – wywołuje „Spętanie" celu na okres 1 tury.\nWyssanie Zła – wywołuje Oczyszczenie istoty z negatywnych efektów.\n\nTyp: natychmiastowe\nIlość Nasionek do rozdzielenia: 4+1/10 SPT\nCzas rzucania: 1 Tura\nKoszt: 3 Energii\nZasięg: 15\nSzansa: UM',
      isPassive: false,
      puCost: 1,
    },
    "school:odnowienie:nasycenie": {
      name: "Nasycenie",
      description:
        "Na koniec tury odzyskujesz 1 punkt Energii za każde 4 punkty Energii zużyte w tej turze.",
      isPassive: true,
      puCost: 2,
    },
    "school:odnowienie:odnowienie_zycia": {
      name: "Odnowienie Życia",
      description:
        "Przelewasz moc natury skupiając się na siłach życiowych, które opuściły żywe stworzenia. Zdolność ma 2 zastosowania:\nPrzywrócenie – istota, która zmarła nie wcześniej niż 1 godzinę temu, ma możliwość powrotu do Życia (jeśli jej dusza jest do tego chętna) – musisz znajdować się przy ciele zmarłego. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Aby wykonać przywrócenie, Druid powinien użyć 1 Kryształu Magicznego jako katalizatora.\nPrzebudzenie natury – energia natury przywraca do życia okoliczne rośliny i zwierzęta. W zasięgu 10 j./metrów od użytkownika, wszystkie zwierzęta i rośliny których resztki organiczne się tam znajdują, wracają do życia w pełni sił. Jeśli w okolicy nie było roślin i zwierząt, miejsce porasta bujną roślinnością. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.\n\nTyp: natychmiastowe, dotyk\nCzas rzucania: 10 minut / 3 tury\nKoszt: 8 Energii\nSzansa: pewne / 3x rzut na UM",
      isPassive: false,
      puCost: 2,
    },
    "school:odnowienie:omen_przejrzystosci": {
      name: "Omen Przejrzystości",
      description:
        "Zdejmujesz z wszystkich sojuszników wokół ciebie w zasięgu 3j. jeden (wybrany) negatywny efekt magiczny, klątwę, obrażenia w czasie lub chorobę.\n\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nKoszt: 2 Energii + 1 Punkt Przygotowania\nZasięg: 3\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:odnowienie:opieka_lasu": {
      name: "Opieka Lasu",
      description:
        "Akcja reakcji przeciwko potężnym zaklęciom wroga. Daje wszystkim sprzymierzeńcom w zasięgu dodatkowe punkty pancerza, które zredukują obrażenia od zaklęcia, przeciwko któremu użyta jest ta reakcja.\n\nTyp: reakcja\nWartość Pancerza: 2+1/20 SPT\nKoszt: 4 Energii\nZasięg: 10+1/20 SPT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:odnowienie:oplatujace_korzenie": {
      name: "Oplątujące korzenie",
      description:
        "Z ziemi powstają korzenie, które chwytają cel.\n\nTyp: natychmiastowe, spętanie\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nZasięg: 10\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:odnowienie:orzezwiajaca_moc_natury": {
      name: "Orzeźwiająca Moc Natury",
      description:
        'Wzmacnia kolejną użytą zdolność „Orzeźwienie". Obejmie ona swój cel jednym z poniższych efektów (w przypadku objęcia zdolnością więcej niż jednej postaci, dla wszystkich wybierany jest ten sam efekt). Efekty utrzymują się na celu do 2 tur.\nŻyciodajne Orzeźwienie – następna zdolność lecząca (rzucona przez Druida) przywróci celowi 150% punktów Życia.\nChłonięcie Orzeźwienia – pierwsza zdolność lecząca, jaką Druid będzie chciał wyprowadzić w cel, będzie miała czas rzucania skrócony o 0,5 tury (jeśli zdolność ma uzdrowić więcej niż jeden cel, ten efekt na nią nie wpłynie).\nOrzeźwiający Pęd – cel będzie mógł wykonać w swojej najbliższej turze 1 darmową akcję „Ruch".\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 4 Energii, 2 Kondycji, 1 Punkt Przygotowania\nSzansa: pewne',
      isPassive: false,
      puCost: 2,
    },
    "school:odnowienie:orzezwienie": {
      name: "Orzeźwienie",
      description:
        "Czerpiesz z zasobów magii otaczającego świata. Przywracasz wybranemu sojusznikowi Energię. Nie można użyć na sobie. Można użyć w jednej turze obok innej zdolności. Można użyć raz na 4 tury.\n\nTyp: natychmiastowe\nCzas rzucania: darmowe\nWartość: 1d4 Energii\nKoszt: 1 Energii\nZasięg: 10\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:odnowienie:sadzonki": {
      name: "Sadzonki",
      description:
        'Przywołujesz 3 Sadzonki na wybranych polach w zasięgu. Rozpoczynają one jako nieaktywne i na początku każdej tury Druida mają szansę obudzić się. Kiedy Sadzonki obudzą się na początku tury Druida, mogą wykonywać swoje akcje od razu po tym, jak Druid wykona swoje. (Po użyciu tej zdolności, możesz za kolejne 0,5 tury ponowić rzucanie „Sadzonek" mimo, że są to akcje tego samego typu.)\n\nTyp: natychmiastowe, przywołanie\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nZasięg: 10+1/20 SPT\nSzansa: UM + 10',
      isPassive: false,
      puCost: 1,
    },
    "school:odnowienie:strefa_korzeni": {
      name: "Strefa Korzeni",
      description:
        "Wszystkie cele na obszarze zostają spętane przez korzenie.\n\nTyp: natychmiastowe, obszarowe (3), spętanie\nCzas rzucania: 1 tura\nZasięg: 10\nKoszt: 4 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:odnowienie:strefa_orzezwienia": {
      name: "Strefa Orzeźwienia",
      description:
        "Orzeźwienie działa na wszystkich sprzymierzeńców sąsiadujących z wybranym celem.",
      isPassive: true,
      puCost: 2,
    },
    "school:odnowienie:ukojenie": {
      name: "Ukojenie",
      description:
        "Wszyscy sojusznicy wokół Druida zostają uzdrowieni.\n\nTyp: natychmiastowe, rozbłysk\nLeczenie: 1d8+1/10 SPT\nKoszt: 6 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM - 5",
      isPassive: false,
      puCost: 2,
    },
    "school:odnowienie:uzdrawiajacy_dotyk": {
      name: "Uzdrawiający Dotyk",
      description:
        "Używasz mocy życia, by przywrócić sojusznikowi punkty Życia przy kontakcie. Użyte na Nieumarłym, zamiast tego zada obrażenia.\n\nTyp: dotyk\nLeczenie: 1d6+1/20 SPT\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:odnowienie:zielone_usta": {
      name: "Zielone Usta",
      description:
        "Bliski kontakt z roślinami pozwala Ci na ich zrozumienie. Możesz wykonać przez minutę rytuał, który po ukończeniu pozwoli Ci na wyczucie emocji pobliskich roślin. Napełni je też energią magiczną, dzięki czemu będą w stanie się z tobą komunikować. Rośliny będą w stanie udzielić Ci informacji dotyczących wydarzeń w okolicy swojego wzrostu, lecz będą odpowiadać tylko na zadane konkretne pytania.\nEfektu rytuały traci moc po 10 minutach. Rytuał można przeprowadzić raz na godzinę",
      isPassive: false,
      puCost: 0,
    },
    "school:odnowienie:znak_natury": {
      name: "Znak natury",
      description:
        "Na początku walki wybierasz cel (nie siebie). Na koniec swojej tury, regeneruje on 1/20 SPT Życia.",
      isPassive: true,
      puCost: 3,
    },
    "school:odnowienie:zywe_korzenie": {
      name: "Żywe korzenie",
      description:
        "Przywołujesz korzenie, które zadają obrażenia prawdziwe i spowalniają wroga.\n\nTyp: pocisk, prawdziwe, spowolnienie (2,2)\nObrażenia: 1d6+1/20 SPT [Natura]\nCzas rzucania: 1 tura\nKoszt: 4 Energii\nZasięg: 10\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:ogien:dar_sulfurona": {
      name: "Dar Sulfurona",
      description:
        "Otrzymujesz Dar Ragnarosa. Ilekroć jedna z twoich zdolności rzucona jest w zakresie trafienia krytycznego, regenerujesz 1d4 Energii, a kolejna zdolność z Księgi Ognia rzucona w tej lub kolejnej turze zada +1 obrażeń.\n\nTyp: stan\nCzas rzucania: 0,5 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:ogien:emisariusz_ognia": {
      name: "Emisariusz Ognia",
      description:
        "Zwiększa szansę na sukces akcji ofensywnych twoich Żywiołaków o 10 oraz ich obrażenia o 1. Zwiększa Życie i Odporność na Magię Żywiołaka Ognia o 3. Jego strzał podstawowy może zadać teraz obrażenia na obszarze (2) (2x2 j.).",
      isPassive: true,
      puCost: 0,
    },
    "school:ogien:furia_krainy_ognia": {
      name: "Furia Krainy Ognia",
      description:
        "Trafienia krytyczne oddziałują na zdolności księgi Ognia. Podnoszą ich obrażenia do 150%.",
      isPassive: true,
      puCost: 3,
    },
    "school:ogien:nie_stoj_w_ogniu": {
      name: "Nie stój w ogniu!",
      description:
        '\\n\\nJeśli zadałeś obrażenia zdolnością "Ogniokół" 3 celom, podnosi to kolejne obrażenia obecnie używanego "Ogniokołu" (wszelkie obrażenia zadawane przez zdolność aż do końca jej podtrzymywania) o 1. Może kumulować się do 3 razy.',
      isPassive: true,
      puCost: 1,
    },
    "school:ogien:nova_magmy": {
      name: "Nova Magmy",
      description:
        "Szaman przyzywa rozżarzone Duchy Lawy. Ziemia wokół niego pęka, uwalniając wrzące gazy i fale roztopionych skał. Opary odpychają wszystkie przylegające do Szamana cele o 1d4+1 jednostek. Odrzucenie nie działa na cele duże lub większe. Lawa z kolei ochlapuje przyległe istoty, zadając im obrażenia. Jeśli istota chce uniknąć tej zdolności, w razie powodzenia musi opuścić obszar rozbłysku. Zdolności można użyć raz na 3 tury.\n\nTyp: pocisk, rozbłysk\nObrażenia: 1d8+1/10 INT [Ogień]\nCzas rzucania: 0,5 tury\nKoszt: 5 Energii\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:ogien:ogien_kontrola_plomieni": {
      name: "Kontrola Płomieni",
      description:
        "Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczający Cię niemagiczny ogień. Możesz używać tej zdolności na poniższe sposoby:\n- Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.\n- Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.\n- Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.\n- Możesz zapalić pochodnię, koksownik lub inny przedmiot z gotowym łatwopalnym paliwem.\n\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 10\nSzansa: pewna",
      isPassive: false,
      puCost: 0,
    },
    "school:ogien:ogien_ognisty_cios": {
      name: "Ognisty Cios",
      description:
        "Otaczasz swoją broń płomieniami. Zwiększają one obrażenia kolejnego ataku podstawowego, a trafiony cel musi wykonać test na Wytrzymałość; jeśli go nie zda, zostanie odrzucony o 1d4 jednostki (odrzucenie działa na istoty rozmiaru: duży lub mniejsze).\n\nTyp: wzmocnienie ataku\nObrażenia dodatkowe: 1d4+1+1/20 INT [Ogień]\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:ogien:ogien_runa_ognia": {
      name: "Runa Ognia",
      description:
        "Tworzysz na ziemi (1 pole) ognistą pułapkę. Kiedy jakikolwiek cel (poza samym Szamanem) wejdzie w to pole, Runa wybuchnie i zada dotkliwe obrażenia celowi i wszystkim jego sąsiadom. Runa utrzymuje się przez 10 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury).\n\nTyp: natychmiastowe, pułapka\nObrażenia: 1d10+1/10 INT [Ogień]\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nZasięg: 8+1/20 PER\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:ogien:ogien_spopielenie": {
      name: "Spopielenie",
      description:
        "Cel wybucha od środka. Otrzymuje obrażenia przebijające. Jeśli na kostce obrażeń (d8) wyrzucone zostanie 8, dorzuć kolejną kostkę d8. Dodatkowe obrażenia mogą wystąpić maksymalnie 2 razy na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.\n\nTyp: natychmiastowe, przebijające\nObrażenia: 1d8+1/20 INT [Ogień]\nCzas rzucania: 0,5 tury\nKoszt: 6 Energii\nZasięg: 3+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ogien:ogniokol": {
      name: "Ogniokół",
      description:
        "Tworzysz pierścień płomieni, który utrzymujesz swoimi zasobami magicznymi. Zadaje obrażenia natychmiastowe wszystkim celom które znajdują się na obszarze zdolności, następnie płomienie mogą pozostać na obszarze, raniąc postacie przechodzące przez nie lub kończące w nich turę. W kolejnych turach efekt może być utrzymywany jako akcja darmowa o standardowym koszcie Energii.\nPodczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.\n\nTyp: natychmiastowe, pierścień (4), Podtrzymywane (3)\nObrażenia: 1d8+1/20 INT [Ogień]\nCzas rzucania: 1 tura (aktywacja); darmowa (podtrzymywanie)\nKoszt: 4 Energii / 4 Energii\nZasięg: 6+1/20 PER\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:ogien:orez_ognistego_jezyka": {
      name: "Oręż Ognistego Języka",
      description:
        'Wzmacnia broń Szamana, sprawiając, że ataki podstawowe zostawiają na celu moc ognia. Kiedy cel otrzyma obrażenia od ataku podstawowego, nałożony zostaje na niego "Znak Ognia". Trafienie zdolnością szamana celu objętego "Znakiem Ognia", sprawia, że otrzymuje on dodatkowe obrażenia prawdziwe i znika z niego efekt "Znaku Ognia". Tylko jeden typ wzmocnienia oręża może być użyty na raz ("Kruszyskalny Oręż", "Oręż Ognistego Języka" albo "Oręż Fal Oceanów").\n\nTyp: wzmocnienie, prawdziwe\nWartość obrażeń: 3+1/15 INT [Ogień]\nCzas rzucania: darmowe\nKoszt: 2 Energii\nCzas działania: 3+1/20 SPT tur\nSzansa: pewne',
      isPassive: false,
      puCost: 1,
    },
    "school:ogien:plomienna_inwokacja": {
      name: "Płomienna Inwokacja",
      description:
        "Przywołanie totemu zmniejsza koszt użycia kolejnej zdolności o 2 Energii.",
      isPassive: true,
      puCost: 1,
    },
    "school:ogien:pocisk_ognia": {
      name: "Pocisk Ognia",
      description:
        "Kula rozżarzonych płomieni bucha z ręki Szamana. Jeśli na kostce obrażeń (d10) wyrzucone zostanie 9 lub 10, dorzuć kolejną kostkę d10. Dodatkowe obrażenia mogą wystąpić maksymalnie 1 raz na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.\n\nTyp: pocisk\nObrażenia: 1d10+1/10 INT [Ogień]\nCzas rzucania: 1 tura\nKoszt: 3 Energii\nZasięg: 10+1/20 PER\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:ogien:pomniejszy_duch_ognia": {
      name: "Pomniejszy Duch Ognia",
      description:
        "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Ognia. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów. Możesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie (zajmuje to 0,5 tury i jest akcją pewną „Inne”). Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Krainy Ognia, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Ragnarosa.\nDuszek może:\n- Komunikować się z Tobą werbalnie i telepatycznie (i wzajemnie), o ile znajdujecie się od siebie w zasięgu do 20 jednostek (metrów).\n- Podpalać! Może nie z zawrotną prędkością, ale może zająć coś ogniem.\n- Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.\n\nTyp: przywołanie, prawdziwe\nCzas rzucania: 10 minut\nCzas przywołania: 3+1/20 SPT tur\nKoszt: brak\nZasięg: 1,5 j.\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ogien:rozerwanie_magmy": {
      name: "Rozerwanie Magmy",
      description:
        "Wystrzeliwujesz we wroga pocisk z kamieni i stopionej skały (próba użycia w środowisku pozbawionym stałej powierzchni zwiększa koszt zdolności o 2). Można użyć raz na 5 tur. Trafienie krytyczne lub sukces zdolności w jego zakresie skracają ten czas o 1 turę.\n\nTyp: pocisk\nObrażenia: 1d12-1+1/15 INT [Ogień]\nCzas rzucania: darmowe\nZasięg: 10+1/20 PER\nKoszt: 5 Energii\nSzansa: UM + 15",
      isPassive: false,
      puCost: 2,
    },
    "school:ogien:totem_ognistego_jezyka": {
      name: "Totem Ognistego Języka",
      description:
        "Przywołujesz Totem, który będzie strzelał w najbliższego wroga. Na raz może być aktywny 1 totem danego typu. Strzał następuje na początku tury Szamana. Totem ma 5 punktów Życia i 1 punkt pancerza.\n\nTyp: przywołanie\nCzas rzucania: 0,5 tura\nKoszt: 4 Energii\nZasięg: 3 j.\nSzansa: UM\nCzas działania totemu: 3 tury\nZasięg totemu: 6+1/20 PER\nObrażenia: 1d6+1/10 INT (Ogień, typ: pocisk)\nSzansa na trafienie: 55%",
      isPassive: false,
      puCost: 1,
    },
    "school:ogien:uderzenie_dzikich_plomieni": {
      name: "Uderzenie Dzikich Płomieni",
      description:
        "Cały obszar staje w morzu płomieni. Jeśli na kostce obrażeń (d10) wyrzucone zostanie 10, dorzuć kolejną kostkę d10. Dodatkowe obrażenia mogą wystąpić maksymalnie 2 razy na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.\n\nTyp: natychmiastowe, obszarowe (7)\nObrażenia: 1d10+1/10 INT [Ogień]\nCzas rzucania: 1 tura\nKoszt: 10 Energii\nZasięg: 5+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:ogien:wiecznie_plonaca_energia": {
      name: "Wiecznie Płonąca Energia",
      description:
        'Trafienie atakiem podstawowym lub zdolnością typu "Uderzenie" wroga (wykonano rzut na obrażenia) zmniejsza koszt Energii użycia kolejnej zdolności zadającej obrażenia od Ognia o 1 punkt (efekt może się kumulować). Po 1 minucie bez przeprowadzenia ataku podstawowego we wroga, korzyści z tej zdolności zanikają.',
      isPassive: true,
      puCost: 1,
    },
    "school:ogien:wulkan": {
      name: "Wulkan",
      description:
        "Potężny rytuał, który pozwala Szamanowi wezwać Furię Żywiołów z Krainy Ognia, by ranić i rozrywać Ziemię we wskazanym miejscu. Przez cały czas rzucania, Szaman musi skupiać się na zaklęciu - może jedynie porozumiewać się ustnie prostymi zwrotami, nie może wykonywać innych ruchów, niż te wymagane do wykonania z sukcesem rytuału. Podczas rzucania, ziemia w promieniu 10 kilometrów od miejsca rzucania zaczyna drżeć - im dalej, tym wstrząsy stają się słabsze. Po upływie 6 godzin od rozpoczęcia rzucania, ziemia w okolicy punktu zdolności zaczyna się unosić, tworząc wzgórze, które będzie wzrastać do końca rzucania rytuału w tempie 25 metrów (jednostek) na godzinę. Po zakończeniu rytuału, dzikie Duchy Ognia i Magmy rozrywają skorupę planety - czop czarnego dymu unosi się wysoko w powietrze (jest widziany z odległości do 50 kilometrów), fale lawy wypływają ze wzgórza we wszystkie strony, lub w wybraną stronę (zależne od intencji Szamana w czasie rzucania) i będą wypływać nieprzerwanie przez kolejne 6 godzin. Strumień lawy może przemieścić się na maksymalną odległość kilometra - lawa przemieszcza się z prędkością 1 metra (j.) na sekundę (3,6 km/h) - po osiągnięciu maksymalnej odległości, lawa stygnie i przemienia się w kamień.\n\nTyp: natychmiastowe\nCzas rzucania: 12 godzin\nObrażenia: Przebywanie w lawie zadaje 4d6+10 obrażeń na turę. Wszystko co palne, co zetknie się z lawą, topi się i jest niszczone - jedynie lity kamień o grubości większej od 5 metrów lub warstwa stali o grubości 0,5 metra są w stanie zatrzymać falę (jak również niektóre przedmioty i substancje wzmocnione magicznie).\nZasięg rzucania: 200 jednostek\nKoszt: ustawia Energię na 0 na cały czas rzucania zdolności, 1 Punkt Przygotowania za godzinę rzucania\nSzansa: pewne",
      isPassive: false,
      puCost: 10,
    },
    "school:orez:egzekucja": {
      name: "Egzekucja",
      description:
        "Podstępny cios, który wykorzystuje słabość wroga. Zadaje 200% obrażeń wobec wrogów poniżej 1/3 maksymalnej wartości swojego Życia. Można użyć raz na turę. Można użyć tylko przy pomocy broni dwuręcznej do walki w zwarciu.\n\nTyp: uderzenie\nObrażenia: 1d6+1/20 STR\nCzas rzucania: darmowe\nKoszt: 4 Gniewu\nSzansa: WS + MBB + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:orez:heroiczny_cios": {
      name: "Heroiczny cios",
      description:
        "Wyprowadza potężny cios. Akcję możesz powtarzać dowolną ilość razy w turze, dopóki masz wymagany zapas Gniewu, ale niepowodzenie tej akcji pochłania taką samą ilość Gniewu co sukces.\n\nTyp: uderzenie\nObrażenia: 1d8+1/20 STR\nCzas rzucania: darmowe\nKoszt: 3 Gniewu\nSzansa: WS + MBB + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:orez:heroiczny_rzut": {
      name: "Heroiczny rzut",
      description:
        "Wykonujesz rzut przy użyciu jednej z broni z ekwipunku. Musisz być w stanie używać tej broni w jednej ręce. Podniesienie rzuconej broni zajmuje 0,5 tury. Możesz wykonać maksymalnie 1 rzut na turę.\n\nTyp: strzał\nObrażenia: obrażenia broni (bazowe) + 1/20 STR +1/20 PER\nCzas rzucania: darmowe\nKoszt: 1 Punkt Przygotowania\nZasięg: 6+1/10 STR\nSzansa: 60+poziom %",
      isPassive: false,
      puCost: 1,
    },
    "school:orez:heroiczny_skok": {
      name: "Heroiczny Skok",
      description:
        'Postać skacze wysoko, po czym spada na ziemię w innym miejscu, zadając wszystkim celom na sąsiednich polach obrażenia (można uniknąć).\n\nTyp: translokacja\nObrażenia: 1d6+1/20 STR\nZasięg: 5+1/10 STR\nCzas rzucania: 1 tura\nKoszt: 2 Gniewu\nSzansa: umiejętność „Atletyka" + 10',
      isPassive: false,
      puCost: 1,
    },
    "school:orez:mistrz_pojedynkow": {
      name: "Mistrz pojedynków",
      description:
        "Jeśli korzystasz z broni dwuręcznej, szansa na obrażenia krytyczne twoich ataków rośnie o 4. Kiedy walczysz z jednym przeciwnikiem (brak dodatkowych wrogów w promieniu do 5 j.), twoja szansa na sukces zdolności z ksiąg wojownika oraz ataku podstawowego wzrasta o 10.",
      isPassive: true,
      puCost: 2,
    },
    "school:orez:nagla_smierc": {
      name: "Nagła Śmierć",
      description:
        "Trafienie krytyczne twojego ataku podstawowego sprawia, że możesz wykonać w ten sam cel zdolność „Egzekucja” bez kosztu Gniewu. Egzekucja ta zada 200% obrażeń niezależnie od zdrowia celu (efekt może aktywować się maksymalnie raz na turę).",
      isPassive: true,
      puCost: 2,
    },
    "school:orez:okrzyk_bitewny": {
      name: "Okrzyk bitewny",
      description:
        "Zwiększasz szansę na sukces pierwszej akcji twojej (w obecnej turze) i twoich sojuszników (w ich kolejnej turze) o 10.\n\nTyp: natychmiastowe, okrzyk\nCzas rzucania: darmowe\nKoszt: 1 Triumfu\nZasięg: 3+1/20 CHA\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:orez:orez_kontratak": {
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
    },
    "school:orez:orez_lamacz_mieczy": {
      name: "Łamacz Mieczy",
      description:
        "Zwiększa szansę na sukces akcji „Rozbrojenie” o 10. Od teraz zajmuje 0,5 tury zamiast całej tury.",
      isPassive: true,
      puCost: 1,
    },
    "school:orez:pokonanie": {
      name: "Pokonanie",
      description:
        "Wojownik skupia się na wyszukiwaniu słabiej chronionych punktów w obronie przeciwników, które mógłby obrać za cel w razie niweczenia jego ataków na witalne pozycje. W razie zniweczenia przez wroga twoich ataków podstawowych i uderzeń, zadają one i tak 50% standardowych obrażeń. Efekt utrzymuje się 2 tury (licząc od kolejnej tury Wojownika, do końca ostatniej tury).\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 4 Gniewu\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:orez:prawdziwa_szarza": {
      name: "Prawdziwa Szarża",
      description:
        "Szarża zadaje obrażenia zwiększone o 1. Udany atak z szarży generuje dodatkowo 1 punkt Gniewu.",
      isPassive: true,
      puCost: 1,
    },
    "school:orez:stan_bitewny": {
      name: "Stan bitewny",
      description:
        "Zwiększa szansę na sukces akcji reakcji o 5. Zwiększa szanse na sukces ataku podstawowego oraz zdolności typu „uderzenie” o 5.\n\nTyp: stan\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:orez:triumf": {
      name: "Triumf",
      description:
        "Wojownik zyskuje dostęp do specjalnego zasobu – Triumfu. Jego wartość to 1/5 CHA - 2 + 1/10 poziomu. Generujesz 1 punkt „Triumfu” za każde 30 minut poza walką. Triumf jest wykorzystywany do rzucania okrzyków bojowych. Okrzyki wojownika są akcjami darmowymi, ale możliwym jest użycie maksymalnie 1 okrzyku na turę.",
      isPassive: true,
      puCost: 1,
    },
    "school:orez:ulepszony_stan_bitewny": {
      name: "Ulepszony Stan Bitewny",
      description:
        "Zwiększa obrażenia ataku podstawowego bronią trzymaną dwuręcznie o 1d4-1. Kiedy jesteś w stanie bitewnym, trafienie krytyczne działa na „Heroiczny Cios”, a ataki podstawowe i „Heroiczne Ciosy” w zakresie równym lub mniejszym niż połowa wartości trafienia krytycznego (zaokrąglone w dół) zadają 200% obrażeń (zamiast 150%).",
      isPassive: true,
      puCost: 3,
    },
    "school:orez:wir_ostrzy": {
      name: "Wir Ostrzy",
      description:
        "Postać obraca się wraz ze swoją bronią, stając się śmiercionośnym wirem. Wir Ostrzy generuje 1 punkt Gniewu za każdego trafionego wroga (maksymalnie 3 na turę). Na początku każdej tury wykonujesz rzut na podtrzymanie (maksymalnie 2x), lecz jeśli go nie zdajesz, tracisz jedynie 0,5 tury. Zdolność można użyć raz na 5 tur.\nPodczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.\n\nTyp: uderzenie, rozbłysk, Podtrzymywane (2)\nObrażenia: obrażenia broni+1/5 STR\nCzas rzucania: 1 tura\nKoszt: 4 Gniewu (za każdą turę)\nSzansa: WS + MBB (wstęp i za każdą turę podtrzymania)",
      isPassive: false,
      puCost: 3,
    },
    "school:orez:wykorzystanie_slabosci": {
      name: "Wykorzystanie Słabości",
      description:
        "Zadajesz obrażenia zwiększone o 1/20 WS (1+1/20 WS w przypadku używania jednej broni dwuręcznej) przeciwko rannym celom.",
      isPassive: true,
      puCost: 2,
    },
    "school:orez:zabojczy_cios": {
      name: "Zabójczy Cios",
      description:
        "Ostateczny cios, który jest w stanie się przebić przez nawet najtwardszy pancerz. Twój kolejny atak podstawowy całkowicie pominie pancerz przeciwnika oraz zada podwójne obrażenia osłonom. Zadanie przeciwnikowi obrażeń za pomocą zdolności „Heroiczny Cios” zmniejsza koszt użycia następnego „Zabójczego Ciosu” o 1 punkt Gniewu.\n\nTyp: wzmocnienie ataku\nCzas rzucania: 0,5 tury\nKoszt: 8 Gniewu\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:orez:zwycieski_zryw": {
      name: "Zwycięski Zryw",
      description:
        "Po pokonaniu przeciwnika, twój kolejny atak podstawowy przywraca Ci 1d4 punktów Życia (jeśli wykonany był rzut na jego obrażenia). Jeśli atak ten chybi, efekt jest tracony.",
      isPassive: true,
      puCost: 1,
    },
    "school:pomsta:cios_krzyzowca": {
      name: "Cios Krzyżowca",
      description:
        "Twój kolejny atak podstawowy zadaje dodatkowe obrażenia od Mocy Świętej.\n\nTyp: wzmocnienie ataku\nObrażenia: 1d4+1/20 SPT [Moc Święta]\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nSzansa: UM+15",
      isPassive: false,
      puCost: 1,
    },
    "school:pomsta:egzorcysta": {
      name: "Egzorcysta",
      description:
        "Możesz używać „Świętego Światła”, „Obdarowania Wiarą” oraz „Oczyszczenia”, by ranić przeciwników Światłości. Zadane obrażenia są równe wartości leczenia zdolności +2. Są to obrażenia przebijające. Można użyć w ten sposób przeciwko: Nieumarłym, Demonom, Istotom Pustki.",
      isPassive: true,
      puCost: 1,
    },
    "school:pomsta:mlot_osadu": {
      name: "Młot Osądu",
      description:
        "Rzucasz we wroga młotem z mocy Światłości. Jeśli otrzyma obrażenia, przywracasz sobie 2 punkty Energii. Można użyć raz na 4 tury.\n\nTyp: pocisk\nObrażenia: 1d6+1/20 (SPT + STR) [Moc Święta]\nCzas rzucania: 1 tura\nZasięg: 6+1/20 SPT\nKoszt: brak\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:pomsta:moc_pomsty": {
      name: "Moc Pomsty",
      description:
        "Zyskujesz dodatkowy zasób: „Moc Pomsty”, który pozwala ci używać potężnych zdolności niniejszego Kręgu III. Za każdym razem kiedy twój Cios Krzyżowca trafi w cel (nie zostanie sparowany czy zablokowany), zyskujesz 1% szansy na trafienie krytyczne do końca walki (maksymalnie 4%) oraz 1 jednostkę „Mocy Pomsty”. Trafienie krytyczne ataku podstawowego wzmocnionego Ciosem Krzyżowca generuje dodatkowo 2 jednostki „Mocy Pomsty”. Jednostki „Mocy Pomsty” nie resetują się po walce.",
      isPassive: true,
      puCost: 3,
    },
    "school:pomsta:nawalnica_swiatla": {
      name: "Nawałnica Światła",
      description:
        "Burza Światła, która zadaje obrażenia i ogłusza wszystkich wrogów wokół Paladyna.\n\nTyp: natychmiastowe, rozbłysk, ogłuszenie (20)\nObrażenia: 1d12+2+1/10 SPT [Moc Święta]\nCzas rzucania: 1 tura\nKoszt: 6 Mocy Pomsty\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:pomsta:niebianski_cel": {
      name: "Niebiański Cel",
      description:
        "Kiedy zdasz test na Odwagę, twój następny atak podstawowy zadaje dodatkowo 1d8 prawdziwych obrażeń.",
      isPassive: true,
      puCost: 1,
    },
    "school:pomsta:oko_za_oko": {
      name: "Oko za oko",
      description:
        "Zadajesz wybranemu wrogowi obrażenia przebijające równe ilości punktów Życia zadanego Ci przez wrogów w ostatniej turze. Można użyć maksymalnie raz na 4 tury. Obrażenia te nie mogą być większe, niż wartość twojego Ducha (SPT).\n\nTyp: pocisk, przebijające\nCzas rzucania: 1 tura\nKoszt: 4 Energii\nZasięg: 3+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:pomsta:orez_swiatlosci": {
      name: "Oręż Światłości",
      description:
        "Przyzywasz uświęconą broń, która służy Ci za osłonę. Jeśli do początku kolejnej tury osłona ta nie zostanie zniszczona, przemienia się ona w rząd broni, która zostaje wystrzelona w tej turze. Powstają 4 bronie, które liczą się jako pociski. Pociski wystrzeliwane są w tym samym czasie, jednak cele dla każdego z nich mogą być wybierane niezależnie. Zdolności można użyć raz na godzinę.\n\nEtap 1: Osłona Broni\nTyp: wzmocnienie\nOsłona: (1/10 SPT)d4 + 8\nCzas rzucania: 0,5 tury\nKoszt: 3 Mocy Pomsty, 6 Energii, 2 Kondycji\nSzansa: pewne\n\nEtap 2: Ostrzał\nTyp: pocisk\nObrażenia: d8+1/20 SPT (za 1 pocisk) [Moc Święta]\nCzas rzucania: 0,5 tury\nZasięg: 4+1/10 PER\nKoszt: brak\nSzansa: UM (4 rzuty - każdy osobny na trafienie dla poszczególnych pocisków)",
      isPassive: false,
      puCost: 1,
    },
    "school:pomsta:ostrze_sprawiedliwosci": {
      name: "Ostrze Sprawiedliwości",
      description:
        "Wystrzeliwujesz w wybranego wroga miecz stworzony z czystego światła.\n\nTyp: pocisk\nObrażenia: d10+1/15 SPT [Moc Święta]\nCzas rzucania: 0,5 tury\nZasięg: 4+1/10 PER\nKoszt: 3 Mocy Pomsty\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:pomsta:piesc_sprawiedliwosci": {
      name: "Pięść Sprawiedliwości",
      description:
        "Uderzasz we wroga mocą Sprawiedliwości. Może zostać ogłuszony na 1 turę. Można użyć raz na 5 tur.\n\nTyp: pocisk, ogłuszenie (20)\nCzas rzucania: 0,5 tury\nZasięg: 4 +1/20 PER\nKoszt: 6 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:pomsta:pomsta_kontratak": {
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
    },
    "school:pomsta:prawdziwy_krzyzowiec": {
      name: "Prawdziwy Krzyżowiec",
      description:
        "Zdolność „Cios Krzyżowca” staje się pewną akcją darmową. Jeśli atak wzmocniony „Ciosem Krzyżowca” chybi lub zostanie sparowany/uniknięty/zablokowany, cios nie zużywa się, a przechodzi na kolejny atak. „Cios Krzyżowca” może utrzymać się tak maksymalnie przez 1 minutę.",
      isPassive: true,
      puCost: 2,
    },
    "school:pomsta:przykladna_nagana": {
      name: "Przykładna Nagana",
      description:
        "Przepełnia twój cios słusznym gniewem. Jeśli powali/zabije on swój cel, wszyscy pozostali wrogowie w zasięgu 6 j. od celu będą musieli zdać test na Odwagę-10.\n\nTyp: wzmocnienie ataku, strach (10)\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:pomsta:psalm_zemsty": {
      name: "Psalm Zemsty",
      description:
        "Kiedy otrzymujesz obrażenia z rąk wroga, możesz dać się ponieść emocjom i odzyskać trochę Energii.\n\nTyp: wzmocnienie, reaktywne\nWartość Energii: 1d4+2\nCzas rzucania: darmowe\nKoszt: 1 Punkt Przygotowania\nSzansa: 91%",
      isPassive: false,
      puCost: 2,
    },
    "school:pomsta:swiete_porazenie": {
      name: "Święte Porażenie",
      description:
        "Strzelasz we wroga pociskiem Świętej Mocy.\n\nTyp: pocisk\nObrażenia: 1d8+1/20 SPT [Moc Święta]\nCzas rzucania: 0,5 tury\nZasięg: 4+1/10 PER\nKoszt: 3 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:pomsta:swiete_uderzenie": {
      name: "Święte Uderzenie",
      description:
        "Wyprowadzasz we wroga silne uderzenie, które wzmocnione jest świętym uniesieniem. Wymaga broni dwuręcznej. Jeśli zostanie zablokowane lub zniweczone reakcją, zada połowę obrażeń celowi.\n\nTyp: uderzenie\nObrażenia: 1d12+1/10 CHA [fizyczne]\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nSzansa: WS + MBB + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:pomsta:uswiecony_gniew": {
      name: "Uświęcony Gniew",
      description:
        "Kiedy jeden z twoich sprzymierzeńców traci przytomność, zyskujesz natychmiastowo (od razu po turze istoty, która pozbawiła go przytomności) dodatkową turę. Może się aktywować raz na godzinę za pojedynczego sojusznika.",
      isPassive: true,
      puCost: 3,
    },
    "school:pomsta:wierzchowiec_krzyzowca": {
      name: "Wierzchowiec Krzyżowca",
      description:
        "Przywołujesz Niebiańskiego Wierzchowca, którego możesz dosiadać. Możesz sam odwołać Wierzchowca - jest to pewna akcja darmowa. Przywołując Wierzchowca można wybrać, aby natychmiast dosiąść Wierzchowca bez wykonywania testu na jeździectwo. Kiedy wierzchowiec zostanie zniszczony, nie można go przywołać do kolejnego wschodu Słońca. Wierzchowiec znika, gdy Paladyn straci przytomność, zaśnie lub zginie.\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii + 1 Energii w początku kolejnych tur podtrzymania\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:pomsta:zapal": {
      name: "Zapał",
      description: "Trafienia krytyczne przywracają 1 punkt Energii.",
      isPassive: true,
      puCost: 1,
    },
    "school:powietrze:blyskawica": {
      name: "Błyskawica",
      description:
        "Potężny pocisk, który stanowi Gniew samej natury. Z Nieba spada potężna błyskawica. Pocisk leci od nieboskłonu, więc użycie go w zadaszonym miejscu spowoduje uderzenie w przeszkody znajdujące się między Szamanem a chmurami. Trafiony cel wykonuje test na Koncentrację. Jeśli nie zda, szansa na sukces jego kolejnej akcji spada o 25. Jeżeli panuje obecnie naturalna Burza, koszt Energii zdolności zmniejszony jest o 2, a zdolność zadaje zawsze 150% obrażeń.\n\nTyp: pocisk\nObrażenia: 1d12+1/10 INT [Natura]\nCzas rzucania: 1 Tura\nKoszt: 4 Energii\nZasięg: 10+1/10 PER\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:powietrze:burza_z_piorunami": {
      name: "Burza z piorunami",
      description:
        "Przywołujesz nad obszarem ciemne chmury burzowe. Na koniec tury rzucania zadajesz do 4+1/15 SPT dowolnym wrogom obrażenia w formie pocisku błyskawic kierującego się od strony chmur na obszarze. Na koniec kolejnych tur podtrzymywania, znowu możesz uderzyć w nowo wybrane cele pociskami błyskawic. Jeśli panuje naturalna Burza lub ulewa, koszt rzucania jest zmniejszony o 3, a koszt podtrzymania o 2 Energii.\nPodczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.\n\nTyp: pocisk, obszarowe (20), Podtrzymywane (4)\nObrażenia: 1d8+1/10 INT [Natura]\nCzas rzucania: 1 tura (aktywacja i podtrzymywanie)\nKoszt: 6 Energii + 3 Energii za każdą turę podtrzymania\nZasięg: 10+1/10 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:powietrze:chodzenie_po_wietrze": {
      name: "Chodzenie po wietrze",
      description:
        "Zyskujesz możliwość chodzenia w powietrzu, tak jakby było ono twardą powierzchnią. Prędkość ruchu pozostaje niezmieniona. Akt wystartowania do góry zajmuje 0,5 tury i normalnie generuje ataki okazji. Unosisz się wtedy na wysokość o maksymalnej wartości długości ruchu. Będąc w powietrzu nie możesz rzucać innych zdolności, wykonywać ataków czy strzałów.\nAwanse (3): Jeśli przemieszczasz się na Wierzchowcu, możesz sprawić, by był objęty efektem zdolności (działa tylko, jeśli postać wykupiła zdolność za stałe PU)\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nCzas działania: 3 tury\nKoszt: 3 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:powietrze:dar_czterech_wiatrow": {
      name: "Dar Czterech Wiatrów",
      description:
        "Otrzymujesz Błogosławieństwa Tronu Czterech Wiatrów. Zwiększa zasięg ruchów o +1/+1/+2. Jeśli trzymasz dwie bronie jednoręczne do walki wręcz, po trafieniu jedną z nich, możesz wykonać atak drugą z nich jako darmową akcję (efekt może aktywować się raz a turę, lecz „Furia Wichrów” resetuje limit). Możesz otrzymać dodatkową akcję reakcji (maksymalnie 1x na turę, maksymalnie 1+1/10 SPT razy na dzień).\n\nTyp: stan\nCzas rzucania: 0,5 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:powietrze:furia_burzy": {
      name: "Furia Burzy",
      description:
        "Wstrzymujesz bazową regenerację Energii na 3 kolejne tury. W ich czasie „Pocisk Błyskawic”, „Rozwidlona Błyskawica”, „Łańcuch Błyskawic”, „Błyskawica” i „Burza z piorunami” zadają 150% obrażeń. Można użyć raz na godzinę. Koszt Energii tej zdolności obniżony jest do 0 Energii, jeśli panuje naturalna Burza.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 3 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:powietrze:furia_wichru": {
      name: "Furia Wichru",
      description:
        "Zdolność, która sprawia, że do końca tury, możesz użyć dwóch darmowych ataków podstawowych. Dodatkowe ataki nie mogą zadawać obrażeń krytycznych, a ich szansa jest mniejsza o -10. Można użyć raz na 4 tury.\n\nTyp: wzmocnienie\nCzas rzucania: 0,5 tury\nKoszt: 5 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:powietrze:gniew_czterech_wiatrow": {
      name: "Gniew Czterech Wiatrów",
      description:
        "Przyzywasz wokół siebie silny wiatr. Wszyscy wrogowie na obszarze rozbłysku otrzymują na koniec twojej tury obrażenia i muszą wykonać test na Wytrzymałość – jeśli nie zdadzą, zostają odrzuceni o 1d4 jednostek. Można użyć raz na godzinę.\n\nTyp: wzmocnienie, natychmiastowe, rozbłysk\nObrażenia: 1d4+1/20 INT\nCzas rzucania: 0,5 tury\nCzas działania: 3 tury\nKoszt: 5 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:powietrze:grom": {
      name: "Grom",
      description:
        "Trafienia krytyczne oddziałują na zdolności typu Powietrze. Nie podnoszą jednak obrażeń, a mają szansę na ogłuszenie celu – Ogłuszenie (0).\nAwanse (5): ataki podstawowe Żywiołaka Powietrza mogą wywoływać trafienie krytyczne. Szansa istoty na trafienie krytyczne wynosi 20%.\nAwanse (10): obrażenia zdolności z księgi „Powietrza” w zakresie trafienia krytycznego zadają +1d4+1 obrażeń.",
      isPassive: true,
      puCost: 3,
    },
    "school:powietrze:lancuch_blyskawic": {
      name: "Łańcuch Błyskawic",
      description:
        "Pocisk spleciony z błyskawic, który po trafieniu w cel może odbić się do kolejnych wrogów (1 za 1 nadliczbowy stopień sukcesu). Może uderzyć maksymalnie 4 wrogów. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii.\n\nTyp: pocisk\nObrażenia: 1d8+1/10 INT [Błyskawica]\nCzas rzucania: 1 Tura\nKoszt: 4 Energii\nZasięg: 10+1/20 PER\nZasięg odbicia: 5+1/20 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:powietrze:natarcie_burzy": {
      name: "Natarcie Burzy",
      description:
        "Jeśli korzystasz z dwóch broni jednoręcznych, możesz kierować moc żywiołu z subtelnością niemożliwą do osiągnięcia użytkownikom broni dwuręcznej. Zadanie obrażeń wrogowi przy pomocy ataku podstawowego bronią jednoręczną (wykonany był rzut na obrażenia) generuje ładunek „Natarcia Burzy”. Kiedy masz 3 ładunki, twój kolejny atak podstawowy bronią jednoręczną który zada obrażenia, zużyje automatycznie wszystkie ładunki i sprawi, że obrażenia te będą przebijające [Błyskawica] zwiększone o 1d4-1 punktów. Atak, który zużywa zebrane ładunki „Natarcia Burzy”, sam nie generuje ładunku. Ładunki są tracone, jeśli w ciągu 30 sekund nie wykonałeś ataku podstawowego bronią jednoręczną.\nAwanse (5): Zadanie obrażeń przy użyciu ataku podstawowego bronią jednoręczną (wykonano rzut na obrażenia) skraca o 0,5 tury czas rzucania najbliższej zdolności (rzuconej w tej lub następnej turze) z Księgi Powietrza Szamana o czasie rzucania 1 tury",
      isPassive: true,
      puCost: 1,
    },
    "school:powietrze:ped_wiatru": {
      name: "Pęd Wiatru",
      description:
        "Ciebie lub jeden inny cel w zasięgu otaczają pomyślnie wiatry, nadając mu prędkości. Zwiększa zasięgi ruchów istoty o +1/+1/+2 na 3 jej najbliższe tury (jeśli rzucane na Szamana, tura rzucenia liczy się już jako jedna z tur czasu działania.\n\nTyp: natychmiastowe, wzmocnienie\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nZasięg: 10+1/10 SPT\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:powietrze:pocisk_blyskawic": {
      name: "Pocisk Błyskawic",
      description:
        "Wytwarzasz z otaczającego Cię powietrza pocisk wysokiego napięcia, który zadaje obrażenia pojedynczemu celowi. Nie można użyć pod wodą. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii.\n\nTyp: pocisk\nObrażenia: 1d8+1/10 INT [Błyskawica]\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 10+1/20 PER\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:powietrze:pomniejszy_duch_powietrza": {
      name: "Pomniejszy Duch Powietrza",
      description:
        "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Powietrza. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów. Możesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie (zajmuje to 0,5 tury i jest akcją pewną „Inne”). Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Krainy Ognia, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Ragnarosa.\nDuszek może:\n• Komunikować się z Tobą werbalnie i telepatycznie (i wzajemnie), o ile znajdujecie się od siebie w zasięgu do 20 jednostek (metrów).\n• Podpalać! Może nie z zawrotną prędkością, ale może zająć coś ogniem.\n• Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.\n\nCzas rzucania: 10 minut\nTyp: przywołanie\nCzas przywołania: 3+1/20 SPT tur\nKoszt: brak\nZasięg: 1,5 j.\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:powietrze:powietrze_kontrola_wiatru": {
      name: "Kontrola Wiatru",
      description:
        "Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczające Cię powietrze. Możesz używać tej zdolności na poniższe sposoby:\n• Możesz stworzyć podmuch wiatru zdolny do poniesienia ze sobą obiektu o masie do 1 kilograma, lub przewrócenia obiektu o masie o 10 kilogramów. Podmuch może zatrzasnąć lub otworzyć drzwi, zgasić pochodnie lub zerwać część liści z drzewa.\n• Możesz wywołać wicher, który odepchnie wybraną przez Ciebie istotę o 1 jednostkę (metr). Jest to efekt typu pocisk, a więc można go unikać.\n• Możesz osłabiać istniejący wiatr niemagiczny lub zmienić delikatnie jego trasę.\n\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 10\nSzansa: pewna",
      isPassive: false,
      puCost: 0,
    },
    "school:powietrze:prowadzace_wiatry": {
      name: "Prowadzące Wiatry",
      description:
        "Zwiększa bonus do zasięgu ruchów „Pędu Wiatru” do +2/+2/+4.\nAwanse (5): raz na turę możesz użyć „Pędu Wiatru” jako akcji darmowej.",
      isPassive: true,
      puCost: 1,
    },
    "school:powietrze:rozwidlona_blyskawica": {
      name: "Rozwidlona Błyskawica",
      description:
        "Z dłoni Szamana uwalnia się oszczep błyskawic, który rozwidla się i uderza 2 różne cele w zasięgu. Cele nie może dzielić odległość większa niż zasięg zdolności. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii.\n\nTyp: pocisk\nObrażenia: 1d8+1/10 INT [Błyskawica]\nCzas rzucania: 1 Tura\nKoszt: 2 Energii\nZasięg: 10+1/20 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:powietrze:rytual_znalezienia_wiatrem": {
      name: "Rytuał Znalezienia Wiatrem",
      description:
        "Wzywasz Duchy 4 Wiatrów, by wyruszyły w poszukiwania wskazanej przez Ciebie istoty. Musisz podać imię poszukiwanej istoty lub określoną charakterystyczną dla niej nazwę (taką jak przydomek). Przez cały czas rzucania, Szaman musi skupiać się na zaklęciu – może jedynie porozumiewać się ustnie prostymi zwrotami, nie może wykonywać innych ruchów, niż te wymagane do wykonania z sukcesem rytuału. Po zakończeniu rytuału, Szaman otrzymuje informacje zwrotną o znalezieniu istoty za okres czasu równy 5 minut x 1 km dzielący od istoty, jeśli istota znajduje się w promieniu do 10 km. Jeśli cel przemieszcza się, Szaman otrzymuje również informacje o sposobie przemieszczania się (konno, pieszo) i kierunku ruchu w danym momencie.\n\nTyp: natychmiastowe\nCzas rzucania: 30 minut\nKoszt: ustawia Energię na 0 na cały czas rzucania zdolności, 2 Punkty Przygotowania\nZasięg: 10 km\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:powietrze:tarcza_blyskawic": {
      name: "Tarcza Błyskawic",
      description:
        "Otacza sojusznika tarczą błyskawic. Zadaje ona na początku kolejnej tury Szamana 1d6+1/10 INT obrażeń wszystkim wrogom wokół celu tarczy (rozbłysk), po czym zniknie. Jeśli zada obrażenia co najmniej 3 wrogom, regeneruje rzucającemu 1d4 punktów Energii. Można użyć na sobie.\n\nTyp: natychmiastowe\nKoszt: 3 Energii\nCzas rzucania: 0,5 tury\nZasięg: 6+1/20 INT\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:powietrze:tarcza_wichrow": {
      name: "Tarcza Wichrów",
      description:
        "Stawiasz barierę, która zmniejsza szansę na trafienie wszystkich strzałów i pocisków, na których trajektorii się znajduje o 20+1/10 SPT. Koszt użycia zdolności podczas przebywania w miejscu zadaszonym wzrasta o 1 Energii. Nie można użyć pod wodą. Na raz można mieć aktywną tylko 1 Tarczę Wichrów.\n\nTyp: natychmiastowe\nCzas rzucania: darmowe\nKoszt: 1 Energii\nZasięg: 6+1/20 INT\nObszar: 1x4 j. (metrów)\nCzas działania: 5+1/20 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:powietrze:totem_furii_wichru": {
      name: "Totem Furii Wichru",
      description:
        "Przywołujesz totem, który zwiększa szybkość ataków pobliskich sojuszników. Efekt nie kumuluje się ze zdolnością „Furia Wichru” Szamana. Na raz może być aktywny 1 totem danego typu. Totem ma 5 punktów Życia i 1 punkt pancerza.\n\nTyp: przywołanie\nKoszt: 10 Energii\nZasięg: 3\nCzas rzucania: 0,5 tury\nSzansa: UM – 10\nEfekt: Wszyscy pobliscy sojusznicy (rozbłysk) otrzymują efekt zdolności „Furia Wichru”, przez cały okres działania totemu.\nZasięg: 6+1/20 INT\nCzas działania: 2 Tury",
      isPassive: false,
      puCost: 3,
    },
    "school:poziom_20:trujacy_jak_muchomor": {
      name: "Trujący jak Muchomor",
      description:
        "Efekt pasywny: ataki podstawowe i zdolności typu „Uderzenie”, które zadają obrażenia Grzybomancie (wykonano rzut na obrażenia), nakładają na istotę je wyprowadzającą klątwę, która zadaje na koniec jej 2 najbliższych tur 1 punkt obrażeń prawdziwych. Efekt aktywny: postać może zebrać esencję swojej trucizny i wzmocnić najbliższą zdolność typu pocisk, jaką uda mu się z sukcesem rzucić w tej lub następnej turze (nie obszarowa, nie grad). Zdolność ta zada dodatkowo 2d4 punkty obrażeń prawdziwych natychmiastowo w momencie trafienia, jak również na koniec dwóch najbliższych tur celu. Cel może próbować wykonać (za koszt swojej reakcji) test na „Wytrzymałość”, by skrócić czas działania efektu o 1 turę. Oczyszczenie efektu skraca czas działania efektu o 1 turę. Efektu aktywnego można użyć nie częściej niż raz na minutę.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:prawa_inskrypcji:prawa_inskrypcji_odczarowanie": {
      name: "Odczarowanie",
      description:
        "Umożliwia niszczenie przedmiotów przenikniętych Energią magiczną. W wyniku odczarowania powstaje: z Przedmiotu magicznego – 1d3 Magicznego Pyłu; z Artefaktu – 1d3 Magicznych Kryształów; z Relikwii – 1 Serce Magii, 1d3 Magicznych Kryształów. Odczarowanie 1 przedmiotu zajmuje pół godziny.",
      isPassive: true,
      puCost: 1,
    },
    "school:prawa_inskrypcji:tajemnica_dalaranu": {
      name: "Tajemnica Dalaranu (Zadanie)",
      description:
        "Zadanie (!): Stwórz 10 Zwojów Teleportacji o zasięgu globalnym. Nagroda (?): Możesz tworzyć zwoje teleportacji na zasadach zdolności „Wrota Międzywymiarowe” z Księgi Mocy Tajemnych maga. Portale otwarte za pomocą twoich zwojów teleportacji posiadają od teraz 30 energii.",
      isPassive: true,
      puCost: 0,
    },
    "school:prawa_inskrypcji:zwoj_magicznego_swiatla": {
      name: "Zwój magicznego światła",
      description:
        "Składniki: Arkusz, 1 pył magiczny Użycie zwoju sprawia, że zaczyna on świecić światłem jaśniejszym od pochodni na 2 godziny. Arkusz można użyć do 4 razy przed wyczerpaniem jego Energii. Użycie zwoju jest akcją pewną zajmującą 0,5 tury.",
      isPassive: false,
      puCost: 1,
    },
    "school:prawa_inskrypcji:zwoj_ochrony_lokacji": {
      name: "Zwój ochrony lokacji",
      description:
        'Składniki: Arkusz, 1x kryształ magiczny, 2x pył magiczny Zwój można zakląć dowolnym zaklęciem pierwszego kręgu, typu natychmiastowe lub pocisk. Zaklęty zwój ochrony lokacji można przyłożyć do płaskiej powierzchni i aktywować. Jest to pewna akcja typu "inne" zajmująca 2 tury. Po aktywacji zwój zamienia się w Aktywny zaklęty zwój.',
      isPassive: false,
      puCost: 2,
    },
    "school:prawa_inskrypcji:zwoj_oslony_magicznej": {
      name: "Zwój osłony magicznej",
      description:
        "Składniki: Arkusz, 2x pył magiczny Po użyciu zwój zaczyna unosić się w pobliżu posiadacza, tworząc Osłonę. Zwój działa przez 10 tur lub do wyczerpania wartości osłony. Każdą osobę może chronić jednocześnie tylko 1 zwój osłony magicznej.\n\nTyp: Użycie Przedmiotu\nWartość osłony: 2d6+3\nCzas rzucania: 1 tura",
      isPassive: false,
      puCost: 1,
    },
    "school:prawa_inskrypcji:zwoj_teleportacji": {
      name: "Zwój teleportacji",
      description:
        "Składniki: Arkusz, 3x pył magiczny Sporządzony zwój pozwala przeprowadzić uproszczoną wersję umiejętności otwierania portalu, poprawne aktywowanie zwoju wymaga Sztuki magicznej (1). Użycie trwa 60 sekund po których aktywuje się umiejętność „Portal” z Księgi Mocy Tajemnych maga. Aby aktywować portal drugiego lub wyższego stopnia, zwój musi zostać dodatkowo doładowany materiałami magicznymi, zgodnymi z opisem zaklęcia. Otwarty portal zawsze posiada 20 energii.",
      isPassive: false,
      puCost: 2,
    },
    "school:prawa_inskrypcji:zwoj_zakletej_energii_magicznej": {
      name: "Zwój zaklętej energii magicznej",
      description:
        "Składniki: Arkusz, 1 pył magiczny Użycie zwoju wyzwala energię magiczną. Osoba używająca zwoju zaczyna regenerować dodatkowo 2 energii na turę, przez 3 kolejne tury. Użycie zwoju jest akcją pewną zajmującą 0,5 tury. Jedna osoba może być objęta efektem maksymalnie 1 raz na godzinę.",
      isPassive: false,
      puCost: 1,
    },
    "school:prawa_inskrypcji:zwoj_zapisania_najwyzszego_zaklecia": {
      name: "Zwój zapisania najwyższego zaklęcia",
      description:
        'Składniki: arkusz, kryształ magiczny, 1 pył magiczny Umożliwia zapisanie na zwoju zdolności Kręgu III (typu Pocisk, Natychmiastowe, Translokacja). Każdy może użyć zdolności za połowę jej kosztu energii (nie mniej niż 1). Sukces zdolności równy jest (Umiejętności Magicznych osoby używającej zwoju – 20). Rzucenie zaklęcia ze zwoju zajmuje 1 turę + czas rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      isPassive: false,
      puCost: 1,
    },
    "school:prawa_inskrypcji:zwoj_zapisania_pomniejszego_zaklecia": {
      name: "Zwój zapisania pomniejszego zaklęcia",
      description:
        'Składniki: Arkusz, 1 pył magiczny Umożliwia zapisanie na zwoju zdolności Kręgu 1 (typu Pocisk, Natychmiastowe, Translokacja). Z jego użyciem, każdy może użyć zdolności za połowę jej kosztu Energii. Sukces zdolności determinuje się za pomocą Umiejętności Magicznych osoby używającej zwoju. Rzucenie zaklęcia ze zwoju zajmuje ilość tur równą czasowi rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      isPassive: false,
      puCost: 1,
    },
    "school:prawa_inskrypcji:zwoj_zapisania_ulepszenia": {
      name: "Zwój zapisania ulepszenia",
      description:
        "Składniki: arkusz, 2 pyłu magicznego Umożliwia naniesienie ulepszenia z Zaklinania na zwój. Jeśli ulepszenie powoduje wygenerowanie losowych statystyk, odkryją się one na zwoju. Przeniesienie ulepszenia ze zwoju na fragment ekwipunku zajmuje 30 minut i jest akcją pewną. Ulepszenie można przenieść jedynie na przedmiot zwykły lub magiczny.",
      isPassive: false,
      puCost: 1,
    },
    "school:prawa_inskrypcji:zwoj_zapisania_wiekszego_zaklecia": {
      name: "Zwój zapisania większego zaklęcia",
      description:
        'Składniki: arkusz, 3x pył magiczny. Umożliwia zapisanie na zwoju zdolności Kręgu II (typu Pocisk, Natychmiastowe, Translokacja). Każdy może użyć zdolności za połowę jej kosztu energii. Sukces zdolności równy jest (Umiejętności Magicznych osoby używającej zwoju -10). Rzucenie zaklęcia ze zwoju zajmuje 0,5 tury + czas rzucania zaklęcia oraz liczy się jako typ akcji "użycie przedmiotu".',
      isPassive: false,
      puCost: 2,
    },
    "school:prawa_mikstur:doswiadczenie_polowe": {
      name: "Doświadczenie Polowe",
      description:
        "Liczne wyprawy po składniki alchemiczne pozwalają na łatwiejszą identyfikację potrzebnych roślin. Alchemik zagłębia się w tajniki zielarstwa poprzez serię zadań pozwalających na bardziej skuteczne poszukiwania, w zależności od ilości Punktów Przygotowania poświęconych na szukanie roślin.",
      isPassive: true,
      puCost: 0,
    },
    "school:prawa_mikstur:herbalizm": {
      name: "Herbalizm",
      description:
        "Umożliwia poszukiwanie dzikich roślin potrzebnych do tworzenia mikstur. Poszukiwanie trwa godzinę oraz zużywa 1 punkt przygotowania. Na końcu poszukiwania należy wykonać rzut na pomyślność poszukiwań, który zdeterminuje rodzaj oraz ilość znalezionych roślin.\n\nRodzaj roślin, jakie jest szansa zdobyć w trakcie poszukiwania, determinuje się poprzez porównanie wyniku rzutu na pomyślność poszukiwań z pospolitością każdej z roślin – wynik mniejszy lub równy pospolitości danej rośliny oznacza, że jest możliwość jej znalezienia. Można znaleźć tylko 1 rodzaj rośliny na każdym poszukiwaniu. O rodzaju poszukiwanej rośliny można zdecydować po wykonaniu rzutu na pomyślność poszukiwań. Spis roślin znajduje się na końcu tej księgi, za Kręgiem III.\n\nIlość znalezionych roślin determinowana jest przez ilość stopni sukcesu otrzymanych poprzez policzenie stopni sukcesu rzutu na pomyślność poszukiwań, używając pospolitości poszukiwanej rośliny jako progu. Za każdy stopień sukcesu znajdujesz 1 roślinę tego gatunku. Przykład: Alchemik Grog wyruszył uzupełnić swoje zapasy lisiego kwiatu. Grog spędził godzinę w lesie poszukując tej rośliny, po czym wykonał rzut na pomyślność poszukiwań którego wynikiem było 37. Z wynikiem 37, Grog nie był w stanie znaleźć żadnego lisiego kwiatu ponieważ rzut był wyższy od pospolitości rośliny – 25. Grog zdecydował się, na zerwanie rośliny o większej pospolitości – zioła pokoju. Grog policzył, że wynik 37 zapewnia mu 3 stopnie sukcesu względem progu pospolitości zioła pokoju (60) i wrócił do domu z 3 kwiatami tego gatunku. Powinniśmy wyobrażać sobie Groga szczęśliwym – lepsze ziele w garści, niż kwiat na polu.",
      isPassive: true,
      puCost: 1,
    },
    "school:prawa_mikstur:specyficzne_wywary": {
      name: "Specyficzne Wywary",
      description:
        "Umożliwia tworzenie mikstur z tabeli mikstur specyficznych. Są to mikstury które nie wymagają większej wprawy alchemicznej, za to niemal zawsze tworzone są z rzadkich lub trudno dostępnych roślin",
      isPassive: true,
      puCost: 0,
    },
    "school:protekcja:blok_tarcza": {
      name: "Blok tarczą",
      description:
        "Zwiększa szansę na „blok” o 10 do początku następnej tury. Wymaga korzystania z tarczy. Można użyć maksymalnie raz na turę.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 2 Gniewu\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:protekcja:ciezki_metal": {
      name: "Ciężki Metal",
      description:
        "Wydłuża czas działania zdolności „Blok tarczą” o 1 turę. Użycie zdolności „Grzmotnięcie Tarczą” wydłuża czas działania aktywnego „Bloku tarczą” o 1 turę.",
      isPassive: true,
      puCost: 3,
    },
    "school:protekcja:dewastacja": {
      name: "Dewastacja",
      description:
        "Nadajesz atakowi dodatkowy impet. Zada on zwiększone obrażenia i zmniejszy szansę na sukces kolejnej akcji trafionego celu o 10. Niepowodzenie w rzuceniu zdolności pobiera cały koszt Kondycji. Można użyć raz na turę.\n\nTyp: wzmocnienie ataku, klątwa\nObrażenia: +1d4\nCzas rzucania: darmowe\nKoszt: 1 Kondycji\nSzansa: WS + MBB + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:protekcja:grzmotniecie_tarcza": {
      name: "Grzmotnięcie tarczą",
      description:
        "Uderzasz przeciwnika swoją tarczą, zadając mu druzgocące obrażenia. Można wyprowadzić w jednej turze wraz z atakiem podstawowym. Można użyć tylko gdy trzymasz tarczę. Można użyć raz na dwie tury.\n\nTyp: uderzenie\nObrażenia: 1d8+1/20 STA\nKoszt: 2 Gniewu\nCzas rzucania: 0,5 tury\nSzansa: WS + MBB + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:protekcja:ignorowanie_bolu": {
      name: "Ignorowanie Bólu",
      description:
        "Używasz wszystkich sił, by oprzeć się otrzymywanym obrażeniom. Ignorujesz 50% otrzymywanych obrażeń po redukcji przez pancerz lub odporność na magię do początku następnej tury. Można użyć raz na turę.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 4 Gniewu\nSzansa: 30+1/2 STA",
      isPassive: false,
      puCost: 2,
    },
    "school:protekcja:nawalnica_grzmotu": {
      name: "Nawałnica Grzmotu",
      description:
        "Zwiększa obrażenia „Uderzenia Grzmotu” o +1/5 poziomu. W momencie sukcesu rzutu na sukces zdolności (jednak przed rzutem na obrażenia) możesz dopłacić 1 punkt Gniewu i 1 Kondycji, by zdolność zadała obrażenia przebijające.",
      isPassive: true,
      puCost: 2,
    },
    "school:protekcja:okrzyk_obronny": {
      name: "Okrzyk obronny",
      description:
        "Zwiększasz szansę na sukces kolejnej reakcji twojej i twoich sojuszników o 15. Bonus utrzymuje się 2 tury (licząc od kolejnej tury Wojownika, do końca ostatniej tury).\n\nTyp: natychmiastowe, okrzyk\nCzas rzucania: darmowe\nKoszt: 1 Triumfu\nZasięg: 3+1/20 CHA\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:protekcja:ostatni_bastion": {
      name: "Ostatni Bastion",
      description:
        "Gniew przepełniający Wojownika przezwycięża obrażenia i ból. Do końca następnej tury Wojownika, nie traci on przytomności, kiedy wartość jego życia spada do zera lub wartości ujemnych. Efekt ten nie wpływa na wartość obrażeń, jaka wywołuje śmierć postaci.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 4 Gniewu\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:protekcja:pancerna_szarza": {
      name: "Pancerna Szarża",
      description: "Akcja „Szarża” zadaje dodatkowo 1/20 STA obrażeń.",
      isPassive: true,
      puCost: 1,
    },
    "school:protekcja:plomienna_obrona": {
      name: "Płomienna obrona",
      description:
        "Zniweczenie ataku wroga przy użyciu „Bloku” lub umiejętności „Parada” generuje 1 Punkt Gniewu.",
      isPassive: true,
      puCost: 1,
    },
    "school:protekcja:potega_pancerza": {
      name: "Potęga Pancerza",
      description:
        "Obrażenia zadawane przez zdolność „Grzmotnięcie tarczą” są zwiększone o wartość pancerza.",
      isPassive: true,
      puCost: 2,
    },
    "school:protekcja:protekcja_podstawy_obrony": {
      name: "Podstawy obrony",
      description: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      isPassive: true,
      puCost: 1,
    },
    "school:protekcja:prowokujacy_okrzyk": {
      name: "Prowokujący Okrzyk",
      description:
        "Wszyscy wrogowie w zasięgu zostają sprowokowani.\n\nTyp: natychmiastowe, okrzyk, prowokacja (2)\nCzas rzucania: darmowe\nKoszt: 1 Triumfu\nZasięg: 3+1/20 CHA\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:protekcja:stan_obronny": {
      name: "Stan Obronny",
      description:
        "Otrzymujesz dodatkową akcję reakcji na turę.\n\nTyp: stan\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:protekcja:uderzenie_grzmotu": {
      name: "Uderzenie Grzmotu",
      description:
        "Wojownik uderza w ziemię, wyzwalając czystą siłę, co zadaje obrażenia wszystkim istotom dookoła siebie. Generujesz 1 Gniew za każdy trafiony cel.\n\nTyp: natychmiastowe, rozbłysk\nObrażenia: 1d6+1+1/10 STA [Błyskawica]\nCzas rzucania: 0,5 tury\nKoszt: 4 Gniewu\nSzansa: WS + MBB",
      isPassive: false,
      puCost: 2,
    },
    "school:protekcja:ulepszony_stan_defensywny": {
      name: "Ulepszony Stan Defensywny",
      description:
        "Zwiększa Maksymalne Życie o 10. Kiedy jesteś w stanie defensywnym, obrażenia twoich ataków podstawowych rosną o 1, jak również zyskujesz +1 Pancerza.",
      isPassive: true,
      puCost: 3,
    },
    "school:protekcja:walniecie": {
      name: "Walnięcie",
      description:
        "Twój kolejny atak podstawowy przy uderzeniu w cel spowoduje przerwanie jego efektów podtrzymywanych oraz rzucanie potężnych zdolności. Cel zostaje wyciszony na 1 turę. Można użyć nie częściej niż raz na 3 tury.\n\nTyp: wzmocnienie ataku, wyciszenie (1)\nKoszt: 3 Gniewu\nCzas rzucania: darmowe\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:protekcja:wiara_w_miesnie": {
      name: "Wiara w mięśnie",
      description:
        "Wojownik może zastąpić swoją Żywotnością (STA) wartość Ducha (SPT) we wzorze na Odwagę. Zwiększa szansę na zdanie testów na Odwagę o +5.",
      isPassive: true,
      puCost: 1,
    },
    "school:przetrwanie:aspekt_malpy": {
      name: "Aspekt Małpy",
      description:
        "Zapewnia jedną (1) dodatkową akcję reakcji na turę.\n\nTyp: stan\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:przetrwanie:aspekt_zolwia": {
      name: "Aspekt Żółwia",
      description:
        "Zapewnia trzy (3) dodatkowe akcje reakcji na turę, jak również zwiększa wartość Pancerza postaci o +1. Podnosi szansę na sukces „Wytrzymałości” i „Koncentracji” o 10. W czasie działania aspektu postać nie może atakować ani używać zdolności (poza tymi typu „stan”) czy umiejętności.\n\nTyp: stan\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:przetrwanie:cios_drapieznika": {
      name: "Cios Drapieżnika",
      description:
        "Zwiększa obrażenia kolejnego ataku podstawowego do 150%. Można użyć raz na 4 tury jako darmowej akcji. Bonus może się mnożyć z bonusem zapewnianym przez trafienie krytyczne i inne modyfikatory. Efekt nie działa na atak wykonany w ramach akcji „Szarża”.\n\nTyp: wzmocnienie ataku\nCzas rzucania: darmowe\nKoszt: 3 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:przetrwanie:cios_mangusty": {
      name: "Cios Mangusty",
      description:
        "Wzmacniasz swój kolejny atak podstawowy. Zada on dodatkowe obrażenia, a jego trafienie krytyczne przywraca 1d4+1 punktów Energii.\n\nTyp: wzmocnienie ataku\nObrażenia: + 1/10 AGY [fizyczne]\nCzas rzucania: darmowe\nKoszt: 3 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:przetrwanie:elastyczna_taktyka": {
      name: "Elastyczna Taktyka",
      description:
        "Łowca może w pewnych warunkach skrócić czas rzucania zdolności typu „Stan” z ksiąg i drzewka talentów Łowcy do 0,5 tury (zamiast 1 tury). Aby było to możliwe, postać musi spełniać warunek zależny od Aspektu:\n- Aspekt Sokoła – w odległości 10-1/10 PER j. nie znajduje się żadna wroga istota;\n- Aspekt Małpy – 2 lub więcej wrogów znajduje się w zwarciu z postacią;\n- Aspekt Żółwia – obecne Życie postaci mniejsze lub równe 50% Maksymalnego Życia;\n- Aspekt Geparda – postać lub Zwierzęcy Towarzysz znajdują się pod wpływem spowolnienia lub spętania;\n- Aspekt Żelaznego Jastrzębia – suma Strzelectwa (BS) i Percepcji (PER) postaci większe lub równe 90.",
      isPassive: true,
      puCost: 0,
    },
    "school:przetrwanie:furia_mangusty": {
      name: "Furia Mangusty",
      description:
        "Zadanie obrażeń wrogowi przy pomocy ataku wzmocnionego „Ciosu Mangusty” zwiększa bonus do obrażeń zapewnianych przez kolejne „Ciosy Mangusty” o 3. Kumuluje się maksymalnie 3 razy, a następnie po zadaniu obrażeń Ciosem, bonus się resetuje. Ładunki znikają w ciągu 1 minuty bez walki.",
      isPassive: true,
      puCost: 3,
    },
    "school:przetrwanie:jadowita_pulapka": {
      name: "Jadowita Pułapka",
      description:
        "Umieszczasz na polu pułapkę, która wybucha i zatruwa cel, gdy ten znajduje się nad nią. Cel otrzymuje obrażenia prawdziwe w momencie aktywacji, jak również na początku swoich kolejnych 3 tur. Każda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 4 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.\n\nTyp: pułapka, natychmiastowe, obrażenia w czasie (3), prawdziwe\nObrażenia (pierwotne): 1d6+1/5 poziomu [Trucizna]\nObrażenia (w czasie): 1d4+1/5 poziomu [Trucizna]\nCzas rzucania: 0,5 tury\nCzas wykonania: 30 minut\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:przetrwanie:mistrz_pulapek_miotanych": {
      name: "Mistrz Pułapek Miotanych",
      description:
        "Zwiększa szansę na sukces rzutu pułapką o +10. Jeśli rzut wykonano przynajmniej z 3 stopniami sukcesu, obrażenia pułapki przy trafieniu celu rosną o +1d4 (wzrost obrażeń nie dotyczy obrażeń w czasie).\nAwanse (3): zwiększa zasięg rzutu pułapką o +2 j.\nAwanse (6): zwiększa szansę na sukces rzutu pułapką o dodatkowe +5. Rzuty wykonane z przynajmniej 5 stopniami sukcesu zadają dodatkowo +1d4 obrażeń (wzrost obrażeń nie dotyczy obrażeń w czasie).",
      isPassive: true,
      puCost: 2,
    },
    "school:przetrwanie:odzyskanie_sil": {
      name: "Odzyskanie Sił",
      description:
        "Postać poświęca czas i skupienie na wyleczenie swoich ran. Można użyć raz na 4 tury.\n\nTyp: wzmocnienie\nWartość leczenia: 1d6+1/20 STA\nCzas rzucania: 1 tura\nKoszt: 3 Energii\nSzansa: umiejętność „Sztuka przetrwania”",
      isPassive: false,
      puCost: 1,
    },
    "school:przetrwanie:ognista_pulapka": {
      name: "Ognista pułapka",
      description:
        "Umieszczasz na polu pułapkę, która wybucha i zadaje obrażenia gdy znajduje się nad nią cel. Każda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 2 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.\n\nTyp: pułapka, natychmiastowe\nObrażenia: 1d10+4 [Ogień]\nCzas rzucania: 0,5 tury\nCzas wykonania: 15 minut\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:przetrwanie:plastyczne_podejscie": {
      name: "Wyposażenie Partyzanckie",
      description:
        "Użycie rzutu, strzału podstawowego bronią miotaną lub zmiany broni zapewnia +3% szansy na trafienie krytyczne do początku kolejnej tury.",
      isPassive: true,
      puCost: 1,
    },
    "school:przetrwanie:pokrojenie": {
      name: "Pokrojenie",
      description:
        "Pasywna: Wyprowadzony atak podstawowy (niezależnie od zniweczenia reakcją) daje ładunek „Pokrojenia”. Możesz posiadać maksymalnie 8 ładunków „Pokrojenia”. Ładunki resetują się po minucie poza walką.\nAktywna: Możesz zużyć 4 ładunki „Pokrojenia”, by twój kolejny atak podstawowy zadał również obrażenia wrogom, którzy graniczą zarówno z tobą, jak i celem ataku. Dodatkowi przeciwnicy nie mogą próbować go zniweczyć reakcją.\n\nTyp: wzmocnienie ataku\nCzas rzucania: darmowe\nKoszt: darmowe\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:przetrwanie:przetrwanie_kontratak": {
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
    },
    "school:przetrwanie:pulapki_bezpieczenstwa": {
      name: "Pułapki bezpieczeństwa",
      description:
        "Możesz wykonać sieć zabezpieczeń wokół obecnej pozycji. Wymaga to użycia co najmniej 6 pułapek. Istota która będzie chciała wkroczyć na tą pozycję będzie musiała zdać przeciwstawny test: swoja „Spostrzegawczość” przeciwko „Sztuce Przetrwania” Łowcy. Jeśli nie zda, wpada w jedną z pułapek i informuje Łowcę o swoim położeniu. Każda dodatkowa rozstawiona pułapka zwiększa szansę Łowcy przy przeciwstawnym teście o 10. Niewykorzystane pułapki Łowca może zebrać przed opuszczeniem lokacji. Lokacja powinna być naturalnie predysponowana do zabezpieczenia: jaskinia, kanion, wąwóz, strome wzgórze, budynek itp.",
      isPassive: true,
      puCost: 0,
    },
    "school:przetrwanie:pulapki_miotane": {
      name: "Pułapki Miotane",
      description:
        "Możesz wykonywać rzuty stworzonymi przez siebie pułapkami. Zasięg rzutu to 5+1/20 STR. Rzut pułapką liczy się jako typu „Pocisk”. Szansa na rzut równa jest BS + MBB. W przypadku chybienia celu pułapka spada na losowe pole przyległe do niego (rzut 1d8 – od „godziny 12”, zgodnie z ruchem wskazówek zegara, co 45°) – tak umieszona pułapka jest automatycznie uznana za wykrytą przez każdego kto był świadkiem rzutu, natomiast wobec istot, które nie były jego świadkiem, szansa na sukces „Spostrzegawczości” w celu jej wykrycia jest zwiększona o +15.",
      isPassive: true,
      puCost: 1,
    },
    "school:przetrwanie:sztuka_praktycznych_pulapek": {
      name: "Sztuka Praktycznych Pułapek",
      description:
        "Zapewnia postaci dodatkowe bonusy do pułapek za posiadane poziomy „Sztuki Przetrwania”. Jeśli postać posiada „Sztukę Przetrwania (3)”, obrażenia jej pułapek rosną o +2 (+1 jeśli obrażenia w czasie). Jeśli postać posiada „Sztukę Przetrwania (4)”, jej pułapki mają 50% szansy na aktywację i dosięgnięcie swoim efektem wroga, którzy znajdzie się w zasięgu 1,5 j. od pułapki. Nie dotyczy pułapek rzucanych. Jeśli postać posiada „Sztukę Przetrwania (5)”, powyższy efekt staje się pewny.",
      isPassive: true,
      puCost: 1,
    },
    "school:przetrwanie:uderzenie_raptora": {
      name: "Uderzenie Raptora",
      description:
        "Silne uderzenie, które jest niemożliwe do zablokowania lub zniweczenia reakcją. Można użyć raz na turę. Trafienie (rzut na obrażenia) celu atakiem wzmocnionym „Ciosem Mangusty” zmniejsza koszt użycia tej zdolności o 1 Energii.\n\nTyp: uderzenie\nObrażenia: obrażenia broni z odpowiednim modyfikatorem\nCzas rzucania: darmowe\nKoszt: 5 Energii\nSzansa: WS + MBB + 10",
      isPassive: false,
      puCost: 3,
    },
    "school:przetrwanie:wyczucie_zagrozenia": {
      name: "Wyczucie Zagrożenia",
      description: "Zwiększa szansę na test na Spostrzegawczość o 10.",
      isPassive: true,
      puCost: 1,
    },
    "school:przetrwanie:zamrazajaca_pulapka": {
      name: "Zamrażająca pułapka",
      description:
        "Umieszczasz na polu pułapkę, która aktywuje się, zadaje obrażenia i wywołuje spętanie celu na 1 turę, gdy ten znajduje się nad nią. Każda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 2 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.\n\nTyp: pułapka, natychmiastowe, spętanie, prawdziwe\nObrażenia: 1d4+2 [Lód]\nCzas rzucania: 0,5 tury\nCzas wykonania: 15 minut\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:przetrwanie:zaprzestanie_walki": {
      name: "Zaprzestanie walki",
      description:
        "Odskakujesz do tyłu od wroga, nie generując Ataków Okazji. Porażka w tym teście przemieszcza postać, jednak wrogowie mogą wykonywać Ataki Okazji.\n\nTyp: translokacja\nCzas rzucania: 0,5 tury\nZasięg: 4+1/20 AGY\nKoszt: 1 Energii\nSzansa: Unik + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:rownowaga:astrologia": {
      name: "Astrologia",
      description:
        "Bliski kontakt z ciałami firmamentu daje Ci możliwość wejrzenia w przyszłość. Szukasz na nocnym (bezchmurnym) niebie śladów dotyczących określonego wydarzenia, osoby, czynności lub celu. Wykonujesz rzut na INT + 1/2 SPT.\nJeśli go zdasz, Mistrz Gry udziela prawdziwej odpowiedzi na tajemnicę, którą chciałeś odkryć. Możesz zobaczyć przyszłość, która będzie miała miejsce maksymalnie za 7 dni.\nPróbę można podejmować tylko raz na noc. Za każdą dodatkową godzinę, szansa na sukces rośnie o 5, maksymalnie do +15.\n",
      isPassive: false,
      puCost: 0,
    },
    "school:rownowaga:filar_sloneczny": {
      name: "Filar słoneczny",
      description:
        "Słońce spogląda na wybrany obszar, powodując u wszystkich na nich obecnych wrogów Wyciszenie. Sojusznicy przebywający na obszarze czują natomiast pobudzające działanie światła. Odzyskują 1d4 brakujących punktów życia, a szansa na sukces ich kolejnej akcji jest zwiększona o 5.\n\nTyp: natychmiastowe, wyciszenie (3), obszarowe (5)\nLeczenie: 1d4\nCzas rzucania: darmowe\nKoszt: 5 Energii\nZasięg: 10\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:rownowaga:furia_nocy": {
      name: "Furia Nocy",
      description:
        "Z Księżyca spada filar płomieni. Tworzy na 5 tur strefę tajemnych wyładowań. Wszyscy, którzy rozpoczynają na niej turę, otrzymują 1d6+1/20 INT [Magia Tajemna] obrażeń (prawdziwych) i zostają spowolnieni.\nMożna użyć o dowolnej porze; w dzień obowiązuje kara -20.\nMożna używać w zamkniętych pomieszczeniach.\n\nTyp: natychmiastowe, obszarowe (5), spowolnienie (2,2), efekt powtórny (4)\nCzas rzucania: 1 tura\nKoszt: 8 Energii\nZasięg: 15\nSzansa: UM - 10",
      isPassive: false,
      puCost: 2,
    },
    "school:rownowaga:gwiezdne_wplywy": {
      name: "Gwiezdne Wpływy",
      description:
        "Doskonała kontrola nad prawami natury pozwala Druidowi na przelanie w używaną magię więcej mocy. Zwiększasz zasięg twojej następnej zdolności o 5 jednostek, oraz szansę na jej sukces o 10.\n\nTyp: natychmiastowe\nCzas rzucania: darmowe\nKoszt: 1 punkt Przygotowania\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:rownowaga:ksiezycowy_ogien": {
      name: "Księżycowy Ogień",
      description:
        "Promień Energii, który zadaje obrażenia przeciwnikom natury. Promień porusza się od góry, nie od rzucającego, a pochodzi z nieboskłonu, przez co utrudnione jest używanie zdolności w zamkniętych przestrzeniach – szansa na sukces zmniejszona o 10, a obrażenia o 1. Jeśli „Księżycowy Ogień” używany jest natomiast w nocy pod otwartym niebem, obrażenia rosną o 1, a szansa na sukces o 10.\n\nTyp: pocisk\nObrażenia: 1d6+1+1/20 SPT [Magia Tajemna]\nKoszt: 1 Energii\nCzas rzucania: 0,5 tury\nZasięg: 10\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:rownowaga:niebieski_gniew": {
      name: "Niebieski Gniew",
      description:
        "Księżycowy Ogień i Spadające Gwiazdy zadają dodatkowo 1d6 obrażeń. Słoneczny blask zadaje obrażenia zwiększone o 1d4. Od teraz możesz użyć „Księżycowego Ognia” i „Słonecznego Blasku” w ciągu jednej tury.",
      isPassive: true,
      puCost: 2,
    },
    "school:rownowaga:perfekcjonizm": {
      name: "Perfekcjonizm",
      description:
        "Moc magii natury może być wykorzystywana również, do wyostrzenia zmysłów i wzmocnienia dokładności Druida. Możesz używać akcji „Skupienie”, by zwiększyć szansę na sukces kolejnej umiejętności podstawowej.",
      isPassive: true,
      puCost: 1,
    },
    "school:rownowaga:przejscie_fazowe": {
      name: "Przejście Fazowe",
      description:
        "Częściowo przechodzisz na turę do Szmaragdowego Snu. Możesz się tu przemieszczać, lecz nie możesz ingerować w zwykły świat. Widzisz rozmyte obrazy pochodzące z rzeczywistości, lecz ty pozostajesz niewidzialny i niemożliwy do wykrycia za pomocą „Wyczucia Aury”. Z przejścia fazowego wychodzisz na początku swojej kolejnej tury. Możesz wykonać jako akcji reakcji, by uniknąć zadania Ci obrażeń. \nMożna wykonać będąc Powalonym.\n\nTyp: translokacja/reakcja\nKoszt: 3 Energii\nCzas rzucania: darmowe / 1 akcja reakcji\nSzansa: UM+5",
      isPassive: false,
      puCost: 2,
    },
    "school:rownowaga:rownowaga_gniew": {
      name: "Gniew",
      description:
        "Pocisk, który zadaje obrażenia celowi i daje najbliższemu sojusznikowi (w zasięgu do 3 j.) osłonę o wartości otrzymanych przez wroga obrażeń (przed redukcją przez pancerz). Utrzymuje się ona przez 2 tury (licząc od kolejnej tury osłoniętego, do końca ostatniej tury). Cel, który posiada osłonę otrzymaną w wyniku sukcesu „Gniewu”, nie może być objęty kolejną osłoną.\n\nTyp: pocisk\nObrażenia: 1d8+1/20 SPT [Natura]\nKoszt: 4 Energii\nCzas rzucania: 1 tura\nZasięg: 10\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:rownowaga:rownowaga_swiata": {
      name: "Równowaga świata",
      description:
        "Druid pojmuje doskonale, że ciała niebieskie dopełniają swoje funkcje i są od siebie nierozerwalne. Księżycowy ogień sprawia, że twój kolejny Słoneczny Blask wywrze swój efekt na dodatkową turę. Słoneczny Blask sprawia, że twój kolejny Księżycowy Ogień zignoruje 2 punkty Pancerza swojego celu.",
      isPassive: true,
      puCost: 2,
    },
    "school:rownowaga:rownowaga_to_zycie": {
      name: "Równowaga to życie",
      description:
        "Przepełnia Cię harmonia płynąca ze świata. Zwiększa szansę na sukces akcji „Koncentracja” o 10.",
      isPassive: true,
      puCost: 1,
    },
    "school:rownowaga:sloneczny_blask": {
      name: "Słoneczny Blask",
      description:
        "Promień słonecznej mocy, która zadaje obrażenia i zmniejsza szansę na sukces akcji reakcji celu o 10 do początku twojej następnej tury. Promień porusza się od góry, nie od rzucającego, a pochodzi z nieboskłonu, przez co utrudnione jest używanie zdolności w zamkniętych przestrzeniach – szansa na sukces zmniejszona o 10, a obrażenia o 1.\nJeśli „Słoneczny Blask” używany jest natomiast w dzień pod otwartym niebem, obrażenia rosną o 1, a szansa na\nsukces o 10.\n\nTyp: pocisk, przebijające\nObrażenia: 1d4+1/15 SPT [Moc Święta]\nKoszt: 2 Energii\nCzas rzucania: 0,5 tury\nZasięg: 10\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:rownowaga:spadajace_gwiazdy": {
      name: "Spadające Gwiazdy",
      description:
        "Nad wskazanym obszarem pojawiają się kule srebrzystej, połyskującej energii, które spadają na znajdujących się na nim wrogów Druida. Efekt wystąpi powtórnie na początku kolejnej tury Druida.\n\nTyp: pocisk, obszarowe (6), efekt powtórny (1)\nObrażenia: 1d6+1+1/20 SPT [Magia Tajemna]\nCzas rzucania: 1 tura\nKoszt: 6 Energii\nZasięg: 10\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:rownowaga:tajemna_szczelina": {
      name: "Tajemna Szczelina",
      description:
        "Wzywasz mistyczne moce, by otworzyły przed tobą wszystkie drogi. Kiedy zdolność użyta zostaje na ścianie, przestrzeń zakrzywia się, łącząc punkt wyjściowy z najbliższą wolną przestrzenią po drugiej stronie tej ściany (maksymalnie około 100+SPT metrów). Szczelina pozostaje otwarta na okres 30 sekund (5 tur), a Druid nie może jej zamknąć przed czasem. Na raz może być otwarta maksymalnie 1 Szczelina.\n\nTyp: natychmiastowe\nKoszt: 5 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:rownowaga:zacmienie": {
      name: "Zaćmienie",
      description:
        "Powodujesz chwilowe zaćmienie księżyca lub słońca, w zależności od pory dnia, wzmacniając siłę twoich zaklęć. Można użyć raz na 5 tur. Gdy na niebie widnieje słońce, twoje zdolności zadające obrażenia od Mocy Świętej i Natury zadają ich o 1d4 więcej. Rzut na sukces tych zdolności w zakresie trafienia krytycznego powoduje przedłużenie efektu o 1 turę (bez kosztu Energii). Gdy na niebie widnieje księżyc, twoje zdolności zadające obrażenia od Magii Tajemnej zadają ich o 1d4 więcej. Rzut na sukces tych zdolności w zakresie trafienia krytycznego powoduje przedłużenie efektu o 1 turę (bez kosztu Energii).\nPodczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.\n\nTyp: wzmocnienie, Podtrzymywane (2)\nKoszt: 5 Energii (aktywacja)/ 2 Energii (podtrzymywanie)\nCzas rzucania: darmowe (aktywacja i podtrzymywanie)\nCzas trwania: 2 tury\nSzansa: UM\n\nAwanse (4): Księżycowy Ogień (przy zaćmieniu księżyca) i Słoneczny Blask (przy zaćmieniu słońca) mogą\nzadawać obrażenia krytyczne w czasie trwania zdolności.\nAwanse (8): Podczas trwania „Zaćmienia” zapewnia postaci +4% szansy na trafienie krytyczne.",
      isPassive: false,
      puCost: 2,
    },
    "school:rownowaga:znak_ksiezyca": {
      name: "Znak Księżyca",
      description:
        "Na początku walki wybierasz cel (nie siebie). Do końca walki zmniejsza koszt wszystkich jego zdolności o 1 (nie może zredukować poniżej 1 punktu).",
      isPassive: true,
      puCost: 3,
    },
    "school:rozbiorka:arsenal": {
      name: "Arsenał",
      description:
        "Bonus do obrażeń zapewniany przez „Mechanizm: Stacja z uzbrojeniem” jest zwiększony do 1d4+1/20 INT lub do +1/20 INT w przypadku akcji typu „grad”, „obrażenia w czasie” lub „obszarowe”. Awanse (3): Zwiększa szansę na aktywację efektu „Mechanizmu: Stacja z uzbrojeniem” o +5. Jeśli rzut na szansę aktywacji został wykonany z przynajmniej 2 nadliczbowymi stopniami sukcesu, efekt stacji może objąć dodatkowy cel. Awanse (6): Zwiększa szansę na aktywację efektu „Mechanizmu: Stacja z uzbrojeniem” o +5. Od teraz efekt mechanizmu może objąć 1 dodatkowego sojusznika (w tym samego Majstra) za każde 2 nadliczbowe stopnie sukcesu osiągnięte podczas rzutu na sukces aktywacji.",
      isPassive: true,
      puCost: 2,
    },
    "school:rozbiorka:ekspert_od_materialow_wybuchowych": {
      name: "Ekspert od materiałów wybuchowych",
      description:
        "Pasywna: bonus obrażeń zapewniany przez zdolność „Smykałka do materiałów wybuchowych” wzrasta do +1/10\n\nINT. Szansa na trafienie krytyczne postaci wzrasta o +1/15 INT. Pierwsze użycie Punktu Przygotowania w ciągu dnia, by przygotować granaty, bomby i projekty z Księgi Rozbiórki ma 10+INT % szansy, by nie pobrać kosztu Punktu Przygotowania i mieć czas skrócony o -15 minut. Aktywna: postać skupia zasoby swojego intelektu, by dokonać jeszcze potężniejszej eksplozji. Bonusy (zarówno do obrażeń jak i szansy do trafienia krytycznego) tej zdolności zostają podwojone dla najbliższego granatu/bomby (w tej lub kolejnej turze). Efektu można użyć nie częściej niż raz na 3 tury. W przypadku porażki na rzucie na szansę na sukces tej zdolności, postać detonuje losowy granat/bombę którą posiada przy sobie, otrzymując od niej obrażenia (jeśli rzut był w zakresie 98-100, obrażenia rosną do 150%).\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 5 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 0,
    },
    "school:rozbiorka:energia_naboju": {
      name: "Energia Naboju",
      description:
        "Wzmacniasz kolejny strzał podstawowy, by zadał on bardziej dotkliwe obrażenia. Można użyć, by wzmocnić kolejną zdolność „Genialny Strzał” zamiast strzału podstawowego. Każda użyta zdolność aktywna z Ksiąg Majstra i każde użycie przedmiotu zużywalnego z Księgi Technologii (w ciągu nie więcej niż 1 minuty) zmniejsza koszt następnego użycia tej zdolności o 1 punkt Energii.\n\nTyp: wzmocnienie strzału\nObrażenia: 1d4+1 [fizyczne]\nCzas rzucania: darmowe\nKoszt: 5 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:rozbiorka:genialny_strzal": {
      name: "Genialny Strzał",
      description:
        "Wystrzeliwujesz we wroga pocisk niesiony nie tylko celnym okiem, ale też i dokładnymi wyliczeniami. Może zostać użyte tylko jeśli postać korzysta z kuszy lub strzelby. Zdolność może zadawać obrażenia krytyczne. Akcja „Celowanie” może wpłynąć na tą zdolność tak samo, jak na strzał podstawowy.\n\nTyp: strzał\nObrażenia: 1d6+1/15 INT (broń jednoręczna) / 1d8+1/10 INT (broń dwuręczna)\nCzas rzucania: 0,5 tury\nZasięg: 6+1/10 INT\nKoszt: 2 Energii\nSzansa: BS + MBS + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:rozbiorka:ladunek_improwizowany": {
      name: "Ładunek Improwizowany",
      description:
        'Możesz stworzyć na prędce „Projekt: Granat”, korzystając z twoich wolnych zasobów. Tak stworzony granat korzysta z wszelkich bonusów, jednak jest bardziej niestabilny - przy rzucie, wynik 92-100 powoduje wybuch w ręce. Za dopłatą 1 Energii, możesz stworzyć Boom-bota zamiast Granatu. Przy niepowodzeniu, nie pobiera Punktu Przygotowania.\n\nTyp: natychmiastowe\nCzas rzucania: 0,5 tury\nKoszt: 1 Złomu, 1 Energii, 1 Punkt przygotowania\nSzansa: "Majsterkowanie"+5',
      isPassive: false,
      puCost: 2,
    },
    "school:rozbiorka:ladunek_krytyczny": {
      name: "Ładunek krytyczny",
      description:
        "Jeśli materiał wybuchowy wytworzony i używany przez postać trafi w zakresie połowy szansy na trafienie krytyczne / rzut d100 bomby detonowanej w inny sposób jest w tym zakresie, obrażenia krytyczne wzrastają do 200% (zamiast 150%).",
      isPassive: true,
      puCost: 2,
    },
    "school:rozbiorka:mechanizm_stacja_z_uzbrojeniem": {
      name: "Mechanizm: Stacja z uzbrojeniem",
      description:
        "Postać rozstawia maszynę, która wzmacnia potencjał ofensywny sojuszników Majstra. Mechanizm ma 20 punktów Życia, 4 punkty Pancerza i ma rozmiar „średni”. Po upływie czasu działania Mechanizmu kończy się zasilanie efektu (mechanizm przestaje działać), jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki mechanizm nie został zniszczony, Majster odzyskuje 1 punkt Złomu.\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nZasięg: 3 j.\nKoszt: 2 Energii, 1 Złom\nSzansa: Majsterkowanie + 15\nCzas działania: 5 tur\nEfekt: Na koniec tury Majstra, Mechanizm może wzmocnić obrażenia następnej akcji ofensywnej celu (nie Majstra) o +1d4 (typ tożsamy z głównym typem wzmacnianej instancji obrażeń). Jeśli wzmacniana akcja ofensywna ma typ „obszarowe”, „grad” lub „obrażenia w czasie”, bonus do obrażeń wynosi +1 (zamiast +1d4).\nSzansa na aktywację efektu: 67% Zasięg efektu: 3+1/20 INT\nZasięg efektu: 3+1/20 INT",
      isPassive: false,
      puCost: 1,
    },
    "school:rozbiorka:miny_przeciwpancerne": {
      name: "Miny przeciwpancerne",
      description:
        "„Pole minowe” i „Projekt: Mina Pełzająca” zadają obrażenia przebijające. Awanse (5): Pole minowe zadaje obrażenia zwiększone o 2. Zwiększa zasięg zakopywania Miny Pełzającej o 2.",
      isPassive: true,
      puCost: 2,
    },
    "school:rozbiorka:miny_sterowane": {
      name: "Miny sterowane",
      description:
        'Pasywna: Zwiększasz zasięg ruchów Miny Pełzającej o +1/-/-. Aktywna: Możesz wywołać aktywację do 1+1/20 INT zakopanych Min Pełzających w zasięgu do 10 j. Aktywowane Miny natychmiast wykonują 2 akcje „Ruch” w kierunku wskazanego celu w zasięgu 10 j. (od Majstra). Majster wykonuje rzut za każdą aktywowaną minę osobno, a niepowodzenie w rzucie powoduje natychmiastowy wybuch Miny bez przemieszczenia.\n\nTyp: natychmiastowe\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: "Majsterkowanie"+10\nZasięg: 10 j.',
      isPassive: false,
      puCost: 2,
    },
    "school:rozbiorka:niszczycielskie_eksplozje": {
      name: "Niszczycielskie Eksplozje",
      description:
        "Materiały wybuchowe wytworzone i użyte przez postać (Projekty „Granat”, „Bomba Miedziowa”, „Mina Pełzająca”, „Boom-bot” oraz część projektów zapewnianych przez tą Księgę) mogą zadawać obrażenia krytyczne (150%) w przypadku rzutu na trafienie w zakresie trafienia krytycznego. W przypadku materiałów wybuchowych detonowanych w inny sposób niż rzut, postać wykonuje osobny test d100, by zdeterminować trafienie krytyczne (rzut ten nie wpływa na potencjalne efekty pewnej porażki czy efekty tabeli pecha).",
      isPassive: true,
      puCost: 2,
    },
    "school:rozbiorka:obszarowa_rozbiorka": {
      name: "Obszarowa rozbiórka",
      description:
        "Następny rzut granatem (Projekt: Granat) w tej lub kolejnej turze postaci staje się akcją obszarowe (5).\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 2 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:rozbiorka:plan_wyburzenia": {
      name: "Plan Wyburzenia",
      description:
        "Postać analizuje dokładnie słabości swojego przeciwnika. Wykonaj przeciwstawny rzut: test na Inteligencję z bonusem +8 za każdy wykupiony poziom umiejętności „Majsterkowanie” przeciwko Wytrzymałości lub Koncentracji celu (reakcja celu o większej szansie)– jeśli osiągniesz sukces akcje ofensywne Twoje i wszystkich Twoich sojuszników ignorują 1 punkt Pancerza celu na okres równy 1 turze za każdy stopień sukces w przeciwstawnym teście. Efekt może zostać oczyszczony, jednak by oczyszczenie się powiodło, istota oczyszczająca musi zdać test przeciwstawny równy szansie na sukces zdolności wywołującej oczyszczenie (jeśli akcja oczyszczenia nie zakłada testu na sukces, postać powinna wykonać rzut na UM) przeciwko Inteligencji Majstra – w przypadku przewagi Majstra, efekt nie zostaje oczyszczony. Większe oczyszczenie automatycznie znosi efekt tej zdolności.\n\nTyp: natychmiastowe, klątwa\nCzas rzucania: 0,5 tury\nZasięg: 6+1/10 INT\nKoszt: 4 Energii\nSzansa: test przeciwstawny",
      isPassive: false,
      puCost: 2,
    },
    "school:rozbiorka:pole_minowe": {
      name: "Pole Minowe",
      description:
        "Przygotowujesz pole min (liczy się jako materiał wybuchowy), które zadają obrażenia istotom, które w nie wchodzą. Za każde pole objęte zdolnością, które istota (inna niż używający zdolności Majster) pokonuje, wykonuje rzut (d100) – w przypadku wartości równych lub większych niż 51 natrafia na ukrytą minę, która zadaje mu obrażenia natychmiastowe i spowalnia. Jeśli wrogowie byli świadkami utworzenia „Pola Minowego”, będą go świadomi. Jeśli nie byli świadkami jego rozstawienia, kiedy zbliżają się na co najmniej 3 jednostki od jego granicy wykonują darmowy rzut na „Spostrzegawczość”-10 – jeśli zdadzą, są świadomi zagrożenia i jego granic.\n\nTyp: Inne, natychmiastowe, obszarowe (7), spowolnienie (1,1)\nObrażenia: 1d6+1/20 INT [fizyczne]\nCzas rzucania: 1 tura\nZasięg: 4+1/20 INT\nKoszt: 4 Energii, 1 Złom\nSzansa: „Majsterkowanie”+1/5 INT + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:rozbiorka:profesjonalne_miny": {
      name: "Profesjonalne Miny",
      description:
        "Zwiększa życie Miny Pełzającej o +3. Waga Miny Pełzającej zmniejsza się do 2 j.",
      isPassive: true,
      puCost: 0,
    },
    "school:rozbiorka:satysfakcja_ze_zniszczenia": {
      name: "Satysfakcja ze zniszczenia",
      description:
        "Kiedy materiał wybuchowy wytworzony i używany przez postać zada obrażenia przynajmniej 1 celowi swoją swoim wybuchem, Majster regeneruje 1 punkt Energii. Jeśli granat lub bomba zadały obrażenia krytyczne, wartość przywróconej Energii wzrasta o dodatkowe +1.",
      isPassive: true,
      puCost: 1,
    },
    "school:rozbiorka:smykalka_do_materialow_wybuchowych": {
      name: "Smykałka do materiałów wybuchowych",
      description:
        "Kiedy postać używa wytworzonego przez siebie materiały wybuchowego (Projekty „Granat”, „Bomba Miedziowa”, „Mina Pełzająca”, „Boom-bot” oraz część projektów zapewnianych przez tę Księgę – zaznaczone w opisie zdolności), dodaje do obrażeń tych przedmiotów dodatkowo +1/15 INT.",
      isPassive: true,
      puCost: 1,
    },
    "school:rozbiorka:specyfikacja_broni_karabin_maszynowy": {
      name: "Specyfikacja broni: karabin maszynowy",
      description:
        "Kiedy postać używa broni zasięgowej (dwuręcznej lub jednoręcznej), zyskuje bonusy jeśli znajduje się dostatecznie blisko celu. Jeśli dystans dzielący ją od celu strzału podstawowego lub zdolności „Genialny Strzał” jest równy lub mniejszy niż 3+1/20 INT j., obrażenia tych akcji ofensywnych wzrastają o +1, a ich szansa na trafienie krytyczne o +3%. Każda trafiona akcja typu strzał (wykonano rzut na obrażenia) zapewnia ładunek „Salwy Maszynowej” – kiedy postać uzyska 3 ładunki tego efektu, może zużyć je i wydać 2 punkty Energii, by móc wyprowadzić dodatkowy darmowy strzał podstawowy w zasięgu 3+1/20 INT. Postać może posiadać maksymalnie 3 ładunki „Salwy Maszynowej”. Postać traci wszystkie ładunki w ciągu 1 minuty poza walką.",
      isPassive: true,
      puCost: 2,
    },
    "school:rozbiorka:specyfikacja_broni_karabin_snajperski": {
      name: "Specyfikacja broni: karabin snajperski",
      description:
        "Kiedy postać używa dwuręcznej broni zasięgowej, zasięg jej strzału rośnie o +2 j. Kiedy postać używa akcji „Celowanie”, może ona dopłacić 2 punkty Energii, by zwiększyła ona obrażenia kolejnego strzału podstawowego o +1d4, jak również zasięg strzału o dodatkowe +2 j. (dopłacenie Energii w taki sposób liczy się jako użycie zdolności Majstra na potrzeby innych efektów).",
      isPassive: true,
      puCost: 2,
    },
    "school:rozbiorka:taktyka_ostrzalu": {
      name: "Taktyka Ostrzału",
      description:
        "Postać może wydać dodatkowe punkty Energii, by zwiększyć kość obrażeń „Genialnego Strzału”. Za 1 dodatkowy punkt Energii może zwiększyć koszt obrażeń do 1d8 (broń jednoręczna) / 1d10 (broń dwuręczna), a za 2 dodatkowe punkty Energii do 1d10 (broń jednoręczna) i 1d12 (broń dwuręczna).",
      isPassive: true,
      puCost: 1,
    },
    "school:rozbiorka:zmysl_dewastacji": {
      name: "Zmysł Dewastacji",
      description:
        "Postać skupia swoje zdolności obliczeniowe na określeniu optymalnego procesu zniszczenia wroga. Postać wybiera wroga w zasięgu zdolności. Jeśli do końca obecnej tury postać zada mu obrażenia strzałem podstawowym lub zdolnością „Genialny Strzał”, może ona wykonać w ten cel do końca trwania obecnej tury rzut granatem/bombą pomimo, że jest to również akcja typu „strzał”. Można spróbować użyć zdolności maksymalnie 1 raz na 4 tury.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 2 Energii\nZasięg: 6+1/10 PER\nSzansa: INT+30",
      isPassive: false,
      puCost: 2,
    },
    "school:strzelectwo:aspekt_sokola": {
      name: "Aspekt Sokoła",
      description:
        "Podnosi szansę na sukces umiejętności „Spostrzegawczość” o 10. Zwiększa szansę na trafienie Strzałem podstawowym o 5.\n\nTyp: stan\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:strzelectwo:celne_oko": {
      name: "Celne oko",
      description:
        "Celowanie zwiększa obrażenia kolejnego strzału podstawowego o dodatkowe 1/20 PER. Trafienie krytyczne strzału podstawowego w cel „Znaku Łowcy” przywraca również 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
    },
    "school:strzelectwo:ciagly_ogien": {
      name: "Ciągły Ogień",
      description:
        "Jeśli wykonałeś lub próbowałeś wykonać strzał podstawowy 3 tury pod rząd, w czwartej turze i każdej kolejnej (o ile wymagania pozostają spełnione) (po kolejnym strzale / próbie; maksymalnie raz na turę) możesz wystrzelić dodatkowe 2 strzały podstawowe jako darmową akcję. Szansa na trafienie tych strzałów, jak również ich szansa na trafienie krytyczne, są równe jedynie połowie tych wartości dla zwykłego strzału podstawowego, jak również z obrażeniami zmniejszonymi o -1. Strzały te nie mogą być wzmocnione zdolnościami i efektami typu „Wzmocnienie strzału”.",
      isPassive: true,
      puCost: 2,
    },
    "school:strzelectwo:duchowe_mistrzostwo": {
      name: "Duchowe Mistrzostwo",
      description:
        "Trafienie celu strzałem podstawowym, zwiększa szansę na sukces kolejnego „Duchowego Strzału” o 5, a jego obrażenia o +1 (może się kumulować maksymalnie 3 razy).",
      isPassive: true,
      puCost: 1,
    },
    "school:strzelectwo:duchowy_strzal": {
      name: "Duchowy strzał",
      description:
        "Pocisk stworzony z siły duchowej Łowcy, które zadaje obrażenia pojedynczemu wrogowi.\n\nTyp: pocisk\nObrażenia: 1d6+1/10 SPT [Magia Tajemna]\nCzas rzucania: 0,5 tury\nZasięg: zasięg strzału podstawowego\nKoszt: 3 Energii\nSzansa: UM + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:strzelectwo:mierzony_strzal": {
      name: "Mierzony strzał",
      description:
        "Kiedy zadajesz obrażenia strzałem podstawowym poprzedzonym celowaniem, odzyskujesz 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
    },
    "school:strzelectwo:ostrozne_celowanie": {
      name: "Ostrożne celowanie",
      description: "Podnosi bonus za celowanie z 10 do 15.",
      isPassive: true,
      puCost: 1,
    },
    "school:strzelectwo:potrojny_wielostrzal": {
      name: "Potrójny Wielostrzał",
      description:
        "Możesz zwiększyć ilość celów „Wielostrzału” do trzech, dopłacając do jego kosztu 1 punkt Energii. Awanse (4): Trafienie krytyczne może oddziaływać na obrażenia „Wielostrzału”.",
      isPassive: true,
      puCost: 1,
    },
    "school:strzelectwo:rykoszet": {
      name: "Rykoszet",
      description:
        "Twój kolejny strzał podstawowy ma szansę odbić się od pierwotnego celu i uderzyć w dodatkowy cel w zasięgu – wymaga to jednak osiągnięcia 3 stopni sukcesu na rzucie na sukces strzału. Obrażenia odbitego strzału są tożsame z pierwotnym (rzut na obrażenia), jednak jego szansa na trafienie krytyczne jest zmniejszona o połowę.\n\nTyp: wzmocnienie strzału\nCzas rzucania: darmowe\nKoszt: 1 Energii, 1 Punkt Przygotowania\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:strzelectwo:staly_grunt": {
      name: "Stały Grunt",
      description:
        "Jeśli nie wykonałeś w ciągu tury akcji „Ruch”, „Szarża”, Bieg” lub zdolności typu „Translokacja”, zyskujesz ładunek „Stałego Gruntu”. Kiedy zbierzesz 5 ładunków, możesz je zużyć, by wykonać 1 darmowy strzał podstawowy. Możesz mieć maksymalnie 7 ładunków. Walkę zaczynasz z 2 ładunkami.",
      isPassive: true,
      puCost: 2,
    },
    "school:strzelectwo:strzal_w_tyl_glowy": {
      name: "Strzał w tył głowy",
      description:
        "Podczas użycia Ataku Okazji, możesz wykonać strzał podstawowy (zamiast ataku podstawowego) w cel.",
      isPassive: true,
      puCost: 1,
    },
    "school:strzelectwo:strzaly_mocy": {
      name: "Strzały Mocy",
      description:
        "Strzały podstawowe mogą przeszyć pierwszy trafiony cel. Jeśli strzał osiągnął co najmniej 3 stopnie sukcesu, może trafić kolejny cel linii. Taki strzał liczy się jako posiadający efekt Przeszycie (1). Dodatkowo trafiony cel może wykonywać reakcje, jakby był trafiony zwyczajnym strzałem podstawowym. Wykonywany jest jeden rzut na obrażenia na oba potencjalne cele.",
      isPassive: true,
      puCost: 2,
    },
    "school:strzelectwo:szybki_ostrzal": {
      name: "Szybki ostrzał",
      description:
        "Wystrzeliwujesz we wroga 4 pociski. Zużywa 4 strzały. Zasięg równy strzałowi podstawowemu.\n\nTyp: strzał, grad (4)\nObrażenia: 1d8+1/10 PER [fizyczne]\nCzas rzucania: 1 tura\nKoszt: 6 Energii\nSzansa: BS+MBS+5\nZasięg: zasięg strzału podstawowego",
      isPassive: false,
      puCost: 2,
    },
    "school:strzelectwo:wielostrzal": {
      name: "Wielostrzał",
      description:
        "Wystrzeliwujesz obok siebie 2 strzały – każdą w inny cel w zasięgu. Akcja „Celowanie” może wpływać na tę zdolność.\n\nTyp: strzał\nObrażenia: 1d8+1/10 PER\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nSzansa: BS+MBS-10",
      isPassive: false,
      puCost: 1,
    },
    "school:strzelectwo:wybuchowy_pocisk": {
      name: "Wybuchowy Pocisk",
      description:
        "Przygotowujesz do wystrzału specjalny wybuchowy pocisk, który natychmiastowo zada celowi oraz wszystkim istotom na obszarze rozbłysku wokół niego 1d6+3 obrażeń. Wytworzenie wybuchowego pocisku wymaga 1x Żółtego prochu i 1x strzały, bełtu lub pocisku do broni palnej.\n\nTyp: strzał, obszarowe (3), natychmiastowe\nCzas rzucania: 0,5 tury\nZasięg: zasięg strzału podstawowego\nObrażenia: 1d6+3 [fizyczne]\nKoszt: 4 Energii\nSzansa: BS + MBS",
      isPassive: false,
      puCost: 2,
    },
    "school:strzelectwo:zabojczy_strzal": {
      name: "Zabójczy Strzał",
      description:
        "Potężny strzał, który zadaje dotkliwe obrażenia wszystkim celom w linii. Zadanie obrażeń za pomocą „Duchowego strzału” zmniejsza koszt następnego użycia tej umiejętności o 1.\n\nTyp: strzał, przeszycie\nObrażenia: 1d10+1/10 PER [fizyczne]\nCzas rzucania: darmowa\nZasięg: zasięg strzału podstawowego\nKoszt: 10 Energii\nSzansa: BS + MBS + 5",
      isPassive: false,
      puCost: 3,
    },
    "school:strzelectwo:zadlo_wiwerny": {
      name: "Żądło Wiwerny",
      description:
        "Strzelasz we wroga pocisk z usypiającym jadem, który przy trafieniu powoduje test na Uśpienie celu.\n\nTyp: strzał, uśpienie (10)\nCzas rzucania: 1 tura\nZasięg: zasięg strzału podstawowego\nObrażenia: 1d8+1/10 PER [fizyczne]\nKoszt: 4 Energii\nSzansa: BS + MBS + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:strzelectwo:znak_lowcy": {
      name: "Znak Łowcy",
      description:
        "Wybierasz sobie swoją zwierzynę. Obrażenia Twoje i twojego Zwierzęcego Towarzysza będą niwelować 1/15 PER pancerza. Znak łowcy nie może obejmować więcej niż 1 cel na raz. Twój „Duchowy Strzał” – jeśli jest wymierzony w cel „Znaku Łowcy” – zadaje obrażenia równe 1d8+1/10 SPT (zamiast 1d6). Utrzymuje się 10 tur. (licząc od kolejnej tury Łowcy, do końca ostatniej tury).\n\nTyp: klątwa\nCzas rzucania: 1 tura\nKoszt: 4 Energii\nSzansa: BS + MBS + 10",
      isPassive: false,
      puCost: 3,
    },
    "school:swiatlo:boska_gwiazda": {
      name: "Boska Gwiazda",
      description:
        "Wystrzeliwujesz w cel gwiazdę, która zadaje mu 1d10+1/10 SPT prawdziwych obrażeń (wróg, można unikać) albo przywraca mu tyle samo punktów Życia (sojusznik). Gwiazda uleczy wszystkich sojuszników w promieniu 3 j. od celu o d4+1/20 SPT Życia i zada tyle samo obrażeń prawdziwych wszystkim wrogom w tym promieniu (natychmiastowe) poza pierwotnym celem. Jeśli gwiazda zostanie uniknięta lub zablokowana, jej efekt obszarowy na promieniu pozostaje aktywny, a pierwotny cel też zostanie nim objęty.\n\nTyp: pocisk, natychmiastowe, prawdziwe\nWartość leczenia: 1d10+1/10 SPT\nCzas rzucania: 1 tura\nKoszt: 5 Energii\nZasięg: 8+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:swiatlo:boski_hymn": {
      name: "Boski Hymn",
      description:
        "Użycie zdolności leczącej zwiększa obrażenia zadawane przez twoje kolejne „Porażenia” o 1. Efekt może się kumulować (maksymalnie 4 razy). Zadanie obrażeń Porażeniem zmniejsza obrażenia zadane przez najbliższy atak celu o 2. Ładunki są tracone po minucie spędzonej poza walką.",
      isPassive: true,
      puCost: 2,
    },
    "school:swiatlo:cenzura": {
      name: "Cenzura",
      description:
        "Zwiększa obrażenia ataków podstawowych Kapłana o 1, a ich szansę na sukces o 5. Ataki podstawowe w zakresie trafienia krytyczne powodują w u celu „Wyciszenie (1)”.",
      isPassive: true,
      puCost: 2,
    },
    "school:swiatlo:desperacka_modlitwa": {
      name: "Desperacka Modlitwa",
      description:
        "Potężna zdolność lecząca, która natychmiastowo przywraca ogromne ilości Życia wybranej istocie. Można użyć raz na turę.\n\nTyp: natychmiastowe\nWartość leczenia: 1d10+1/10 SPT\nCzas rzucania: darmowe\nKoszt: 3 Energii + 1 Punkt Przygotowania\nZasięg: 8+1/20 PER\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:swiatlo:halo": {
      name: "Halo",
      description:
        "Postać wyzwala w okręgu wokół siebie rozchodzącą się falę Światłości. Usuwa 1 wybrany negatywny efekty ze wszystkich wybranych celów w zasięgu i przywraca im punkty Życia.\n\nTyp: natychmiastowe, oczyszczenie\nWartość leczenia: 1d8+1/20 CHA\nCzas rzucania: 0,5 tury\nKoszt: 6 Energii\nZasięg: 8\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:swiatlo:latarnia_swiatlosci": {
      name: "Latarnia Światłości",
      description:
        "Na początku walki wybierasz cel. Kiedy leczysz innego sojusznika, Latarnia Światłości przywraca swojemu celowi połowę wartości Życia jakie wyleczyłeś. Celem Latarni może zostać sam Paladyn.",
      isPassive: true,
      puCost: 3,
    },
    "school:swiatlo:modlitwy_o_powrot_do_zdrowia": {
      name: "Modlitwy o Powrót do Zdrowia",
      description:
        "Uleczenie najbardziej rannego sojusznika przywraca Ci 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
    },
    "school:swiatlo:nakladanie_rak": {
      name: "Nakładanie Rąk",
      description:
        "Leczysz wybranego sojusznika za wartość swojego maksymalnego Życia. Nadmiar przechodzi w formę osłony. Osłona utrzymuje się przez 5 tur. (licząc od kolejnej tury Paladyna, do końca ostatniej tury). Można użyć raz godzinę.\n\nTyp: natychmiastowe\nWartość leczenia: maksymalne Życie rzucającego\nCzas rzucania: 1 tura\nKoszt: 8 Energii\nZasięg: 6+1/20 SPT\nSzansa: UM",
      isPassive: false,
      puCost: 3,
    },
    "school:swiatlo:napelnienie_swiatlem": {
      name: "Napełnienie Światłem",
      description:
        "Uleczenie sojusznika zwiększa szansę na sukces jego kolejnej akcji o 10.",
      isPassive: true,
      puCost: 2,
    },
    "school:swiatlo:nauki_milosierdzia": {
      name: "Nauki Miłosierdzia",
      description:
        "Na stałe zwiększa wartość Ducha (SPT) Paladyna o 6 i Charyzmy (CHA) o 6. Zmniejsza obrażenia zadawane przez twoje ataki podstawowe i strzały podstawowe o 2 (nie dotyczy ataków i strzałów wyprowadzanych w Demony, Istoty Pustki i Nieumarłych).",
      isPassive: true,
      puCost: 1,
    },
    "school:swiatlo:obdarowanie_wiara": {
      name: "Obdarowanie Wiarą",
      description:
        "Potężne zaklęcie leczące, które przywraca Życie, wymaga jednak dłuższego skupienia. Zwiększa szansę na sukces kolejnej akcji ofensywnej celu o +10.\n\nTyp: natychmiastowe\nWartość leczenia: 1d10+1+1/10 CHA\nCzas rzucania: 1,5 tury\nKoszt: 3 Energii\nZasięg: 8+1/20 PER\nSzansa: UM + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:oczyszczajaca_laska": {
      name: "Oczyszczająca Łaska",
      description:
        "Pasywna: zdolność „Oczyszczenie” zdejmuje teraz z celu do 2 wybranych negatywnych efektów magicznych.\nAktywna: Przeprowadzasz rytuał zdejmujący potężne klątwy i mroczną magię z celu. Przeprowadzenie rytuału wymaga 2 jednostek Pyłu Magicznego. W czasie wykonywania obrzędu wykonujesz 3 rzuty przeciwstawne na UM z rzucającym klątwę (rzut za każde 10 minut ukończonego rytuału). Jeśli Paladyn wygra 2 z tych rzutów, cel zostaje oczyszczony z większej klątwy. Cel rytuału musi być chętny lub unieruchomiony, lecz musi być przytomny. Po zakończeniu obrzędu, Paladyn wie zazwyczaj czy udało mu się zdjąć klątwę.\n\nTyp: natychmiastowe, większe oczyszczenie\nCzas rzucania: 30 minut\nKoszt: 2 Punkty Przygotowania\nZasięg: 2 j.\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:oczyszczenie": {
      name: "Oczyszczenie",
      description:
        "Usuwa 1 wybrany negatywny efekt ze sprzymierzonego celu i przywraca mu niewielką ilość życia.\n\nTyp: natychmiastowe, oczyszczenie\nWartość leczenia: 1d4+1/20 SPT\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nZasięg: 8+1/20 SPT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:oczyszczenie_2": {
      name: "Oczyszczenie",
      description:
        "Usuwasz z wybranego sojusznika 1 wybrany negatywny efekt. Każde kolejne użycie zdolności w ciągu tury jest 2 razy droższe od poprzedniego.\n\nTyp: natychmiastowe, oczyszczenie\nWartość leczenia: 1d4+1/20 SPT\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nZasięg: 8+1/20 SPT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:pontyfikat": {
      name: "Pontyfikat",
      description:
        "Użycie zdolności leczącej w zakresie trafienia krytycznego zwiększa wartość uzdrowienia tej zdolności o +2, jak również skraca czas użycia następnej zdolności „Porażenie” (użytej w tej lub następnej turze) o 0,5 tury. Awanse (4): zwiększa szansę na trafienie krytyczne postaci o +1/20 CHA %.",
      isPassive: true,
      puCost: 2,
    },
    "school:swiatlo:porazenie": {
      name: "Porażenie",
      description:
        "Porażasz przeciwnika mocą światłości. Zmniejsza szansę celu na sukces kolejnej akcji o 5.\n\nTyp: pocisk\nObrażenia: 1d6+1/10 SPT [Moc Święta]\nZasięg: 8+1/20 PER\nKoszt: 2 Energii\nCzas rzucania: 1 tura\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:skarbnica_wiary": {
      name: "Skarbnica Wiary",
      description:
        "Kiedy twoja Energia jest pełna, twoje zdolności leczące przywracają dodatkowo 2+1/5 poziomu Życia.",
      isPassive: true,
      puCost: 1,
    },
    "school:swiatlo:skok_wiary": {
      name: "Skok Wiary",
      description:
        "Przyciągasz wybranego (chętnego) sojusznika do siebie. Zwiększasz pancerz celu na turę. Można użyć będąc powalonym, oraz można obraż za cel powalonego sojusznika.\n\nTyp: translokacja\nPancerz: +1\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nZasięg: 10+1/20 SPT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:swiatlo_meczennikow": {
      name: "Światło Męczenników",
      description:
        "Przekazujesz część swojego Życia celowi. Jest to akcja darmowa. Można użyć maksymalnie raz na turę.\n\nTyp: natychmiastowe\nWartość leczenia: 2+1/20 SPT\nCzas rzucania: darmowe\nKoszt: 2+1/20 SPT Życia\nZasięg: 6+1/20 SPT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:swiatlo:swiatlo_poranka": {
      name: "Światło Poranka",
      description:
        "Uzdrawiasz wszystkie istoty w stożku.\n\nTyp: natychmiastowe, stożek\nWartość leczenia: 1d6+1/20 CHA\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:swiatlo_swietlik": {
      name: "Świetlik",
      description:
        "Tworzysz kulę Światła, która oświetla obszar w zasięgu 3 j. a w zasięgu 6 j. stwarzając półmrok (w zupełnej ciemności). Świetlik zajmuje 1 j. nie blokując ruchu i może być przemieszczany (raz na turę, darmowa akcja).\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nZasięg: 6+1/20 SPT\nSzansa: UM + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:swiatlosc_mym_obronca": {
      name: "Światłość mym Obrońcą!",
      description:
        "Kiedy nie zdasz testu na „Odwagę”, możesz wykonać ponowny rzut. Efekt może wystąpić nie częściej niż raz na godzinę.",
      isPassive: true,
      puCost: 0,
    },
    "school:swiatlo:swieta_ochrona": {
      name: "Święta Ochrona",
      description:
        "Otacza Cię niemal niezniszczalna osłona Świętej Światłości. Można użyć raz na godzinę. Otrzymujesz potężną osłonę, która utrzymuje się do początku twojej kolejnej tury (osłona nie może być przedłużona przez efekty przedmiotów czy innych zdolności). Wrogowie, którzy mimo tego chcieliby Cię zaatakować, muszą najpierw zdać darmowy test na Koncentrację z karą -20 – jeśli nie zda, nie może wybrać Cię za cel swoich akcji ofensywnych dopóki jesteś objęty osłoną z tej zdolności.\n\nTyp: wzmocnienie, osłona\nWartość osłony: 2x(SPT+CHA)+100\nCzas rzucania: darmowe\nKoszt: 5 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:swiatlo:swiete_slowo_blask": {
      name: "Święte Słowo: Blask",
      description:
        "Otaczasz cel świętym blaskiem. Ilekroć cel staje się celem ataku lub strzału podstawowego, a także zdolności typu „Strzał” i „Uderzenie”, atakujący musi wykonać 2 rzuty i wybrać mniej korzystny.\n\nTyp: wzmocnienie\nZasięg: 6\nKoszt: 6 Energii\nCzas rzucania: 0,5 tury\nCzas działania: 5 tur\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:swiete_slowo_nowina_uzdrowienia": {
      name: "Święte Słowo: Nowina Uzdrowienia",
      description:
        "Nakładasz na cel efekt „Nowiny Uzdrowienia”. Kiedy następnym razem cel otrzyma obrażenia, efekt ten zniknie i uleczy cel, po czym następnie przeniesie się na 2 wybrane cele w określonym zasięgu (aktywacja efektu na dodatkowych celach nie powoduje dalszego przeniesienia na kolejnych sojuszników).\n\nTyp: wzmocnienie\nWartość leczenia: 2d4+1/20 CHA\nCzas rzucania: 0,5 tury\nKoszt: 6 Energii\nZasięg (użycia zdolności): 8+1/20 PER\nZasięg (przeniesienia efektu): 1+1/20 SPT\nSzansa: UM - 10",
      isPassive: false,
      puCost: 2,
    },
    "school:swiatlo:swiete_slowo_pocieszenie": {
      name: "Święte Słowo: Pocieszenie",
      description:
        "Wymawiasz słowa nadziei, które splatają się jako Światłość w twych dłoniach. Przy sukcesie zdolności, odzyskujesz 1d4 punktów Energii. Za każde 2 nadliczbowe stopnie sukcesu, wybierasz dodatkowy cel w zasięgu – jeśli będzie to wróg, wystrzelisz w niego pocisk zadający obrażenia i przywrócisz sobie dodatkowo 1 punkt Energi; jeśli natomiast celem będzie sojusznik (inny niż rzucający), zostanie on uleczony i odzyska 1 punkt Energii lub Kondycji. Zdolności można użyć raz na 4 tury. Nie można użyć, jeśli posiada się więcej niż 10 Punktów Szaleństwa.\n\nTyp: pocisk, przebijające\nObrażenia: 1d6+1/20 CHA [Moc Święta]\nUzdrowienie: 2d4+1/20 CHA\nCzas rzucania: 1 tura\nKoszt: 2 Energii, 1 Punkt Przygotowania\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:swiete_slowo_ukojenie": {
      name: "Święte Słowo: Ukojenie",
      description:
        "Kiedy jeden z twoich sojuszników nie zda testu na Odwagę, Kapłan może uspokoić go swoją mocą.\n\nTyp: reakcja, natychmiastowe\nKoszt: 1 Energii\nZasięg: 12\nSzansa: UM + 10",
      isPassive: false,
      puCost: 0,
    },
    "school:swiatlo:swiete_slowo_umocnienie": {
      name: "Święte Słowo: Umocnienie",
      description:
        "Obdarza sojusznika mocą Światła. Na okres 1 tury zyskuje +5 szansy na sukces wszystkich akcji ofensywnych, a także zadaje obrażenia zwiększone o 1/20 CHA kapłana. Można użyć na celu nie częściej niż raz na 4 tury.\n\nTyp: wzmocnienie\nCzas rzucania: 0,5 tury\nKoszt: 5 Energii\nZasięg: 12\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:swiatlo:swiete_swiatlo": {
      name: "Święte Światło",
      description:
        "Leczysz wybranego sojusznika lub siebie Świętą Mocą.\n\nTyp: natychmiastowe\nWartość leczenia: 1d6+1/10 CHA\nCzas rzucania: 1 tura\nKoszt: 3 Energii\nZasięg: 8+1/20 PER\nSzansa: UM + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:swiete_uniesienie": {
      name: "Święte Uniesienie",
      description:
        "Na 3 tury (wliczając turę użycia), zwiększa zakres krytyczny dla twoich zdolności leczących o 30. Można użyć raz godzinę. Niepowodzenie w rzucie na sukces pozwala na powtórzenie rzutu w kolejnych turach.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 4 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:swiatlo:swietlista_studnia": {
      name: "Świetlista Studnia",
      description:
        "Przywołujesz Świetlistą Studnię, która na początku każdej tury Kapłana będzie przywracać sojusznikowi w zasięgu część brakujących punktów Życia. Na raz można kontrolować nie więcej niż 1 Studnię.\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nCzas przywołania: 3+1/20 SPT tur\nKoszt: 7 Energii\nZasięg (użycia zdolności): 5\nZasięg (uzdrowienia): 8+1/20 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:swiatlo:swietliste_znaki": {
      name: "Świetliste Znaki",
      description:
        "Zdolności leczące Paladyna zwiększają wartość Pancerza uleczonego celu o +1 na jedną turę (nie kumuluje się).",
      isPassive: true,
      puCost: 2,
    },
    "school:swiatlo:swiety_wstrzas": {
      name: "Święty Wstrząs",
      description:
        "Szybko koncentrujesz moc Światłości. Możesz użyć by uzdrowić sojusznika lub zadać wybranemu wrogu obrażenia prawdziwe. Można użyć raz na turę. Wyrzucenie wartości krytycznej przy rzucie na sukces zdolności leczącej sprawia, że możesz rzucić jeden „Święty Wstrząs” bez kosztu Energii.\n\nTyp: natychmiastowe, prawdziwe\nWartość leczenia / obrażeń: 1d4+1 [Moc Święta]\nCzas rzucania: darmowe\nKoszt: 3 Energii\nZasięg: 6+1/20 SPT\nSzansa: UM",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:szerzenie_slowa": {
      name: "Szerzenie Słowa",
      description:
        "Wyrzucenie wartości krytycznej podczas rzutu na sukces zdolności leczącej, powoduje zwrócenie jej kosztu Energii i sprawia, że zdolność ta przywróci dodatkowo +1 Życia celowi.",
      isPassive: true,
      puCost: 1,
    },
    "school:swiatlo:szybkie_uzdrowienie": {
      name: "Szybkie Uzdrowienie",
      description:
        "Leczysz wybranego sojusznika lub siebie Świętą Mocą.\n\nTyp: natychmiastowe\nWartość leczenia: 1d6+1/20 CHA\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nZasięg: 8+1/20 PER\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:uswiecone_modlitwy": {
      name: "Uświęcone Modlitwy",
      description:
        "Skraca czas rzucania „Świętego Światła” do 0,5 tury i „Obdarowania Wiarą” do 1 tury. Awanse (5): Zwiększa wartość uzdrowienia z „Obdarowania Wiarą” do 1d12+2+1/10 CHA. Zwiększa zasięg „Świętego Światła” do 10+1/20 PER. Awanse (10): Zwiększa wartość uzdrowienia z „Obdarowania Wiarą” do 1d20+2+1/10 CHA. Zwiększa zasięg „Świętego Światła” do 12+1/20 PER.",
      isPassive: true,
      puCost: 3,
    },
    "school:swiatlo:uzdrowienie": {
      name: "Uzdrowienie",
      description:
        "Leczysz wybranego sojusznika lub siebie Świętą Mocą.\n\nTyp: natychmiastowe\nWartość leczenia: 1d10+1/10 CHA\nCzas rzucania: 1 tura\nKoszt: 2 Energii\nZasięg: 6+1/20 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:swiatlo:zbawienie": {
      name: "Zbawienie",
      description:
        "Modlisz się do Świętego Światła i do Jego nieskończonej Łaski. Zdolność ma 2 zastosowania:  Wskrzeszenie – istota, która zmarła do 3 dni temu, ma możliwość powrotu do Życia (jeśli jej dusza jest do tego chętna). Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Regularne modlitwy w miejscu kultu lub chłodzenie zwłok może przedłużyć okres 3 dni do maksymalnie 7 dni. Aby wykonać Wskrzeszenie, należy poświęcić Światłu 1 Kryształ Magiczny.  Uświęcenie – pieczętujesz światłem zwłoki zmarłej istoty (niezależnie od okresu jaki upłynął od jej śmierci). Istota ta nie będzie mogła zostać ożywiona jako nieumarły przez następny rok. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.\n\nTyp: natychmiastowe\nCzas rzucania: 10 minut / 3 tury\nKoszt: 8 Energii\nZasięg: zwarcie\nSzansa: pewne / 3x rzut na UM",
      isPassive: false,
      puCost: 2,
    },
    "school:swiatlo:zbawienie_2": {
      name: "Zbawienie",
      description:
        "Modlisz się do Świętego Światła i do Jego nieskończonej Łaski. Zdolność ma 2 zastosowania:  Wskrzeszenie – istota, która zmarła do 3 dni temu, ma możliwość powrotu do Życia (jeśli jej dusza jest do tego chętna). Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Regularne modlitwy w miejscu kultu lub chłodzenie zwłok może przedłużyć okres 3 dni do maksymalnie 7 dni. Aby wykonać Wskrzeszenie, należy poświęcić Światłu 1 Kryształ Magiczny.  Uświęcenie – pieczętujesz światłem zwłoki zmarłej istoty (niezależnie od okresu jaki upłynął od jej śmierci). Istota ta nie będzie mogła zostać ożywiona przez następny rok. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.\n\nTyp: natychmiastowe\nCzas rzucania: 10 minut / 3 tury\nKoszt: 8 Energii\nZasięg: zwarcie\nSzansa: pewne / 3x rzut na UM",
      isPassive: false,
      puCost: 2,
    },
    "school:tkanie_mgiel:chmurka": {
      name: "Chmurka",
      description:
        "Przywołujesz Chmurkę, na której możesz przemieszczać się równolegle do podłoża lub powoli opadać. Niweluje ona obrażenia od upadku, jeśli jest użyta na czas. Można próbować użyć raz na turę. Można użyć będąc powalonym.\n\nTyp: przywołanie, translokacja\nCzas rzucania: darmowe\nKoszt: 1 Energii na turę użytkowania\nSzansa: UM + 10\nSzansa: 91%",
      isPassive: false,
      puCost: 1,
    },
    "school:tkanie_mgiel:detoks": {
      name: "Detoks",
      description:
        "Usuwa z sojusznika w zwarciu 1 wybrany negatywny efekt magiczny i przywraca mu część Życia.\n\nTyp: dotyk, oczyszczenie\nWartość leczenia: 1d6+1/20 SPT\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:tkanie_mgiel:dlon_nieba_stopa_ziemi": {
      name: "Dłoń Nieba, Stopa Ziemi",
      description:
        "Otaczasz sojusznika mistyczną Energią. Jeżeli jego Życie spadnie do 0 w czasie działania zdolności (nawet jeśli obrażenia były ogromne i cel zginie), jego Życie zostanie ustawione na 1. Czas utrzymywania się efektu to 2 tury celu. Wrogowie wyczuwają ten efekt, jeśli mają „Wyczucie Aury (3)”.\n\nTyp: wzmocnienie\nCzas rzucania: 1 tura\nKoszt: 5 Energii\nZasięg: 10+1/20 INT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:tkanie_mgiel:jednosc_z_wiatrem": {
      name: "Jedność z wiatrem",
      description:
        "Możesz kontrolować ruchy wiatru. Masz możliwość wytwarzania podmuchów, które mogą przewrócić przedmiot lub istotę o masie do SPT kilogramów lub porwać i ponieść w miejsce wybrane przez Mnicha przedmiot/istotę o masie do 1/4 SPT kilogramów. Istoty mogą wykonywać rzut na Wytrzymałość+15-SPT Mnicha, by oprzeć się Podmuchowi. Dodatkowo zdolności można użyć by osłabić podmuch naturalnego wiatru.\n\nTyp: natychmiastowe, powalenie\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 12+1/20 PER\nSzansa: UM+15",
      isPassive: false,
      puCost: 1,
    },
    "school:tkanie_mgiel:ki_otoczenia": {
      name: "Ki otoczenia",
      description:
        "Skupiasz się na otaczającym Cię świecie, wykrywając Energii Ki wszystkich pobliskich istot. Twoja szansa na trafienie krytyczne wzrasta do końca kolejnej tury o 1/10 SPT. Dodatkowo może mieć dodatkowe właściwości:  Jeśli posiadasz „Wyczucie Aury (3)”: automatycznie wykrywa wszystkie istoty (włącznie z Ukrytymi) w promieniu 10+1/20 SPT jednostek (nie działa na Konstrukty, ale działa na Nieumarłych).  Jeśli posiadasz zdolność „Precyzja Cięcia”: automatycznie wykonujesz akcję „Celowanie” jako darmową.\n\nTyp: wzmocnienie\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: UM+10",
      isPassive: false,
      puCost: 2,
    },
    "school:tkanie_mgiel:kokon_zycia": {
      name: "Kokon życia",
      description:
        "Otaczasz sojusznika (nie siebie) warstwą Życiodajnej mgły, która chroni przed wszelką szkodą. Sojusznik nie może być celem akcji ofensywnych i objęty jest Osłoną o wartości 5 x SPT do zakończenia trwania zdolności. Postać ta nie może wykonywać żadnych akcji, jak również nie może zostać celem efektów akcji innych istot. Efekt trwa do początku kolejnej tury Mnicha. Po wyjściu z „Kokonu Życia” cel zostaje uleczony o połowę brakującego mu Życia. Wartość uzdrowienia nie może przekroczyć SPT rzucającego. Można użyć raz na 4 tury.\n\nTyp: pocisk, osłona\nCzas rzucania: 0,5 tury\nKoszt: 5 Energii\nZasięg: 10\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:tkanie_mgiel:lekarz_z_powolania": {
      name: "Lekarz z powołania",
      description:
        "Możesz wykonać akcje typu zdolność 2 razy na turę w przypadku korzystania ze zdolności leczących.",
      isPassive: true,
      puCost: 2,
    },
    "school:tkanie_mgiel:medytacja": {
      name: "Medytacja",
      description:
        "Wyciszasz swoje myśli, oczyszczasz swój umysł. W zamian za godzinę czasu i przygotowanie, zmniejszasz swój poziom Szaleństwa. Można użyć alternatywnie w ciągu 15 minut, jednak wówczas szansa na sukces równa jest „Koncentracji” + 30.\n\nTyp: wzmocnienie\nCzas rzucania: 15 minut / 1 godzina\nRedukcja Szaleństwa: 1d4\nKoszt: 2 Punkty Przygotowania\nSzansa: „Koncentracja” + 30 / pewne",
      isPassive: false,
      puCost: 0,
    },
    "school:tkanie_mgiel:mgla_wojny": {
      name: "Mgła Wojny",
      description:
        "Tworzy mur gęstej mgły, umożliwia na wykonywanie testów na „Ukrycie” w swoim obrębie. Mgła utrzymuje się 3 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury). Można użyć raz na 4 tury.\n\nTyp: natychmiastowe, obszarowe (4)\nCzas rzucania: 1 tura\nZasięg: 8+1/20 PER\nKoszt: 4 Energii\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:tkanie_mgiel:nauki_klasztorne": {
      name: "Nauki klasztorne",
      description:
        "Wyrzucenie wartości w zakresie trafienia krytycznego na sukces zdolności „Detoks” i „Odnawiająca Mgła” powoduje, że twój kolejny „Kopniak Wschodzącego Słońca” staje się akcją darmową oraz bez kosztu Energii.",
      isPassive: true,
      puCost: 2,
    },
    "school:tkanie_mgiel:odnawiajaca_mgla": {
      name: "Odnawiająca Mgła",
      description:
        "Przywraca wszystkim sojusznikom na obszarze brakujące punkty Życia. Daje im 1 Punkt Pancerza na okres 1 tury (do początku kolejnej tury Mnicha).\n\nTyp: natychmiastowe, obszarowe (3)\nWartość leczenia: 1d6+1/20 SPT\nCzas rzucania: 0,5 tury\nZasięg: 6+1/20 PER\nKoszt: 3 Energii\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:tkanie_mgiel:odpedzenie_szkody": {
      name: "Odpędzenie Szkody",
      description:
        "Otaczasz siebie i sojuszników na obszarze Mgłami, które zapewniają im Ochronę, która zmniejsza szansę wrogów na trafienie ich swoimi atakami, strzałami i pociskami. Efekt utrzymuje się przez 2 tury.\n\nTyp: wzmocnienie, ochrona (10+1/10 SPT), obszarowe (5)\nKoszt: 5 Energii\nCzas rzucania: 0,5 tury\nZasięg: 7+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:tkanie_mgiel:odrodzenie_smoka_przyczajone_szczescie": {
      name: "Odrodzenie Smoka, Przyczajone Szczęście",
      description:
        "Bliskość z Chi Świata zbliża Cię do świata duchów. Zdolność ma 2 zastosowania:\n Przywrócenie – istota, która zmarła nie wcześniej niż 1 godzinę temu, ma możliwość powrotu do Życia (jeśli jej dusza jest do tego chętna) – musisz znajdować się przy ciele zmarłego. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Aby wykonać Przywrócenie, należy użyć 1 Kryształu Magicznego jako katalizatora.\n Rytuał Większego Oczyszczenia – Mnich koncentruje otaczającą Energię Ki, by przywrócić wewnętrzną równowagę otaczajacego Świata. Mnich może objąć 1/15 SPT istot w zasięgu do 10 j. efektem większego oczyszczenia (można objąć siebie). Mnich wykonuje rzut UM z karą -10 przeciwko UM istoty, która nałożyła większą klątwę – jeśli osiągnie większą ilość stopni sukcesu, efekt większej klątwy zostaje oczyszczony. Istota może wybrać, by skupić swoje siły duchowe na mniejszej ilości celów – za każdy potencjalny cel, którego nie obejmuje, zyskuje bonus +10 wobec pozostałych celów tej zdolności. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.\n\nTyp: natychmiastowe/przywołanie, dotyk\nCzas rzucania: 10 minut\nKoszt: 8 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:tkanie_mgiel:piesn_chi_ji": {
      name: "Pieśń Chi-Ji",
      description:
        "Przywołujesz świetlistą mgłę, która zdaje się być przesiąknięta słowami odległej pieśni. W trakcie każdej z kolejnych swoich tur, Mnich może przesunąć chmurę mgły o maksymalnie 3 j. (jako akcja darmowa, jednak o koszcie 1 punktu Energii). Chmura wpływa na istoty na swoim obszarze – na koniec każdej tury Mnicha, Jego sojusznicy na obszarze zyskują efekt „Pieśń Nadziei” na okres 3 kolejnych tur (celu), natomiast wrogowie wykonują darmowy test na Koncentrację – jeśli go nie zdadzą, zyskują efekt „Uspokajająca Pieśń” na 1 turę. Świetlista mgła utrzymuje się przez 3 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury). „Pieśń Nadziei” – jeśli szansa na reakcję celu wynosi mniej niż 30+1/5 SPT (Mnicha) %, jest ona zrównywana z powyższą wartością. Na początku swojej tury cel zostaje uzdrowiony o 1d4 punktów Życia. „Uspokajająca Pieśń” – szansa na sukces akcji ofensywnych istoty spada o 10+1/5 SPT (Mnicha), a jej szansa na trafienie krytyczne o 4%.\n\nTyp: natychmiastowe, obszarowe (3)\nCzas rzucania: 0,5 tury\nZasięg: 12+1/20 PER\nKoszt: 5 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:tkanie_mgiel:pocisk_fali": {
      name: "Pocisk Fali",
      description:
        "Wysyłasz we wroga w zasięgu pocisk energii z otaczającego Cię świata, która przenika obronę celu.\n\nTyp: pocisk, prawdziwe\nObrażenia: 1d4+1/20 SPT\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 8+1/20 SPT\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:tkanie_mgiel:stala_fala_niebianskiego_przyplywu": {
      name: "Stała Fala Niebiańskiego Przypływu",
      description:
        "„Pocisk Fali” zajmuje teraz 0,5 tury, nie zabiera Energii, a jego typ akcji może liczyć się jako „Strzał”.",
      isPassive: true,
      puCost: 1,
    },
    "school:tkanie_mgiel:statuetka_jadeitowego_smoka": {
      name: "Statuetka Jadeitowego Smoka",
      description:
        "Przywołujesz statuetkę przepełnioną Energią Ki. Za każdym razem, gdy uleczysz statuetkę, uleczy ona wszystkich pobliskich sojuszników za taką samą wartość. Statuetka jest średnia i ma 8 Życia. Można kontrolować jednocześnie maksymalnie 1 statuetkę (dowolnego rodzaju).\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nZasięg: 10 j.\nZasięg leczenia (efekt): 5\nCzas działania: 2 tury (od kolejnej tury Mnicha)\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:walka:ekspercki_kontratak": {
      name: "Ekspercki Kontratak",
      description:
        "Usuwa koszt Kondycji Kontrataku. Jeśli Kontratak wykonano przy pomocy broni jednoręcznej w zakresie trafienia krytycznego, zadaje on 150% obrażeń (zdolność „Krytyczne Podejście” nie wpływa na kontrataki).",
      isPassive: true,
      puCost: 1,
    },
    "school:walka:miedzy_oczy": {
      name: "Między oczy",
      description:
        "Wykonujesz dokładny strzał ze swojej broni zasięgowej, zadając dotkliwe obrażenia. Może zadawać obrażenia krytyczne, a i szansa na zadanie obrażeń krytycznych rośnie o 7. Zasięg równy zasięgowy broni zasięgowej Łotra. Można użyć raz na turę. Dla innych zdolności i efektów liczy się jako strzał podstawowy.\n\nTyp: strzał\nObrażenia: 1d6+1/10 PER (broń jednoręczna) | 1d8+1/8 PER (broń dwuręczna)\nKoszt: 2 Energii (broń jednoręczna) | 4 Energii (broń dwuręczna)\nCzas rzucania: 0,5 tury\nSzansa: BS + MBS",
      isPassive: false,
      puCost: 2,
    },
    "school:walka:mistrz_zwarcia": {
      name: "Mistrz zwarcia",
      description: "Znosi karę za strzał w zwarciu.",
      isPassive: true,
      puCost: 0,
    },
    "school:walka:naplyw_adrenaliny": {
      name: "Napływ Adrenaliny",
      description:
        "Na początku 3 kolejnych tur, zregenerujesz dodatkowo 2 punkt Energii. Można użyć tylko, jeśli znajdujesz się poniżej 50% maksymalnych punktów Życia. Można użyć raz na godzinę.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:walka:nieczyste_zagrywki": {
      name: "Nieczyste zagrywki",
      description:
        "Umożliwia wykonanie w jednej turze więcej niż jednej akcji danego typu. Każda kolejna akcja tego samego typu ma swoją szansę na sukces zmniejszoną o 10 (kumulujące się). Nie dotyczy akcji darmowych.",
      isPassive: true,
      puCost: 1,
    },
    "school:walka:pchniecie": {
      name: "Pchnięcie",
      description:
        "Twój kolejny atak podstawowy przebije cel, mogąc zadać obrażenia przeciwnikowi znajdującemu się za nim. Atak zada dodatkowe obrażenia. Można użyć raz na turę.\n\nTyp: wzmocnienie ataku, przebicie (1)\nObrażenia dodatkowe: 1+1/20 AGY\nCzas rzucania: darmowe\nKoszt: 2 Energii (broń jednoręczna) | 3 Energii (broń dwuręczna)\nSzansa: pewna",
      isPassive: false,
      puCost: 2,
    },
    "school:walka:postawa_defensywna": {
      name: "Postawa defensywna",
      description:
        "Zwiększa szansę na sukces umiejętności reakcji o 5 na jedną turę. Daje na ten okres dodatkową akcję reakcji. Można użyć raz na turę.\n\nTyp: natychmiastowe\nCzas rzucania: darmowe\nKoszt: 2 Energii\nSzansa: WS + MBB + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:walka:rzut_kosci": {
      name: "Rzut kości",
      description:
        "Na początku tury losujesz 1 losowy efekt, który utrzymuje się do początku następnej tury (rzut 1d4).\n1. Generuje 2 punkty Energii\n2. Podnosi szansę na trafienie krytyczne o 5%\n3. Otrzymujesz dodatkową akcję reakcji\n4. Na koniec tury możesz wykonać dodatkową akcję Ruch (pojedyncza)",
      isPassive: true,
      puCost: 2,
    },
    "school:walka:smiala_inicjacja": {
      name: "Śmiała Inicjacja",
      description:
        "Kiedy wykonujesz we wroga akcję „Szarża”, możesz oddać w niego 1 darmowy strzał podstawowy przy użyciu swojej zasięgowej broni jednoręcznej.",
      isPassive: true,
      puCost: 2,
    },
    "school:walka:smialy_atak": {
      name: "Śmiały atak",
      description:
        "Pasywna: Twoje trafienie krytyczne we wroga (wykonany był rzut na obrażenia) powoduje, że możesz wykonać w niego w tej turze darmowy atak podstawowy. Nie może aktywować się więcej niż 1 raz w przeciągu tury.\nAktywna: postać może podnieść skuteczność swoich ataków do początku kolejnej tury. Po aktywacji tej zdolności, szansa na sukces ataków i strzałów podstawowych rośnie o +5, a ich obrażenia o +1, Odwaga postaci rośnie o +10, ale szansa na sukces „Uniku” i „Parady spadają o -10.\n\nTyp: Wzmocnienie\nCzas rzucania: darmowe\nKoszt: 1 Energii lub 1 Kondycji\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:walka:sprint": {
      name: "Sprint",
      description:
        "Kolejna akcja „Bieg” (w tej turze) wymaga jedynie 0,5 tury. Można użyć raz na turę.\n\nTyp: natychmiastowe\nCzas rzucania: darmowe\nKoszt: 3 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:walka:taniec_miecza": {
      name: "Taniec Miecza",
      description:
        "Przemieszczasz się 2 jednostki do przodu i wyprowadzasz atak we wszystkich pobliskich wrogów. Możesz w ten sposób ominąć 1 wroga (nie generując ataku okazji) i przeniknąć sprytnymi ruchami na pole za nim. Każdy zraniony cel liczy się jako 1 atak na poczet zdolności pasywnej „Szybki Atak”.\n\nTyp: translokacja, uderzenie\nObrażenia: 1d6+1/20 AGY\nKoszt: 5 Energii\nCzas rzucania: 1 tura\nSzansa: WS + MBB",
      isPassive: false,
      puCost: 3,
    },
    "school:walka:walka_kontratak": {
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
    },
    "school:walka:walka_lamacz_mieczy": {
      name: "Łamacz Mieczy",
      description:
        "Zwiększa szansę na sukces akcji „Rozbrojenie” o 10. Od teraz zajmuje 0,5 tury zamiast całej tury.",
      isPassive: true,
      puCost: 2,
    },
    "school:walka:wieksza_parada": {
      name: "Większa Parada",
      description:
        "Sukces akcji Parada zwiększa obrażenia od kolejnego ataku podstawowego o +2.",
      isPassive: true,
      puCost: 2,
    },
    "school:wielka_ksiega_grzybow:grzyb_z_wnetrza": {
      name: "Grzyb z Wnętrza",
      description:
        "Grzybomanta zyskuje dodatkowe bonusy zależne od wybranego przez siebie talentu poziomu 10-tego:  Druid Pazura – kiedy przebywasz w jednej ze „Zwierzęcych Form”, wszystkie istoty na obszarze rozbłysku wokół Ciebie otrzymując karę -10 do szansy na „Koncentrację” i „Umiejętności Magiczne” (efekt ten jest podwajany, jeśli dana istota zadała Ci obrażenia w czasie swojej poprzedniej tury).  Wielki Uzdrowiciel – gdy leczysz sojusznika objetego „Magicznymi Sporami”, możesz zdecydować zdjąć z niego ten efekt aby zwiększyć wartość uzdrowienia o 1d4+wartość osłony.  Mędrzec Grzybni – gdy rzucasz na efekt grzyba, którego możesz znaleźć „Grzybobraniem”, rzucasz dwukrotnie i wybierasz wynik. Alternatywnie, postać może nie wybierać talentu poziomu 10-tego. W takim przypadku zyskuje ona poniższy efekt:  Saprotrof – postać zyskuje dostęp do Zakazanej Księgi Nekromancji. Zyskujesz zdolności: „Kolekcjoner Dusz” i „Ożywienie Zwłok” z tejże księgi. Kiedy obejmujesz sprzymierzoną istotę efektem „Magicznych Spor”, możesz objąć dodatkowo do 1/20 SPT przywołanych istot sprzymierzonych Osłoną z tego efektu.",
      isPassive: true,
      puCost: 0,
    },
    "school:wielka_ksiega_grzybow:grzybica_stop": {
      name: "Grzybica Stóp",
      description:
        "Wysyłasz z dłoni promień grzybni, który spowalnia wroga przy trafieniu.\n\nTyp: pocisk, spowolnienie (2,5)\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nZasięg: 10+1/20 PER\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:wielka_ksiega_grzybow:grzybiczy_los": {
      name: "Grzybiczy Los",
      description:
        "Wgłębiasz się w grzybnię w poszukiwaniu mocy. Wykonaj rzut 1d4, by wylosować efekt z poniższych: 1. Wytrwałość Grzyba – przywraca 1d4-1 punktów Życia i 1 punkt Kondycji 2. Mądrość Grzyba – zwiększa o +10 szansę na sukces kolejnej akcji ofensywnej. Zada ona +1 obrażeń. 3. Sprawność Grzyba – kolejne użycie umiejętności podstawowej (w tej lub kolejnej turze) ma +10 szansy na sukces, jak również ma czas użycia zmniejszony o -0,5 tury. 4. Zasobność Grzyba – przywraca 2 punkty Energii. Następne użycie zdolności (w tej lub kolejnej turze) ma koszt Energii zwiększony o +1. Liczy się jako akcja typu „Inne”.\n\nTyp: wzmocnienie\nCzas rzucania: 0,5 tury\nKoszt: 1 Energii\nSzansa: UM + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:wielka_ksiega_grzybow:grzybiczy_promien": {
      name: "Grzybiczy Promień",
      description:
        "Strzelasz w cel promieniem energii grzybni. Koszt Energii tej zdolności jest zredukowany do 0, jeśli w ciągu poprzedniej tury Druid zużył przynajmniej 7 punktów Energii.\n\nTyp: pocisk\nObrażenia: 1d6+1/15 SPT [Natura]\nCzas rzucania: 0,5 tury\nKoszt: 3 Energii\nZasięg: 10+1/20 PER\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:wielka_ksiega_grzybow:grzybobranie": {
      name: "Grzybobranie",
      description:
        "Możesz udać się na Grzybobranie, by nazbierać świeżych grzybów. Do końca obecnego dnia, możesz używać Punktów Przygotowania w celu uznania, że podczas czasu spędzonego na „Grzybobraniu” znalazłeś danego grzyba. Uznanie, że znaleziono danego grzyba z listy poniżej jest akcją darmową o koszcie 1 Punktu Przygotowania. Niektóre zdolności mogą poszerzać pulę grzybów, jakie możesz znaleźć podczas „Grzybobrania” (ich koszt może się różnić i będzie zaznaczony w tych zdolnościach). Grzybami można rzucać (szansa na trafienie 60+poziom, typ: strzał) lub zjadać (akcja pewna, typ: Inne), a czas użycia obu tych akcji to 0,5 tury. Grzyby są świeże do końca obecnego dnia, potem nie nadają się już do użytku.\n\nTyp: wzmocnienie\nCzas rzucania: 30 minut\nKoszt: brak\nSzansa: 91%\nLista grzybów:\n1.Bardzo odżywczy grzyb – zjedzenie grzyba przywraca istocie 1d4+1 Życia. Rzut tym grzybem zadaje 1 punkt\nobrażeń.\n2.Niesamowicie śmierdzący grzyb – zjedzenie tego grzyba wywołuje test na „Wytrzymałość”: porażka wywołuje\nwymioty, które zabierają 0,5 tury i zmniejszają szansę na kolejną reakcję (w tej lub następnej turze) o -20,\nsukces zaś wytwarza wokół Ciebie aurę smrodu na 1 minutę (nie może zostać oczyszczona) – wszystkie istoty\nna obszarze rozbłysku wokół Ciebie otrzymują karę -15 na sukces akcji ofensywnych i umiejętności. Rzut tym\ngrzybem zadaje celowi 1 punkt obrażeń, jak również zmniejsza szansę na sukces jego akcji ofensywnych i\numiejętności o -15 na okres do końca jego najbliższej tury.\n3. Grzyb pełen energii – zjedzenie tego grzyba zapewnia w kolejnej turze dodatkowo 0,5 tury. Rzut tym\ngrzybem zadaje celowi 1d6+1 obrażeń (fizyczne).\n4. Naprawdę smaczny grzyb – zjedzenie tego grzyba zapewnia +10 na sukces kolejnej akcji. Rzut tym grzybem\nzadaje 1 punkt obrażeń.",
      isPassive: false,
      puCost: 1,
    },
    "school:wielka_ksiega_grzybow:grzybowa_moc": {
      name: "Grzybowa Moc!",
      description:
        "Przelewasz moc grzybów w dwóch pobliskich sojuszników. Cele otrzymują 2 punkty Osłony, która utrzymuje się maksymalnie 3 tury. (licząc od kolejnej tury druida, do końca ostatniej tury). Pierwsza akcja ofensywna (nie obszarowe, nie grad) jaką wykonają cele w obecnej i kolejnej turze zada +2 obrażeń. Możesz użyć „Grzybowej Mocy!” tylko na 1 celu, ale nie wpływa to na koszt. Nie można użyć tej zdolności na sobie.\n\nTyp: wzmocnienie\nCzas rzucania: 0,5 tury\nKoszt: 5 Energii\nZasięg: 3\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:wielka_ksiega_grzybow:grzybowa_nova": {
      name: "Grzybowa Nova",
      description:
        "Uwalniasz z siebie chmurę toksycznych zarodników. Zadajesz obrażenia istotom na obszarze rozbłysku, jak również wywołujesz u nich rzut na „Wytrzymałość” – jeśli nie zdadzą, otrzymują spowolnienie (2,1), a także nie mogą do początku najbliższej tury Grzybomanty wykonywać ataków okazji.\n\nTyp: natychmiastowe, rozbłysk\nObrażenia: 1d6+1/10 SPT [Natura]\nCzas rzucania: 0,5 tury\nKoszt: 6 Energii\nSzansa: UM – 5",
      isPassive: false,
      puCost: 2,
    },
    "school:wielka_ksiega_grzybow:legendarna_grzybica_stop": {
      name: "Legendarna Grzybica Stóp",
      description:
        "Kiedy używasz zdolności „Grzybica Stóp”, możesz dopłacić 1 Punkt Przygotowania, by cel musiał wykonać test na Wytrzymałość – dodatkowe efekty zdolności zależą od wyniku testu: - Cel zdaje z > niż 4 stopniami sukcesu: brak dodatkowych efektów - Cel zdaje z ≤ 3 stopniami sukcesu: spowolnienie utrzymuje się przez minutę. Może zostać oczyszczone. - Cel nie zdaje testu: spowolnienie utrzymuje się bez określonego końca. Efekty oczyszczenia zmniejszają siłę spowolnienia o 1, lecz mogą zadziałać maksymalnie raz na dzień. Większe oczyszczenie usuwa efekt.",
      isPassive: true,
      puCost: 1,
    },
    "school:wielka_ksiega_grzybow:przeznaczenie_grzybow": {
      name: "Przeznaczenie Grzybów",
      description:
        "Kiedy używasz zdolności „Grzybiczny Los”, otrzymujesz 2 różne efekty (wykonaj rzut 2d4). Jeśli wylosujesz ten sam efekt podczas pojedynczego użycia, efekty nie kumulują się.",
      isPassive: true,
      puCost: 0,
    },
    "school:wielka_ksiega_grzybow:przywolanie_grzybowego_olbrzyma": {
      name: "Przywołanie Grzybowego Olbrzyma",
      description:
        "Skupiasz potęgę wszechobecnej grzybni, przyzywając Grzybowego Olbrzyma, by zgniótł twoich przeciwników.\n\nTyp: przywołanie\nCzas rzucania: 1 tura\nCzas przywołania: 5+1/20 SPT tur\nKoszt: 10 Energii\nZasięg: 8+1/20 PER\nSzansa: UM - 5",
      isPassive: false,
      puCost: 3,
    },
    "school:wielka_ksiega_grzybow:talent_do_grzybow": {
      name: "Talent do grzybów",
      description:
        "Daje dostęp do Drzewka talentów Grzybomanty. Gracz sam wybiera, z którego z Drzewek (Druida czy Grzybomanty) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 1,
    },
    "school:wielka_ksiega_grzybow:usypiajace_zarodniki": {
      name: "Usypiające Zarodniki",
      description:
        "Trafienia krytyczne wpływają teraz na zdolności Wielkiej Księgi Grzybów oraz rzuty Twoimi grzybami, a twoja szansa na trafienie krytyczne rośnie o 2%. Zamiast zwiększać obrażenia, powodują jednak Uśpienie (-10) u celów.",
      isPassive: true,
      puCost: 2,
    },
    "school:wielka_ksiega_grzybow:zarodnikowy_pocisk": {
      name: "Zarodnikowy Pocisk",
      description:
        "Ciskasz w cel pocisk z zarodników. Zadaje on celowi obrażenia przy trafieniu i połowę obrażeń w przypadku pomyślnego zniweczenia reakcją.\n\nTyp: pocisk\nObrażenia: 1d10+1/10 SPT [Natura]\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nZasięg: 6+1/20 PER\nSzansa: UM - 5",
      isPassive: false,
      puCost: 2,
    },
    "school:wielka_ksiega_grzybow:zgrzybialy_druid": {
      name: "Zgrzybiały Druid",
      description:
        "Na ciele Druida rosną liczne grzyby, które może zebrać. Na początku każdego dnia pojawia się na nim grzyb, który może zerwać. Wykonaj rzut (1d4) by określi, który z listy grzybów z „Grzybobrania” urósł tego dnia. Możesz go zebrać bez kosztu Punktu Przygotowania. Rosnące Grzyby czerpią siłę z zasobów Grzybomanty, przez co jego Maksymalna Energia spada o 1. Awanse (3): Na Druidzie rośnie więcej grzybów. Rzuć dodatkową kostką 1d4, by określić jaki inny grzyb z „Grzybobrania” rośnie dziś na Druidzie. Maksymalna Energia Grzybomanty spada ponownie o 1. Awanse (5): Na Druidzie rośnie więcej grzybów. Rzuć dodatkową kostką 1d4, by określić jaki inny grzyb z „Grzybobrania” rośnie dziś na Druidzie. Jeśli masz wykupione „Dobre Grzyby” lub „Niedobre grzyby”, zamiast tego rzuć 1d4 i zbierz grzyba z listy odpowiedniej zdolności. Maksymalna Energia Grzybomanty spada o 1.",
      isPassive: true,
      puCost: 2,
    },
    "school:wladza_nad_zwierzetami:aspekt_geparda": {
      name: "Aspekt Geparda",
      description:
        "Zwiększa zasięg wszystkich ruchów twoich i Towarzysza o 1.\n\nTyp: stan\nCzas rzucania: 1 tura\nKoszt: brak\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:wladza_nad_zwierzetami:aspekty_bestii": {
      name: "Aspekty Bestii",
      description:
        "Zwierzęcy Towarzysz czerpie również korzyści z aspektu wybranego przez Łowcę. W przypadku Aspektów, które i tak obejmują normalnie Towarzysza, bonus przez nie zapewniany jest podwajany.",
      isPassive: true,
      puCost: 1,
    },
    "school:wladza_nad_zwierzetami:drapieznik_doskonaly": {
      name: "Drapieżnik doskonały",
      description:
        "Zwiększa zasięg ruchu towarzysza o +1/+1/+1, jak również zapewnia dodatkowy bonus w zależności od typu:  Ofensywny – +3% szansy na trafienie krytyczne (Towarzysza i Łowcy);  Defensywny – +1 punkt pancerza;  Przebiegły – +1 dodatkową reakcję na turę. Awanse (4): Zwiększa Maksymalne Życie Towarzysza o +8. Awanse (8): Zapewnia Towarzyszowi +5 do szansy na sukces ataku/strzału podstawowego. Zwiększa obrażenia ataku/strzału podstawowego Towarzysza o +1. Awanse (12): Zapewnia Towarzyszowi dodatkowy bonus zależny od jego typu:  Ofensywny – zwiększa obrażenia ataku podstawowego o 1d4-1;  Defensywny – zapewnia dodatkowo +1 Pancerza, +5 do szansy na „Paradę”, jak również +4 Życia;  Przebiegły – zwiększa obrażenia „Trujących Ataków” do 4 punktów obrażeń na turę, jak również sprawia, że akcja „Bieg” wzmocniona „Zmianą Pozycji” nie generuje ataków okazji.",
      isPassive: true,
      puCost: 4,
    },
    "school:wladza_nad_zwierzetami:gniew_bestii": {
      name: "Gniew Bestii",
      description:
        "Zwiększa obrażenia zadawane przez Zwierzęcego Towarzysza o 1 i jego szansę na trafienie o 10.",
      isPassive: true,
      puCost: 2,
    },
    "school:wladza_nad_zwierzetami:rozkaz_szarzy": {
      name: "Rozkaz Szarży",
      description:
        "Zwierzak szarżuje na dużym dystansie, zadając obrażenia wszystkim celom w linii i mając szansę na ich ogłuszenie. Przemieszczenie nie generuje ataków okazji. Można użyć raz na 4 tury.\n\nTyp: komenda, translokacja, przeszycie, ogłuszenie (10),\nObrażenia: 1d10+1/10 AGY [fizyczne]\nCzas rzucania: 1 tura (zwierzaka), 0,5 tury (łowcy)\nZasięg: 3+1/20 AGY\nKoszt: 5 Energii\nSzansa: CHA+15",
      isPassive: false,
      puCost: 2,
    },
    "school:wladza_nad_zwierzetami:rozkaz_zabicia": {
      name: "Rozkaz zabicia",
      description:
        "Zwiększa szansę na trafienie twojego zwierzaka o 20% na kilka tur.\n\nTyp: komenda, wzmocnienie\nCzas działania: 3+1/20 CHA tury\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: CHA+30",
      isPassive: false,
      puCost: 2,
    },
    "school:wladza_nad_zwierzetami:skoordynowany_atak": {
      name: "Skoordynowany atak",
      description:
        "Ty i twój towarzysz razem atakujecie cel, zadając mu obrażenia. Cel musi być w zasięgu ataku/strzału podstawowego zarówno Łowcy jak i Towarzysza. Zdolność może zadawać obrażenia krytyczne, jednak zamiast zadawać 150% obrażeń, jej obrażenia rosną o 1d4+1. Zdolności można użyć nie częściej niż raz na 4 tury. Każde trafienie ataku/strzału podst. twojego Towarzysza (osiągnięto sukces na trafienie, niezależnie od reakcji celu) zmniejsza koszt Energii zdolności o 1.\n\nTyp: komenda, uderzenie/strzał\nObrażenia: 1d10+1d4+1/20 AGY + 1/10 CHA [fizyczne]\nCzas rzucania: 1 tura (Zwierzęcy Towarzysz), 0,5 tury (Łowca)\nKoszt: 4 Energii\nSzansa: 0,5 x (WS + MBB lub BS + MBS) + CHA + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:wladza_nad_zwierzetami:strzala_z_przyneta": {
      name: "Strzała z Przynętą",
      description:
        "Przygotowujesz strzałę z porcją pokarmu dla twojego zwierzaka. Jeśli strzał podstawowy wzmocniony tą zdolnością trafi w cel, kolejny atak/strzał podstawowy Towarzysza wymierzony w ten cel będzie miał szansę na sukces zwiększoną o 10 oraz obrażenia zwiększone o 1/20 CHA.\n\nTyp: wzmocnienie strzału\nCzas rzucania: darmowe\nKoszt: 1 Punkt Przygotowania + porcja pokarmu dla Towarzysza\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:wladza_nad_zwierzetami:sztuczka": {
      name: "Sztuczka",
      description:
        "Twój towarzysz może wykonać nagłą sztuczkę w czasie walki. Można użyć zdolności na poniższe sposoby:\n- Towarzysz może przeturlać się o 3 j. Jeśli wykonano z sukcesem, towarzysz odzyskuje 0,5 tury. Generuje Ataki Okazji.\n- Towarzysz może przemieścić się za istotę, z którą jest w zwarciu. Kolejny atak/strzał podstawowy który Towarzysz wyprowadzi w cel za który się przemieścił, będzie niemożliwy do zniweczenia reakcją.\n- Towarzysz może zamienić się z chętnym sojusznikiem (mogącym się przemieścić) w odległości do 2 j. miejscami. Nie generuje Ataków Okazji.\nSztuczki można użyć raz na 3 tury. Nie można użyć, kiedy Łowca jest nieprzytomny.\n\nTyp: translokacja\nCzas rzucania: 0,5 tury (Towarzysza), darmowe (Łowcy)\nKoszt: darmowe\nSzansa: CHA+30",
      isPassive: true,
      puCost: 0,
    },
    "school:wladza_nad_zwierzetami:trik": {
      name: "Trik",
      description:
        "Polecasz Towarzyszowi wykonać jakąś wyznaczoną akcję.\n\nTyp: komenda\nCzas rzucania: 1 tura\nSzansa: CHA+30+/-modyfikator za trudność Triku",
      isPassive: false,
      puCost: 1,
    },
    "school:wladza_nad_zwierzetami:wylizanie_ran": {
      name: "Wylizanie Ran",
      description:
        "Przywracasz punkty Życia swojego Zwierzęcego towarzysza do pełna. Można użyć jedynie poza walką.\n\nTyp: natychmiastowe\nCzas rzucania: 10 minut\nKoszt: wstrzymuje bazową regenerację Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:wladza_nad_zwierzetami:za_przykladem": {
      name: "Za Przykładem",
      description:
        "Zadanie wrogowi obrażeń krytycznych atakiem podstawowym lub strzałem podstawowym powoduje, że twój Zwierzęcy Towarzysz zaatakuje cel, wykonując w niego darmowy atak podstawowy (jeśli ma taką możliwość).",
      isPassive: true,
      puCost: 1,
    },
    "school:wladza_nad_zwierzetami:zabkowany_strzal": {
      name: "Ząbkowany strzał",
      description:
        "Wzmacniasz swój strzał podstawowy, by pobudzić dzikość Towarzysza. Jeśli strzał trafi w cel (nie zostanie zablokowany lub zniweczy reakcją), Towarzysz wyprowadzi w niego darmowy atak lub strzał podstawowy (o ile jest w zasięgu). Można użyć maksymalnie raz na turę.\n\nTyp: wzmocnienie strzału\nCzas rzucania: darmowe\nKoszt: 3 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:wladza_nad_zwierzetami:zwierzak_gruboskorny": {
      name: "Zwierzak Gruboskórny",
      description:
        "Zwiększa Pancerz zwierzaka o 1 i wartość jego Życia o 5+1/5 Poziomu.",
      isPassive: true,
      puCost: 2,
    },
    "school:wladza_nad_zwierzetami:zwierzecy_towarzysz": {
      name: "Zwierzęcy Towarzysz",
      description:
        "Pasywna: Łowca zawsze ma przy swoim boku Zwierzęcego Towarzysza. Posiada odrębną turę na wykonywanie akcji, bezpośrednio przed lub po Łowcy. Można wybrać jednego z trzech podstawowych typów towarzyszy. Dokładny gatunek zwierzęcia z jakim postać rozpoczyna grę jest wyborem gracza – jednak nie może być to zwierzę latające (do ustalenia z Mistrzem Gry).\nGdy Łowca traci przytomność, towarzysz musi zdać test na „Odwagę”, jeśli go nie zda, doznaje efektu „Strachu”. Łowca może porzucić i zmienić towarzysza.\nAktywna: Łowca próbuje oswoić napotkaną bestię. Stanie się ona jego nowym Towarzyszem (zamiast poprzedniego). Typ nowego towarzysza (ofensywny, defensywny, przebiegły) określa Mistrz Gry.\n\nTyp: natychmiastowe\nCzas rzucania: 30 minut\nKoszt: wstrzymuje regenerację Energii\nSzansa: CHA+15+/-odpowiedni modyfikator (3 rzuty – za każde 10 minut rzucania)",
      isPassive: true,
      puCost: 1,
    },
    "school:wladza_nad_zwierzetami:zwierzeta_pod_ochrona": {
      name: "Zwierzęta pod Ochroną",
      description:
        "Zwierzęcy Towarzysz regeneruje 2 punkt Życia za każdym razem, gdy zadaje wrogowi obrażenia atakiem lub strzałem podstawowym. Zwiększa maksymalne Życie Towarzysza o 6.",
      isPassive: true,
      puCost: 3,
    },
    "school:woda:banka": {
      name: "Bańka",
      description:
        "Przejrzysta sfera wody pokrywa wybraną chętną istotę, pozwalając jej swobodnie poruszać się i oddychać pod wodą, bez kontaktu z nią. Obrażenia, które obejmują pole na którym znajduje się postać powodują pęknięcie bańki (np. obrażenia mentalne, trucizny i klątwy nie przerywają efektu). Jeśli integralność bańki zostanie zaburzona, bańka pęknie.\nTyp: wzmocnienie\nCzas rzucania: 1 tura\nCzas działania: 8 godzin lub do czasu pęknięcia bańki\nKoszt: 3 Energii + wstrzymuje bazową regenerację energii podczas trwania zdolności.\nZasięg: 8+1/20 PER\nSzansa: UM+10\nAwanse (5): Bańka umożliwia niebitewne interakcje ze światem zewnętrznym bez uszkodzeń i może przetrwać (1/2 SPT) punktów obrażeń bez przerwania.\nAwanse (10): Bańka nie pęka przy otrzymaniu obrażeń. Szaman może celową ją odwołać, jako akcję darmową.",
      isPassive: false,
      puCost: 1,
    },
    "school:woda:dar_tronu_glebin": {
      name: "Dar Tronu Głębin",
      description:
        "Otrzymujesz Błogosławieństwo Łowcy Głębin. Kiedy masz otrzymać obrażenia, możesz przemienić część swojego ciała narażoną na nie w formę wodną, co sprawi, że otrzymasz ich jedynie połowę. Efekt jest darmową reakcją, która ma sukces pewny, a którą wykorzystać można raz na turę, maksymalnie 3+1/15 SPT razy dziennie. Dodatkowo, kiedy aktywny masz ten stan, twój przywołany Żywiołak (o ile nie jest to Żywiołak Ognia) regeneruje na początku każdej twojej tury 1 punkt Życia (2 punkty Życia, jeśli jest to Żywiołak Wody).\n\nTyp: stan\nCzas rzucania: 0,5 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:woda:deszcz_i_pioruny": {
      name: "Deszcz i Pioruny",
      description:
        'Podczas rzucania lub podtrzymywania zdolności "Burza z Piorunami", postać może rzucić zdolność „Leczący Deszcz” jako akcję darmową w ramach rzucania lub podtrzymywania Burzy (musi ona wtedy obejmować ten sam obszar, który zajmuje "Burza z Piorunami").',
      isPassive: true,
      puCost: 2,
    },
    "school:woda:duchowe_uzdrowienie": {
      name: "Duchowe uzdrowienie",
      description:
        "Przywraca postaci połowę jej brakujących punktów Życia. Wartość uzdrowienia nie może przekroczyć SPT rzucającego.\n\nTyp: natychmiastowe\nKoszt: 5 Energii, 1 Punkt Przygotowania\nCzas rzucania: 1 tura\nZasięg: 10+1/20 INT\nSzansa: UM – 5",
      isPassive: false,
      puCost: 2,
    },
    "school:woda:emisariusz_wody": {
      name: "Emisariusz Wody",
      description:
        "Zwiększa Odporność na Magię i Życie twoich Żywiołaków o 2. Zwiększa zasięg ”Wodnego Pocisku” i „Życiodajnej Wody” Żywiołaka Wody o 4. Zwiększa wartość obrażeń/leczenia z „Wodnego Pocisku” i „Życiodajnej Wody” o +2. Cele trafione „Wodnym Pociskiem” zostają Spowolnione (1,1), a cele „Życiodajnej Wody” otrzymują Ochronę (10).",
      isPassive: true,
      puCost: 0,
    },
    "school:woda:hydrosfera": {
      name: "Hydrosfera",
      description:
        "Zamykasz wybraną istotę (dużą lub mniejszą) w sferze wody, uniemożliwiając wykonywanie przez nią ruchu do czasu przerwania Hydrosfery. Przez kolejne 2 tury celu, sfera zacznie podtapiać cel – zmniejsza szansę wszystkich akcji poza testami na „Pływanie” o 15, oraz jeśli cel nie posiada przynajmniej „Pływanie (2)”, w swojej turze musi wykonać rzut na sukces „Pływania” (0,5 tury), a w razie porażki traci pozostałą część tury i zaczyna się topić, otrzymując obrażenia. W trakcie trwania zdolności, istota wewnątrz nie może być celem akcji ofensywnych (wówczas obrażenia przyjmuje Hydrosfera, a nie cel, działając podobnie do Osłony) oraz sama nie może wykonywać akcji ofensywnych w cele inne niż Hydrosfera. Po pęknięciu Hydrosfery, cel jest spowolniony (2,1) i odporny na działanie Hydrosfery przez kolejną godzinę.\n\nTyp: pocisk, spowolnienie (2,1)\nCzas rzucania: 0,5 tury\nCzas działania: 2 tury (celu)\nKoszt: 4 Energii\nObrażenia: 1d4 + liczba stopni porażki w teście na „Pływanie” [prawdziwe]\nŻycie Hydrosfery: 5+1/5 SPT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:woda:laska_kroczacego_z_duchami": {
      name: "Łaska Kroczącego z Duchami",
      description:
        "Jeśli użyłeś w tej turze zdolności o czasie rzucania przynajmniej 0,5 tury, możesz na jej koniec wykonać jedną darmową akcję „Ruch”.\nTyp: wzmocnienie\nKoszt: 2 Energii\nCzas rzucania: darmowe\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:woda:lawina": {
      name: "Lawina",
      description:
        "Ciskasz we wroga śnieżną zawieruchą, która zadaje obrażenia i unieruchamia trafione cele. Istota w centralnym punkcie może uniknąć obrażeń, ale nie może uniknąć spętania.\n\nTyp: pocisk, spętanie, obszarowe (3)\nObrażenia: 1d8+1+1/10 INT [Lód]\nCzas rzucania: 1 tura\nKoszt: 5 Energii\nZasięg: 10+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:woda:leczacy_deszcz": {
      name: "Leczący Deszcz",
      description:
        "Przywołujesz na obszarze przepełnione magiczną wodą chmury, z których padać zaczyna uzdrawiający deszcz. W momencie rzucenia z sukcesem zdolności, wszystkie przyjazne istoty na obszarze zostają uzdrowione. Efekt wystąpi również na początku dwóch kolejnych tur. Użycie zdolności, kiedy występują naturalne opady deszczu, ma koszt zmniejszony o 2 punkty Energii, jak również szansę na szansę na sukces użycia zwiększoną o +10. Zdolności można użyć nie częściej niż raz na 4 tury.\n\nTyp: natychmiastowe, obszarowe (20), efekt powtórny (2)\nWartość leczenia: 1d4+1\nCzas rzucania: 0,5 tury\nKoszt: 8 Energii\nZasięg: 10+1/10 PER\nSzansa: UM - 5",
      isPassive: false,
      puCost: 2,
    },
    "school:woda:orez_fal_oceanow": {
      name: "Oręż Fal Oceanów",
      description:
        "Wzmacnia broń Szamana, sprawiając, że ataki podstawowe spowalniają cel. Tylko jeden typ wzmocnienia oręża może być użyty na raz („Kruszyskalny Oręż”, „Oręż Ognistego Języka” albo „Oręż Fal Oceanów”).\n\nTyp: wzmocnienie, spowolnienie (2,1)\nCzas rzucania: darmowe\nKoszt: 2 Energii\nCzas działania: 3+1/20 SPT tur\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:woda:orez_laski_oceanow": {
      name: "Oręż Łaski Oceanów",
      description:
        "Ataki podstawowe wzmocnione „Orężem Fal Oceanów” przywracają 1 wybranemu sojusznikowi w promieniu do 5 j. 1 punkt Życia. Trafienie krytyczne atakiem podstawowym przywraca zamiast tego 2 punkty Życia.",
      isPassive: true,
      puCost: 1,
    },
    "school:woda:pocisk_wody": {
      name: "Pocisk Wody",
      description:
        "Wytwarzasz kulę z wody, którą wystrzeliwujesz we wskazanego wroga. Trafiony cel zostaje spowolniony. Koszt użycia wzrasta o 1, kiedy znajdujesz się na pustyni lub strefie wulkanicznej.\n\nTyp: pocisk, spowolnienie (1,1)\nObrażenia: 1d8+1/15 INT [Natura]\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 10+1/20 PER\nSzansa: UM + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:woda:pomniejszy_duch_wody": {
      name: "Pomniejszy Duch Wody",
      description:
        "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Wody. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów. Możesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie (zajmuje to 0,5 tury i jest akcją pewną „Inne”). Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Tronu Głębi, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Neptulona.\nDuszek może:\n• Komunikować się z Tobą werbalnie i telepatycznie (i wzajemnie), o ile znajdujecie się od siebie w zasięgu do 20 jednostek (metrów).\n• Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.\n\nTyp: przywołanie, prawdziwe\nCzas rzucania: 10 minut\nCzas przywołania: 3+1/20 SPT tur\nKoszt: brak\nZasięg: 1,5 j.\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:woda:przyplyw": {
      name: "Przypływ",
      description:
        "Kiedy uzdrawiająca fala przywraca swojemu celowi życie, zyskujesz ładunek „Przypływu”. Generuje ona liczbę ładunków równą liczbie uleczonych celów. Kiedy zbierzesz 7 ładunków, możesz je zużyć, by rzucić 1 „Uzdrawiającą Falę” bez kosztu Energii i jako akcję darmową. Darmowe użycie „Uzdrawiającej Fali” oczyszcza jej cele.",
      isPassive: true,
      puCost: 2,
    },
    "school:woda:rytual_stworzenia_wody": {
      name: "Rytuał Stworzenia Wody",
      description:
        "Wytwarzasz 100 litrów krystalicznie czystej wody. Możesz wytworzyć je w beczce lub innym zbiorniku, lecz nie możesz dzielić tej wody automatycznie w momencie tworzenia – np. napełniając przy użyciu zdolności 100 osobnych butelek litrowych. Jeśli nie wytwarzasz wody w zbiorniku, po zakończeniu rzucania zaklęcia materializuje się ona jako wielka kula w promieniu do półtora metra od Ciebie. Można użyć w czasie 1 tury, wymaga to jednak wtedy zużycia 1 Punktu Przygotowania.\n\nTyp: przywołanie\nCzas rzucania: 10 minut\nKoszt: wstrzymuje bazową regenerację energii na czas rzucania zdolności\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:woda:strumien_gejzeru": {
      name: "Strumień Gejzeru",
      description:
        "Wystrzeliwujesz promień, który zadaje obrażenia pierwszemu trafionemu celowi w linii i odrzuca go o 1d4+1 j. (jeśli cel jest duży lub mniejszy). Jeśli odrzucony cel trafi w ścianę (lub inną przeszkodę terenową), będzie musiał wykonać test na Ogłuszenie (0), a jeśli w inną istotę, obie będą musiały zdać test na Ogłuszenie (-10).\n\nTyp: pocisk, przebijające\nObrażenia: 1d6+1/20 INT [Natura]\nKoszt: 5 Energii\nCzas rzucania: 0,5 tury\nZasięg: 8+1/20 INT\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:woda:tarcza_orzezwiajacych_wod": {
      name: "Tarcza Orzeźwiających Wód",
      description:
        "Otacza sojusznika tarczą z wodnych kul. Na początku kolejnej tury Szamana tarcza pęka, spowalniając wszystkie wrogie istoty na obszarze rozbłysku wokół celu użycia tarczy. Za każdym razem, gdy cel objęty tarczą otrzymuje obrażenia (nie własne), regeneruje on 1 punkt Energii. Jeśli tarcza objęła rozbłyskiem przynajmniej 3 wrogów, przywraca swojemu celowi 1d4 Życia. Można użyć na sobie. Można użyć raz na turę.\n\nTyp: natychmiastowe, spowolnienie (2,1)\nKoszt: 5 Energii\nCzas rzucania: darmowe\nZasięg: 6+1/20 INT\nSzansa: UM + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:woda:totem_przeplywu_many": {
      name: "Totem Przepływu Many",
      description:
        "Przywołujesz totem, który przywraca Energię wszystkim pobliskim celom. Utrzymuje się 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Można użyć raz na walkę. Totem ma 5 punktów Życia i 1 punkt pancerza.\nTyp: przywołanie\nKoszt: 4 Energii\nZasięg: 3\nCzas rzucania: 0,5 tury\nSzansa: UM\nEfekt: Na koniec tury Szamana, totem przywraca wszystkim pobliskim (2,5 j.) istotom 1 punkt Energii.\nCzas działania: 3 Tury",
      isPassive: false,
      puCost: 2,
    },
    "school:woda:totem_uzdrawiajacej_glebi": {
      name: "Totem Uzdrawiającej Głębi",
      description:
        "Przywołujesz totem, który przywraca Życie wszystkim pobliskim celom. Utrzymuje się przez 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Na raz może być aktywny 1 totem danego typu. Totem ma 5 punktów Życia i 1 punkt pancerza.\nTyp: przywołanie\nKoszt: 5 Energii\nZasięg: 3\nCzas rzucania: 0,5 tury\nSzansa: UM\nEfekt: Na koniec tury Szamana, totem przywraca wszystkim pobliskim (rozbłysk) sojusznikom 1d4+1/20 INT punktów Życia.\nCzas działania: 3 Tury",
      isPassive: false,
      puCost: 2,
    },
    "school:woda:totem_zyciodajny": {
      name: "Totem Życiodajny",
      description:
        "Przywołujesz totem, który przywraca Życie rannemu celowi. Na raz może być aktywny 1 totem danego typu. Totem ma 5 punktów Życia i 1 punkt pancerza.\n\nTyp: przywołanie\nKoszt: 3 Energii\nZasięg: 3\nCzas rzucania: 0,5 tury\nSzansa: UM + 10\nEfekt: Na koniec tury Szamana, totem może przywrócić (wybranemu) rannemu celowi 3+1/20 INT punkty Życia.\nSzansa na uzdrowienie: 67 %\nZasięg: 6+1/20 INT\nCzas działania: 3 Tury",
      isPassive: false,
      puCost: 1,
    },
    "school:woda:uzdrawiajaca_fala": {
      name: "Uzdrawiająca Fala",
      description:
        "Fala uzdrawiającej wody przywraca wybranemu sojusznikowi punkty Życia. Za każde 2 nadliczbowe punkty sukcesu, zdolność wyleczyć może dodatkowego sojusznika. Nie można rzucić na siebie, lecz może się odbić z powrotem w Szamana.\n\nTyp: natychmiastowe\nWartość leczenia: 1d6+1/20 INT\nKoszt: 3 Energii\nCzas rzucania: 1 tura\nZasięg: 10+1/20 INT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:woda:uzdrowienie_przodkow": {
      name: "Uzdrowienie Przodków",
      description:
        "Przywracasz sojusznika (nie siebie) do pełni Życia. Wartość uzdrowienia nie może przekroczyć INT + SPT rzucającego. Można użyć raz na dzień.\n\nTyp: natychmiastowe\nCzas rzucania: 0,5 tury\nKoszt: 7 Energii\nZasięg: 10+1/20 INT\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:woda:woda_kontrola_wody": {
      name: "Kontrola Wody",
      description:
        "Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczającą Cię niemagiczną wodę. Możesz używać tej zdolności na poniższe sposoby:\n• Możesz sprawić, że woda na polu 1 j. ochłodzi się lub ociepli o 10 stopni.\n• Możesz sprawić, że woda o objętości max. 1 metra sześciennego na polu powierzchni maksymalne metra kwadratowego rozstąpi się z niego na okoliczne pola, pozostawiając jedynie ślad wilgoci. Woda wróci na miejsce po upływie minuty lub wcześniej, jeśli Szaman tego zażyczy.\n• Możesz sprawić, by woda nad powierzchnią o polu 1 metra sześciennego zaczęła się skraplać, wywołując powstanie rosy / mżawki (zależnie od stopnia wilgotności powietrza).\n\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 10\nSzansa: pewna",
      isPassive: false,
      puCost: 0,
    },
    "school:woda:wodospad": {
      name: "Wodospad",
      description:
        "Używasz mocy Duchów Wody, by przywołać z Tronu Głębin ścianę czystej wody (3x1 j.). W momencie przywołania z nieba spada potężna masa wody (liczy się jako pocisk), który zadaje dotkliwe obrażenia – istota chcąca wykonać reakcję unik, musi mieć możliwość opuszczenia obszaru Wodospadu tym ruchem. Każda istota, która rozpoczyna turę lub przejdzie przez pola na terenie objętym Wodospadem otrzymuje obrażenia (natychmiastowe) i zostaje objęta spowolnieniem (1,2). Wodospad utrzymuje się przez 3 tury. Po przywołaniu z sukcesem, nie można użyć ponownie zdolności przez 5 tur.\n\nTyp: przywołanie, pocisk, natychmiastowe, spowolnienie (1,2)\nObrażenia (pierwotne, pocisk): 2d6+1/15 INT\nObrażenia (natychmiastowe): 1d6+1/15 INT\nKoszt: 9 Energii, 2 Kondycji\nCzas rzucania: 1 tura\nZasięg: 8+1/20 INT (do środka obszaru 3x1 Wodospadu)\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:wsparcie:analiza_postepowania_leczniczego": {
      name: "Analiza postępowania leczniczego",
      description:
        "Za każdym razem, gdy postać używa z sukcesem zdolności „Defibrylacja” lub „Procedury leczenia bojowego”, aktywuje efekt „Mechanizmu: Stacja uzdrawiająca” lub wykonuje rzut na uzdrowienie wywołany miksturą, zyskuje ładunek „Analizy Leczenia”. Postać może posiadać maksymalnie ilość ładunków równą 1/5 INT. Postać traci 1 ładunek za każde 10 minut spędzone poza walką. Postać może zużyć jako akcja darmowa 3 ładunki, by skrócić czas użycia kolejnej zdolności leczącej z tej Księgi o 0,5 tury, jak również zwiększyć szansę na jej sukces o +10 (zarówno skrócenie czasu użycia, jak i bonus do szans mogą się kumulować).",
      isPassive: true,
      puCost: 1,
    },
    "school:wsparcie:awaryjny_defibrylator": {
      name: "Awaryjny Defibrylator",
      description:
        'Możesz zamontować na sojuszniku Awaryjny Defibrylator o wadze 0,5 j., który w momencie utraty przytomności lub życia aktywuje się, obejmując go zdolnością "Defibrylacja". Pozostanie na dodatniej Puli Życia pozwala utrzymać się na nogach - cel nie zostaje Powalony i odzyskuje przytomność. Po użyciu, Awaryjny Defibrylator wyładowuje się - można naładować go, używając na nim zdolności "Defibrylacja" lub „Protokół Szokowego Uzdrowienia”. Jeśli Defibrylator nie zostanie użyty lud doładowany, rozładuje się automatycznie po 6+1/10 INT godzinach od założenia lub ostatniego naładowania.\n\nTyp: inne\nKoszt: 4 Energii, 2 Złomu, 1 Punkt Przygotowania\nCzas rzucania: 1 tura\nSzansa: Majsterkowanie',
      isPassive: false,
      puCost: 3,
    },
    "school:wsparcie:bariera_energii": {
      name: "Bariera Energii",
      description:
        "Chronisz sojusznika osłoną technologicznej energii. Każde kolejne użycie zdolności ma koszt Energii, jak i wartość Osłony zwiększone o +1 (efekt resetuje się w ciągu 1 minuty poza walką). Osłona utrzymuje się do 1+1/20 INT tur. Można użyć w tej samej turze obok innej zdolności z Księgi Ochrony. Można użyć nie częściej niż raz na turę.\n\nAwanse (4): zdolności można użyć jako akcji darmowej, jednak jej szansa na sukces zmniejszona jest wtedy do +10 (zamiast +30), a koszt Energii zwiększony o dodatkowe +1.\n\nTyp: natychmiastowe, osłona\nWartość leczenia: 1d4+1/10 INT\nCzas rzucania: 0,5 tury\nZasięg: 4+1/10 INT\nKoszt: 1 Energii\nSzansa: Majsterkowanie + 30",
      isPassive: false,
      puCost: 1,
    },
    "school:wsparcie:defibrylacja": {
      name: "Defibrylacja",
      description:
        "Postać wywołuje wyładowanie energii elektrycznej, które przywraca do sił wybrany cel. Leczenie wobec nieprzytomnego celu zwiększone jest do 200%. Każde kolejne użycie zdolności wobec tego samego celu w ciągu godziny ma wartość leczenia zmniejszoną o -2.\n\nTyp: natychmiastowe\nWartość leczenia: 1d6+1/15 INT\nCzas rzucania: 0,5 tury\nZasięg: 1,5 j.\nKoszt: 3 Energii\nSzansa: Majsterkowanie + 15",
      isPassive: false,
      puCost: 1,
    },
    "school:wsparcie:doczepy_rakietowe": {
      name: "Doczepy rakietowe",
      description:
        'Zwiększasz zasięg ruchów wybranego celu w zasięgu o +1/+2/+3 na 2 tury. Cel może jako darmowa reakcja, wykonać natychmiastowo akcję "Ruch". Jeśli cel nosi Projekt: Rakietowe Buty, koszt Złomu wynosi 0, a zasięg użycia wynosi 20 j.\n\nTyp: wzmocnienie\nKoszt: 2 Energii, 1 Złomu\nCzas rzucania: 0,5 tury\nZasięg: 5 j.\nSzansa: Majsterkowanie+5',
      isPassive: false,
      puCost: 2,
    },
    "school:wsparcie:elektrostymulacja": {
      name: "Elektrostymulacja",
      description:
        "Wzmacniasz działanie wybranego „Projektu: Moduł Eureka”, zwiększając możliwości mentalne sojusznika. Wybrana przez Ciebie istota nosząca Moduł Eureka otrzymuje bonus +10 do rzutów na Koncentrację, a wszystkie rzuty wykonane przez postać bazujące na Inteligencji (w tym potencjalnie na Umiejętności Magiczne) wykonywane są 2 razy i wybierany jest korzystniejszy wynik. Efekt trwa przez 2 tury celu. W momencie skończenia czasu działania zdolności cel musi wykonać test na Inteligencję – jeśli nie zda jego umysł staje się przeciążony i nie może zostać wybrany jako cel użycia tej zdolności przez 6 godzin.\n\nTyp: wzmocnienie\nKoszt: 3 Energii\nCzas rzucania: 0,5 tury\nCzas trwania: 2 tury (celu)\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:wsparcie:mechanizm_stacja_leczenia_obszarowego": {
      name: "Mechanizm: Stacja leczenia obszarowego",
      description:
        "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by mechanizm zyskał możliwości użycia alternatywnego efektu leczenia:\n\nEfekt: Na koniec tury Majstra, Mechanizm może przywrócić wszystkim rannym sojusznikom w zasięgu 1d4+2+1/20 INT punktów Życia.\nSzansa na uzdrowienie: 67%\nZasięg uzdrowienia: 2+1/20 INT",
      isPassive: true,
      puCost: 2,
    },
    "school:wsparcie:mechanizm_stacja_profilaktyki_obrazen": {
      name: "Mechanizm: Stacja profilaktyki obrażeń",
      description:
        "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by mechanizm nakładał na cel swojego uzdrowienia osłonę o wartości 3+1/20 INT lub zwiększa wartość obecnej osłony o +1/20 INT. Osłona resetuje się po upływie 2 tur lub utrzymuje się do końca trwania efektu, który wywołał osłonę (w przypadku zwiększenia wartości osłony z innego źródła). Dodatkowo, na koniec każdej tury Majstra, Stacja uzdrawiająca otrzymuje osłonę o wartości 6+1/20 INT, która utrzymuje się do końca kolejnej tury.",
      isPassive: true,
      puCost: 2,
    },
    "school:wsparcie:mechanizm_stacja_uzdrawiajaca": {
      name: "Mechanizm: Stacja uzdrawiająca",
      description:
        "Postać rozstawia maszynę, która jest w stanie przywracać punkty Życia danemu celowi. Mechanizm na 20 punktów Życia, 4 punkty Pancerza i ma rozmiar „średni”. Po upływie czasu działania Mechanizmu kończy się zasilanie efektu leczącego (mechanizm przestaje działać), jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki mechanizm nie został zniszczony, Majster odzyskuje 1 punkt Złomu.\n\nTyp: przywołanie\nCzas rzucania: 0,5 tury\nZasięg: 3 j.\nKoszt: 2 Energii, 1 Złom\nSzansa: Majsterkowanie + 15\nCzas działania: 5 tur\nEfekt: Na koniec tury Majstra, Mechanizm może przywrócić (wybranemu) rannemu celowi 1d6+2+1/20 INT punkty Życia.\nSzansa na uzdrowienie: 67%\nZasięg uzdrowienia: 6+1/20 INT",
      isPassive: false,
      puCost: 1,
    },
    "school:wsparcie:oslepiajace_flary": {
      name: "Oślepiające Flary",
      description:
        "Uzdrawianie siebie i sojuszników przez Majstra zapewnia ładowanie mechanizmów generujących flary. Kiedy postać uzdrowi w ciągu walki 25 punktów Życia, zyskuje 1 ładunek „Flar”. Kiedy postać używa zdolności „Pocisk Oślepiający”, może zużyć posiadane przez siebie ładunki „Flar” (dowolną wybraną ilość), by za każdy z nich móc wystrzelić pocisk w 1 dodatkowy cel za każdy zużyty ładunek.",
      isPassive: true,
      puCost: 1,
    },
    "school:wsparcie:oslona_awaryjna": {
      name: "Osłona awaryjna",
      description:
        "Postać może użyć zdolności „Bariera Energii” jako darmowej reakcji, bez kosztu Energii. Efekt tej zdolności pasywnej można aktywować nie częściej niż raz na 10 minut. Takie użycie zdolności liczy się względem określenia wartości osłony (obecnej i przyszłych), jak również kosztu kolejnych użyć. Awanse (4): wartość osłony zapieniana przez „Barierę Energii” wzrasta o +1.",
      isPassive: true,
      puCost: 2,
    },
    "school:wsparcie:perfekcyjne_zarzadzanie_czasem_i_srodkami_leczniczymi": {
      name: "Perfekcyjne zarządzanie czasem i środkami leczniczymi",
      description:
        "Pasywna: zwiększa maksymalną Energię postaci o +1/5 INT. Kiedy postać uzdrowi cel zdolnością „Procedury leczenia bojowego”, regeneruje 1 punkt Energii za każde 2 nadliczbowe stopnie sukcesu osiągnięte przy użyciu tej zdolności. Aktywna: postać przygotowuje się, by udzielić celowi szybkiej pomocy medycznej. Kiedy postać znajduje się w odległości nie większej niż 2+1/20 AGY od sojusznika, którego poziom życia jest mniejszy lub równy 50% wartości maksymalnej, może użyć tej zdolności by móc wykonać darmową akcję „Ruch” na wolne pole przyległe do celu. Jeśli Majster nie uzdrowi sojusznika do którego się przemieścił do końca trwania swojej następnej tury, traci on dodatkowo 3 punkty Kondycji (jeśli postać nie ma już dostatecznej ilości Kondycji, otrzymuje 5 punktów obrażeń prawdziwych za nadliczbowy punkt Kondycji).\n\nTyp: translokacja\nCzas rzucania: darmowe\nZasięg ruchu: 2+1/20 AGY j.\nKoszt: 2 Kondycji\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:wsparcie:pocisk_oslepiajacy": {
      name: "Pocisk Oślepiający",
      description:
        "Postać używa jednego ze swoich urządzeń, by wystrzelić we wroga w zasięgu pocisk generujący rozbłysk światła. Trafiona postać (wykonano rzut na obrażenia) musi wykonać darmowy rzut na Koncentrację z karą -20. Jeśli cel nie zda tego rzutu, zostaje oślepiony – do końca swojej najbliższej tury, ilekroć cel wykonuje akcję typu „atak”, „strzał” lub „pocisk”, wykonuje on rzut 2-krotnie i wybiera gorszy wynik. Jeśli cel nie zdał testu na Koncentrację w zakresie 96-100, efekt oślepienia jest wydłużony o dodatkową turę.\n\nTyp: pocisk, przebijające\nObrażenia: 2d4+1/20 INT [Ogień]\nCzas rzucania: 1 tura\nZasięg: 10+1/20 INT\nKoszt: 3 Energii\nSzansa: Majsterkowanie + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:wsparcie:procedury_leczenia_bojowego": {
      name: "Procedury leczenia bojowego",
      description:
        "Dzięki swojemu analitycznemu umysłowi i dostępowi do najlepszego sprzętu postać wykonuje w niezrównanym tempie procedury lecznicze na celu w zwarciu (można użyć na sobie). Wartość uzdrowienia zapewniana przez zdolność wzrasta o +1 za każdy nadliczbowy stopień sukcesu rzutu.\n\nTyp: natychmiastowe\nWartość leczenia: 1d8+1\nCzas rzucania: 1 tura\nZasięg: 1,5 j.\nKoszt: 1 Energii\nSzansa: Pierwsza Pomoc & Medycyna + 20",
      isPassive: false,
      puCost: 1,
    },
    "school:wsparcie:protokol_szokowego_uzdrowienia": {
      name: "Protokół Szokowego Uzdrowienia",
      description:
        "Postać wywołuje na znaczącym obszarze wokół siebie rozbłysk energii elektrycznej, która przywraca siły sojusznikom w zasięgu, jak również rani wrogów w zasięgu, zadając im obrażenia prawdziwe. Leczenie wobec nieprzytomnego celu zwiększone do 200%. Można użyć nie częściej niż raz na 3 tury.\n\nTyp: natychmiastowe, przebijające\nWartość leczenia: 2d6-2+1/15 INT\nObrażenia: 1d6+1/20 INT [Błyskawica]\nCzas rzucania: 0,5 tury\nZasięg: 4+1/15 INT\nKoszt: 7 Energii\nSzansa: Majsterkowanie + 5",
      isPassive: false,
      puCost: 3,
    },
    "school:wsparcie:stacja_intensywnej_terapii": {
      name: "Stacja intensywnej terapii",
      description:
        "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by potencjał uzdrowienia mechanizmu zwiększył się. Kiedy stacja uzdrawia cel, który został uzdrowiony przez Stację uzdrawiającą w ciągu poprzedniej tury, wartość leczenia stacji dla tego celu jest zwiększona o +1 na okres 1 minuty (zwiększenie wartości następuje przed wykonaniem rzutu na wartość uzdrowienia). Efekt może kumulować się maksymalnie do wartości +1/10 INT.",
      isPassive: true,
      puCost: 2,
    },
    "school:wsparcie:stacja_mobilnego_leczenia": {
      name: "Stacja mobilnego leczenia",
      description:
        "Kiedy postać używa zdolności „Mechanizm: Stacja uzdrawiająca” może zwiększyć koszt tej zdolności o +2 Energii, by mechanizm zyskał możliwości przemieszczania się. Raz w ciągu tury Majster może jako akcja darmowa nakazać Stacji uzdrawiającej przemieszczenie się o 3+1/20 INT jednostek – ruch ten może wywoływać potencjalne ataki okazji. Tak wzmocniona Stacja zyskuje również możliwość wykonywania reakcji „Unik” z szansą równą 30%. Stacja może wykonać maksymalnie dwie takie reakcje na turę.",
      isPassive: true,
      puCost: 2,
    },
    "school:wsparcie:wyzsze_napiecia": {
      name: "Wyższe napięcia",
      description:
        "Zwiększa wartość uzdrowienia „Defibrylacji” do 1d8+1/15 INT. Awanse (3): kiedy postać używa zdolności „Defibrylacja” (zdaje test na szansę zdolności), może ona podjąć decyzję by dopłacić 1 punkt Energii, by zwiększyć wartość uzdrowienia o 1d4. Awanse (6): zwiększa wartość uzdrowienia „Defibrylacji” do 1d8+1/10 INT.",
      isPassive: true,
      puCost: 1,
    },
    "school:zabojstwo:cios_ponizej_pasa": {
      name: "Cios poniżej pasa",
      description:
        "Doskakuje do wroga i zdaje przeciwnikowi dotkliwe obrażenia. Ma szansę na ogłuszenie celu. Można użyć tylko z ukrycia. Zasięg doskoku to 3+1/20 AGY. Nie wymaga broni do walki wręcz.\n\nTyp: uderzenie, ogłuszenie (10), translokacja\nObrażenia: 1d6+1/10 AGY [fizyczne]\nCzas rzucania: darmowe\nKoszt: 5 Energii\nZasięg: 3+1/20 AGY\nSzansa: WS + MBB + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:zabojstwo:dobijajacy_strzal": {
      name: "Dobijający Strzał",
      description:
        "Wykonujesz precyzyjny strzał, mający na celu dobić przeciwnika. Unieprzytomnienie lub zabicie wroga Dobijającym Strzałem powoduje odzyskanie 1d4+1 Energii i 1 ładunku Kombinacji. Zadaje 200% obrażeń w nieprzytomne lub powalone cele.\n\nTyp: strzał\nObrażenia: 1d12+2+1/10 PER\nCzas rzucania: darmowe\nKoszt: 2 Energii (broń dwuręczna)/6 Energii (broń jednoręczna), 4 ładunki Zabójczej Kombinacji\nSzansa: BS+MBS+10\nZasięg: równy strzałowi podstawowemu",
      isPassive: false,
      puCost: 0,
    },
    "school:zabojstwo:garota": {
      name: "Garota",
      description:
        "Doskakuje do wroga, zdaje przeciwnikowi dotkliwe obrażenia i wycisza go na 1 turę. Można użyć tylko z ukrycia. Zasięg doskoku to 3+1/20 AGY. Nie wymaga broni do walki wręcz. Wymaga garoty.\n\nTyp: uderzenie, wyciszenie (1), translokacja\nObrażenia: 1d10+1/10 AGY [fizyczne]\nCzas rzucania: darmowe\nKoszt: 5 Energii\nZasięg: 3+1/20 AGY\nSzansa: WS + MBB + 5",
      isPassive: false,
      puCost: 2,
    },
    "school:zabojstwo:krytyczne_podejscie": {
      name: "Krytyczne podejście",
      description:
        "Kiedy wyprowadzasz rzut na atak lub strzał podstawowy w zakresie równym lub mniejszym połowie wartości trafienia krytycznego (zaokrąglonej w dół), akcja ta zada 200% obrażeń (zamiast 150%).",
      isPassive: true,
      puCost: 1,
    },
    "school:zabojstwo:matactwo": {
      name: "Matactwo",
      description:
        "Możesz jednorazowo użyć zdolności wymagającej ukrycia, mimo znajdowania się poza Ukryciem. Można użyć raz na 4 tury.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 2 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:zabojstwo:plan_zapasowy": {
      name: "Plan Zapasowy",
      description:
        "Przywracasz sobie 2 punkty Kondycji.\n\nTyp: wzmocnienie\nCzas rzucania: darmowe\nKoszt: 1 Punkt Przygotowania\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:zabojstwo:profesjonalny_zlodziej": {
      name: "Profesjonalny złodziej",
      description:
        "Dzięki swojej finezji i doskonale wyostrzonym zmysłom, Łotr opanował profesjonalnie umiejętność włamywania się. Ilekroć Łotr poświęca na otwarcie zamka za pomocą umiejętności „Otwieranie zamków” przynajmniej minutę, wykonuje dwa rzuty na sukces i wybiera korzystniejszy wynik.",
      isPassive: true,
      puCost: 0,
    },
    "school:zabojstwo:przygotowanie": {
      name: "Przygotowanie",
      description:
        "Pierwsza zdolność zadająca obrażenia użyta przez łotra w turze, ma dodatkowo 10% szansy na sukces i zadaje +2 obrażeń.",
      isPassive: true,
      puCost: 2,
    },
    "school:zabojstwo:rozjatrzenie": {
      name: "Rozjątrzenie",
      description:
        'Wpuszczasz silną truciznę przy kolejnym ataku/strzale podstawowym, zadając obrażenia prawdziwe co turę. Wszystkie efekty "Trucizn na Bronie" na celu Rozjątrzenia trwają aż do zakończenia trwania efektu Rozjątrzenia.\n\nTyp: wzmocnienie ataku/wzmocnienie strzału, obrażenia w czasie (3), prawdziwe\nObrażenia: 1d8 + 1/20 AGY\nCzas rzucania: darmowe\nKoszt: 2 Energii, 4 ładunki Zabójczej Kombinacji\nSzansa: pewne',
      isPassive: false,
      puCost: 0,
    },
    "school:zabojstwo:skrytobojca": {
      name: "Skrytobójca",
      description:
        "Jeśli korzystasz z dwóch sztyletów, możesz wykonywać kombinacje ataków niedostępne mniej subtelnym łotrom. Zadanie obrażeń wrogowi przy pomocy ataku podstawowego sztyletem (wykonany był rzut na obrażenia) generuje ładunek „Skrytobójstwa”. Kiedy masz 3 ładunki, twój kolejny atak podstawowy sztyletem który zada obrażenia, zużyje automatycznie wszystkie ładunki i sprawi, że obrażenia te będą prawdziwe. Atak, który zużywa zebrane ładunki „Skrytobójstwa”, sam nie generuje ładunku. Ładunki są tracone, jeśli w ciągu 30 sekund nie wykonałeś ataku podstawowego sztyletem.",
      isPassive: true,
      puCost: 1,
    },
    "school:zabojstwo:strzal_w_tyl_glowy": {
      name: "Strzał w tył głowy",
      description:
        "Podczas użycia Ataku Okazji możesz wykonać strzał podstawowy (zamiast podstawowego ataku wręcz) w cel; ta zdolność jest wyraźnym wyjątkiem od zasady, że Atak Okazji domyślnie wykonuje się jako podstawowy atak wręcz.",
      isPassive: true,
      puCost: 1,
    },
    "school:zabojstwo:substancja_usypiajaca": {
      name: "Substancja Usypiająca",
      description:
        "Doskakujesz do wroga i wywołujesz test na Uśpienie (10). Można użyć tylko z ukrycia. Zasięg doskoku to 3+1/20 AGY. Nie wymaga broni do walki wręcz.\n\nTyp: uderzenie, uśpienie (10), translokacja\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nZasięg: 3+1/20 AGY\nSzansa: WS + MBB + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:zabojstwo:szczescie_zabojcy": {
      name: "Szczęście Zabójcy",
      description: "Daje dodatkowy Punkt Przeznaczenia.",
      isPassive: true,
      puCost: 1,
    },
    "school:zabojstwo:trucizny_na_bronie": {
      name: "Trucizny na Bronie",
      description:
        "Łotr zyskuje możliwość wytworzenia i użycia na swoje bronie trucizn, które będą wpływać na ataki podstawowe zadane tą bronią. Na raz możesz mieć 1 truciznę na broni.\n\nWytworzenie Trucizny:\nWytwarzasz szkodliwą substancję i napełniasz fiolkę lub inne niewielkie naczynie. Przy wytwarzaniu wybierz jedną z trucizn z tabeli poniżej. Każda taka dawka trucizny waży 0,1 jednostki.\nKoszt: 1 Punkt Przygotowania\nCzas rzucania: 15 minut\nSzansa: pewne\n\nTrucizna:\nPrzeciwkrzepliwa: Po otrzymaniu obrażeń, wartość leczenia, jaką zraniony cel otrzymuje, jest obniżona o 3. Efekt nie kumuluje się. Efekt działa do początku kolejnej tury Łotra.\nDezorientacji: Cel zraniony tą bronią, będzie miał obniżoną szansę na sukces wszystkich akcji i reakcji o 5. Efekt nie kumuluje się. Efekt działa do początku kolejnej tury Łotra.\nMartwicza: Cel zraniony tą bronią otrzymuje na początku swojej tury 1 punkt prawdziwych obrażeń [Natura]. Efekt nie kumuluje się. Efekt kończy się od razu, po zadaniu celowi obrażeń.\nNiestabilnej Magii: Atak bronią zatrutą tą trucizną zadaje o +1 obrażeń więcej, jak również liczy się jako atak magiczny.\n\nUżycie Trucizny:\nZamaczasz wybraną broń w truciźnie, którą przy sobie posiadasz. Trucizna utrzymuje się na broni przez okres 1 minuty lub do czasu zadania obrażeń 6 razy atakami podstawowymi tą bronią (wykonany rzut na obrażenia, niezależnie od przebicia pancerza celu). Cel zostaje objęty efektem trucizny tylko, jeśli atak sprawił, że cel stracił choć jeden punkt życia.\n (Alternatywnie zanurzyć możesz w truciźnie 6 sztuk amunicji do broni zasięgowej. Wystrzelony strzał podstawowy z trucizną jest tracony w razie niepowodzenia trafienia celu. Inne szczegóły bez zmian)\nKoszt: 1 dawka Trucizny\nCzas rzucania: 0,5 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:zabojstwo:vendetta": {
      name: "Vendetta",
      description:
        "Oznaczasz cel. Za każdym razem, gdy twój atak podstawowy lub strzał podstawowy trafia w cel, koszt następnego użycia zdolności „Wypatroszenie” (lub „Patroszący Strzał”) jest zmniejszony o 1. Jednocześnie może być oznaczony tylko 1 cel. Utrzymuje się do śmierci celu lub przez 10 minut.\n\nTyp: natychmiastowe, klątwa\nCzas rzucania: darmowe\nKoszt: 5 Energii\nSzansa: pewne",
      isPassive: false,
      puCost: 2,
    },
    "school:zabojstwo:wykrwawienie": {
      name: "Wykrwawienie",
      description:
        "Zadanie obrażeń atakiem lub strzałem podstawowym zwiększa obrażenia zadawane przez Ciebie w ten cel o 1/20 PER. Efekt utrzymuje się do końca tury Łotra. Efekt nie kumuluje się.",
      isPassive: true,
      puCost: 2,
    },
    "school:zabojstwo:wypatroszenie": {
      name: "Wypatroszenie",
      description:
        "Zdaje przeciwnikowi dotkliwe obrażenia. Może generować trafienia krytyczne. Można użyć maksymalnie 2 razy w przeciągu tury. Aby użyć, cel musiał w tej turze otrzymać od Ciebie obrażenia.\n\nTyp: uderzenie\nObrażenia: 1d8+1/20 AGY [fizyczne]\nCzas rzucania: darmowe\nKoszt: 3 Energii\nSzansa: WS + MBB",
      isPassive: false,
      puCost: 2,
    },
    "school:zabojstwo:zabojstwo_walka_oburacz": {
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
    },
    "school:zabojstwo:znalezienie_slabosci": {
      name: "Znalezienie Słabości",
      description:
        "Używając „Garoty” lub „Ciosu poniżej pasa” odsłaniasz słabe punkty w obronie przeciwnika. Do końca twojej tury twoje kolejne obrażenia penetrują połowę pancerza celu.",
      isPassive: true,
      puCost: 2,
    },
    "school:zakazana_ksiega_nekromancji:armia_szkieletow": {
      name: "Armia Szkieletów",
      description:
        "Kiedy przywołujesz Ożywione Zwłoki, możesz (za dopłatą 1 punktu Energii za sztukę) wybrać jeden z dwóch zaawansowanych wariantów: Szkielet Rozrywacz lub Szkielet Mag. Wśród Ożywionych Zwłok zapewnianych przez „Mroczną Sztukę Kontroli Zmarłych (pasywna)”, może być obecnych 1/10 poziomu tych zaawansowanych wariantów. Ożywiona Ręka (pasywna) Kiedy przywołujesz Ożywione Zwłoki, możesz (za dopłatą 1 punktu Energii) przywołać dodatkowo Ożywioną Rękę, która będzie twoim wiernym przywołańcem rozmiaru małego. Ożywiona Ręka nie wlicza się do limitu „Ożywienia Zwłok”, jednak można posiadać przywołaną jedynie 1 rękę na raz. Ręka utrzymuje się do czasu jej zniszczenia, lub utraty przytomności/śmierci przywołującego.",
      isPassive: true,
      puCost: 2,
    },
    "school:zakazana_ksiega_nekromancji:filakterium": {
      name: "Filakterium",
      description:
        "Mistrz Nekromancji może wytworzyć obiekt, który ochroni go przed wizją niechybnego zgonu. W momencie śmierci Nekromanty, zostanie od wskrzeszony jako potężny Lisz. Pojawi się w miejscu pozostawienia przez siebie Filakterium. Filakterium jest powiązane z duszą Nekromanty, aktywuje się niezależnie od dystansu dzielącego postać od obiektu, o ile oboje przebywają w tym samym wymiarze lub dusza Nekromanty nie zostanie pochwycona. Wykonanie Filakterium wymaga drogocennych składników: 2x Serce Magii/6x Magiczny Kryształ, przetopionego czystego złota (o wartości 25 złotych monet). Filakterium rozładowuje się przy aktywacji (można je doładować wykorzystując 1x Serce Magii/2x Magiczny Kryształ). Obiekt ten waży 10 jednostek. Po wskrzeszeniu się przy pomocy Filakterium (po raz pierwszy), dotyka cię efekt z tabeli, lecz zyskuje zamiast tego poniższą zdolność pasywną (jeśli już umarłeś, tracisz zdolność „Nieumarły” i zyskujesz poniższą zdolność):  „Lisz” – postać Lisza to jedynie szkielet, a więc nie posiada Żywotności (STA). Wszystkie testy i współczynniki, których składową jest Żywotność, opierają się zamiast tego na średniej wartości Charyzmy i Ducha (1/2 CHA + 1/2 SPT). Nie musi jeść, pić, spać, czy też oddychać, a spożywanie pokarmów nie przynosi żadnych korzyści. Zmniejsza zasięg Ruchu, Szarży i Biegu o 1. Jeśli kontrolujesz co najmniej 6 Fragmentów Dusz, obrażenia zadawane przez twoje Istoty Przywołane rosną o 1. Dodatkowo, im dłużej jesteś Liszem, tym większą moc zyskujesz, Zyskujesz dodatkowe bonusy co kilka poziomów względem zyskania zdolności („Awanse” na kolejne poziomy).  Przyzwyczajenie do ruchu eterycznego (2 Awanse): usuwa karę do zasięgów Ruchu, Szarży i Biegu zapewniają przez zdolność „Lisz”.  Generał Umarłych (4 Awanse): jeśli kontrolujesz co najmniej 6 Fragmentów Dusz, zwiększa zasięg ruchów wszystkich twoich istot przywołanych o +1/+1/+3.  Arcylisz (6 Awansów): otrzymujesz jednorazowo +5 do dwóch wybranych Cech. Otrzymujesz jednorazowo +2 PU. Otrzymujesz dodatkowy bonus zależny od twojej klasy: - „Mistrz Potępionych” (Mag) – Ty, jak również wszystkie istoty przez Ciebie przywołane otrzymują +1 Odporności na Magię. Otrzymujesz zdolność „Sieć Myśli” oraz możliwość wyboru 2 innych zdolności 1-wszego poziomu z Księgi Cienia Kapłana. Możesz stale łączyć się w „Sieci Myśli” ze swoim Panem, niezależnie od odległości was dzielącej. - „Prawda Boga Śmierci” (Kapłan) – zdolności z Księgi Cieni Kapłana powodują wytworzenie 1 dodatkowego „Fragmentu Duszy”, jeśli zadały obrażenia przynajmniej 1 celowi. - „Tarcza Splugawionych Dusz” (Szaman) – jeśli użyjesz na sobie „Tarczy Dusz”, jej efekt nie kończy się, dopóki nie utracisz przytomności lub sam jej nie wyłączysz (0,5 tury, pewne). - „Wysłannik Krainy Cieni” (Druid) – wszyscy wrogowie w promieniu 25 j. mają szansę na sukces reakcji oraz Odwagę zmniejszone o 10. - „Herald Rozkładu” (Czarnoksiężnik) – zwiększa obrażenia i bonus do obrażeń „Niestabilności Dusz” odpowiednio do 4d4 oraz 3+1/20 INT. „Wir Krainy Cieni”może zostać teraz użyty raz na 3 tury, a w przypadku porażki można użyć w kolejnej turze.",
      isPassive: true,
      puCost: 3,
    },
    "school:zakazana_ksiega_nekromancji:kamien_duszy": {
      name: "Kamień Duszy",
      description:
        "Zamykasz energię życiową istoty w postaci kryształu. Można go użyć w celu przywrócenia sobie punktów Energii. Wymaga przeprowadzenia rytuału na istocie rozumnej posiadającej duszę. Nie można mieć przy sobie więcej niż 1+1/10 Poziomu kamieni Duszy naraz. Wytworzenie:\n\nTyp: natychmiastowe\nKoszt: wstrzymuje regenerację Energii na czas rzucania\nCzas rzucania: 60 - 1/10 INT minut\nWymaga: unieruchomionego, bezbronnego celu posiadającego duszę\nUżycie:\nTyp: natychmiastowe\nWartość przywróconej Energii: 1d4+1/10 SPT poświęconej istoty\nKoszt: 1 Kamień Duszy\nCzas rzucania: 0,5 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:zakazana_ksiega_nekromancji:kolekcjoner_dusz": {
      name: "Kolekcjoner Dusz",
      description:
        "Za każdym razem, gdy Nekromanta zadaje obrażenia magiczne celowi, generuje on 1 Fragment Duszy. Jeśli w promieniu 15+1/10 SPT j. zginie przeciwnik, który był wcześniej zraniony przez Nekromantę, generuje to dodatkowo 2 Fragmenty Duszy. Maksymalnie można być w posiadaniu ilości Fragmentów Duszy równej swojemu Maksymalnemu Życiu. Po walce, Nekromanta może uwolnić wszystkie Dusze lub je zatrzymać, lecz wtedy jego Punkty Przygotowania ani Kondycja nie ulegają regeneracji.",
      isPassive: true,
      puCost: 1,
    },
    "school:zakazana_ksiega_nekromancji:kosciany_wierzchowiec": {
      name: "Kościany Wierzchowiec",
      description:
        "Przelewasz magię w okoliczne szczątki zwierzęcia tworząc Kościanego Wierzchowca, które może być twoim Wierzchowcem (o ile spełnia wymagania). Jego wzrok jest twoim wzrokiem. Rumak nie pozwala innym istotom, by go ujeżdżały, chyba, że Nekromanta wydał mu inne polecenie. Typ rumaka to Elitarny Bojowy, wielkości odpowiadającej zwierzęciu za życia. Jego Kondycja jest nieskończona, Odwaga pewna, a wszystkie statystyki podstawowe oraz szanse są zwiększone o 5. Gdy Rumak zostaje zniszczony, maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się.\n\nTyp: przywołanie\nKoszt: zmniejsza maksymalną Energię na czas przywołania o 4\nCzas przywołania: do odwołania (1 tura (Akcja typu „Inne”)) lub utraty przytomności/śmierci użytkownika\nCzas rzucania: 1 minuta\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:zakazana_ksiega_nekromancji:mroczne_wskrzeszenie": {
      name: "Mroczne Wskrzeszenie",
      description:
        "Opanowujesz do Perfekcji sztukę animacji ciał. Więzisz pierwotną Duszę użytkownika z powrotem w jego Ciele. Można dopłacić 1 jednostkę Pyłu Magicznego i zamknąć Dusze poległej istoty w innym ciele. Po wskrzeszeniu celu przy pomocy tej zdolności, dotyka go efekt z tabeli, lecz zyskuje zamiast tego poniższą zdolność (chyba, że posiada już zdolność „Wola Nieumarłego”, „Lisz” lub „Nieumarły Rycerz”):  „Wola Nieumarłego” – kiedy Nieumarły używa Punktu Przeznaczenia, przywraca sobie (1+1/5 poziomu) d4 brakujących Punktów Życia. Jeśli postać wykonuje przerzut wyniku testu na „Koncentrację” i nie zda, wynik liczy się jako jeden stopień sukcesu.\n\nTyp: natychmiastowe\nCzas rzucania: 10 minut\nKoszt: 8 Energii, 1 Kryształ Magiczny\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:zakazana_ksiega_nekromancji:niewrazliwosc_nieumarlych": {
      name: "Niewrażliwość Nieumarłych",
      description:
        "Przywoływani przez Ciebie nieumarli stają się potężniejsi. Otrzymują +1 punkt Pancerza, a ich Życie i Energia rosną o 1/20 INT.",
      isPassive: true,
      puCost: 2,
    },
    "school:zakazana_ksiega_nekromancji:pocisk_cienia": {
      name: "Pocisk Cienia",
      description:
        "Wystrzeliwujesz we wroga pocisk mroku.\n\nTyp: pocisk\nObrażenia: 1d10+1/20 SPT [Cień]\nCzas rzucania: 1 tura\nKoszt: 2 Energii\nZasięg: 10+1/20 PER\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:zakazana_ksiega_nekromancji:pocisk_smierci": {
      name: "Pocisk Śmierci",
      description:
        "Wystrzeliwujesz we wroga pocisk z energii dusz. Można użyć raz na 3 tur.\n\nTyp: pocisk\nObrażenia: 1d8+1/10 SPT [Śmierć]\nCzas rzucania: darmowa\nKoszt: 3 Energii, 3 Fragmenty Duszy\nZasięg: 10+1/20 PER\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:zakazana_ksiega_nekromancji:straz_przyboczna": {
      name: "Straż Przyboczna",
      description:
        "Możesz stale kontrolować dodatkowo 3 Ożywione Zwłoki swoją „Mroczną Sztuką Kontroli Zmarłych (pasywna)”. Jeśli posiadasz „Armia Szkieletów”, jeden Szkielet z tej puli może być „Rozrywaczem” lub „Magiem”.",
      isPassive: true,
      puCost: 3,
    },
    "school:zakazana_ksiega_nekromancji:tarcza_dusz": {
      name: "Tarcza Dusz",
      description:
        "Używasz swoich mocy, by umieścić istotę częściowo w Krainie Cieni. Daje jej to szansę na całkowite zablokowanie obrażeń.\n\nTyp: wzmocnienie\nBonus do bloku: 10+1/20 SPT %\nCzas rzucania: darmowe\nKoszt: 2 Fragmenty Dusz\nCzas działania: 2 tury (celu)\nZasięg: 10+1/20 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 1,
    },
    "school:zakazana_ksiega_nekromancji:udreczone_fragmenty": {
      name: "Udręczone Fragmenty",
      description:
        "Jeśli jesteś w posiadaniu co najmniej 6 fragmentów Dusz, na koniec tury przywracasz sobie 1 punkt Życia lub Energii (Nekromanta sam wybiera).",
      isPassive: true,
      puCost: 2,
    },
    "school:zakazana_ksiega_nekromancji:wiezienie_ciala": {
      name: "Więzienie ciała",
      description:
        "Wykorzystujesz swoje moce, by powstrzymać Duszę istoty od opuszczenia ciała. Życie istoty może spaść do wartości ujemnych (przekraczając nawet próg śmierci). Istota traci przytomność lub umiera w takich sytuacjach dopiero, gdy Nekromanta przestanie podtrzymywać tę zdolność (przerwie lub zawiedzie w teście na szanse).\n\nTyp: natychmiastowe\nCzas rzucania: 1 tura (zdolność wymaga podtrzymywania)\nKoszt: 1 Energii (na turę)\nZasięg: 3 j.\nSzansa: UM + 10 (rzut co turę)",
      isPassive: false,
      puCost: 2,
    },
    "school:zakazana_ksiega_nekromancji:wir_krainy_cieni": {
      name: "Wir Krainy Cieni",
      description:
        "Otacza Cię mroczna moc nekromancji. Wszystkie istoty w promieniu 10 j. od Ciebie muszą wykonać darmowy test na „Koncentrację”. Jeśli nie zdadzą, otrzymują obrażenia o wartości 1d8+1/10 SPT, jeśli zdadzą natomiast, obrażenia te są zmniejszone o połowę. Istoty nieprzytomne automatycznie nie zdają tego testu i otrzymują od tej zdolności 300% obrażeń. Zdolność można użyć raz na 4 tury w razie sukcesu lub za 2 tury w razie porażki. Zdolność nie zadaje obrażeń Nieumarłym, zaś Demony, Istoty Pustki i Konstrukty automatycznie zdają test na „Koncentrację”.\n\nTyp: natychmiastowe\nObrażenia: 1d8+1/10 SPT [Śmierć]\nCzas rzucania: darmowa\nKoszt: 6 Energii, 5 Fragmenty Duszy\nZasięg: 10 j.\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_mroczna_sztuka_kontroli_zmarlych":
      {
        name: "Mroczna Sztuka Kontroli Zmarłych",
        description:
          "Zyskujesz możliwość ożywienia zwłok w sposób alternatywny. Możesz sprawić, by zwłoki nie rozpadały się po upływie 10 minut, a zamiast tego utrzymywały się dopóki Nekromanta jest przytomny. Za każde przywołane w ten sposób Ożywione Zwłoki, maksymalna Energia Nekromanty jest zmniejszona o 2. Po zniszczeniu Ożywionych Zwłok, Maksymalna Energia wraca do normy, jednak Energia obecna pozostaje na swoim poziomie. Możesz kontrolować w ten sposób maksymalnie 1+1/5 poziomu Ożywionych Zwłok.",
        isPassive: true,
        puCost: 0,
      },
    "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_ozywienie_zwlok":
      {
        name: "Ożywienie zwłok",
        description:
          "Przelewasz w pobliskie zwłoki czarną magię, powołując je do służby jako Ożywione Zwłoki. Są mało stabilne i rozpadają się po niedługim czasie. Jeśli masz wystarczającą ilość zasobów, możesz wskrzesić na raz nawet 2+1/20 SPT zwłok (szansa na sukces akcji zmniejszona o 5 za każde dodatkowe zwłoki jakie chcesz reanimować).\n\nTyp: przywołanie\nCzas rzucania: 1 tura\nCzas przywołania: 10 minut\nKoszt: 2 Energii, 2 Mocy Runicznej (za 1 ożywione zwłoki)\nZasięg: 5+1/20 SPT\nSzansa: UM+10 (-5 za każde dodatkowe zwłoki)",
        isPassive: false,
        puCost: 1,
      },
    "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_studnia_dusz":
      {
        name: "Studnia Dusz",
        description:
          "Nekromanta uczy się kontrolować Energię dusz zmarłych. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
        isPassive: true,
        puCost: 1,
      },
    "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_wejrzenie_w_cienie":
      {
        name: "Wejrzenie w cienie",
        description:
          "Zdolność pozwala na dostosowanie oczu do widzenia w absolutnej ciemności. Przez kolejne 10 minut, cel może widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.\n\nTyp: wzmocnienie\nZasięg: 15+1/20 PER\nKoszt: 1 Energii, wstrzymuje bazową regenerację Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 15",
        isPassive: false,
        puCost: 0,
      },
    "school:ziemia:cisniecie_glazem": {
      name: "Ciśnięcie Głazem",
      description:
        'Prosisz Duchy Ziemi, by te uderzyły twego wroga. Z pobliskiej skalnej powierzchni urywa się kilkunastokilogramowy kamień, który następnie niesiony mocą żywiołu pędzi ku wskazanemu przez Szamana celowi. Cele duże lub mniejsze które otrzymają obrażenia od tej zdolności muszą wykonać rzut na Wytrzymałość - jeśli nie zdadzą zostają odrzucone o 1d4 j. do tyłu względem Szamana.\nWzmocnienie (wymaga "Potęga Ziemi"): koszt +1 Energii, zwiększa obszar na obszarowe (3)\n\nTyp: pocisk, obszarowe (2)\nObrażenia: 2d6+1/15 INT [fizyczne]\nCzas rzucania: 1 tura\nZasięg: 5+1/20 PER\nKoszt: 3 Energii\nSzansa: UM + 5',
      isPassive: false,
      puCost: 2,
    },
    "school:ziemia:dar_deepholm": {
      name: "Dar Deepholm",
      description:
        "Otrzymujesz Błogosławieństwo Skalnej Matki. Skały wzmacniają elementy twojej zbroi, sprawiając, że wartość twojego Pancerza rośnie o 1. Dodatkowo, kiedy cel będący z tobą w zwarciu zdecyduje się wykonać atak podstawowy w cel inny niż ty, możesz wykonać w niego atak okazji (zużywając reakcję). Możesz wykonać taki atak 3+1/15 STR razy na dzień.\n\nTyp: stan\nCzas rzucania: 0,5 tury\nSzansa: pewne",
      isPassive: false,
      puCost: 3,
    },
    "school:ziemia:ekspercka_kontrola_ziemi": {
      name: "Ekspercka Kontrola Ziemi",
      description:
        "Zwiększa kontrolę nad ziemią, jaką posiada dzięki mocy duchów Szaman.\n- Pozwala wyczuwać ruchy obiektów i istot posiadających kontakt z gruntem w zasięgu 30 j.\n- Przesunięcie gleby lub piachu może odbywać się w tempie 2 razy szybszym niż uprzednio.\n- Podwaja bazowe tempo przesuwania skał. Kiedy próbujesz przesuwać skały, możesz wykonać rzut na Umiejętności Magiczne - za każdy uzyskany stopień sukcesu możesz w tej samej jednostce czasu przemieścić dodatkowo 0,1 metra sześciennego materiału skalnego. Utworzone w ten sposób formy są przesiąknięte magią żywiołu i znacznie bardziej odporne na czynniki środowiska, mogąc tworzyć np. mosty czy kamienne wrota. Koszt wykonania takiego rzutu to 1 Punkt Przygotowania.",
      isPassive: true,
      puCost: 0,
    },
    "school:ziemia:emisariusz_ziemi": {
      name: "Emisariusz Ziemi",
      description:
        "Zwiększa Życie twoich Żywiołaków o 4, a Pancerz o 1. Zwiększa obrażenia ataków podstawowych Żywiołaka Ziemi do 1d10+3, szansę na sukces ataku podstawowego o 10, Życie o 2, a bonus do obrażeń z Szarży wzrasta do +3 (zamiast +2).",
      isPassive: true,
      puCost: 0,
    },
    "school:ziemia:fortyfikacja": {
      name: "Fortyfikacja",
      description:
        'Podłoże wokół celów unosi się ożywione mocą Duchów Ziemi, by ochraniać cele od ciosów. Obejmujesz do 3 istot osłoną, która utrzymuje się przez 6 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury).\nWzmocnienie (wymaga "Potęga Ziemi"): szansa na sukces -20, zdolność objąć może do 2 dodatkowych celów\n\nTyp: wzmocnienie\nWartość Osłony: 2d4+1/20 SPT\nCzas rzucania: 1 tura\nZasięg: 8+1/20 PER\nKoszt: 4 Energii\nSzansa: UM',
      isPassive: false,
      puCost: 2,
    },
    "school:ziemia:gniew_skal": {
      name: "Gniew Skał",
      description:
        'Z ziemi w wybranych przez Ciebie miejscach pojawiają się 3 kamienne filary (zajmujące po 1 pole). Filar ma 20 punktów Życia i 4 punkty Pancerza. Filary utrzymują się do zniszczenia. Kiedy przywołasz filar pod celem i nie uniknie go, otrzyma obrażenia prawdziwe i zostanie odepchnięty na najbliższe wolne pole w kierunku wybranym przez Szamana. Filary mają wysokość około 6 metrów (lub mniej, jeśli nad nimi znajduje się inna przeszkoda terenu, np.: stron jaskini czy dach budynku); blokują one pole widzenia i akcje ofensywne.\nWzmocnienie (wymaga "Potęga Ziemi"): koszt +2 Energii, przywołuje dodatkowy kamienny filar\n\nTyp: pocisk, przywołanie, prawdziwe\nObrażenia: 1d6+1/20 INT [fizyczne]\nCzas rzucania: 1 Tura\nKoszt: 8 Energii\nZasięg: 10+1/20 PER\nSzansa: UM - 10',
      isPassive: false,
      puCost: 2,
    },
    "school:ziemia:kamienny_grobowiec": {
      name: "Kamienny grobowiec",
      description:
        'Tworzysz krąg z wielkich kamieni wielkości 1 j., które blokują ruch i wzajemną wizję istot z zewnątrz i istoty wewnątrz. Kamienie mają 10 Życia. Jeśli jednostki otrzymają obrażenia od tej zdolności, zostają odepchnięte o 1/1,5 j. na zewnątrz. Jeśli odepchnięcie nie jest możliwe, kamień przygniata cel, unieruchamiając go i zadając na początku jego tury 1d4 obrażeń prawdziwych na turę dopóki kamień nie zostanie zniszczony. Kamienie mają wysokość około 4 metrów, blokują one akcje ofensywne oraz pole widzenia istotom niższym od nich.\nWzmocnienie (wymaga "Potęga Ziemi"): szansa -10, Życie Kamieni +10, zapewnia Kamieniom +4 Pancerza\n\nTyp: pocisk, pierścień (3)\nObrażenia: 1d4+1/20 SPT [fizyczne]\nCzas rzucania: 1 tura\nKoszt: 4 Energii\nZasięg: 6+1/20 PER j.\nSzansa: UM - 5',
      isPassive: false,
      puCost: 3,
    },
    "school:ziemia:kontrola_ziemi": {
      name: "Kontrola Ziemi",
      description:
        "Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczającą Cię niemagiczną skałę, ziemię i piach. Możesz używać tej zdolności na poniższe sposoby:\n- Możesz przemieścić glebę lub piach o objętości maksymalnie 1 metra sześciennego na pola przyległe, tworząc niewielkie wgłębienie lub przeciwnie - spowodować utworzenie z okolicznego podłoża niewielkiego wzniesienia. Formacje nie są trwałe - podlegają sile wiatru, grawitacji i innym zjawiskom, które mogą je uszkodzić.\n- Możesz spowodować ruch skalnego podłoża, przesuwając je niby półpłynną masę. Przesuwanie skał jest powolnym i głośnym procesem - elementy kamienia pękają, trzeszczą i ocierają się o siebie. Możesz przesunąć rozmiar odpowiadający 0,1 metra sześciennego skały na niewielką odległość.\n\nTyp: natychmiastowe\nCzas rzucania: 1 tura\nKoszt: 1 Energii\nZasięg: 10\nSzansa: pewna",
      isPassive: false,
      puCost: 0,
    },
    "school:ziemia:kruszyskalny_orez": {
      name: "Kruszyskalny Oręż",
      description:
        'Wzmacnia broń Szamana, sprawiając, że ataki podstawowe przebijają część pancerza celu. Tylko jeden typ wzmocnienia oręża może być użyty na raz ("Kruszyskalny Oręż", Oręż Ognistego Języka" albo "Oręż Fal Oceanów").\n\nTyp: wzmocnienie\nWartość penetracji: 1+1/20 INT\nCzas rzucania: darmowe\nKoszt: 2 Energii\nCzas działania: 3+1/20 SPT tur\nSzansa: pewne',
      isPassive: false,
      puCost: 1,
    },
    "school:ziemia:pomniejszy_duch_ziemi": {
      name: "Pomniejszy Duch Ziemi",
      description:
        "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Ziemi. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów. Możesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie (zajmuje to 0,5 tury i jest akcją pewną „Inne”). Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Deepholm, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Therazane.\nDuszek może:\n- Komunikować się z Tobą werbalnie i telepatycznie (i wzajemnie), o ile znajdujecie się od siebie w zasięgu do 20 jednostek (metrów).\n- Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.\n\nTyp: przywołanie\nCzas rzucania: 10 minut\nCzas przywołania: 3+1/20 SPT tur\nKoszt: brak\nZasięg: 1,5 j.\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:ziemia:potega_ziemi": {
      name: "Potęga Ziemi",
      description:
        "Bliskość z Duchami Ziemi pozwala Ci rzucać bieglej zdolności z tej Księgi. W zależności od zdolności, zdolności zyskują dodatkowe bonusy, ale też efekty negatywne, jak np. zwiększony koszt użycia. W momencie rzucania Szaman wybiera, czy używa wersji podstawowej czy wzmocnionej. Awanse (3): Po objęciu osłoną ze zdolności Księgi Ziemi, cel otrzymuje +1 Pancerza do końca swojej kolejnej tury.",
      isPassive: true,
      puCost: 1,
    },
    "school:ziemia:rozdarcie": {
      name: "Rozdarcie",
      description:
        'Uderzasz bronią w Ziemię, zadając celom w linii obrażenia. Można użyć raz na 4 tury.\nWzmocnienie (wymaga "Potęga Ziemi"): zdolność tworzy na swoim obszarze strefę nieprzekraczalnego gruntu. Strefę można zniszczyć (40 życia, 2 Pancerza - przy zniszczeniu rozpada się całość) lub przelecieć nad nią (wysokość około 2+1d4 metra); można użyć po upływie 2 dodatkowych tur.\n\nTyp: pocisk, przeszycie (6 + 1/20 INT)\nObrażenia: 1d10+2+1/10 SPT [Natura]\nCzas rzucania: 0,5 tury\nKoszt: 6 Energii\nZasięg: 6 + 1/20 INT\nSzansa: UM',
      isPassive: false,
      puCost: 3,
    },
    "school:ziemia:rozzarzone_skaly": {
      name: "Rozżarzone Skały",
      description:
        '\\n\\nRzuty na sukces zdolności obszarowych z Księgi Ziemi w zakresie krytycznym pozwalają na ustawienie "Runy Ognia" na jej obszarze, jako darmowa akcja, bez kosztu Energii (jeśli możesz standardowo korzystać z "Runy Ognia") Bezpośredni kontakt z utrudnieniami terenu stworzonymi przez taką zdolność (kamienne bloki, trudny teren) poprzez akcje istot w swojej turze, powoduje 1d4 obrażeń prawdziwych (raz na turę).',
      isPassive: true,
      puCost: 1,
    },
    "school:ziemia:sila_z_ziemi": {
      name: "Siła z Ziemi",
      description:
        'Siła Szaman rośnie wraz z jego bliskością do Duchów Ziemi. Zyskuje +4 STR. Jeśli wybierze "Mistrzostwo Żywiołów: Ziemia", otrzymuje kolejne +4 STR. Jeśli jest to jego jedyne Mistrzostwo Żywiołów, Szaman zyskuje premię +4 STA.',
      isPassive: true,
      puCost: 2,
    },
    "school:ziemia:starozytna_sila": {
      name: "Starożytna Siła",
      description:
        'Trafienia krytyczne (i użycia zdolności w ich zakresie) dają Szamanowi ładunek "Starożytnej Siły". Kiedy Szaman zbierze 4 ładunków, może je zużyć, by jego kolejna zdolność nie zużyła kosztu Energii. Otrzymane ładunki utrzymują się do najbliższego świtu Słońca.',
      isPassive: true,
      puCost: 2,
    },
    "school:ziemia:szarza_duchow_ziemi": {
      name: "Szarża Duchów Ziemi",
      description:
        'Duchy Ziemi szarżują do przodu - pocisk zadaje obrażenia istotom w linii o długości zasięgu zdolności. Wszyscy wrogowie trafieni tym pociskiem muszą wykonać darmowy test na "Wytrzymałość" - jeśli nie zdadzą, otrzymują obrażenia zwiększone o 1d4 i zostają spętani.\nWzmocnienie (wymaga "Potęga Ziemi"): koszt +1 Energii, zasięg +4.\n\nTyp: pocisk, przeszycie, spętanie\nObrażenia: 1d6+1/10 SPT [fizyczne]\nCzas rzucania: 1 tura\nZasięg: 5+1/20 PER\nKoszt: 3 Energia\nSzansa: UM',
      isPassive: false,
      puCost: 1,
    },
    "school:ziemia:tarcza_ziemi": {
      name: "Tarcza Ziemi",
      description:
        'Wzywasz Duchy Ziemi, by osłoniły Ciebie lub sojusznika w zasięgu. Z okolicznych powierzchni wyrywają się kamienne bloki, kamyczki, a nawet żwir czy piasek, po czym zaczynają krążyć wokół celu. Osłona utrzymuje się przez okres 6 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury).\nWzmocnienie (wymaga "Potęga Ziemi"): koszt +2 Energii, szansa na sukces - 20, wartość osłony +2d4.\n\nTyp: wzmocnienie\nWartość Osłony: 2d4+1/20 SPT\nCzas rzucania: 0,5 tury\nZasięg: 5+1/20 PER\nKoszt: 2 Energii\nSzansa: UM + 5',
      isPassive: false,
      puCost: 1,
    },
    "school:ziemia:totem_ziemiochwytny": {
      name: "Totem Ziemiochwytny",
      description:
        'Przywołujesz totem, który spowalnia i zadaje obrażenia. Utrzymuje się przez 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Na raz może być aktywny 1 totem danego typu. Totem ma 7 punktów Życia i 2 punkty pancerza.\nWzmocnienie (wymaga "Potęga Ziemi"): koszt +2 Energii, Totem utrzymuje się dodatkowo 1 turę\n\nTyp: przywołanie\nKoszt: 3 Energii\nZasięg: 3\nCzas rzucania: 0,5 tury\nSzansa: UM + 15\nEfekt: Wszyscy wrogowie stojący na obszarze rozbłysku wokół totemu otrzymują (2+1/20 INT) punkty prawdziwych obrażeń na koniec tury Szamana i są spowalniani (3,1).\nCzas działania: 3 Tury',
      isPassive: false,
      puCost: 1,
    },
    "school:ziemia:trzesienie_ziemi": {
      name: "Trzęsienie Ziemi",
      description:
        'Duchy Ziemi przybywają na pomoc Szamanowi. Na ogromnym obszarze Ziemia zaczyna drżeć, zadając obrażenia wszystkim Jego wrogom oraz spowalniając ich.\nWzmocnienie (wymaga "Potęga Ziemi"): szansa na sukces - 10, zwiększa obrażenia o 1d4 (dotyczy tylko pierwotnej fali, nie obrażeń z efektów powtórnych)\n\nTyp: natychmiastowe, obszarowe (10), efekt powtórny (2), spowolnienie (2,2), prawdziwe\nObrażenia: 1d4+1+1/20 INT [Natura]\nCzas rzucania: 1 Tura\nKoszt: 10 Energii\nZasięg: 10+1/20 PER\nSzansa: UM - 10',
      isPassive: false,
      puCost: 3,
    },
    "school:ziemia:ufortyfikowana_pozycja": {
      name: "Ufortyfikowana Pozycja",
      description:
        'Na początku każdej tury Szamana, istoty które pozostają objęte "Fortyfikacją" oraz "Tarczą Ziemi" otrzymują zwiększenie wartości osłony zapewnianej przez tą zdolność o wartości +1d4 punktów. Efekt działa nawet, jeśli pierwotna osłona ze zdolności została już zniszczona. Efekt "Ufortyfikowanej Pozycji" kończy się wraz z ukończeniem czasu działania zdolności, otrzymaniem przez cel osłony z innego źródła, jak również w momencie gdy cel "Fortyfikacji" lub "Tarczy Ziemi" poruszy się z pierwotnego miejsca.',
      isPassive: true,
      puCost: 2,
    },
    "school:ziemia:zgruchotanie_terenu": {
      name: "Zgruchotanie Terenu",
      description:
        'Duchy Ziemi kruszą grunt na obszarze. Staje się on Trudnym Terenem, przez co przejście 1 jednostki dystansu wymaga 2 jednostek ruchu. Dodatkowo, każdy obecny na obszarze w momencie rzucania (istoty, przedmioty) otrzymuje 1d4 punktów obrażeń prawdziwych.\nWzmocnienie (wymaga "Potęga Ziemi"): koszt +1 Energii, zwiększa obszar na obszarowe (8)\n\nTyp: natychmiastowe, obszarowe (5), prawdziwe\nObrażenia: 1d4 [natura]\nCzas rzucania: 1 tura\nZasięg: 10+1/20 PER\nKoszt: 2 Energii\nSzansa: UM + 10',
      isPassive: false,
      puCost: 1,
    },
    "school:ziemia:ziemia_podstawy_obrony": {
      name: "Podstawy obrony",
      description: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      isPassive: true,
      puCost: 1,
    },
    "school:zniszczenie:adept_magii_upadku": {
      name: "Adept Magii Upadku",
      description:
        "Zyskujesz możliwość wpływania poprzez Moc Fel na otaczające Cię żywioły. Możesz używać tej zdolności na poniższe sposoby:\n- Możesz wpływać na niemagiczny ogień.\n- Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.\n- Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.\n- Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.\n- Możesz zmienić kolor płomienia na zielony.\n- Możesz wpływać na niemagiczną wodę.\n- Możesz sprawić, by woda na polu 1 j. przestała być zdatna do picia. Będzie miała ohydny smak i zapach, a po wypiciu będzie powodować wymioty.\n- Możesz wpływać na niemagiczny wiatr.\n- Możesz sprawić, by siła podmuchów wiatru w obszarze do 10 j. wokół ciebie osłabła. Znosi słaby wiatr, jak również osłabia efekty silnych wichur.\n\nTyp: natychmiastowe\nKoszt: brak\nCzas rzucania: 1 tura\nZasięg: 10\nSzansa: pewne",
      isPassive: false,
      puCost: 0,
    },
    "school:zniszczenie:chaotyczny_smiech_demonow": {
      name: "Chaotyczny Śmiech Demonów",
      description:
        "Zadanie obrażeń w turze zwiększa obrażenia zadawane przez twoją pierwszą zdolność w kolejnej turze o 1 (może się kumulować do maksymalnego bonusu +3 obrażeń).",
      isPassive: true,
      puCost: 2,
    },
    "school:zniszczenie:dotyk_spaczenia": {
      name: "Dotyk Spaczenia",
      description:
        "Dotykasz wroga swoją dłonią, przelewając w niego czystą Energię Fel.\n\nTyp: dotyk, prawdziwe\nObrażenia: 1d8+1+1/20 INT [Fel]\nCzas rzucania: 1 tura\nKoszt: 3 Energii\nSzansa: UM + 10 (1. test) oraz WS+MBB+10 (2. test)",
      isPassive: false,
      puCost: 2,
    },
    "school:zniszczenie:fala_fel": {
      name: "Fala Fel",
      description:
        'Jeśli rzut na "Stożek Płomieni Spaczenia" został rzucony w zakresie trafienia krytycznego, kolejny będzie liczył się jako akcja typu "Inne" i zada obrażenia przebijające. Efekt zanika po 1 minucie poza walką.',
      isPassive: true,
      puCost: 1,
    },
    "school:zniszczenie:inkantacja_do_chaosu": {
      name: "Inkantacja do Chaosu",
      description:
        "Składasz Energii Fel ofiarę ze swoich myśli. Zdolności tej można użyć w tej samej turze, co innej zdolności lub użyć jej dwukrotnie. Rzucasz na losy z 6 efektów (rzut 1d6):\n1. Zadaje wszystkim istotom (w zasięgu 10 j.) i Tobie 1 punkt obrażeń prawdziwych.\n2. Zwiększa obrażenia zadawane przez następny atak, strzał podstawowy lub pocisk Twój i twoich sojuszników (maksymalnie 1+1/20 INT istot, w zasięgu 10j. od rzucającego) o 3 w kolejnej turze.\n3. Przywraca 3 Energii.\n4. Przywołujesz 2 Impy na 2 najbliższych od ciebie wolnych polach.\n5. Nakładasz na siebie klątwę. Zadaje Ci ona 1 punkt prawdziwych obrażeń na początku każdej tury przez 4 kolejne tury. Dodatkowo przywracasz najbliższej, innej istocie 3 punkty Życia.\n6. Otrzymujesz 1d4 obrażeń prawdziwych, oraz 2d4/+1d4 punkty Osłony, utrzymującej się przez kolejne 2 tury.\n\nTyp: natychmiastowe / wzmocnienie / natychmiastowe / przywołanie / klątwa / natychmiastowe\nKoszt: 1 Energii\nSzansa: UM + 20\nCzas rzucania: 0,5 tury",
      isPassive: false,
      puCost: 1,
    },
    "school:zniszczenie:mroczny_portal": {
      name: "Mroczny Portal",
      description:
        "Potężne zaklęcie translokacji. Rzucający rozrywa strukturę rzeczywistości i otwiera portal do wybranej przez siebie, odwiedzonej już lokacji. Przez owe przejście może przejść każdy (działa w obie strony). Osoba przechodząca przez portal musi wykonać rzut na Koncentrację lub Wytrzymałość (wybór rzucającego). Jeśli go nie zda, jest otumaniona od nadmiaru Energii Magicznej zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej. W najbliższym okresie czasu osoba taka, będzie posiadała karę -10 do wszystkich testów. Czas efektu kumuluje się w przypadku kolejnych porażek w teście. Otwarty portal wstrzymuje bazową regenerację Energii. Portalu można użyć raz na dzień.\n\nTyp: portal\nZasięg: 4+1/20 INT j.\nDystans: miejsce, które odwiedził już rzucający\nCzas rzucania: 3 tury\nKoszt: 10 Energii (otwarcie) oraz 2 Energii za każdą istotę, która przemieszcza się przez Portal\nSzansa: UM (3 rzuty - 1 na każdą turę rzucania)\nDługość efektu otępienia: (1 x ilość stopni porażki) godzin",
      isPassive: false,
      puCost: 2,
    },
    "school:zniszczenie:niestabilna_teleportacja": {
      name: "Niestabilna teleportacja",
      description:
        "Przenosisz się na dystans. Można użyć będąc Powalonym. Generujesz losowo jeden z 6 efektów (rzut 1d6).\n1. Zakrzywienie Czasoprzestrzeni - zmniejsza szansę na trafienie Cię w kolejnej turze o 10.\n2. Wyrwa - zadaje obrażenia wszystkim wokół celu teleportacji w wysokości 1d4+1/10 INT.\n3. Żart Chaosu - tracisz dodatkowo 2 punkty Energii. Jeśli nie masz Energii, nic się nie dzieje.\n4. Pobranie z Otchłani - regenerujesz 2 punkty Życia\n5. Zawroty Głowy - zmniejsza szansę na sukces kolejnej akcji ofensywnej o 15.\n6. Wybrany z pozostałych efektów.\n\nTyp: translokacja\nZasięg: 4+1/20 INT j.\nCzas rzucania: 0,5 tury\nKoszt: 2 Energii\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:zniszczenie:niestabilne_wyladowania": {
      name: "Niestabilne Wyładowania",
      description:
        "Zdolności ofensywne Czarnoksiężnika (nie w czasie) mogą zadawać obrażenia krytyczne (150%). Zwiększa szansę na trafienie krytyczne Czarnoksiężnika o +3%. Awanse (5): Rzut na sukces zdolności ofensywnej w zakresie połowy wartości trafienia krytycznego zadaje 200% obrażeń (zamiast 150%).",
      isPassive: true,
      puCost: 2,
    },
    "school:zniszczenie:niestabilnosc_dusz": {
      name: "Niestabilność Dusz",
      description:
        "Jeśli twoja akcja ofensywna pozbawia wroga przytomności, wróg ten otrzymuje dodatkowo 2d4 punktów Obrażeń prawdziwych [Fel]. Zabicie wroga lub pozbawienie go przytomności (maksymalnie 1 raz na wroga na dzień) zwiększa obrażenia twojej następnej instancji obrażeń ze zdolności o 1+1/20 INT. Bonus do Obrażeń może kumulować się do maksymalnie 2 razy. Zabicie wroga resetuje na nim limit dzienny.",
      isPassive: true,
      puCost: 2,
    },
    "school:zniszczenie:ogien_piekielny": {
      name: "Ogień Piekielny",
      description:
        "Zadajesz obrażenia wszystkim celom wokół Ciebie.\n\nTyp: natychmiastowe, rozbłysk\nObrażenia: 1d6+1/10 INT [Fel]\nCzas rzucania: 0,5 tury\nKoszt: 4 Energii\nSzansa: UM",
      isPassive: false,
      puCost: 2,
    },
    "school:zniszczenie:ognisty_deszcz": {
      name: "Ognisty Deszcz",
      description:
        "Z nieba spadają rozpalone energią Fel głazy. Zadają obrażenia do 2+1/20 INT wybranym celom na obszarze.\n\nTyp: pocisk, obszarowe (5)\nObrażenia: 1d6+1/10 INT [Fel]\nCzas rzucania: 1 Tura\nKoszt: 5 Energii\nZasięg: 10+1/10 PER\nSzansa: UM + 10",
      isPassive: false,
      puCost: 2,
    },
    "school:zniszczenie:osmioramienna_gwiazda_chaosu": {
      name: "Ośmioramienna Gwiazda Chaosu",
      description:
        "Ostateczne zaklęcie Chaosu. Czarnoksiężnik wykrzywia granicę czasu i przestrzeni, pobierając z Wirującej Pustki gigantyczne ilości Energii, którą spuszcza na wrogów. Ilość Energii jest zbyt duża, by móc z pewnością określić efekt (rzut 1d8).\n1. Wybrany z pozostałych efektów.\n2. Płomienie z zewnątrz - zadaje 1d12+3+1/10 INT obrażeń. [Natychmiastowe, Fel]\n3. Pierścień Ognia - wytwarza krąg ognia (4x4), którego przekroczenie (oraz rozpoczęcie tury na polu zajętym przez pierścień) zadaje 1d10+1/10INT [Natychmiastowe, Fel] obrażeń. Czas działania ściany to 10 tur.\n4. Bicz Dusz - pocisk, który zadaje 1d12+1/10 INT [Fel] obrażeń. Jeśli istota traci przytomność w wyniku działania tej zdolności, zamiast tego umiera. Jeśli Bicz zabije cel, na stałe zwiększa Energię o 1 (kumuluje się maksymalnie 5 razy).\n5. Zdradziecki Chaos - ty i wszystkie cele w rozbłysku otrzymujecie 1d10+1/10 INT obrażeń [Natychmiastowe, Fel]\n6. Gniew Mrocznego Tytana - ostateczny wybuch Energii Fel. Zadaje 2d20+1/5 INT obrażeń [Natychmiastowe, Fel] na obszarze (10). Obszar zostaje skażony na wieki. Każdy kto rozpoczyna na nim turę otrzymuje 1 punkt prawdziwych obrażeń\n7. Ściana Ognia - wytwarza ścianę (6x1) z ognia, której przekroczenie (oraz rozpoczęcie tury na polu zajętej przez ścianę zadaje 1d10+1/10 INT [Fel] obrażeń natychmiastowych. Czas działania ściany to 10 tur.\n8. Portal do Pustki - na niebie otwierają się wrota do Wirującej Pustki. Pomniejsze Demony (w liczbie 1d4+1) wylewają się z nich przez 1d4+1/20 INT tur. Nie masz kontroli nad tymi Demonami.\n\nTyp: ? / natychmiastowe / natychmiastowe, pierścień (4) / pocisk / natychmiastowe / natychmiastowe / natychmiastowe / przywołanie\nCzas rzucania: 2 tury\nZasięg: 10+1/10 PER\nKoszt: 9 Energii\nSzansa: UM - 10 (x2) (dowolny z rzutów liczy się do trafienia krytycznego, jeśli oba zostaną rzucone w zakresie trafienia krytycznego, obrażenia zwiększają się o kolejne 50%)",
      isPassive: false,
      puCost: 3,
    },
    "school:zniszczenie:pocisk_chaosu": {
      name: "Pocisk Chaosu",
      description:
        "Potężny pocisk Energii Chaosu, który zadaje dotkliwe obrażenia. Zadajesz sobie obrażenia własne.\n\nTyp: pocisk\nObrażenia: 2d8+1+1/10 INT [Fel]\nKoszt: 4 Energii\nCzas rzucania: 1 tura\nZasięg: 10+1/10 PER\nSzansa: UM + 15\nObrażenia własne: 1d4+1",
      isPassive: false,
      puCost: 1,
    },
    "school:zniszczenie:stozek_promieni_spaczenia": {
      name: "Stożek Promieni Spaczenia",
      description:
        "Uwalniasz w wybranym kierunku falę niszczącego promieniowania. Cele otrzymują obrażenia.\n\nTyp: natychmiastowe, stożek\nObrażenia: 1d10+1/20 INT [Fel]\nKoszt: 4 Energii\nCzas rzucania: 0,5 tury\nSzansa: UM + 5",
      isPassive: false,
      puCost: 1,
    },
    "school:zniszczenie:wybuch_duszy": {
      name: "Wybuch duszy",
      description:
        "Kiedy zabijasz lub pozbawiasz przytomności wroga poprzez twoje zdolności, możesz wywołać jego wybuch. Cel (jeśli żyje) oraz istoty wokół niego (rozbłysk) otrzymują 1d8+1/10 INT obrażeń [Natychmiastowe, Fel].",
      isPassive: true,
      puCost: 2,
    },
    "school:zniszczenie:zaczerpniecie_zycia": {
      name: "Zaczerpnięcie Życia",
      description:
        "Czarnoksiężnik karmi energię Fel swoją siłą życiową. Otrzymuje prawdziwe obrażenia i przywraca sobie Energię. Można użyć maksymalnie 2 razy na turę.\n\nTyp: natychmiastowe\nPrzywrócona Energia: 1d4+1\nKoszt: 3 Życia\nCzas rzucania: darmowe\nSzansa: pewne",
      isPassive: false,
      puCost: 1,
    },
    "school:zniszczenie:zniszczenie_zaklinanie": {
      name: "Zaklinanie",
      description:
        'Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną "Odczarowanie" z tejże księgi.',
      isPassive: true,
      puCost: 1,
    },
  };

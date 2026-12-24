import type { SkillsFile } from "../src/content.ts";

const data: SkillsFile = {
  entries: [
    {
      id: "skill:akrobatyka",
      kind: "skill",
      name: "Akrobatyka",
      page: 182,
      text: "Zdolność określa umiejętność postaci w wykonywaniu czynności wymagających znacznej koordynacji ruchowej i zwinności. Sztandarowe przykłady to wykonywanie wszelakich salt i innych akrobacji, przeciskanie się przez ciasne, niedostępne przejścia i szczeliny, utrzymanie równowagi maszerując po linie czy skalnej półce, jak również bardziej zręczne podejście do wspinaczki.",
      category: "basic",
      characteristics: ["AGY"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Niezachwiana równowaga (pasywna)” – kiedy wykonujesz rzut na „Akrobatykę” w celu utrzymania równowagi, wykonujesz 2 rzuty i wybierasz korzystniejszy wynik.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces; „Zawsze na cztery łapy (pasywna)” – upadki z wysokości liczą się względem twojej postaci tak, jakby były o 1/10 AGY jednostek / metrów z niższej wysokości.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:atletyka",
      kind: "skill",
      name: "Atletyka",
      page: 182,
      text: "Ukazuje trening fizyczny postaci. Atletyka pozwala wykonywać czyny sprawności fizycznej – dźwiganie niezwykłych ciężarów, wspinaczkę, skoki na znaczne odległości stanowią tylko przykłady.",
      category: "basic",
      characteristics: ["STR"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; +1 Maksymalnego Obciążenia; +1 Zasięgu Rzutu",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces; +2 Maksymalnego Obciążenia; +1 [[Kondycji|keyword:kondycja]], Zmienia przelicznik do bonusu obrażeń z „Szarży” do +1/10 AGY (z +1/20 AGY).",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:blefowanie",
      kind: "skill",
      name: "Blefowanie",
      page: 182,
      text: "Zdolność do wciskania innym ciemnoty.",
      category: "basic",
      characteristics: ["CHA"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Szczęście Oszusta (pasywna)” – możesz przerzucić efekt rzutu na „Blefowanie” bez korzystania z [[Punktu Przeznaczenia|keyword:punkty_przeznaczenia]]. Efektu można użyć raz na dzień.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces; „Blef w Walce (aktywna)” – twoje ruchy i zachowania mogą zmylić wroga, który jest celem twojej akcji ofensywnej. Twoja następna akcja ofensywna (nie obszarowa) będzie trudniejsza do zniweczenia reakcją (nie blokiem). Wykonaj rzut na „Blefowanie” – kara na sukces reakcji dla wroga będzie wynosiła 5 x ilość stopni sukcesu rzutu.\n\nEfektu można użyć raz na godzinę. Jest to darmowa, pewna akcja typu „Inne”.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:jezdziectwo",
      kind: "skill",
      name: "Jeździectwo",
      page: 183,
      text: "Umiejętność dosiadania [[wierzchowców|rule:suplement_wierzchowcow]]. Pozwala na wykonywanie rzutów na tą umiejętność w przypadku wykonywania trudnych manewrów.",
      category: "basic",
      characteristics: ["AGY"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces, pozwala powozić i jeździć wierzchem",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces, pozwala walczyć na wierzchowcu, jednak z modyfikatorem -15 na sukces wszystkich akcji;",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces, znosi modyfikator -15 na sukces do wszystkich akcji podczas walki na wierzchowcu",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Jeździec (pasywna)” - postać otrzymuje dostęp do [[Księgi Manewrów Jeździeckich|abilitySchool:ksiega_manewrow_jezdzieckich]]. Otrzymuje zdolność pasywną „Swoboda w siodle” z tejże księgi. Jeśli postać ma już dostęp do Księgi Jeździectwa, otrzymuje zamiast powyższych bonusów 2 PU do wykorzystania na zawartość tej księgi.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces; Pozwala korzystać z wierzchowców latających.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:kuglarstwo",
      kind: "skill",
      name: "Kuglarstwo",
      page: 183,
      text: "Ktoś Cię przeszukuje? Masz przy sobie coś, co nie powinno być znalezione? Chcesz komuś podwędzić przedmiot zza paska, a może ze straganu? Pragniesz wykonać sztuczkę uliczną? A może jesteś potężnym magiem, który próbuje ukryć wykonywane zaklęcie?\n\nKuglarstwo rozwiąże takie problemy. Jest to umiejętność opisująca wprawność twoich rąk w wykonywaniu niezauważonych ruchów.",
      category: "basic",
      characteristics: ["AGY"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Szybkie dobywanie (pasywna)” – raz na turę możesz wykonać akcję „Dobranie / Zmiana Broni” jako akcję darmową.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Niewykrywalny (pasywna)” – kiedy wykonujesz rzut na „Kuglarstwo” w celu dokonania kradzieży lub skrytego użycia zdolności, rzucasz kostką d100 dwa razy i wybierasz korzystniejszy wynik. Nawet w przypadku niepowodzenia – wróg musi zdać test na „Spostrzegawczość” z modyfikatorem -20 na sukces rzutu.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:majsterkowanie",
      kind: "skill",
      name: "Majsterkowanie",
      page: 183,
      text: "Umiejętność wykonywania napraw i budowy prostych przedmiotów, jak również zrozumienia oraz tworzenia skomplikowanych mechanizmów.",
      category: "basic",
      characteristics: ["AGY"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Początkujący Inżynier (pasywna)” – postać otrzymuje dostęp do Księgi Technologii. Otrzymuje zdolność pasywną „Majster” z tejże księgi. Jeśli postać ma już dostęp do Księgi Technologii, otrzymuje zamiast powyższych bonusów 2 PU do wykorzystania na zawartość tej księgi.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, Otrzymujesz 3 PU do wykorzystania na zawartość Księgi Technologii.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:mistycyzm",
      kind: "skill",
      name: "Mistycyzm",
      page: 184,
      text: "Znajomość magii i religii. Odwzorowuje wiedzę teoretyczną o zaklęciach, rytuałach, przedmiotach magicznych, jak również obrzędach i tajnikach sakralnych różnych kultur. Jest to także zdolność do oceny właściwości magicznych przedmiotów.\n\nProces Identyfikacji zajmuje zazwyczaj 10 minut i wymaga pełnego skupienia, ale w szczególnych przypadkach może trwać krócej lub znacznie dłużej.",
      category: "basic",
      characteristics: ["INT"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces, pozwala na identyfikację przedmiotów magicznych",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces, pozwala na identyfikację artefaktów",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Zaklinacz (pasywna)” – postać otrzymuje dostęp do Księgi Zaklinania.\n\nOtrzymuje zdolność pasywną „Odczarowanie” z tejże księgi (jeżeli posiada tę zdolność z innego źródła, odzyskuje 1 PU). Jeśli postać ma już dostęp do Księgi Zaklinania, otrzymuje zamiast powyższych bonusów 2 PU do wykorzystania na zawartość tej księgi.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, pozwala na identyfikację reliktów.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:odgrywanie_wystepy",
      kind: "skill",
      name: "Odgrywanie & Występy",
      page: 184,
      text: "Masz ambicje opiewać czyny herosów w pieśniach i balladach? Zostać wielkim muzykiem czy wyśmienitym aktorem? Podbij Azeroth swoim występem i niech drżą serca twej widowni!",
      category: "basic",
      characteristics: ["CHA"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Doskonały aktor (pasywna)” – możesz przerzucić efekt rzutu na „Odgrywanie & Występy” bez korzystania z [[Punktu Przeznaczenia|keyword:punkty_przeznaczenia]]. Efektu można użyć raz na dzień.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Sława (pasywna)” – opowieści o umiejętnościach Postaci są opowiadane niemal na całym świecie. Każda postać, która spotyka bohatera wykonuje rzut na „Wiedzę o Świecie”. Jeśli zdaje, postać słyszała o osiągnięciach postaci w sferach muzycznych i aktorskich.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:otwieranie_zamkow",
      kind: "skill",
      name: "Otwieranie Zamków",
      page: 184,
      text: "Umiejętność otwierania zamkniętych drzwi bez pomocy klucza. Pamiętaj jednak – im lepszy zamek, tym więcej stopni sukcesu będziesz potrzebować.\n\nOtwieranie zamku nie zajmuje z góry narzuconego przez podręcznik okresu czasu – Mistrz Gry określa to na podstawie jakości zamka, umiejętności otwierającego, ilości stopni sukcesu, jak również otoczenia i okoliczności.",
      category: "basic",
      characteristics: ["PER"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Wszystko się otworzy! (pasywna)” – zmniejsza wymagany próg punktów sukcesu do otwarcia z sukcesem sejfów o 2 stopnie sukcesu.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Mistrz Włamania (pasywna)” – przed próbą otwarcia zamka możesz wydać 1 [[Punkt Przygotowania|keyword:punkty_przygotowania]], by spróbować otworzyć zamek (niezależnie od jego skomplikowania) w ciągu 1 tury. Ta zdolność pasywna nie wpływa na szanse na sukces otwarcia zamka.\n\nJeśli nie uda Ci się otworzyć zamka w ciągu 1 tury, możesz podjąć kolejną próbę otwarcia, jednak nie możesz użyć już efektu tej zdolności przeciwko temu zamkowi.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:pierwsza_pomoc_medycyna",
      kind: "skill",
      name: "Pierwsza Pomoc & Medycyna",
      page: 185,
      text: "Przyjaciel krwawi? Uzdrowiciel nieprzytomny?\n\nUmiejętność ta pozwala opatrywać rany, jak również odzwierciedla twoją wiedzę z zakresu medycyny: m.in. o chorobach, lekarstwach. Umiejętności tej możesz użyć aktywnie w celach leczniczych na poniższe sposoby:\n- Zabezpieczenie Rany (1 tura) – przy sukcesie rzutu na tą umiejętność, przywracasz celowi 1d4 [[brakujących punktów życia|keyword:zycie]]. Po sukcesie, nie możesz znowu użyć na tym samym celu dopiero następnego dnia.\n- Leczenie Ran (10 minut) – przy sukcesie rzutu na tą umiejętność, przywracasz celowi 2d4+4 brakujących punktów życia, jak również +1d4 za każdy nadliczbowy stopień sukcesu. Przy niepowodzeniu w rzucie na tą zdolność, przywracasz sojusznikowi 1d4 punktów życia, wartość ta jednak jest zmniejszana o 1 za każdy stopień porażki (przy dostatecznej ilości stopniu porażki, postać używająca umiejętności może niechcący zranić jeszcze bardziej rannego sojusznika). Umiejętności „Leczenie Ran” można spróbować użyć na celu jedynie raz na dzień.",
      category: "basic",
      characteristics: ["INT"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Chirurg polowy (pasywna)” – zwiększa wartość leczenia „Zabezpieczenia Rany” o +1/10 INT. Jeśli na rzucie na sukces tej akcji postać uzyskała przynajmniej 4 stopnie sukcesu, wartość otrzymanego przez cel leczenia wzrasta o +1d4.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Cudowny Lekarz (pasywna)” – kiedy wykonujesz rzut na „Pierwszą Pomoc & Medycynę” w celu uzyskania faktów na tematy Medycyny, wykonujesz 2 rzuty kością d100 i wybierasz korzystniejszy.\n\nZwiększa wartość uzdrowienia za „Leczenie Ran” o +2d4 (przy sukcesie) lub o +1d4 (przy niepowodzeniu rzutu na umiejętność).",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:plywanie",
      kind: "skill",
      name: "Pływanie",
      page: 185,
      text: "Zdolność do przemieszczania się w wodzie.\n\nPostać, która nie ma wykupionego ani jednego poziomu tej umiejętności, nie potrafi pływać i za każdym razem, kiedy zaczyna turę znajdując się na głębokiej wodzie musi wykonać rzut na sukces „Pływania” (0,5 tury), a w razie porażki traci pozostałą część tury i zaczyna się topić [Mistrz Gry może prosić o wykonanie takich rzutów nawet, jeśli „Pływanie” jest wykupione, jednak są to przypadki utrudnienia w utrzymaniu się na powierzchni, takie jak np. sztorm].\n\nBazowa prędkość ruchu w wodzie (nawet przy sukcesie rzutu na „Pływanie) wynosi jednanie 1/2 wartości standardowych akcji ruchu (nie można wykonywać w „szarży” czy „biegu”). Szansa na sukces wszystkich akcji w czasie pływania jest zmniejszona o 15 (poza szansą na samo „Pływanie”).",
      category: "basic",
      characteristics: ["STA"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces „Sprawny Pływak (pasywna)” – na początku tury którą zaczynasz pływając wykonaj rzut na „Pływanie” – jeśli zdasz, Zasięg akcji „Ruch” zostaje przywrócony do standardowej wartości do końca tej tury.",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Pełna skuteczność w poruszaniu się w wodzie (pasywna)” – znosi karę na sukces wszystkich akcji w czasie „Pływania”. W czasie „Pływania” możesz wykonywać akcje „Szarża” czy „Bieg”.\n\nZasięg akcji „Ruch” zostaje przywrócony do standardowej wartości podczas pływania (nie ma potrzeby wykonywania darmowych rzutów na „Pływanie”).",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, +3 [[Kondycji|keyword:kondycja]] „Lepsza Termoregulacja (aktywna)” – przywracasz sobie 2d4 [[brakujących punktów Życia|keyword:zycie]]. Jest to akcja pewna, darmowa o koszcie 4 punktów Kondycji, którą wykonać można maksymalnie raz na turę.\n\nKiedy postać topi się, zanurza się o 1 + liczba stopni porażki w rzucie na pływanie jednostek (metrów) pod powierzchnię cieczy i otrzymuje 1d4 + liczba stopni porażki w rzucie na pływanie obrażeń ([[prawdziwych|keyword:prawdziwe]]). Obrażenia te otrzymuje na koniec każdej tury, aż do czasu gdy wynurzy się na powierzchnię wody.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:przekonywanie_dyplomacja",
      kind: "skill",
      name: "Przekonywanie & Dyplomacja",
      page: 186,
      text: "Niewątpliwym jest, że niektóre osoby mają predyspozycje do „dobrej gadki”. Niektórzy przekonują rozmówcę przy pomocy siły swojego charakteru (niektórych ludzi po prostu trudno jest nie lubić), inni zaś wykorzystują logiczną argumentację i czyste fakty, by uzasadnić swoje wypowiedzi.\n\nUmiejętność ta określa doświadczenie postaci w przeprowadzaniu takich rozmów. Czy to w karczmie, na rynku miasta, czy na królewskim dworze, wygadana osoba zapewnić sobie może szacunek i wsparcie otaczających ludzi.",
      category: "basic",
      characteristics: ["INT", "CHA"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Wygadanemu ujdzie płazem” (pasywna)” – kiedy wykonasz rzut na „Przekonywanie & Dyplomację” i osiągniesz porażkę, możesz wybrać, by liczyła się ona jako jeden stopień porażki. Efektu można użyć raz na godzinę.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Mistrz Pierwszego Wrażenia (aktywna)” – po chwili rozmowy z nowo napotkaną istotą (istotą, wobec której rzut na tę zdolność nie był wykonywany) Bohater może wykonać rzut na pierwsze wrażenie, jakie zrobi na rozmówcy (rzut na „Przekonywanie & Dyplomację).\n\nW zależności od wyniku rzutu, od pierwotnego nastawienia rozmówcy, okoliczności i innych czynników ocenianych przez Mistrza Gry, stosunek rozmówcy z Bohaterem poprawia się.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:przeszukiwanie",
      kind: "skill",
      name: "Przeszukiwanie",
      page: 186,
      text: "Ukryty przedmiot w pomieszczeniu? Gość, który może mieć schowany przy sobie sztylet lub bombę? Poszlaka w sprawie morderstwa na miejscu zbrodni? Umiejętność ta pozwala na znalezienie ukrytych przedmiotów.",
      category: "basic",
      characteristics: ["PER"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Oko do szczegółów (pasywna)” – zwiększa szansę na trafienie krytyczne postaci o 1% lub zwiększa maksymalną Energię o 1 (wybór przy awansowaniu „Przeszukiwania” na poziom 4.\n\nJeśli zyskałeś sukces w teście na „Przeszukiwanie”, możesz zwiększyć ilość uzyskanych stopni sukcesu o 1d4-1 (efekt można użyć raz na dzień).",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Sokole Oko (pasywna)” – kiedy nie zdajesz testu na „Spostrzegawczość” lub „Przeszukiwanie”, możesz wybrać by przerzucić obecną wartość tego rzutu, a następnie wybrać korzystniejszy wynik. Efektu można użyć raz na dzień.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:rekodzielnictwo",
      kind: "skill",
      name: "Rękodzielnictwo",
      page: 186,
      text: "Umiejętność do wytwarzania wszelkiego rękodzieła. Sztuk (nie tylko pięknych) jest wiele, a postać z użyciem tej umiejętności może próbować swoich sił np. w malarstwie, garncarstwie, rzeźbie i wszystkim, czemu przy „Majsterkowaniu” brakuje kunsztu i wyrafinowania.",
      category: "basic",
      characteristics: ["INT"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Jak to jest być skrybą? (pasywna)” – postać otrzymuje dostęp do Księgi Inskrypcji.\n\nOtrzymuje zdolność pasywną „Odczarowanie” z tejże księgi (jeżeli posiada tę zdolność z innego źródła, odzyskuje 1 PU). Jeśli postać ma już dostęp do Księgi Inskrypcji, otrzymuje zamiast powyższych bonusów 2 PU do wykorzystania na zawartość tej księgi.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Kreatywny umysł (pasywna)” – przed użyciem broni improwizowanej lub umiejętności podstawowej, w której postać nie posiada wykupionej rangi (Poziomu), możesz dodatkowo rzucić na „Rękodzielnictwo”. W przypadku sukcesu rzutu, otrzymujesz bonus +10 do pierwotnego rzutu.\n\nZ efektu można skorzystać 3 razy na dzień.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:sztuka_przetrwania",
      kind: "skill",
      name: "Sztuka Przetrwania",
      page: 187,
      text: "Sztuka Przetrwania pozwala na przeżycie w warunkach dalekich od cywilizacji – obejmuje m.in. rozkładanie namiotów, rozpalanie ogniska, zdobywanie w dziczy pokarmu, określanie kierunków świata. Sztuka przetrwania pozwala też na tropienie celów.",
      category: "basic",
      characteristics: ["STA"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Łowy (aktywna)” – Jeśli widzisz cel lub właśnie wpadłeś na jego trop przy pomocy rzutu na „Sztukę Przetrwania”, możesz wyznaczyć go sobie za Cel Łowów.\n\nPrzez następną godzinę zyskujesz bonus do wartości +30 do wszelkich rzutów na tropienie tego celu, a jeśli odniesiesz porażkę, możesz wybrać, by osiągnąć jedynie 1 stopień porażki. postać otrzymuje dostęp do Księgi Kucharskiej. Jeśli postać ma już dostęp do Księgi Kucharskiej, otrzymuje zamiast tego 1 PU do wykorzystania na zawartość tej księgi.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Mistrz Przetrwania we wszelkim terenie (aktywna)” – do końca tury Bohater staje się niewrażliwy na [[spowolnienie|keyword:spowolnienie_x_y]] (jeśli jest objęty efektem spowolnienia, zostaje on z niego zdjęty). Może poruszać się po [[Trudnym Terenie|keyword:trudny_teren]] (wymagających poświęcenia 2 jednostek ruchu za przejście 1 jednostki dystansu) bez kar.\n\nEfekt to akcja darmowa, której można użyć raz na godzinę.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:targowanie",
      kind: "skill",
      name: "Targowanie",
      page: 187,
      text: "Ktoś chce kupę szmalcu za twój wymarzony przedmiot? Potarguj się – raczej nie zaszkodzi.",
      category: "basic",
      characteristics: ["CHA"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Ochrona Pieniądza (pasywna)” – twoje przywiązanie do pieniądza jest niezłomne. Raz dziennie możesz użyć szansy na sukces „Targowania” przy rzucie na [[Koncentrację|skill:koncentracja]]. Efektu można użyć raz na dzień.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Awatar Banku Światowego (aktywna)” – zyskujesz możliwość zaczerpnięcia z całej mocy handlu, jaka jest w tobie skumulowana. Regenerujesz 1d(1/10 CHA) + 1 Energii, jak również (przy pomocy bardzo chciwego/irracjonalnego pomysłu) sprawiasz, że szansa na sukces kolejnej (w tej lub przyszłej turze) umiejętności podstawowej jest równa szansie na sukces „Targowania” (o ile szansa na sukces „Targowania” jest wyższa).\n\nMożna użyć raz na dzień, jako darmowej akcji.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:wiedza_o_swiecie",
      kind: "skill",
      name: "Wiedza o Świecie",
      page: 187,
      text: "Umiejętność przedstawiająca ogólną znajomość przez postać faktów o rejonach świata, kulturach, historii, jak również naturze i innych zjawiskach niemagicznych.\n\nPrzy rzucie na informacje szerzej znane, z rejonów bliskich postaci, bohater otrzymuje zazwyczaj odpowiednie modyfikatory bonusowe, natomiast w przypadku informacji niszowych, dotyczących spraw z rejonów odległych dla postaci, rzut na tą umiejętność będzie zazwyczaj obarczony odpowiednimi karami (wartość bonusów i kar ustala Mistrz Gry).",
      category: "basic",
      characteristics: ["INT"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „A to ciekawostka! (pasywna)” – kiedy masz wykonać rzut na „Wiedzę o Świecie”, możesz przed jego wykonaniem wybrać, by móc wykonać 2 rzuty i wybrać korzystniejszy wynik. Efektu można użyć raz na dzień.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Przydatny Fakt (aktywna)” – kiedy sojusznik ma wykonać test na umiejętność podstawową, którego jesteś świadomy, masz możliwość wykonania rzutu na „Wiedzę o Świecie”, by przypomnieć sobie fakty i informacje, które przekażesz mu w ramach porady. Jeśli osiągnąłeś sukces, szansa na sukces umiejętności podstawowej sojusznika rośnie o +5, a jeśli osiągnąłeś co najmniej 4 stopnie sukcesu, sojusznik ten zyskuje bonus o wartości dodatkowego +5.\n\nAkcja ta zajmuje 3 tury i wymaga, by sojusznik skupił się na słuchaniu twojej rady. Po użyciu nie możesz powtórzyć tej akcji przez 10 minut.",
          bonus: 5,
        },
      ],
      pageEnd: 188,
    },
    {
      id: "skill:zastraszanie_przesluchiwanie",
      kind: "skill",
      name: "Zastraszanie & Przesłuchiwanie",
      page: 188,
      text: "Umiejętność wzbudzania [[strachu|keyword:strach_x]] w innych, jak również wydobywania z nich informacji: czy to za pomocą gróźb czy też tortur. Zastraszanie wroga można osiągnąć na różne sposoby – przy szansie na sukces tej umiejętności podstawowej, można korzystać z Charyzmy (CHA) lub Siły (STR).",
      category: "basic",
      characteristics: ["CHA", "STR"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Zastraszanie Bojowe (pasywna)” – podczas wykonywania rzutu na Inicjatywę lub jako pierwsza akcja w pierwszej turze postaci, możesz wybrać 1 cel w zasięgu do 20 j., by zmniejszyć go zastraszyć i zmniejszyć morale.\n\nIstota musi wykonać test na Odwagę – jeśli nie zda, zyskuje karę -10 na sukces wszystkich akcji ofensywnych na ilość tur równą ilości stopni porażki na rzucie.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Moc Strachu (pasywna)” – cel „Zastraszania Bojowego” otrzymuje karę do tego testu na Odwagę o wartości -10. Jeśli osiągnie 3 lub więcej stopni porażki, zostaje na niego nałożone [[spowolnienie|keyword:spowolnienie_x_y]] (2,1).",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:zbieranie_informacji",
      kind: "skill",
      name: "Zbieranie Informacji",
      page: 188,
      text: "Zdolność pozyskiwania informacji od nieznajomych (rzut wykonywany z Charyzmy) lub też z bibliotek i innych ksiąg (korzystając z Inteligencji). Standardowo osoba szukająca informacji musi poświęcić średnio godzinę, jednak Mistrz Gry może określić, że znalezienie danej informacji może trwać dłużej lub krócej.",
      category: "basic",
      characteristics: ["CHA", "INT"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Szybkie poszukiwania (pasywna)” – skraca czas, jaki musisz poświęcić na „Zbieranie informacji” o 25%.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Informacja z tyłu głowy (pasywna)” – jeśli nie zdasz testu na „Wiedzę o Świecie”, możesz wykonać rzut na „Zbieranie Informacji”, jednak z karą -15 na sukces. Jeśli zdasz, okazuje się, że faktycznie kiedyś słyszałeś lub czytałeś coś na temat wykonywanego rzutu na „Wiedzę o Świecie”.\n\nEfektu możesz użyć raz na godzinę.",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:zegluga_nawigacja",
      kind: "skill",
      name: "Żegluga & Nawigacja",
      page: 188,
      text: "Umiejętność bezpiecznego pływania statek i prawidłowego określania kursu. Pozwala na określanie północy w oparciu o układy gwiazd na nocnym niebie.",
      category: "basic",
      characteristics: ["PER"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 4,
          text: "+ 5 szansy na sukces; „Dusza Żeglarza (pasywna)” – zyskujesz 1 dodatkowy Punkt Przeznaczenia, którego możesz jednak używać płynąc na pokładzie okrętu. Tego [[Punktu Przeznaczenia|keyword:punkty_przeznaczenia]] nie można poświęcić na użycie „Trybu Heroicznego”.",
          bonus: 5,
        },
        {
          rank: 5,
          text: "+ 5 szansy na sukces, „Refleks Wilka Morskiego (pasywna)” – kiedy nie masz już akcji reakcji do wykorzystania, a jesteś celem akcji, która pozwala na wykonanie „Uniku” lub „Parady”, możesz pozyskać dodatkową reakcję na użycie przeciw tej akcji. Można użyć tylko, jeśli bitwa dzieje się na zbiorniku wodnym (w wodzie, na pokładzie okrętu).\n\nEfektu można użyć 3 razy na dzień.",
          bonus: 5,
        },
      ],
      pageEnd: 189,
    },
    {
      id: "skill:spostrzegawczosc",
      kind: "skill",
      name: "Spostrzegawczość",
      page: 189,
      text: "Przełożenie percepcji otaczającego świata. Pozwala na wykrycie zbliżających się istot czy innego zagrożenia. Pułapka? To już ci nie straszne … no … prawdopodobnie.",
      category: "battle",
      characteristics: ["PER"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "zwiększa Szybkość o 3. W pierwszych 2 turach walki otrzymujesz 1 dodatkową akcję reakcji .",
        },
      ],
    },
    {
      id: "skill:wyczucie_aury",
      kind: "skill",
      name: "Wyczucie Aury",
      page: 189,
      text: "Pozwala wyczuć odległe źródło Energii Magicznej lub potężną istotę władającą Magią.",
      category: "battle",
      characteristics: ["SPT"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces, pozwala na identyfikację rodzaju energii",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 5 szansy na sukces; pozwala na wyczucie śladów Energii z przeszłości",
          bonus: 5,
        },
      ],
    },
    {
      id: "skill:parada",
      kind: "skill",
      name: "Parada",
      page: 189,
      text: "Umiejętność pozwalająca na obronę przed atakami wroga w walce w zwarciu i szarżami. Jest to akcja reakcji. Szansa na wykonanie „Parady”, jest obniżona o połowę, jeśli nie trzymasz obecnie broni do walki wręcz.",
      category: "battle",
      characteristics: ["WS"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "pierwsza akcja „Parada” w turze nie liczy się do limitu reakcji na turę.",
        },
      ],
    },
    {
      id: "skill:unik",
      kind: "skill",
      name: "Unik",
      page: 189,
      text: "Umiejętność pozwalająca na uniknięcie otrzymania obrażeń od akcji typu strzał, pocisk, szarża oraz innych efektów przed którymi można się uchronić poprzez przemieszczenie się. Jest to akcja reakcji.\n\nAby wykonać unik, postać musi przemieścić się na przyległe niezajęte pole. Ruch wywołuje ataki okazji. Jeżeli postać nie ma możliwości przemieszczenia się z powodu obejmującego ją efektu (np. spętania), próba wykonania uniku skutkuje pewną porażką. W przypadku braku przyległych, niezajętych pól do wykonania „Uniku”, postać może próbować paść na ziemię by uniknąć efektu (doznając efektu „Powalenia”, możliwość wykonania tego uniku pozostaje do oceny Mistrza Gry).",
      category: "battle",
      characteristics: ["AGY"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 5 szansy na sukces",
          bonus: 5,
        },
        {
          rank: 3,
          text: "pierwsza akcja „Unik” w turze nie liczy się do limitu reakcji na turę.",
        },
      ],
    },
    {
      id: "skill:koncentracja",
      kind: "skill",
      name: "Koncentracja",
      page: 189,
      text: "Umiejętność przeciwstawiania się efektom działającym na umysł.\n\nWiele zdolności wymaga od celu wykonania rzutu na „Koncentrację”, by określić efekt swojego działania. Koncentracja jest wtedy liczona jako darmowa reakcja. Cel może wybrać, by automatycznie nie zdać testu na „Koncentrację”, któremu ma się poddać.\n\nJeśli istota otrzymuje obrażenia (nie w czasie) w trakcie rzucania zdolności (np. jeśli czas rzucania zdolności jest dłuższy niż 1 tura), cel musi za każdym razem zdać test na Koncentrację lub rzucanie zdolności zostanie przerwane – w tym przypadku postać traci połowę kosztu Energii zdolności, tak jak w przypadku niepowodzenia jej użycia.",
      category: "battle",
      characteristics: ["SPT"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "w przypadku porażki rzutu na „Koncentrację” w zakresie 1 lub 2 stopni porażki, postać może wybrać, by zdać test (liczy się jako 1 stopień sukcesu). Efektu można użyć raz na godzinę.",
        },
      ],
      pageEnd: 190,
    },
    {
      id: "skill:wytrzymalosc",
      kind: "skill",
      name: "Wytrzymałość",
      page: 190,
      text: "Umiejętność przeciwstawiani się efektom i siłom działającym na ciało. Wiele zdolności wymaga od celu wykonania rzutu na „Wytrzymałość”, by określić efekt swojego działania. Wytrzymałość jest wtedy liczona jako darmowa reakcja. Cel może wybrać, by automatycznie nie zdać testu na „Wytrzymałość”, któremu ma się poddać.",
      category: "battle",
      characteristics: ["STA"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "zwiększa [[Pancerz|keyword:pancerz]] o 1.",
        },
      ],
    },
    {
      id: "skill:ukrycie",
      kind: "skill",
      name: "Ukrycie",
      page: 190,
      text: "Umiejętność zniknięcia w cieniach, znikając z pola widzenia wrogów. Nie możesz zniknąć na otwartej przestrzeni bez użycia magii.\n\nOdległość 4 j. od istoty sprawia, że wykonać ona może darmowy rzut na [[Spostrzegawczość|skill:spostrzegawczosc]] w celu wykrycia. Odległość 2 j. od istoty sprawia, że automatycznie zostajesz dla niej ujawniony (chyba, że między wami znajduje się przeszkoda).\n\nUkrycie magiczne pozwala na negację efektów wykrycia (zarówno darmowego rzutu z 4 j. jak i automatycznego wykrycia z 2 j.). W ukryciu wykonywać można czynności zgodnie z tabelą.",
      category: "battle",
      characteristics: ["AGY"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "Pozwala na ukrycie swojej aury. Wyczuć ją mogą jedynie istoty posiadające Wyczucie Aury (3), zdając specjalny rzut przeciwstawny z modyfikatorem -20.",
        },
      ],
    },
    {
      id: "skill:sztuki_walki",
      kind: "skill",
      name: "Sztuki Walki",
      page: 190,
      text: "Pozwalana na wykonywanie chwytów przy pomocy gołych rąk. Sztuki walki obejmują chwyty standardowe (wymienione i opisane poniżej), jak również niestandardowe, które pozostają do oceny Mistrza Gry.\n\nEfekty wykonywane z rzutu na „Sztuki Walki” można parować (liczy się jako akcja typu „Atak”.)\n- Pozycja Żurawia (0,5 tury) – wykonaj rzut na „Sztuki Walki”. Jeśli osiągniesz sukces, wchodzisz w „Akcję Defensywną”. Szansa na sukces tej akcji jest zmniejszona o 5 jeżeli korzystasz z [[pancerza|keyword:pancerz]] lekkiego lub 10 jeżeli korzystasz z pancerza płytowego. Nie można użyć, jeśli korzystasz z „Tarczy”.\n- Pchnięcie Bitewne (0,5 tury) – wykonujesz rzut na „Sztuki Walki” + 10 w celu przesunięcia celu [rozmiaru twojego lub o 1 większego] znajdującego się na przyległym polu o 1/20 STR j. w stronę przeciwną od siebie. Jeśli uzyskasz sukces, wykonujesz wraz z celem przeciwstawny rzut na „Atletykę”, lecz ty korzystasz z bonusu o wartości równej 5 x ilość stopni sukcesu na rzucie na „Sztuki Walki” inicjalizującym tą akcję – jeśli osiągniesz więcej stopni sukcesów, cel zostaje przesunięty.\n- Przekierowanie siły (0,5 tury) – skupiasz się na wybranym oponencie. Jeśli wykona w Ciebie akcję „Szarża”, możesz (przed inną wybraną standardową reakcją) wykonać rzut na „Sztuki Walki” (jako darmową reakcję, raz na turę) – jeśli zdasz, obrażenia szarży jakie zada Ci wróg przy trafieniu zostają zredukowane o 1d4+1 + ilość stopni sukcesu, a wróg otrzyma tyle samo punktów obrażeń (prawdziwe).",
      category: "battle",
      characteristics: ["WS"],
      ranks: [
        {
          rank: 1,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 2,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
        {
          rank: 3,
          text: "+ 10 szansy na sukces",
          bonus: 10,
        },
      ],
      pageEnd: 191,
    },
    {
      id: "skill:mistrzostwo_broni_bialej",
      kind: "skill",
      name: "Mistrzostwo Broni Białej",
      page: 191,
      images: [
        {
          src: "/wiki/images/skill/mistrzostwo_broni_bialej.avif",
          page: 191,
          width: 791,
          height: 404,
        },
      ],
      text: "Doświadczenie, jakie postać ma w dziedzinie walki bronią w zwarciu. Dodajemy ją jako wartość do cechy Walka wręcz (WS) przy wykonywaniu ataku podstawowego, szarży oraz niektórych zdolności.",
      category: "advanced",
      characteristics: ["MBB"],
      ranks: [
        {
          rank: 1,
          text: "2 PUNKTY UMIEJĘTNOŚCI; WYMAGANY POZIOM POSTACI: BRAK",
          bonus: 10,
        },
        {
          rank: 2,
          text: "2 PUNKTY UMIEJĘTNOŚCI; WYMAGANY POZIOM POSTACI: BRAK",
          bonus: 10,
        },
        {
          rank: 3,
          text: "2 PUNKTY UMIEJĘTNOŚCI; WYMAGANY POZIOM POSTACI: POZIOM 5",
          bonus: 10,
        },
      ],
    },
    {
      id: "skill:mistrzostwo_broni_strzeleckiej",
      kind: "skill",
      name: "Mistrzostwo Broni Strzeleckiej",
      page: 191,
      images: [
        {
          src: "/wiki/images/skill/mistrzostwo_broni_strzeleckiej.avif",
          page: 191,
          width: 749,
          height: 419,
        },
      ],
      text: "Doświadczenie, jakie postać ma w dziedzinie walki bronią zasięgową – nie ważne czy jest to łuk, strzelba czy różdżka. Dodajemy ją jako wartość do cechy Strzelectwo (BS) przy wykonywaniu strzału podstawowego oraz zdolności związanych z bronią zasięgową.",
      category: "advanced",
      characteristics: ["MBS"],
      ranks: [
        {
          rank: 1,
          text: "2 PUNKTY UMIEJĘTNOŚCI; WYMAGANY POZIOM POSTACI: BRAK",
          bonus: 10,
        },
        {
          rank: 2,
          text: "2 PUNKTY UMIEJĘTNOŚCI; WYMAGANY POZIOM POSTACI: BRAK",
          bonus: 10,
        },
        {
          rank: 3,
          text: "2 PUNKTY UMIEJĘTNOŚCI; WYMAGANY POZIOM POSTACI: POZIOM 5",
          bonus: 10,
        },
      ],
    },
    {
      id: "skill:sztuka_magiczna",
      kind: "skill",
      name: "Sztuka Magiczna",
      page: 191,
      images: [
        {
          src: "/wiki/images/skill/sztuka_magiczna.avif",
          page: 191,
          width: 745,
          height: 440,
        },
      ],
      text: "Doświadczenie, jakie postać ma w dziedzinie władania magią. Jest doliczana do Bazowych Umiejętności Magicznych przy obliczaniu wartości Umiejętności magicznych (UM) postaci.",
      category: "advanced",
      characteristics: ["SM"],
      ranks: [
        {
          rank: 1,
          text: "2 PUNKTY UMIEJĘTNOŚCI; WYMAGANY POZIOM POSTACI: BRAK",
          bonus: 10,
        },
        {
          rank: 2,
          text: "2 PUNKTY UMIEJĘTNOŚCI; WYMAGANY POZIOM POSTACI: BRAK",
          bonus: 10,
        },
        {
          rank: 3,
          text: "2 PUNKTY UMIEJĘTNOŚCI; WYMAGANY POZIOM POSTACI: POZIOM 5",
          bonus: 10,
        },
      ],
    },
  ],
};

export default data;

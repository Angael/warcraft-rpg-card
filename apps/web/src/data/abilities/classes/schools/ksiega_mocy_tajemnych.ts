import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_MOCY_TAJEMNYCH = {
  id: ABILITY_SCHOOL_ID.ksiega_mocy_tajemnych,
  name: "Księga Mocy Tajemnych",
  abilities: {
    tajemny_wybuch: {
      id: "school:ksiega_mocy_tajemnych:tajemny_wybuch",
      name: "Tajemny Wybuch",
      description: `Mag wywołuje wybuch czystej Mocy Tajemnej.

Typ: natychmiastowe
Obrażenia: 1d8+1+1/20 INT [Magia Tajemna]
Czas rzucania: 1 tura
Koszt: 1 Energii
Zasięg: 5+1/20 INT
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    blysk: {
      id: "school:ksiega_mocy_tajemnych:blysk",
      name: "Błysk",
      description: `Czarodziej używa swojej tajemnej sztuki, by przenieść się w mgnieniu oka w niedalekie miejsce, nie bliżej niż 5j. od miejsca użycia. Nie generuje ataków okazji. Można użyć będąc Powalonym.

Typ: translokacja, natychmiastowe
Zasięg: 5+1/20 INT
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    tajemne_pociski: {
      id: "school:ksiega_mocy_tajemnych:tajemne_pociski",
      name: "Tajemne pociski",
      description: `Mag wystrzeliwuje w cel trzy magiczne pociski. Jeśli przynajmniej 2 pociski sięgnęły celu (rzut na obrażenia został wykonany), przywraca 1 punkt Energii.

Typ: pocisk, grad (3)
Obrażenia: 1d6+1/20 INT
Czas rzucania: 1 tura
Koszt: 1 Energii
Zasięg: 8+1/20 INT
Szansa: UM - 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    tajemna_eksplozja: {
      id: "school:ksiega_mocy_tajemnych:tajemna_eksplozja",
      name: "Tajemna Eksplozja",
      description: `Wyzwalasz z siebie magiczną energię i zadajesz obrażenia wszystkim wrogom dookoła Ciebie.

Typ: natychmiastowe, rozbłysk
Obrażenia: 1d6+1/10 INT [Magia Tajemna]
Czas rzucania: 1 tura
Koszt: 3 Energii
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ksiega_mocy_tajemnych_podstawy_korzystania_z_rozdzek_i_kosturow: {
      id: "school:ksiega_mocy_tajemnych:ksiega_mocy_tajemnych_podstawy_korzystania_z_rozdzek_i_kosturow",
      name: "Podstawy korzystania z różdżek i kosturów",
      description:
        "Umożliwia postaci prawidłowe korzystanie z różdżek. Używanie Kostura zwiększa szansę na sukces „Uniku” i „Parady” o 5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zebranie_magii: {
      id: "school:ksiega_mocy_tajemnych:zebranie_magii",
      name: "Zebranie Magii",
      description: `Wzmacniasz zmysły istoty Magią Tajemną. Zyskuje ona na czas działania efektu +5% szansy na „Spostrzegawczość” i +2% szansy na trafienie krytyczne. Można objąć na raz maksymalnie 1 cel. Można użyć na sobie. Zdolność przestanie działać w momencie, gdy Energia użytkownika się skończy, lub jeśli użyto na sojuszniku, w momencie gdy dzieli was więcej niż wynosi maksymalny zasięg zdolności.

Typ: wzmocnienie
Czas rzucania: 0,5 tury
Koszt: 3 Energii + 1 Energii za każdą kolejną turę (liczy się co koniec tury Maga)
Szansa: UM + 5
Zasięg: 8+1/20 INT`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zaklecie_spowalniajace: {
      id: "school:ksiega_mocy_tajemnych:zaklecie_spowalniajace",
      name: "Zaklęcie spowalniające",
      description: `Mag zaburza upływ czasu celu. Cel straci 0,5 tury w swojej najbliższej turze. Można użyć nie częściej niż raz na 4 tury.

Typ: natychmiastowe, klątwa
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Zasięg: 5+1/20 INT
Szansa: UM + 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    polimorfia: {
      id: "school:ksiega_mocy_tajemnych:polimorfia",
      name: "Polimorfia",
      description: `Zamienia cel w owcę (będącą wielkości oryginalnego celu). Cel musi być istotą organiczną. Otrzymanie obrażeń przez cel lub próba zmiany lokalizacji celu przez osoby inne niż sam cel znosi efekt. Efekt utrzymuje się przez 1d10+1/10 INT minut. Będąc w formie owcy, istota może jedynie wykonywać ruchy 3/-/-. W momencie rzucenia zdolności i na koniec każdej swojej tury, cel wykonuje rzut na „Koncentrację”. Jeśli powiedzie, efekty zaklęcia zostają zniesione. Zaklęcie to działa dużo skutecznej na prostaczków (brana jest pod uwagę różnica INT rzucającego i celu, jak również poziom celu). Poniższa tabelka przedstawia zmienne i ich wpływ: INT (celu) INT(rzucającego) Efekt Maksymalne Życie (celu) poziom (rzucającego) Efekt ≥2 Brak modyfikatorów do rzutu na „Koncentrację” ≥ 15 Cel rzuca na „Koncentrację” 2 razy i wybiera lepszy wynik > 0,5 i < 2 Cel zyskuje karę do rzutu na „Koncentrację” o wartości -10 > 3 i < 15 Cel wykonuje pojedynczy rzut na „Koncentrację” ≤ 0,5 Cel zyskuje karę do rzutu na „Koncentrację” o wartości -20 ≤3 Cel rzuca na „Koncentrację” 2 razy i wybiera gorszy wynik Jeśli zdolność użyta została poza walką na celu niespodziewającym się tego, cel wykonuje jedynie rzut wstępny na „Koncentrację”, a następnie powtarza rzut jedynie co minutę (zamiast co turę). Przez cel niespodziewający się rozumiemy taki, który nie ma obecnie powodów do niepokoju o swój dobrostan –przykładowo będzie to strażnik stojący spokojnie na nocnej warcie, ale nie gwardzista wyczekujący intruzów w czasie ataku na jego twierdzę.

Typ: przemiana
Czas rzucania: 1 tura
Koszt: 4 Energii
Zasięg: 6+1/20 INT
Czas działania: 1d10+1/10 INT minut
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    teleportacja: {
      id: "school:ksiega_mocy_tajemnych:teleportacja",
      name: "Teleportacja",
      description: `Potężniejsza wersja błyśnięcia. Pozwala Magowi na przeniesienie się na dużo większy dystans. Czas rzucania można wydłużyć się do 5 tur, by szansa na zdolność stała się pewna.

Typ: translokacja
Dystans: (1/5 INT) km, lub niedawno odwiedzone miejsce (max. 1 dzień temu)
Czas rzucania: 2 tury / 5 tur
Koszt: 3 Energii
Szansa: UM + 10 (x2) / pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    oslona_mocy_tajemnych: {
      id: "school:ksiega_mocy_tajemnych:oslona_mocy_tajemnych",
      name: "Osłona Mocy Tajemnych",
      description: `Mag otacza wybrany cel (nie siebie) magiczną osłoną. Tarcza ta całkowicie chroni przed obrażeniami na okres 1 tury. Za każde 3 punkty obrażeń, jakie przyjęła na siebie tarcza (przed redukcją przez pancerz), rzucający Mag traci 1 punkt Energii.

Typ: reakcja / natychmiastowe, reaktywne
Czas rzucania: reakcja / 0,5 tury
Koszt: 2 Energii + 1 Energii za każde 3 obrażeń przyjętych przez tarczę
Czas działania: do początku tury celu tarczy / do początku tury maga
Zasięg: 10+1/10 INT
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    tajemne_mistrzostwo: {
      id: "school:ksiega_mocy_tajemnych:tajemne_mistrzostwo",
      name: "Tajemne Mistrzostwo",
      description:
        "Pasywnie zwiększa twoją maksymalną Energię o 2. Ponadto zwiększa ono szansę na sukces umiejętności „Wyczucie Aury” o 10.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    ciasteczka_magiczne: {
      id: "school:ksiega_mocy_tajemnych:ciasteczka_magiczne",
      name: "Ciasteczka Magiczne",
      description: `Wytwarza magiczne ciastka, które kiedy spożyte, zwiększają Maksymalną Energię o 1+1/20 INT Energii przez 30 minut. Ciastka znikają po godzinie. Przy zjedzeniu więcej niż 1 ciastka, efekty nie kumulują się.

Typ: przywołanie
Czas rzucania: 1 tura
Koszt: 3 Energii
Ilość wytwarzanych ciasteczek: 1d4+1
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    mistrzostwo_energii: {
      id: "school:ksiega_mocy_tajemnych:mistrzostwo_energii",
      name: "Mistrzostwo Energii",
      description:
        "Za każdym razem, kiedy udaje Ci się rzucić zdolność „Tajemny Wybuch”, otrzymujesz poziom kumulacji „Przeładowania”, maksymalnie do 4 ładunków. Każdy ładunek „Przeładowania” zwiększa obrażenia zadawane przez kolejny „Tajemny Wybuch” o 1d8, lecz podwaja także koszt Energii tej zdolności. Użycie Tajemnych Pocisków usuwa wszystkie ładunki „Przeładowania” i przywraca 2d(obecna ilość ładunków) Energii. Niepowodzenie w rzucie na „Tajemny Wybuch” usuwa wszystkie obecne ładunki.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    przyspieszenie_fazowe: {
      id: "school:ksiega_mocy_tajemnych:przyspieszenie_fazowe",
      name: "Przyspieszenie Fazowe",
      description:
        "Zwiększa Zręczność (AGY) Maga o 3. Kiedy rzucisz „Tajemny Wybuch” lub „Tajemne Pociski”, masz możliwość wykonania jednej akcji „Ruch” jako akcji darmowej.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    pryzmat_arkanum: {
      id: "school:ksiega_mocy_tajemnych:pryzmat_arkanum",
      name: "Pryzmat Arkanum",
      description: `Wytwarzasz na wybranym polu magiczny pryzmat, który przekształca magię tajemną. Posiada on 12 Życia, 3 odporności na magię i ma rozmiar mały. Możesz rzucić na pryzmat „Tajemne Pociski”, by oprócz zadania mu obrażeń spowodować, że każdy trafiony pocisk zmieni się kolejno w „Tajemny Wybuch”, „Lodowy Pocisk”, i „Kulę Ognia”, rzucane z miejsca pryzmatu. Te zaklęcia objęte są wszelkimi efektami pasywnymi maga. W przypadku dodatkowych instancji obrażeń, kolejność się powtarza (po Kuli Ognia rzucany jest Tajemny Wybuch). Jednocześnie istnieć może maksymalnie 1/20 INT pryzmatów.

Typ: przywołanie
Czas rzucania: 0,5 tury
Czas działania (po stworzeniu): 5 tur
Koszt: 5 energii
Zasięg: 3+1/20 PER
Szansa: UM`,
      requirements: [
        "zdolności „Tajemne Pociski”, „Tajemny Wybuch”, „Lodowy Pocisk”, „Kula Ognia”",
      ],
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    wieksze_tajemne_pociski: {
      id: "school:ksiega_mocy_tajemnych:wieksze_tajemne_pociski",
      name: "Większe tajemne pociski",
      description: `Pasywna: Jeśli cel „Tajemnych Pocisków” lub „Większych Tajemnych Pocisków” ma 4 punkty Pancerza lub więcej, wartość jego Pancerza względem tych zdolności liczy się jako 3. Aktywna: Mag wystrzeliwuje w cel trzy potężne magiczne pociski. Za każdy trafiony pocisk (wykonano rzut na obrażenia), Mag regeneruje 2 punkty Energii. Można użyć raz na 4 tury.

Typ: pocisk, grad (3)
Obrażenia: 2d6+1/15 INT
Czas rzucania: 1 tura
Koszt: 8 Energii
Zasięg: 14+1/20 INT
Szansa: UM – 15`,
      requirements: ["zdolność „Tajemne pociski”"],
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    ewokacja: {
      id: "school:ksiega_mocy_tajemnych:ewokacja",
      name: "Ewokacja",
      description: `Dzięki mistrzostwu w swojej dziedzinie, Czarodziej potrafi wyczuć subtelny przepływ Mocy Tajemnej przez otaczający go świat. Raz na godzinę, Mag może wykonać rytuał, który przywraca mu wartość zasobów energii równą jego INT.

Typ: natychmiastowe
Czas rzucania: 1 tura
Koszt: brak
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    portal: {
      id: "school:ksiega_mocy_tajemnych:portal",
      name: "Portal",
      description: `Najpotężniejsze zaklęcie translokacji. Mag otwiera portal do wybranej przez siebie, odwiedzonej już lokacji. Przez owe przejście może przejść każdy (działa w obie strony). Portal może pozostać otwarty maksymalnie przez 1 minutę. Po zamknięciu Portalu Mag rzuca dodatkowo 1d12 – jeśli wynik rzutu będzie równy lub mniejszy niż ilość użyć „Portalu” w ciągu ostatniego dnia, zdolności tej nie będzie można użyć przez kolejne 4+1d4 godziny. Portal stanowi wir energii tajemnej, przez środek którego można dostrzec bardzo rozmyty obraz strony przeciwnej – wszystkie testy na spostrzegawczość na dostrzeżenie czegoś przez portal odbywają się z modyfikatorem -40, a nawet w razie sukcesu pozyskane informacje są dość ogólnikowe. Koszt utworzenia portalu różni się w zależności od dystansu (poszczególne dystanse opisano jako „stopnie” – im większy zasięg, tym wyższy stopień, a co za tym idzie większy koszt energii, większa szansa na otępienie, jak również ewentualne wymaganie wykorzystania dodatkowych zasobów. W czasie, gdy portal jest otwarty, Energia Maga nie regeneruje się, ani nie może zostać przywrócona. Osoba przechodząca przez portal musi wykonać rzut na Koncentrację lub Wytrzymałość (wybór rzucającego, z odpowiednim modyfikatorem zależnym od stopnia zdolności). Jeśli go nie zda, jest otumaniona od nadmiaru Energii Magicznej zaklęcia i cierpi na objawy podobne do choroby lokomocyjnej. W najbliższym okresie czasu osoba taka, będzie posiadała karę -10 do wszystkich testów. Czas efektu kumuluje się w przypadku kolejnych porażek w teście.

Typ: portal
Dystans: miejsce, które odwiedził już Mag (dokładny zasięg zależny od „stopnia”)
Czas rzucania: 1 minuta
Zasięg: 5+1/20 INT
Długość efektu otępienia: (1 x ilość stopni porażki) godzin
Szansa: pewne`,
      requirements: ["zdolność „Teleportacja”, >/= 40 INT"],
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    skupienie_magii: {
      id: "school:ksiega_mocy_tajemnych:skupienie_magii",
      name: "Skupienie Magii",
      description: `Pasywna: Zapewnia dodatkowo 1 Punkt Przygotowania. Aktywna: Mag skupia magię tajemną zwiększając swoją szansę na trafienie krytyczne o 1+1/10 INT %. Trafienie krytyczne wpływa na zdolności Maga – zamiast jednak zwiększać wartość obrażeń do 150%, zapewnia w przypadku rzucenia zdolności w ich zakresie bonus do obrażeń (tej zdolności) o wartości +3, a w przypadku zdolności typu „grad”, zwiększa ilość instancji o 1.

Typ: wzmocnienie
Czas rzucania: 1 minuta
Czas działania: 10 minut
Koszt: 1 Punkt Przygotowania
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

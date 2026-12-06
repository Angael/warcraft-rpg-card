import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_CIEN = {
  id: ABILITY_SCHOOL_ID.cien,
  name: "Cień",
  abilities: {
    uderzenie_umyslu: {
      id: "school:cien:uderzenie_umyslu",
      name: "Uderzenie umysłu",
      description: `Kapłan atakuje umysł wroga. Cel musi wykonać darmowy test na „Koncentrację” – jeśli nie zda, obrażenia zdolności rosną do 150%. Nie działa przeciwko obiektom nieożywionym (w tym Konstruktom). Obrażenia względem Nieumarłych są zmniejszone o połowę.

Typ: natychmiastowe, przebijające
Obrażenia: 1d6+1/15 SPT [Cień]
Zasięg: 12+1/20 PER
Koszt: 2 Energii
Czas rzucania: 1 Tura
Szansa: UM + 15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    cien_wejrzenie_w_cienie: {
      id: "school:cien:cien_wejrzenie_w_cienie",
      name: "Wejrzenie w cienie",
      description: `Kapłan pozwala na dostosowanie oczu do widzenia w absolutnej ciemności. Przez kolejne 10 minut, cel może widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.

Typ: wzmocnienie
Zasięg: 15+1/20 PER
Koszt: 1 Energii, wstrzymuje bazową regenerację Energii
Czas rzucania: 0,5 tury
Szansa: UM + 15`,
      requirements: ["5 PU wydane na zdolności z księgi Cienia"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    cisza: {
      id: "school:cien:cisza",
      name: "Cisza",
      description: `Wytwarzasz magiczną strefę, która pochłania wszelki dźwięk. Na początku każdej tury przebywania na obszarze zaklęcia, istoty będą musiały zdać darmowy test na koncentrację albo zostaną Wyciszone na 1 turę. Strefa utrzymuje się przez 10 tur (licząc od kolejnej tury Kapłana, do końca ostatniej tury).

Typ: natychmiastowe, obszarowe (6), wyciszenie (1)
Zasięg: 12+1/10 PER
Koszt: 4 Energii
Czas rzucania: 0,5 tury
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    uzdrowienie_cieni: {
      id: "school:cien:uzdrowienie_cieni",
      name: "Uzdrowienie Cieni",
      description: `Koncentrujesz w celu Energię Cienia, która go leczy, lecz zadaje również prawdziwe obrażenia w czasie. Obrażenia w czasie mogą się kumulować.

Typ: natychmiastowe, obrażenia w czasie (2), prawdziwe
Wartość leczenia: 1d12-1+1/20 CHA
Obrażenia: 2 (mogą się kumulować)
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Zasięg: 10+1/20 PER
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zanikanie: {
      id: "school:cien:zanikanie",
      name: "Zanikanie",
      description: `Otaczasz się mrokiem. Otrzymujesz +1 Pancerza do początku kolejnej tury. Na początku następnej tury wchodzisz w Ukrycie magiczne. Ukrycie to utrzymuje się maksymalnie przez 5 tur (30 sekund).

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 2 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    kontrola_cieni: {
      id: "school:cien:kontrola_cieni",
      name: "Kontrola Cieni",
      description: `Możesz kontrolować ruchy cieni na powierzchniach. Cienie będą uginać się do twojej woli przez czas rzucania zaklęcia. Możesz w dowolnym momencie przestać je kontrolować.

Typ: natychmiastowe
Zasięg: 12+1/20 PER
Czas rzucania: 1 tura
Koszt: wstrzymuje bazową regenerację Energii na okres kontroli
Szansa: UM + 20`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    macki_pustki: {
      id: "school:cien:macki_pustki",
      name: "Macki Pustki",
      description: `Przywołujesz z innego wymiaru macki, które wystrzeliwują i zadają wrogowi obrażenia prawdziwe i powodują jego spętanie. Po zakończeniu efektu spętania, Macki dalej pozostają na celu powodując jego spowolnienie. Jeśli cel zginie lub straci przytomność będąc pod wpływem spowolnienia lub spętania wywołanych tą zdolnością, Macka wystrzeli w wybrany cel w zasięgu. Jedna Macka może dokonać takiego przeskoku maksymalnie 4 razy.

Typ: pocisk, prawdziwe, spętanie, spowolnienie (1,2), klątwa (2)
Obrażenia: 1d6+1/20 CHA [Cień]
Zasięg: 12+1/20 PER
Koszt: 4 Energii
Czas rzucania: 0,5 tury
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    siec_mysli: {
      id: "school:cien:siec_mysli",
      name: "Sieć Myśli",
      description:
        "Możesz stworzyć pomiędzy sobą i chętnymi istotami w promieniu do 3 j. połączenie umysłów. Dzięki niemu, możecie porozumiewać się myślami, bez użycia słów. Połączenie pozostaje aktywne do momentu, gdy Kapłan je zakończy lub aż minie 10 minut. W tym czasie, bazowa regeneracja Energii Kapłana zostaje wstrzymana. Połączenie zostaje zakłócone, jeśli między istotami jest warstwa 1 metra kamienia lub ponad 25 cm metalu, jak również jeśli osoba oddali się od innych członków sieci na dystans ponad 100 j. Połączenie nie musi być liczone w prostej linii – może zakręcać w drzwiach, oknach czy szczelinach.",
      requirements: ["umiejętność bitewna Wyczucie Aury (2), INT >= 20"],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    objecia_wampiryzmu: {
      id: "school:cien:objecia_wampiryzmu",
      name: "Objęcia Wampiryzmu",
      description: `Kolejna zdolność typu Pocisk lub Natychmiastowe, jaką spróbujesz rzucić, przywróci Ci punkty Życia o wartości 50% zadanych obrażeń (nie uwzględniając Pancerza czy Odporności na Magię). Można użyć raz na turę.

Typ: wzmocnienie
Koszt: 3 Energii
Czas rzucania: darmowe
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    pocisk_pustki: {
      id: "school:cien:pocisk_pustki",
      name: "Pocisk Pustki",
      description: `Potężny pocisk negatywnej Energii, który niszczy materię celu.

Typ: pocisk
Obrażenia: 1d12 + 1/10 SPT [Cień]
Zasięg: 12+1/20 PER
Koszt: 3 Energii
Czas rzucania: 1 Tura
Szansa: UM + 7`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    kradziez_mysli: {
      id: "school:cien:kradziez_mysli",
      name: "Kradzież Myśli",
      description: `Pozwala Ci wejść do umysłu istoty i odczytać jej myśli. Im więcej stopni sukcesu, tym głębsze myśli można odczytać. Jeśli cel spodziewa się ataku, może wykonać rzut przeciwstawny na „Koncentrację”+10 by oprzeć się zdolności – wówczas porównuje się stopnie sukcesu w rzucie na zdolność i Koncentracji celu. Po skutecznym użyciu, cel będzie czuł, że coś się dzieje i może wyczuć rzucającego „Wyczuciem Aury” lub innymi umiejętnościami czy zdolnościami.

Typ: natychmiastowe
Koszt: 1 Energii
Czas rzucania: 0,5 tury
Zasięg: 12+1/20 SPT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    mroczne_wizje: {
      id: "school:cien:mroczne_wizje",
      name: "Mroczne Wizje",
      description: `Pozwala Ci zsyłać na umysł istoty straszne wizje. W zależności od ilości stopni sukcesu możesz częściowo kontrolować ich treść. Istota musi zdać test na Odwagę. Jeśli zawiedzie, przez kolejne 6+1d6 godzin będzie rozkojarzona (w walce jej szansa na sukces wszystkich akcji będzie obniżona o 5+1/20 INT). Jeśli Wizje były zesłane w czasie snu, będą się utrzymywały 2 razy dłużej. Kapłan musiał spojrzeć danej istocie w oczy (przynajmniej raz w przeciągu 7 dni), by móc zesłać na nią wizje.

Koszt: wstrzymuje regenerację Energii na okres rzucania
Czas rzucania: 30 minut
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    krzyk_umyslow: {
      id: "school:cien:krzyk_umyslow",
      name: "Krzyk Umysłów",
      description: `Wysyła pocisk psychicznej energii, który wywołuje u wszystkich wrogów wokół Kapłana test na Odwagę.

Typ: natychmiastowe, rozbłysk, strach (0)
Koszt: 3 Energii
Czas rzucania: 0,5 tury
Szansa: UM + 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    cienisty_stwor: {
      id: "school:cien:cienisty_stwor",
      name: "Cienisty Stwór",
      description: `Przywołujesz bestię z odmętów Pustki, która przez okres przywołania może atakować twoich wrogów. Można kontrolować maksymalnie 1 Stwora na raz.

Typ: przywołanie
Czas rzucania: 1 tura
Czas przywołania: 3+1/20 SPT tur
Koszt: 6 Energii
Zasięg: 12
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    szalenstwo_cieni: {
      id: "school:cien:szalenstwo_cieni",
      name: "Szaleństwo Cieni",
      description: `Atakujesz umysł wybranej istroty (musi być istotą obdarzoną wolą). Ty i cel wykonujecie przeciwstawny rzut na Ducha (SPT) - jeśli Kapłan osiągnie więcej stopni sukcesu, cel wykona atak lub strzał podstawowy (zależnie od dzierżonej przez siebie broni) w najbliższą istotę i straci 0,5 tury ze swojej najbliższej tury - jeśli cel zdolności sąsiaduje z więcej niż 1 istotą, o wyborze decyduje losowanie. Użycie na celu korzystającym z broni do walki wręcz bez innych istot w zasięgu broni skutkuje utratą 0,5 tury celu bez wykonania ataku. Można objąć jeden cel nie częściej niż raz na 4 tury.

Typ: natychmiastowe
Koszt: 4 Energii
Czas rzucania: 0,5 tury
Zasięg: 8+1/20 SPT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    slowo_cienia_smierc: {
      id: "school:cien:slowo_cienia_smierc",
      name: "Słowo Cienia: Śmierć",
      description: `Wyzwalasz wewnątrz istoty wybuch energii pustki, który razi zarówno jej ciało i duszę. Nie można użyć na istotach nieposiadających duszy czy jej odpowiednika. Jeśli cel straci przytomność w wyniku obrażeń tej zdolności, zdolność podwoi swoje obrażenia. Jeśli cel pozostaje przytomny po otrzymaniu obrażeń tej zdolności, Kapłan otrzyma równowartość tych obrażeń. Jeśli postać używająca zdolności ma mniej niż 50 Punktów Szaleństwa, zdolność wygeneruje jej 1d4+2 punktów Szaleństwa. Można użyć na celu maksymalnie raz na dzień.

Typ: natychmiastowe, przebijające
Obrażenia: 2d6+1/2 poziomu [Cień]
Zasięg: 12+1/20 PER
Koszt: 8 Energii, 1 Punkt Przygotowania
Czas rzucania: 0,5 tury
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    slowo_cienia_bol: {
      id: "school:cien:slowo_cienia_bol",
      name: "Słowo Cienia: Ból",
      description: `Nakładasz na wroga klątwę, która zadaje mu na początku jego tury 3 punkty prawdziwych obrażeń i zmniejsza szansę na sukces pierwszej akcji w turze o 10. Otrzymuje 1 obrażeń więcej od wszystkich pozostałych akcji ofensywnych rzucającego. Można użyć obok innej akcji typu „Zdolność” w turze. Można użyć raz na 4 tury.

Typ: natychmiastowe, klątwa (4), obrażenia w czasie (4), prawdziwe
Obrażenia: 3 punkty prawdziwych obrażeń [Cień]
Zasięg: 12+1/20 PER
Koszt: 3 Energii
Czas rzucania: 0,5 tury
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    slowo_cienia_pustka: {
      id: "school:cien:slowo_cienia_pustka",
      name: "Słowo Cienia: Pustka",
      description:
        "Wyciszenie, spowolnienie, spętanie lub wywołanie strachu u wroga za pomocą zdolności z Księgi Cienia zmniejsza koszt użycia następnej zdolności o 1 – jeśli jest to zdolność mogąca zadać obrażenia, ich wartość wzrasta o 1. (Efekt kumuluje się maksymalnie 2 razy).",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    forma_cienia: {
      id: "school:cien:forma_cienia",
      name: "Forma Cienia",
      description:
        "Uczysz się jednoczyć z mocą cieni. Możesz wzmocnić się poprzez otoczenie swojego ciała mocą pustki. Wejście w formę zajmuje 0,5 tury i jest akcją typu „Inne”. Wyjście z formy zajmuje 1 turę i jest akcją typu „Inne”.  Forma Cienia (wykupienie): Możesz wejść w Formę Cienia (stan). Kiedy się w niej znajdujesz, zyskujesz Ochronę (15), a wszystkie zadawane przez Ciebie obrażenia wzrastają o 1. Przebywanie w formie cienia wstrzymuje regenerację Energii na początku tury.  Ulepszone Zanikanie (3 Awanse): Będąc w „Formie Cieni” możesz podtrzymać „Zanikanie” bez potrzeby wychodzenia z magicznego ukrycia, jednak z normalnym kosztem Energii.  Konwersja Materii (6 Awansów): Zadanie obrażeń w „Formie Cienia” regeneruje Kapłanowi 1d4-1+1/25 Szaleństwa, punktów Życia. Może się aktywować maksymalnie raz na turę.  Aura Nieuchronnej Zagłady (9 Awansów): Odwaga wszystkich wrogów w promieniu 10+1/10 SPT j. od Kapłana w „Formie Cienia” spada o 10+1/8 CHA. Dodatkowo, wejście w „Formę Cienia” staje się akcją darmową, a wyjście z niej zajmuje jedynie 0,5 tury.  Forma Pustki (12 Awansów): Zwiększa bonus do obrażeń zapewniany przez „Formę Cieni” do +3, jednak na początku każdej tury tracisz dodatkowo 1 punkt Energii (jeśli nie masz punktów Energii, tracisz 1 punkt Życia). Dodatkowo „Pocisk Pustki” rzucony w „Formie Pustki” może zadać teraz obrażenia na obszarze (3), a efekt Ochrony zostaje podniesiony do Ochrona (20).",
      isPassive: false,
      puCost: 4,
      krag: 3,
    },
    dyspersja: {
      id: "school:cien:dyspersja",
      name: "Dyspersja",
      description: `Rozpraszasz swoją fizyczną postać. Przez tę i 2 kolejne tury otrzymujesz jedynie 25% obrażeń, ale nie możesz rzucać zdolności ani wykonywać jakichkolwiek akcji ofensywnych. W tym czasie, nie blokujesz przejścia przez pole, oraz jesteś w stanie przechodzić przez przestrzenie dwukrotnie mniejsze od twojej fizycznej postaci.

Typ: natychmiastowe
Koszt: 3 Energii
Czas rzucania: darmowe
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    slowo_cienia_widmo_spoza_czasu: {
      id: "school:cien:slowo_cienia_widmo_spoza_czasu",
      name: "Słowo Cienia: Widmo spoza Czasu",
      description:
        "Jeśli jedna z twoich zdolności (nie istoty przywołane) zada obrażenia (przynajmniej 1 celowi), zyskujesz 1 ładunek „Widma” (maksymalnie 7 ładunków). Kiedy posiadasz 5 ładunków „Widma”, obrażenia Pocisku Pustki rosną o 1d6+2, a na koniec tury regenerujesz 1d4 Punkt Życia. Niepowodzenie w rzucaniu „Pocisku Pustki” sprawia, że tracisz 2 ładunki „Widma”. Zablokowanie lub uniknięcie tej zdolności, jak również nie rzucenie żadnej zdolności w turze powoduje utratę 1 ładunku „Widma”.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    bomba_umyslu: {
      id: "school:cien:bomba_umyslu",
      name: "Bomba Umysłu",
      description: `Wystrzeliwujesz we istotę cienie, które oplątują się wokół niego. Po upływie 2 kolejnych tur celu, cienie wyzwolą się, wywołując u celu i wszystkich istot na obszarze rozbłysku wokół niego test na Ogłuszenie (10).

Typ: pocisk, klątwa
Koszt: 3 Energii
Czas rzucania: 0,5 tury
Zasięg: 10
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    uderzenie_wizji: {
      id: "school:cien:uderzenie_wizji",
      name: "Uderzenie Wizji",
      description:
        "Kiedy rzucasz „Uderzenie Umysłu”, możesz wybrać, by cel zdał darmowy test na „Koncentrację” z karą -10 na sukces. Jeśli cel nie zda tego testu, wybierasz efekt, jakie „Uderzenie Umysłu” wywrze na umysł celu:  Mroczki przed oczami – cienie zasłaniają pole widzenia celu. Zmniejsza szansę na sukces kolejnej reakcji celu o 15, jak również zmniejsza zasięg strzałów i zdolności celu o 1+1/10 INT jednostek (efekt nie kumuluje się).  Koszmary za plecami – istocie wydaje się, że tuż za jej plecami znajduje się nieznany mu koszmar. Musi wykonać test na Strach (10). Efekt działa raz na cel na 4 tury.  Zapadanie się – istota uważa, że grunt rozmywa się pod jego stopami. Zostaje spowolniony (2,1) (efekt nie kumuluje się).  Depresja – znacząco obniża nastrój istoty. Staje się nerwowa. Zmniejsza szansę na sukces umiejętności interpersonalnych celu o 10 na okres 1 godzinę (efekt nie kumuluje się). Poza tymi efektami, zyskujesz większą kontrolę nad mocą psychiczną. Kostka obrażeń zdolności rośnie do d8 (z d6). Alternatywnie, przy rzucaniu zdolności, możesz wybrać, by cel zdolności nie otrzymał od niej obrażeń, a jedynie mógł być ofiarą efektu „Uderzenia wizji”.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

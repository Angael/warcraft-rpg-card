import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_SWIATLO = {
  id: ABILITY_SCHOOL_ID.swiatlo,
  name: "Światło",
  abilities: {
    swiete_swiatlo: {
      id: "school:swiatlo:swiete_swiatlo",
      name: "Święte Światło",
      description: `Leczysz wybranego sojusznika lub siebie Świętą Mocą.

Typ: natychmiastowe
Wartość leczenia: 1d6+1/10 CHA
Czas rzucania: 1 tura
Koszt: 3 Energii
Zasięg: 8+1/20 PER
Szansa: UM + 20`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    obdarowanie_wiara: {
      id: "school:swiatlo:obdarowanie_wiara",
      name: "Obdarowanie Wiarą",
      description: `Potężne zaklęcie leczące, które przywraca Życie, wymaga jednak dłuższego skupienia. Zwiększa szansę na sukces kolejnej akcji ofensywnej celu o +10.

Typ: natychmiastowe
Wartość leczenia: 1d10+1+1/10 CHA
Czas rzucania: 1,5 tury
Koszt: 3 Energii
Zasięg: 8+1/20 PER
Szansa: UM + 20`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    nauki_milosierdzia: {
      id: "school:swiatlo:nauki_milosierdzia",
      name: "Nauki Miłosierdzia",
      description:
        "Na stałe zwiększa wartość Ducha (SPT) Paladyna o 6 i Charyzmy (CHA) o 6. Zmniejsza obrażenia zadawane przez twoje ataki podstawowe i strzały podstawowe o 2 (nie dotyczy ataków i strzałów wyprowadzanych w Demony, Istoty Pustki i Nieumarłych).",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    szerzenie_slowa: {
      id: "school:swiatlo:szerzenie_slowa",
      name: "Szerzenie Słowa",
      description:
        "Wyrzucenie wartości krytycznej podczas rzutu na sukces zdolności leczącej, powoduje zwrócenie jej kosztu Energii i sprawia, że zdolność ta przywróci dodatkowo +1 Życia celowi.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    oczyszczenie: {
      id: "school:swiatlo:oczyszczenie",
      name: "Oczyszczenie",
      description: `Usuwa 1 wybrany negatywny efekt ze sprzymierzonego celu i przywraca mu niewielką ilość życia.

Typ: natychmiastowe, oczyszczenie
Wartość leczenia: 1d4+1/20 SPT
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Zasięg: 8+1/20 SPT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    swiatlosc_mym_obronca: {
      id: "school:swiatlo:swiatlosc_mym_obronca",
      name: "Światłość mym Obrońcą!",
      description:
        "Kiedy nie zdasz testu na „Odwagę”, możesz wykonać ponowny rzut. Efekt może wystąpić nie częściej niż raz na godzinę.",
      requirements: ["SPT >= 30, poziom: 5"],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    swietliste_znaki: {
      id: "school:swiatlo:swietliste_znaki",
      name: "Świetliste Znaki",
      description:
        "Zdolności leczące Paladyna zwiększają wartość Pancerza uleczonego celu o +1 na jedną turę (nie kumuluje się).",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    napelnienie_swiatlem: {
      id: "school:swiatlo:napelnienie_swiatlem",
      name: "Napełnienie Światłem",
      description:
        "Uleczenie sojusznika zwiększa szansę na sukces jego kolejnej akcji o 10.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    swieta_ochrona: {
      id: "school:swiatlo:swieta_ochrona",
      name: "Święta Ochrona",
      description: `Otacza Cię niemal niezniszczalna osłona Świętej Światłości. Można użyć raz na godzinę. Otrzymujesz potężną osłonę, która utrzymuje się do początku twojej kolejnej tury (osłona nie może być przedłużona przez efekty przedmiotów czy innych zdolności). Wrogowie, którzy mimo tego chcieliby Cię zaatakować, muszą najpierw zdać darmowy test na Koncentrację z karą -20 – jeśli nie zda, nie może wybrać Cię za cel swoich akcji ofensywnych dopóki jesteś objęty osłoną z tej zdolności.

Typ: wzmocnienie, osłona
Wartość osłony: 2x(SPT+CHA)+100
Czas rzucania: darmowe
Koszt: 5 Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    swiatlo_meczennikow: {
      id: "school:swiatlo:swiatlo_meczennikow",
      name: "Światło Męczenników",
      description: `Przekazujesz część swojego Życia celowi. Jest to akcja darmowa. Można użyć maksymalnie raz na turę.

Typ: natychmiastowe
Wartość leczenia: 2+1/20 SPT
Czas rzucania: darmowe
Koszt: 2+1/20 SPT Życia
Zasięg: 6+1/20 SPT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    swiety_wstrzas: {
      id: "school:swiatlo:swiety_wstrzas",
      name: "Święty Wstrząs",
      description: `Szybko koncentrujesz moc Światłości. Możesz użyć by uzdrowić sojusznika lub zadać wybranemu wrogu obrażenia prawdziwe. Można użyć raz na turę. Wyrzucenie wartości krytycznej przy rzucie na sukces zdolności leczącej sprawia, że możesz rzucić jeden „Święty Wstrząs” bez kosztu Energii.

Typ: natychmiastowe, prawdziwe
Wartość leczenia / obrażeń: 1d4+1 [Moc Święta]
Czas rzucania: darmowe
Koszt: 3 Energii
Zasięg: 6+1/20 SPT
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    zbawienie: {
      id: "school:swiatlo:zbawienie",
      name: "Zbawienie",
      description: `Modlisz się do Świętego Światła i do Jego nieskończonej Łaski. Zdolność ma 2 zastosowania:  Wskrzeszenie – istota, która zmarła do 3 dni temu, ma możliwość powrotu do Życia (jeśli jej dusza jest do tego chętna). Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Regularne modlitwy w miejscu kultu lub chłodzenie zwłok może przedłużyć okres 3 dni do maksymalnie 7 dni. Aby wykonać Wskrzeszenie, należy poświęcić Światłu 1 Kryształ Magiczny.  Uświęcenie – pieczętujesz światłem zwłoki zmarłej istoty (niezależnie od okresu jaki upłynął od jej śmierci). Istota ta nie będzie mogła zostać ożywiona jako nieumarły przez następny rok. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.

Typ: natychmiastowe
Czas rzucania: 10 minut / 3 tury
Koszt: 8 Energii
Zasięg: zwarcie
Szansa: pewne / 3x rzut na UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    swiatlo_poranka: {
      id: "school:swiatlo:swiatlo_poranka",
      name: "Światło Poranka",
      description: `Uzdrawiasz wszystkie istoty w stożku.

Typ: natychmiastowe, stożek
Wartość leczenia: 1d6+1/20 CHA
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    uswiecone_modlitwy: {
      id: "school:swiatlo:uswiecone_modlitwy",
      name: "Uświęcone Modlitwy",
      description:
        "Skraca czas rzucania „Świętego Światła” do 0,5 tury i „Obdarowania Wiarą” do 1 tury. Awanse (5): Zwiększa wartość uzdrowienia z „Obdarowania Wiarą” do 1d12+2+1/10 CHA. Zwiększa zasięg „Świętego Światła” do 10+1/20 PER. Awanse (10): Zwiększa wartość uzdrowienia z „Obdarowania Wiarą” do 1d20+2+1/10 CHA. Zwiększa zasięg „Świętego Światła” do 12+1/20 PER.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    latarnia_swiatlosci: {
      id: "school:swiatlo:latarnia_swiatlosci",
      name: "Latarnia Światłości",
      description:
        "Na początku walki wybierasz cel. Kiedy leczysz innego sojusznika, Latarnia Światłości przywraca swojemu celowi połowę wartości Życia jakie wyleczyłeś. Celem Latarni może zostać sam Paladyn.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    nakladanie_rak: {
      id: "school:swiatlo:nakladanie_rak",
      name: "Nakładanie Rąk",
      description: `Leczysz wybranego sojusznika za wartość swojego maksymalnego Życia. Nadmiar przechodzi w formę osłony. Osłona utrzymuje się przez 5 tur. (licząc od kolejnej tury Paladyna, do końca ostatniej tury). Można użyć raz godzinę.

Typ: natychmiastowe
Wartość leczenia: maksymalne Życie rzucającego
Czas rzucania: 1 tura
Koszt: 8 Energii
Zasięg: 6+1/20 SPT
Szansa: UM`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    swiete_uniesienie: {
      id: "school:swiatlo:swiete_uniesienie",
      name: "Święte Uniesienie",
      description: `Na 3 tury (wliczając turę użycia), zwiększa zakres krytyczny dla twoich zdolności leczących o 30. Można użyć raz godzinę. Niepowodzenie w rzucie na sukces pozwala na powtórzenie rzutu w kolejnych turach.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 4 Energii
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    oczyszczajaca_laska: {
      id: "school:swiatlo:oczyszczajaca_laska",
      name: "Oczyszczająca Łaska",
      description:
        "Pasywna: zdolność „Oczyszczenie” zdejmuje teraz z celu do 2 wybranych negatywnych efektów magicznych.\nAktywna: Przeprowadzasz rytuał zdejmujący potężne klątwy i mroczną magię z celu. Przeprowadzenie rytuału wymaga 2 jednostek Pyłu Magicznego. W czasie wykonywania obrzędu wykonujesz 3 rzuty przeciwstawne na UM z rzucającym klątwę (rzut za każde 10 minut ukończonego rytuału). Jeśli Paladyn wygra 2 z tych rzutów, cel zostaje oczyszczony z większej klątwy. Cel rytuału musi być chętny lub unieruchomiony, lecz musi być przytomny. Po zakończeniu obrzędu, Paladyn wie zazwyczaj czy udało mu się zdjąć klątwę.\n\nTyp: natychmiastowe, większe oczyszczenie\nCzas rzucania: 30 minut\nKoszt: 2 Punkty Przygotowania\nZasięg: 2 j.\nSzansa: UM",
      requirements: ["zdolność „Oczyszczenie”, SPT >/= 40, poziom: 14"],
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    szybkie_uzdrowienie: {
      id: "school:swiatlo:szybkie_uzdrowienie",
      name: "Szybkie Uzdrowienie",
      description: `Leczysz wybranego sojusznika lub siebie Świętą Mocą.

Typ: natychmiastowe
Wartość leczenia: 1d6+1/20 CHA
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Zasięg: 8+1/20 PER
Szansa: UM + 15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    uzdrowienie: {
      id: "school:swiatlo:uzdrowienie",
      name: "Uzdrowienie",
      description: `Leczysz wybranego sojusznika lub siebie Świętą Mocą.

Typ: natychmiastowe
Wartość leczenia: 1d10+1/10 CHA
Czas rzucania: 1 tura
Koszt: 2 Energii
Zasięg: 6+1/20 PER
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    porazenie: {
      id: "school:swiatlo:porazenie",
      name: "Porażenie",
      description: `Porażasz przeciwnika mocą światłości. Zmniejsza szansę celu na sukces kolejnej akcji o 5.

Typ: pocisk
Obrażenia: 1d6+1/10 SPT [Moc Święta]
Zasięg: 8+1/20 PER
Koszt: 2 Energii
Czas rzucania: 1 tura
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    skok_wiary: {
      id: "school:swiatlo:skok_wiary",
      name: "Skok Wiary",
      description: `Przyciągasz wybranego (chętnego) sojusznika do siebie. Zwiększasz pancerz celu na turę. Można użyć będąc powalonym, oraz można obraż za cel powalonego sojusznika.

Typ: translokacja
Pancerz: +1
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Zasięg: 10+1/20 SPT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    oczyszczenie_2: {
      id: "school:swiatlo:oczyszczenie_2",
      name: "Oczyszczenie",
      description: `Usuwasz z wybranego sojusznika 1 wybrany negatywny efekt. Każde kolejne użycie zdolności w ciągu tury jest 2 razy droższe od poprzedniego.

Typ: natychmiastowe, oczyszczenie
Wartość leczenia: 1d4+1/20 SPT
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Zasięg: 8+1/20 SPT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    swiatlo_swietlik: {
      id: "school:swiatlo:swiatlo_swietlik",
      name: "Świetlik",
      description: `Tworzysz kulę Światła, która oświetla obszar w zasięgu 3 j. a w zasięgu 6 j. stwarzając półmrok (w zupełnej ciemności). Świetlik zajmuje 1 j. nie blokując ruchu i może być przemieszczany (raz na turę, darmowa akcja).

Typ: przywołanie
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Zasięg: 6+1/20 SPT
Szansa: UM + 20`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    swiete_slowo_ukojenie: {
      id: "school:swiatlo:swiete_slowo_ukojenie",
      name: "Święte Słowo: Ukojenie",
      description: `Kiedy jeden z twoich sojuszników nie zda testu na Odwagę, Kapłan może uspokoić go swoją mocą.

Typ: reakcja, natychmiastowe
Koszt: 1 Energii
Zasięg: 12
Szansa: UM + 10`,
      requirements: ["SPT >= 40"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    skarbnica_wiary: {
      id: "school:swiatlo:skarbnica_wiary",
      name: "Skarbnica Wiary",
      description:
        "Kiedy twoja Energia jest pełna, twoje zdolności leczące przywracają dodatkowo 2+1/5 poziomu Życia.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    swiete_slowo_blask: {
      id: "school:swiatlo:swiete_slowo_blask",
      name: "Święte Słowo: Blask",
      description: `Otaczasz cel świętym blaskiem. Ilekroć cel staje się celem ataku lub strzału podstawowego, a także zdolności typu „Strzał” i „Uderzenie”, atakujący musi wykonać 2 rzuty i wybrać mniej korzystny.

Typ: wzmocnienie
Zasięg: 6
Koszt: 6 Energii
Czas rzucania: 0,5 tury
Czas działania: 5 tur
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    swiete_slowo_pocieszenie: {
      id: "school:swiatlo:swiete_slowo_pocieszenie",
      name: "Święte Słowo: Pocieszenie",
      description: `Wymawiasz słowa nadziei, które splatają się jako Światłość w twych dłoniach. Przy sukcesie zdolności, odzyskujesz 1d4 punktów Energii. Za każde 2 nadliczbowe stopnie sukcesu, wybierasz dodatkowy cel w zasięgu – jeśli będzie to wróg, wystrzelisz w niego pocisk zadający obrażenia i przywrócisz sobie dodatkowo 1 punkt Energi; jeśli natomiast celem będzie sojusznik (inny niż rzucający), zostanie on uleczony i odzyska 1 punkt Energii lub Kondycji. Zdolności można użyć raz na 4 tury. Nie można użyć, jeśli posiada się więcej niż 10 Punktów Szaleństwa.

Typ: pocisk, przebijające
Obrażenia: 1d6+1/20 CHA [Moc Święta]
Uzdrowienie: 2d4+1/20 CHA
Czas rzucania: 1 tura
Koszt: 2 Energii, 1 Punkt Przygotowania
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    swiete_slowo_umocnienie: {
      id: "school:swiatlo:swiete_slowo_umocnienie",
      name: "Święte Słowo: Umocnienie",
      description: `Obdarza sojusznika mocą Światła. Na okres 1 tury zyskuje +5 szansy na sukces wszystkich akcji ofensywnych, a także zadaje obrażenia zwiększone o 1/20 CHA kapłana. Można użyć na celu nie częściej niż raz na 4 tury.

Typ: wzmocnienie
Czas rzucania: 0,5 tury
Koszt: 5 Energii
Zasięg: 12
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    desperacka_modlitwa: {
      id: "school:swiatlo:desperacka_modlitwa",
      name: "Desperacka Modlitwa",
      description: `Potężna zdolność lecząca, która natychmiastowo przywraca ogromne ilości Życia wybranej istocie. Można użyć raz na turę.

Typ: natychmiastowe
Wartość leczenia: 1d10+1/10 SPT
Czas rzucania: darmowe
Koszt: 3 Energii + 1 Punkt Przygotowania
Zasięg: 8+1/20 PER
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    swiete_slowo_nowina_uzdrowienia: {
      id: "school:swiatlo:swiete_slowo_nowina_uzdrowienia",
      name: "Święte Słowo: Nowina Uzdrowienia",
      description: `Nakładasz na cel efekt „Nowiny Uzdrowienia”. Kiedy następnym razem cel otrzyma obrażenia, efekt ten zniknie i uleczy cel, po czym następnie przeniesie się na 2 wybrane cele w określonym zasięgu (aktywacja efektu na dodatkowych celach nie powoduje dalszego przeniesienia na kolejnych sojuszników).

Typ: wzmocnienie
Wartość leczenia: 2d4+1/20 CHA
Czas rzucania: 0,5 tury
Koszt: 6 Energii
Zasięg (użycia zdolności): 8+1/20 PER
Zasięg (przeniesienia efektu): 1+1/20 SPT
Szansa: UM - 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    modlitwy_o_powrot_do_zdrowia: {
      id: "school:swiatlo:modlitwy_o_powrot_do_zdrowia",
      name: "Modlitwy o Powrót do Zdrowia",
      description:
        "Uleczenie najbardziej rannego sojusznika przywraca Ci 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    halo: {
      id: "school:swiatlo:halo",
      name: "Halo",
      description: `Postać wyzwala w okręgu wokół siebie rozchodzącą się falę Światłości. Usuwa 1 wybrany negatywny efekty ze wszystkich wybranych celów w zasięgu i przywraca im punkty Życia.

Typ: natychmiastowe, oczyszczenie
Wartość leczenia: 1d8+1/20 CHA
Czas rzucania: 0,5 tury
Koszt: 6 Energii
Zasięg: 8
Szansa: UM + 5`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    pontyfikat: {
      id: "school:swiatlo:pontyfikat",
      name: "Pontyfikat",
      description:
        "Użycie zdolności leczącej w zakresie trafienia krytycznego zwiększa wartość uzdrowienia tej zdolności o +2, jak również skraca czas użycia następnej zdolności „Porażenie” (użytej w tej lub następnej turze) o 0,5 tury. Awanse (4): zwiększa szansę na trafienie krytyczne postaci o +1/20 CHA %.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    boski_hymn: {
      id: "school:swiatlo:boski_hymn",
      name: "Boski Hymn",
      description:
        "Użycie zdolności leczącej zwiększa obrażenia zadawane przez twoje kolejne „Porażenia” o 1. Efekt może się kumulować (maksymalnie 4 razy). Zadanie obrażeń Porażeniem zmniejsza obrażenia zadane przez najbliższy atak celu o 2. Ładunki są tracone po minucie spędzonej poza walką.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    zbawienie_2: {
      id: "school:swiatlo:zbawienie_2",
      name: "Zbawienie",
      description: `Modlisz się do Świętego Światła i do Jego nieskończonej Łaski. Zdolność ma 2 zastosowania:  Wskrzeszenie – istota, która zmarła do 3 dni temu, ma możliwość powrotu do Życia (jeśli jej dusza jest do tego chętna). Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Regularne modlitwy w miejscu kultu lub chłodzenie zwłok może przedłużyć okres 3 dni do maksymalnie 7 dni. Aby wykonać Wskrzeszenie, należy poświęcić Światłu 1 Kryształ Magiczny.  Uświęcenie – pieczętujesz światłem zwłoki zmarłej istoty (niezależnie od okresu jaki upłynął od jej śmierci). Istota ta nie będzie mogła zostać ożywiona przez następny rok. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.

Typ: natychmiastowe
Czas rzucania: 10 minut / 3 tury
Koszt: 8 Energii
Zasięg: zwarcie
Szansa: pewne / 3x rzut na UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    cenzura: {
      id: "school:swiatlo:cenzura",
      name: "Cenzura",
      description:
        "Zwiększa obrażenia ataków podstawowych Kapłana o 1, a ich szansę na sukces o 5. Ataki podstawowe w zakresie trafienia krytyczne powodują w u celu „Wyciszenie (1)”.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    boska_gwiazda: {
      id: "school:swiatlo:boska_gwiazda",
      name: "Boska Gwiazda",
      description: `Wystrzeliwujesz w cel gwiazdę, która zadaje mu 1d10+1/10 SPT prawdziwych obrażeń (wróg, można unikać) albo przywraca mu tyle samo punktów Życia (sojusznik). Gwiazda uleczy wszystkich sojuszników w promieniu 3 j. od celu o d4+1/20 SPT Życia i zada tyle samo obrażeń prawdziwych wszystkim wrogom w tym promieniu (natychmiastowe) poza pierwotnym celem. Jeśli gwiazda zostanie uniknięta lub zablokowana, jej efekt obszarowy na promieniu pozostaje aktywny, a pierwotny cel też zostanie nim objęty.

Typ: pocisk, natychmiastowe, prawdziwe
Wartość leczenia: 1d10+1/10 SPT
Czas rzucania: 1 tura
Koszt: 5 Energii
Zasięg: 8+1/20 PER
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    swietlista_studnia: {
      id: "school:swiatlo:swietlista_studnia",
      name: "Świetlista Studnia",
      description: `Przywołujesz Świetlistą Studnię, która na początku każdej tury Kapłana będzie przywracać sojusznikowi w zasięgu część brakujących punktów Życia. Na raz można kontrolować nie więcej niż 1 Studnię.

Typ: przywołanie
Czas rzucania: 0,5 tury
Czas przywołania: 3+1/20 SPT tur
Koszt: 7 Energii
Zasięg (użycia zdolności): 5
Zasięg (uzdrowienia): 8+1/20 PER
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

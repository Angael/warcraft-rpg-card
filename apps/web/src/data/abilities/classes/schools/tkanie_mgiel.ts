import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_TKANIE_MGIEL = {
  id: ABILITY_SCHOOL_ID.tkanie_mgiel,
  name: "Tkanie Mgieł",
  abilities: {
    pocisk_fali: {
      id: "school:tkanie_mgiel:pocisk_fali",
      name: "Pocisk Fali",
      description: `Wysyłasz we wroga w zasięgu pocisk energii z otaczającego Cię świata, która przenika obronę celu.

Typ: pocisk, prawdziwe
Obrażenia: 1d4+1/20 SPT
Czas rzucania: 1 tura
Koszt: 1 Energii
Zasięg: 8+1/20 SPT
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    detoks: {
      id: "school:tkanie_mgiel:detoks",
      name: "Detoks",
      description: `Usuwa z sojusznika w zwarciu 1 wybrany negatywny efekt magiczny i przywraca mu część Życia.

Typ: dotyk, oczyszczenie
Wartość leczenia: 1d6+1/20 SPT
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Szansa: UM + 15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    mgla_wojny: {
      id: "school:tkanie_mgiel:mgla_wojny",
      name: "Mgła Wojny",
      description: `Tworzy mur gęstej mgły, umożliwia na wykonywanie testów na „Ukrycie” w swoim obrębie. Mgła utrzymuje się 3 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury). Można użyć raz na 4 tury.

Typ: natychmiastowe, obszarowe (4)
Czas rzucania: 1 tura
Zasięg: 8+1/20 PER
Koszt: 4 Energii
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    chmurka: {
      id: "school:tkanie_mgiel:chmurka",
      name: "Chmurka",
      description: `Przywołujesz Chmurkę, na której możesz przemieszczać się równolegle do podłoża lub powoli opadać. Niweluje ona obrażenia od upadku, jeśli jest użyta na czas. Można próbować użyć raz na turę. Można użyć będąc powalonym.

Typ: przywołanie, translokacja
Czas rzucania: darmowe
Koszt: 1 Energii na turę użytkowania
Szansa: UM + 10
Szansa: 91%`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    odnawiajaca_mgla: {
      id: "school:tkanie_mgiel:odnawiajaca_mgla",
      name: "Odnawiająca Mgła",
      description: `Przywraca wszystkim sojusznikom na obszarze brakujące punkty Życia. Daje im 1 Punkt Pancerza na okres 1 tury (do początku kolejnej tury Mnicha).

Typ: natychmiastowe, obszarowe (3)
Wartość leczenia: 1d6+1/20 SPT
Czas rzucania: 0,5 tury
Zasięg: 6+1/20 PER
Koszt: 3 Energii
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    jednosc_z_wiatrem: {
      id: "school:tkanie_mgiel:jednosc_z_wiatrem",
      name: "Jedność z wiatrem",
      description: `Możesz kontrolować ruchy wiatru. Masz możliwość wytwarzania podmuchów, które mogą przewrócić przedmiot lub istotę o masie do SPT kilogramów lub porwać i ponieść w miejsce wybrane przez Mnicha przedmiot/istotę o masie do 1/4 SPT kilogramów. Istoty mogą wykonywać rzut na Wytrzymałość+15-SPT Mnicha, by oprzeć się Podmuchowi. Dodatkowo zdolności można użyć by osłabić podmuch naturalnego wiatru.

Typ: natychmiastowe, powalenie
Czas rzucania: 1 tura
Koszt: 1 Energii
Zasięg: 12+1/20 PER
Szansa: UM+15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    medytacja: {
      id: "school:tkanie_mgiel:medytacja",
      name: "Medytacja",
      description: `Wyciszasz swoje myśli, oczyszczasz swój umysł. W zamian za godzinę czasu i przygotowanie, zmniejszasz swój poziom Szaleństwa. Można użyć alternatywnie w ciągu 15 minut, jednak wówczas szansa na sukces równa jest „Koncentracji” + 30.

Typ: wzmocnienie
Czas rzucania: 15 minut / 1 godzina
Redukcja Szaleństwa: 1d4
Koszt: 2 Punkty Przygotowania
Szansa: „Koncentracja” + 30 / pewne`,
      requirements: ["umiejętność bitewna „Koncentracja (1)”, SPT ≥ 30"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    ki_otoczenia: {
      id: "school:tkanie_mgiel:ki_otoczenia",
      name: "Ki otoczenia",
      description: `Skupiasz się na otaczającym Cię świecie, wykrywając Energii Ki wszystkich pobliskich istot. Twoja szansa na trafienie krytyczne wzrasta do końca kolejnej tury o 1/10 SPT. Dodatkowo może mieć dodatkowe właściwości:  Jeśli posiadasz „Wyczucie Aury (3)”: automatycznie wykrywa wszystkie istoty (włącznie z Ukrytymi) w promieniu 10+1/20 SPT jednostek (nie działa na Konstrukty, ale działa na Nieumarłych).  Jeśli posiadasz zdolność „Precyzja Cięcia”: automatycznie wykonujesz akcję „Celowanie” jako darmową.

Typ: wzmocnienie
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Szansa: UM+10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    statuetka_jadeitowego_smoka: {
      id: "school:tkanie_mgiel:statuetka_jadeitowego_smoka",
      name: "Statuetka Jadeitowego Smoka",
      description: `Przywołujesz statuetkę przepełnioną Energią Ki. Za każdym razem, gdy uleczysz statuetkę, uleczy ona wszystkich pobliskich sojuszników za taką samą wartość. Statuetka jest średnia i ma 8 Życia. Można kontrolować jednocześnie maksymalnie 1 statuetkę (dowolnego rodzaju).

Typ: przywołanie
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Zasięg: 10 j.
Zasięg leczenia (efekt): 5
Czas działania: 2 tury (od kolejnej tury Mnicha)
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    piesn_chi_ji: {
      id: "school:tkanie_mgiel:piesn_chi_ji",
      name: "Pieśń Chi-Ji",
      description: `Przywołujesz świetlistą mgłę, która zdaje się być przesiąknięta słowami odległej pieśni. W trakcie każdej z kolejnych swoich tur, Mnich może przesunąć chmurę mgły o maksymalnie 3 j. (jako akcja darmowa, jednak o koszcie 1 punktu Energii). Chmura wpływa na istoty na swoim obszarze – na koniec każdej tury Mnicha, Jego sojusznicy na obszarze zyskują efekt „Pieśń Nadziei” na okres 3 kolejnych tur (celu), natomiast wrogowie wykonują darmowy test na Koncentrację – jeśli go nie zdadzą, zyskują efekt „Uspokajająca Pieśń” na 1 turę. Świetlista mgła utrzymuje się przez 3 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury). „Pieśń Nadziei” – jeśli szansa na reakcję celu wynosi mniej niż 30+1/5 SPT (Mnicha) %, jest ona zrównywana z powyższą wartością. Na początku swojej tury cel zostaje uzdrowiony o 1d4 punktów Życia. „Uspokajająca Pieśń” – szansa na sukces akcji ofensywnych istoty spada o 10+1/5 SPT (Mnicha), a jej szansa na trafienie krytyczne o 4%.

Typ: natychmiastowe, obszarowe (3)
Czas rzucania: 0,5 tury
Zasięg: 12+1/20 PER
Koszt: 5 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    lekarz_z_powolania: {
      id: "school:tkanie_mgiel:lekarz_z_powolania",
      name: "Lekarz z powołania",
      description:
        "Możesz wykonać akcje typu zdolność 2 razy na turę w przypadku korzystania ze zdolności leczących.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    nauki_klasztorne: {
      id: "school:tkanie_mgiel:nauki_klasztorne",
      name: "Nauki klasztorne",
      description:
        "Wyrzucenie wartości w zakresie trafienia krytycznego na sukces zdolności „Detoks” i „Odnawiająca Mgła” powoduje, że twój kolejny „Kopniak Wschodzącego Słońca” staje się akcją darmową oraz bez kosztu Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    kokon_zycia: {
      id: "school:tkanie_mgiel:kokon_zycia",
      name: "Kokon życia",
      description: `Otaczasz sojusznika (nie siebie) warstwą Życiodajnej mgły, która chroni przed wszelką szkodą. Sojusznik nie może być celem akcji ofensywnych i objęty jest Osłoną o wartości 5 x SPT do zakończenia trwania zdolności. Postać ta nie może wykonywać żadnych akcji, jak również nie może zostać celem efektów akcji innych istot. Efekt trwa do początku kolejnej tury Mnicha. Po wyjściu z „Kokonu Życia” cel zostaje uleczony o połowę brakującego mu Życia. Wartość uzdrowienia nie może przekroczyć SPT rzucającego. Można użyć raz na 4 tury.

Typ: pocisk, osłona
Czas rzucania: 0,5 tury
Koszt: 5 Energii
Zasięg: 10
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    odpedzenie_szkody: {
      id: "school:tkanie_mgiel:odpedzenie_szkody",
      name: "Odpędzenie Szkody",
      description: `Otaczasz siebie i sojuszników na obszarze Mgłami, które zapewniają im Ochronę, która zmniejsza szansę wrogów na trafienie ich swoimi atakami, strzałami i pociskami. Efekt utrzymuje się przez 2 tury.

Typ: wzmocnienie, ochrona (10+1/10 SPT), obszarowe (5)
Koszt: 5 Energii
Czas rzucania: 0,5 tury
Zasięg: 7+1/20 PER
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    stala_fala_niebianskiego_przyplywu: {
      id: "school:tkanie_mgiel:stala_fala_niebianskiego_przyplywu",
      name: "Stała Fala Niebiańskiego Przypływu",
      description:
        "„Pocisk Fali” zajmuje teraz 0,5 tury, nie zabiera Energii, a jego typ akcji może liczyć się jako „Strzał”.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    dlon_nieba_stopa_ziemi: {
      id: "school:tkanie_mgiel:dlon_nieba_stopa_ziemi",
      name: "Dłoń Nieba, Stopa Ziemi",
      description: `Otaczasz sojusznika mistyczną Energią. Jeżeli jego Życie spadnie do 0 w czasie działania zdolności (nawet jeśli obrażenia były ogromne i cel zginie), jego Życie zostanie ustawione na 1. Czas utrzymywania się efektu to 2 tury celu. Wrogowie wyczuwają ten efekt, jeśli mają „Wyczucie Aury (3)”.

Typ: wzmocnienie
Czas rzucania: 1 tura
Koszt: 5 Energii
Zasięg: 10+1/20 INT
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    odrodzenie_smoka_przyczajone_szczescie: {
      id: "school:tkanie_mgiel:odrodzenie_smoka_przyczajone_szczescie",
      name: "Odrodzenie Smoka, Przyczajone Szczęście",
      description: `Bliskość z Chi Świata zbliża Cię do świata duchów. Zdolność ma 2 zastosowania:
 Przywrócenie – istota, która zmarła nie wcześniej niż 1 godzinę temu, ma możliwość powrotu do Życia (jeśli jej dusza jest do tego chętna) – musisz znajdować się przy ciele zmarłego. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Aby wykonać Przywrócenie, należy użyć 1 Kryształu Magicznego jako katalizatora.
 Rytuał Większego Oczyszczenia – Mnich koncentruje otaczającą Energię Ki, by przywrócić wewnętrzną równowagę otaczajacego Świata. Mnich może objąć 1/15 SPT istot w zasięgu do 10 j. efektem większego oczyszczenia (można objąć siebie). Mnich wykonuje rzut UM z karą -10 przeciwko UM istoty, która nałożyła większą klątwę – jeśli osiągnie większą ilość stopni sukcesu, efekt większej klątwy zostaje oczyszczony. Istota może wybrać, by skupić swoje siły duchowe na mniejszej ilości celów – za każdy potencjalny cel, którego nie obejmuje, zyskuje bonus +10 wobec pozostałych celów tej zdolności. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.

Typ: natychmiastowe/przywołanie, dotyk
Czas rzucania: 10 minut
Koszt: 8 Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

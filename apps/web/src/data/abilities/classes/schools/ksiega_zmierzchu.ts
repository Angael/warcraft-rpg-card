import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_ZMIERZCHU = {
  id: ABILITY_SCHOOL_ID.ksiega_zmierzchu,
  name: "Księga Zmierzchu",
  abilities: {
    dziedzictwo_czarnego_imperium: {
      id: "school:ksiega_zmierzchu:dziedzictwo_czarnego_imperium",
      name: "Dziedzictwo Czarnego Imperium",
      description:
        "Szaman wymusza na Żywiołach swoją wolę – czy to poprzez starożytne pakty, czy też łamanie ich woli za pomocą przedwiecznych inkantacji. Wszystkie modyfikatory z Inteligencji (INT) z pozostałych ksiąg Szamana są zamienione na średnią wartość Ducha i Charyzmy (1/2 (SPT+CHA)).",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    inkantacja_wezwania: {
      id: "school:ksiega_zmierzchu:inkantacja_wezwania",
      name: "Inkantacja Wezwania",
      description: `Szaman ma możliwość komunikowania się z duchami pobliskich żywiołów. Wypełniając 30-minutowy Rytuał, może zmusić do przybycia pobliskiego ducha danego Żywiołu – przy czym jego forma jest najczęściej jedynie eteryczna. Jeśli Duch nie chce udzielać odpowiedzi na pytania, Kultysta Zmierzchu może zmusić go do odpowiedzi wykonując z nim przeciwstawny rzut: UM Kultysty przeciwko Koncentracji ducha żywiołu.

Typ: przywołanie
Koszt: 1 Punkt Przygotowania
Czas rzucania: 30 minut
Szansa: pewne`,
      requirements: ["SPT >= 40"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    nagiecie_woli_zywiolow: {
      id: "school:ksiega_zmierzchu:nagiecie_woli_zywiolow",
      name: "Nagięcie Woli Żywiołów",
      description: `Twoje mroczne komendy mogą zmusić Duchy do usłuchania niemal każdego rozkazu. W turze rzucenia tej zdolności z sukcesem masz możliwość używania 1 wybranej zdolności aktywnej z dostępnych Ci Ksiąg, która nie została przez Ciebie wykupiona. Zdolności można użyć nie częściej niż raz na 4 tury.

Typ: natychmiastowe
Koszt: 1 Energii, +1 Punkt Szaleństwa
Czas rzucania: darmowe
Szansa: Zastraszanie & Przesłuchiwanie + 5`,
      requirements: [
        "umiejętność podstawowa „Zastraszanie & Przesłuchiwanie (3)”",
      ],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    ksiega_zmierzchu_zaklinanie: {
      id: "school:ksiega_zmierzchu:ksiega_zmierzchu_zaklinanie",
      name: "Zaklinanie",
      description:
        "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    ksiega_zmierzchu_zasoby_rytualne: {
      id: "school:ksiega_zmierzchu:ksiega_zmierzchu_zasoby_rytualne",
      name: "Zasoby Rytualne",
      description:
        "Masz możliwość przesunięcia jednego ze swoich Punktów Przygotowania do Puli Rytualnej. Można użyć raz na dzień. Wymaga to skupienia się i poświęcenia na tą czynność 30 minut (spędzonych na medytacji). Po osiągnięciu poziomu 20, zyskujesz możliwość używania tej zdolności maksymalnie 2 razy na dzień. Pula Rytualna: specjalne Punkty Przygotowania, które nie resetują się na początku każdego dnia. Można posiadać maksymalnie 15 Punktów Przygotowania w tej Puli. Punkty z tej puli nie mogą być używane do zasilenia zdolności o czasie rzucania krótszym niż 30 minut.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    krzyki_zywiolow: {
      id: "school:ksiega_zmierzchu:krzyki_zywiolow",
      name: "Krzyki Żywiołów",
      description: `Do końca tury zwiększa szansę na trafienie krytyczne o +10%.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 1 Punkt Przygotowania, +2 Szaleństwa
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    znak_czarnego_imperium: {
      id: "school:ksiega_zmierzchu:znak_czarnego_imperium",
      name: "Znak Czarnego Imperium",
      description:
        "Co czwarty (4) trafione ataki podstawowe (niezależnie od reakcji celu) sprawiają, że twoja kolejna zdolność ofensywna (jeśli trafi cel, niezależnie od reakcji celu) przywróci Szamanowi 1d4 Życia.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    ksiega_zmierzchu_przywolanie_zywiolaka: {
      id: "school:ksiega_zmierzchu:ksiega_zmierzchu_przywolanie_zywiolaka",
      name: "Przywołanie Żywiołaka",
      description: `Przywołujesz Duchy Żywiołów. Wybierasz, którego z nich chcesz wezwać. Utrzymuje się przez 10 tur. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Żywiołak będzie silniejszy, jeśli poznasz tajniki 3 Kręgu z danej księgi. Żywiołak wspiera Cię według twoich poleceń. Możesz odwołać przywołanego Żywiołaka (0,5 tury). Dostępne Duchy Żywiołów to: 1. Żywiołak Powietrza 2. Żywiołak Wody 3. Żywiołak Ognia 4. Żywiołak Ziemi

Typ: przywołanie
Koszt: 6 Energii
Czas rzucania: 1 Tura
Zasięg: 3+1/20 INT
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    przywolanie_furiata: {
      id: "school:ksiega_zmierzchu:przywolanie_furiata",
      name: "Przywołanie Furiata",
      description: `Przeprowadzasz rytuał, który ma na celu wyzwolenie rozgniewanego Ducha Żywiołu spod dominacji tytanicznych uzurpatorów. Powstały Furiat nie jest bezpośrednio kontrolowany przez Szamana. Furiat nie ma określonego czas przywołania – utrzymuje się do momentu, gdy jego Życie nie spadnie do 0. Żywiołaki tego typu są agresywne w stosunku do istot innych niż żywiołaki tego samego żywiołu. Przebywanie w obszarze odpowiednim dla danego Żywiołu, skraca czas rzucania do 10 minut i obniża koszt do 1 Punkt Przygotowania. Furiat zyskuje dodatkowe bonusy zależne od swego Żywiołu.  Powietrze – Furiat może powtarzać w swojej turze akcje jednego typu. Zwiększa zasięg ruchów o +1/+2/+3. Przywołanie ułatwia przebywanie w obszarze burzy lub wichury, a także na szczytach najwyższych gór.  Woda – Furiat zyskuje +2 Odporności na Magię. Ataki podstawowe istoty wywołują spowolnienie (1,2), a Pocisk Gniewu wywołuje test na Wytrzymałość celu – jeśli nie zda, cel zostaje spętany. Przywołanie jest łatwiejsze w podwodnych głębinach, w okolicach wirów wodnych, czy w czasie powodzi.  Ogień – zwiększa obrażenia ataku podstawowego o +2. Istota może zadawać obrażenia kryt. z szansą 15%. Przywołanie ułatwia przebywanie w bezpośredniej okolicy aktywnego wulkanu lub w obszarze pożaru.  Ziemia – zwiększa Pancerz Furiata o +1, jak również jego Maksymalne Życie o +10. Przywołanie ułatwia przebywanie w masywnych podziemnych korytarzach, sieciach jaskiń.

Typ: przywołanie
Czas rzucania: 30 minut
Koszt: ustawia Energię na 50% wartości maksymalnej na cały czas rzucania, 2 Punkty Przygotowania
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wyzwolone_zywiolaki: {
      id: "school:ksiega_zmierzchu:wyzwolone_zywiolaki",
      name: "Wyzwolone Żywiołaki",
      description:
        "Podwaja czas utrzymywania się wszystkich Żywiołaków. Twoje żywiołaki zyskują +10 maksymalnego Życia. Zyskujesz możliwość przywołania Żywiołaka na nieokreślony czas (do snu bądź utraty przytomności), jednak zmniejsza to maksymalną Energię o 4 przez cały czas, kiedy istota jest przywołana.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    wypietrzenie: {
      id: "school:ksiega_zmierzchu:wypietrzenie",
      name: "Wypiętrzenie",
      description: `Uderzasz w ziemię lub podłoże wykonane z metalu, nasycając je energią mroku i żywiołów. Wysyłasz falę energii (liczącą się jako pocisk) w linii o długości równej zasięgowi zdolności i szerokości 3 j. (jeśli rzucający jest istotą średnią lub mniejszą) lub 4 j. (jeśli rzucający jest istotą dużą lub większą). Fala uderzeniowa zadaje obrażenia i pozostawia obszar strzaskania, który spowalnia wszystkie istoty, które zaczynają na nim swoją turę. Na początku kolejnej tury Szamana obszar ulega nagłemu wypiętrzeniu, zadając wszystkim istotom będącym na nim 2d4 obrażeń prawdziwych natychmiastowych (Cień) i przyciągając istoty o 1d4 j. (średnie lub mniejsze) lub 1 j. (duże) w stronę pierwotnego użycia zdolności przez Szamana. Efekt przyciągnięcia nie działa na istoty bardzo duże lub większe.

Typ: uderzenie, pocisk, spowolnienie (2,1), natychmiastowe
Obrażenia (pierwotne): 2d8+1/20 STR + 1/20 SPT (fizyczne)
Koszt: 10 Energii
Czas rzucania: 0,5 tury
Zasięg: 5+1/20 STR + 1/20 SPT
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    granica_poczytalnosci: {
      id: "school:ksiega_zmierzchu:granica_poczytalnosci",
      name: "Granica Poczytalności",
      description:
        "Kiedy poziom postaci Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może zwiększyć się powyżej tego poziomu. Zamiast tego, za każdym razem, kiedy masz otrzymać kolejne punkty Szaleństwa, wykonujesz Trudny Test na Szaleństwo. Jeśli go zdasz, otrzymasz 1 punkt prawdziwych obrażeń za każdy nadliczbowy punkt Szaleństwa. Jeśli nie zdasz natomiast tego testu, szansa na sukces wszystkich akcji do końca dnia spada o 5 (kumuluje się). Pierwsze 5 Punktów Szaleństwa każdego dnia nie wymaga wykonywania testów, o ile ich źródłem są zdolności i efekty Szamana, a nie czynniki zewnętrzne.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_OGIEN = {
  id: ABILITY_SCHOOL_ID.ogien,
  name: "Ogień",
  abilities: {
    ogien_kontrola_plomieni: {
      id: "school:ogien:ogien_kontrola_plomieni",
      name: "Kontrola Płomieni",
      description:
        "[Brak kosztu PU; Wymagania: INT >= 35] Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczający Cię niemagiczny ogień. Możesz używać tej zdolności na poniższe sposoby:  Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.  Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.  Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.  Możesz zapalić pochodnię, koksownik lub inny przedmiot z gotowym łatwopalnym paliwem.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pocisk_ognia: {
      id: "school:ogien:pocisk_ognia",
      name: "Pocisk Ognia",
      description:
        "Kula rozżarzonych płomieni bucha z ręki Szamana. Jeśli na kostce obrażeń [d10] wyrzucone zostanie 9 lub 10, dorzuć kolejną kostkę d10. Dodatkowe obrażenia mogą wystąpić maksymalnie 1 raz na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ogien_ognisty_cios: {
      id: "school:ogien:ogien_ognisty_cios",
      name: "Ognisty Cios",
      description:
        "Otaczasz swoją broń płomieniami. Zwiększają one obrażenia kolejnego ataku podstawowego i sprawi, że jego trafiony cel musi wykonać rzut na Wytrzymałość – jeśli nie zda, zostanie odrzucony o 1d4 jednostki [odrzucenie działa na istoty rozmiaru: duży lub mniejsze].",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    orez_ognistego_jezyka: {
      id: "school:ogien:orez_ognistego_jezyka",
      name: "Oręż Ognistego Języka",
      description:
        "Wzmacnia broń Szamana, sprawiając, że ataki podstawowe zostawiają na celu moc ognia. Kiedy cel otrzyma obrażenia od ataku podstawowego, nałożony zostaje na niego „Znak Ognia”. Trafienie zdolnością szamana celu objętego „Znakiem Ognia”, sprawia, że otrzymuje on dodatkowe obrażenia prawdziwe i znika z niego efekt „Znaku Ognia”. Tylko jeden typ wzmocnienia oręża może być użyty na raz („Kruszyskalny Oręż”, „Oręż Ognistego Języka” albo „Oręż Fal Oceanów”).",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    plomienna_inwokacja: {
      id: "school:ogien:plomienna_inwokacja",
      name: "Płomienna Inwokacja",
      description:
        "Przywołanie totemu zmniejsza koszt użycia kolejnej zdolności o 2 Energii.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    totem_ognistego_jezyka: {
      id: "school:ogien:totem_ognistego_jezyka",
      name: "Totem Ognistego Języka",
      description:
        "Przywołujesz Totem, który będzie strzelał w najbliższego wroga. Na raz może być aktywny 1 totem danego typu. Strzał następuje na początku tury Szamana. Totem ma 5 punktów Życia i 1 punkt pancerza.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pomniejszy_duch_ognia: {
      id: "school:ogien:pomniejszy_duch_ognia",
      name: "Pomniejszy Duch Ognia",
      description:
        "Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Ognia. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów. Możesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie [zajmuje to 0,5 tury i jest akcją pewną [„inne”]. Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Krainy Ognia, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Ragnarosa. Duszek może:  Komunikować się z Tobą werbalnie i telepatycznie [i wzajemnie], o ile znajdujecie się od siebie w zasięgu do 20 jednostek [metrów].  Podpalać! Może nie z zawrotną prędkością, ale może zająć coś ogniem.  Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.",
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ogien_spopielenie: {
      id: "school:ogien:ogien_spopielenie",
      name: "Spopielenie",
      description:
        "Cel wybucha od środa. Otrzymuje obrażenia przebijające. Jeśli na kostce obrażeń [d8] wyrzucone zostanie 8, dorzuć kolejną kostkę d8. Dodatkowe obrażenia mogą wystąpić maksymalnie 2 razy na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    uderzenie_dzikich_plomieni: {
      id: "school:ogien:uderzenie_dzikich_plomieni",
      name: "Uderzenie Dzikich Płomieni",
      description:
        "Cały obszar staje w morzu płomieni. Jeśli na kostce obrażeń [d10] wyrzucone zostanie 10, dorzuć kolejną kostkę d10. Dodatkowe obrażenia mogą wystąpić maksymalnie 2 razy na użycie zdolności. Przebywanie w strefie wulkanicznej lub rozległym pożarze, zmniejsza koszt zdolności o 2 Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    ogien_runa_ognia: {
      id: "school:ogien:ogien_runa_ognia",
      name: "Runa Ognia",
      description:
        "Tworzysz na ziemi (1 pole) ognistą pułapkę. Kiedy jakikolwiek cel (poza samym Szamanem) wejdzie w to pole, Runa wybuchnie i zada dotkliwe obrażenia celowi i wszystkim jego sąsiadom. Runa utrzymuje się przez 10 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury).",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    ogniokol: {
      id: "school:ogien:ogniokol",
      name: "Ogniokół",
      description:
        "Tworzysz pierścień płomieni, który utrzymujesz swoimi zasobami magicznymi. Zadaje obrażenia natychmiastowe wszystkim celom które znajdują się na obszarze zdolności, następnie płomienie mogą pozostać na obszarze, raniąc postacie przechodzące przez nie lub kończące w nich turę. Płomienie mogą być podtrzymywane w kolejnych turach jako akcja darmowa o standardowym koszcie Energii.",
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    furia_krainy_ognia: {
      id: "school:ogien:furia_krainy_ognia",
      name: "Furia Krainy Ognia",
      description:
        "Trafienia krytyczne oddziałują na zdolności księgi Ognia. Podnoszą ich obrażenia do 150%.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    rozerwanie_magmy: {
      id: "school:ogien:rozerwanie_magmy",
      name: "Rozerwanie Magmy",
      description:
        "Wystrzeliwujesz we wroga pocisk z kamieni i stopionej skały (próba użycia w środowisku pozbawionym stałej powierzchni zwiększa koszt zdolności o 2). Można użyć raz na 5 tur. Trafienie krytyczne lub sukces zdolności w jego zakresie skracają ten czas o 1 turę.",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    dar_sulfurona: {
      id: "school:ogien:dar_sulfurona",
      name: "Dar Sulfurona",
      description:
        "Otrzymujesz Dar Ragnarosa. Ilekroć jedna z twoich zdolności rzucona jest w zakresie trafienia krytycznego, regenerujesz 1d4 Energii, a kolejna zdolność z Księgi Ognia rzucona w tej lub kolejnej turze zada +1 obrażeń.",
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    nova_magmy: {
      id: "school:ogien:nova_magmy",
      name: "Nova Magmy",
      description:
        "Szaman przyzywa rozżarzone Duchy Lawy. Ziemia wokół niego pęka, uwalniając wrzące gazy i fale roztopionych skał. Opary odpychają wszystkie przylegające do Szamana cele o 1d4+1 jednostek. Odrzucenie nie działa na cele duże lub większe. Lawa z kolei ochlapuje przyległe istoty, zadając im obrażenia. Jeśli istota chce uniknąć tej zdolności, w razie powodzenia musi opuścić obszar rozbłysku. Zdolności można użyć raz na 3 tury.",
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    wiecznie_plonaca_energia: {
      id: "school:ogien:wiecznie_plonaca_energia",
      name: "Wiecznie Płonąca Energia",
      description:
        "Trafienie atakiem podstawowym lub zdolnością typu „Uderzenie” wroga (wykonano rzut na obrażenia) zmniejsza koszt Energii użycia kolejnej zdolności zadającej obrażenia od Ognia o 1 punkt (efekt może się kumulować). Po 1 minucie bez przeprowadzenia ataku podstawowego we wroga, korzyści z tej zdolności zanikają.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    nie_stoj_w_ogniu: {
      id: "school:ogien:nie_stoj_w_ogniu",
      name: "Nie stój w ogniu!",
      description:
        "[Wymagania: zdolność „Ogniokół”] Jeśli zadałeś obrażenia zdolnością „Ogniokół” 3 celom, podnosi to kolejne obrażenia obecnie używanego „Ogniokołu” (wszelkie obrażenia zadawane przez zdolność aż do końca jej podtrzymywania) o 1. Może kumulować się do 3 razy.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    wulkan: {
      id: "school:ogien:wulkan",
      name: "Wulkan",
      description:
        "[Wymagania: INT >= 50, poziom >= 15] Potężny rytuał, który pozwala Szamanowi wezwać Furię Żywiołów z Krainy Ognia, by ranić i rozrywać Ziemię we wskazanym miejscu. Przez cały czas rzucania, Szaman musi skupiać się na zaklęciu – może jedynie porozumiewać się ustnie prostymi zwrotami, nie może wykonywać innych ruchów, niż te wymagane do wykonania z sukcesem rytuału. Podczas rzucania, ziemia w promieniu 10 kilometrów od miejsca rzucania zaczyna drżeć – im dalej, tym wstrząsy stają się słabsze. Po upływie 6 godzin od rozpoczęcia rzucania, ziemia w okolicy punktu zdolności zaczyna się unosić, tworząc wzgórze, które będzie wzrastać do końca rzucania rytuału w tempie 25 metrów [jednostek] na godzinę. Po zakończeniu rytuału, dzikie Duchy Ognia i Magmy rozrywają skorupę planety – czop czarnego dymu unosi się wysoko w powietrze [jest widziany z odległości do 50 kilometrów], fale lawy wypływają ze wzgórza we wszystkie strony, lub w wybraną stronę [zależne od intencji Szamana w czasie rzucania] i będą wypływać nieprzerwanie przez kolejne 6 godzin. Strumień lawy może przemieścić się na maksymalną odległość kilometra – lawa przemieszcza się z prędkością 1 metra [j.] na sekundę [3,6 km/h] – po osiągnięciu maksymalnej odległości, lawa stygnie i przemienia się w kamień.",
      isPassive: false,
      puCost: 10,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

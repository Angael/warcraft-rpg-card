import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_ZIEMIA = {
  id: ABILITY_SCHOOL_ID.ziemia,
  name: "Ziemia",
  abilities: {
    kontrola_ziemi: {
      id: "school:ziemia:kontrola_ziemi",
      name: "Kontrola Ziemi",
      description: `Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczającą Cię niemagiczną skałę, ziemię i piach. Możesz używać tej zdolności na poniższe sposoby:
- Możesz przemieścić glebę lub piach o objętości maksymalnie 1 metra sześciennego na pola przyległe, tworząc niewielkie wgłębienie lub przeciwnie - spowodować utworzenie z okolicznego podłoża niewielkiego wzniesienia. Formacje nie są trwałe - podlegają sile wiatru, grawitacji i innym zjawiskom, które mogą je uszkodzić.
- Możesz spowodować ruch skalnego podłoża, przesuwając je niby półpłynną masę. Przesuwanie skał jest powolnym i głośnym procesem - elementy kamienia pękają, trzeszczą i ocierają się o siebie. Możesz przesunąć rozmiar odpowiadający 0,1 metra sześciennego skały na niewielką odległość.

Typ: natychmiastowe
Czas rzucania: 1 tura
Koszt: 1 Energii
Zasięg: 10
Szansa: pewna`,
      requirements: ["umiejętność bitewna Wyczucie Aury (2)"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    szarza_duchow_ziemi: {
      id: "school:ziemia:szarza_duchow_ziemi",
      name: "Szarża Duchów Ziemi",
      description: `Duchy Ziemi szarżują do przodu - pocisk zadaje obrażenia istotom w linii o długości zasięgu zdolności. Wszyscy wrogowie trafieni tym pociskiem muszą wykonać darmowy test na "Wytrzymałość" - jeśli nie zdadzą, otrzymują obrażenia zwiększone o 1d4 i zostają spętani.
Wzmocnienie (wymaga "Potęga Ziemi"): koszt +1 Energii, zasięg +4.

Typ: pocisk, przeszycie, spętanie
Obrażenia: 1d6+1/10 SPT [fizyczne]
Czas rzucania: 1 tura
Zasięg: 5+1/20 PER
Koszt: 3 Energia
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    kruszyskalny_orez: {
      id: "school:ziemia:kruszyskalny_orez",
      name: "Kruszyskalny Oręż",
      description: `Wzmacnia broń Szamana, sprawiając, że ataki podstawowe przebijają część pancerza celu. Tylko jeden typ wzmocnienia oręża może być użyty na raz ("Kruszyskalny Oręż", Oręż Ognistego Języka" albo "Oręż Fal Oceanów").

Typ: wzmocnienie
Wartość penetracji: 1+1/20 INT
Czas rzucania: darmowe
Koszt: 2 Energii
Czas działania: 3+1/20 SPT tur
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zgruchotanie_terenu: {
      id: "school:ziemia:zgruchotanie_terenu",
      name: "Zgruchotanie Terenu",
      description: `Duchy Ziemi kruszą grunt na obszarze. Staje się on Trudnym Terenem, przez co przejście 1 jednostki dystansu wymaga 2 jednostek ruchu. Dodatkowo, każdy obecny na obszarze w momencie rzucania (istoty, przedmioty) otrzymuje 1d4 punktów obrażeń prawdziwych.
Wzmocnienie (wymaga "Potęga Ziemi"): koszt +1 Energii, zwiększa obszar na obszarowe (8)

Typ: natychmiastowe, obszarowe (5), prawdziwe
Obrażenia: 1d4 [natura]
Czas rzucania: 1 tura
Zasięg: 10+1/20 PER
Koszt: 2 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ziemia_podstawy_obrony: {
      id: "school:ziemia:ziemia_podstawy_obrony",
      name: "Podstawy obrony",
      description: "Umożliwia postaci prawidłowe korzystanie z tarczy.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    pomniejszy_duch_ziemi: {
      id: "school:ziemia:pomniejszy_duch_ziemi",
      name: "Pomniejszy Duch Ziemi",
      description: `Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Ziemi. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów. Możesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie (zajmuje to 0,5 tury i jest akcją pewną „Inne”). Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Deepholm, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Therazane.
Duszek może:
- Komunikować się z Tobą werbalnie i telepatycznie (i wzajemnie), o ile znajdujecie się od siebie w zasięgu do 20 jednostek (metrów).
- Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.

Typ: przywołanie
Czas rzucania: 10 minut
Czas przywołania: 3+1/20 SPT tur
Koszt: brak
Zasięg: 1,5 j.
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    tarcza_ziemi: {
      id: "school:ziemia:tarcza_ziemi",
      name: "Tarcza Ziemi",
      description: `Wzywasz Duchy Ziemi, by osłoniły Ciebie lub sojusznika w zasięgu. Z okolicznych powierzchni wyrywają się kamienne bloki, kamyczki, a nawet żwir czy piasek, po czym zaczynają krążyć wokół celu. Osłona utrzymuje się przez okres 6 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury).
Wzmocnienie (wymaga "Potęga Ziemi"): koszt +2 Energii, szansa na sukces - 20, wartość osłony +2d4.

Typ: wzmocnienie
Wartość Osłony: 2d4+1/20 SPT
Czas rzucania: 0,5 tury
Zasięg: 5+1/20 PER
Koszt: 2 Energii
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    totem_ziemiochwytny: {
      id: "school:ziemia:totem_ziemiochwytny",
      name: "Totem Ziemiochwytny",
      description: `Przywołujesz totem, który spowalnia i zadaje obrażenia. Utrzymuje się przez 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Na raz może być aktywny 1 totem danego typu. Totem ma 7 punktów Życia i 2 punkty pancerza.
Wzmocnienie (wymaga "Potęga Ziemi"): koszt +2 Energii, Totem utrzymuje się dodatkowo 1 turę

Typ: przywołanie
Koszt: 3 Energii
Zasięg: 3
Czas rzucania: 0,5 tury
Szansa: UM + 15
Efekt: Wszyscy wrogowie stojący na obszarze rozbłysku wokół totemu otrzymują (2+1/20 INT) punkty prawdziwych obrażeń na koniec tury Szamana i są spowalniani (3,1).
Czas działania: 3 Tury`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    sila_z_ziemi: {
      id: "school:ziemia:sila_z_ziemi",
      name: "Siła z Ziemi",
      description:
        'Siła Szaman rośnie wraz z jego bliskością do Duchów Ziemi. Zyskuje +4 STR. Jeśli wybierze "Mistrzostwo Żywiołów: Ziemia", otrzymuje kolejne +4 STR. Jeśli jest to jego jedyne Mistrzostwo Żywiołów, Szaman zyskuje premię +4 STA.',
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    cisniecie_glazem: {
      id: "school:ziemia:cisniecie_glazem",
      name: "Ciśnięcie Głazem",
      description: `Prosisz Duchy Ziemi, by te uderzyły twego wroga. Z pobliskiej skalnej powierzchni urywa się kilkunastokilogramowy kamień, który następnie niesiony mocą żywiołu pędzi ku wskazanemu przez Szamana celowi. Cele duże lub mniejsze które otrzymają obrażenia od tej zdolności muszą wykonać rzut na Wytrzymałość - jeśli nie zdadzą zostają odrzucone o 1d4 j. do tyłu względem Szamana.
Wzmocnienie (wymaga "Potęga Ziemi"): koszt +1 Energii, zwiększa obszar na obszarowe (3)

Typ: pocisk, obszarowe (2)
Obrażenia: 2d6+1/15 INT [fizyczne]
Czas rzucania: 1 tura
Zasięg: 5+1/20 PER
Koszt: 3 Energii
Szansa: UM + 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    fortyfikacja: {
      id: "school:ziemia:fortyfikacja",
      name: "Fortyfikacja",
      description: `Podłoże wokół celów unosi się ożywione mocą Duchów Ziemi, by ochraniać cele od ciosów. Obejmujesz do 3 istot osłoną, która utrzymuje się przez 6 tur (licząc od kolejnej tury Szamana, do końca ostatniej tury).
Wzmocnienie (wymaga "Potęga Ziemi"): szansa na sukces -20, zdolność objąć może do 2 dodatkowych celów

Typ: wzmocnienie
Wartość Osłony: 2d4+1/20 SPT
Czas rzucania: 1 tura
Zasięg: 8+1/20 PER
Koszt: 4 Energii
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    ekspercka_kontrola_ziemi: {
      id: "school:ziemia:ekspercka_kontrola_ziemi",
      name: "Ekspercka Kontrola Ziemi",
      description: `Zwiększa kontrolę nad ziemią, jaką posiada dzięki mocy duchów Szaman.
- Pozwala wyczuwać ruchy obiektów i istot posiadających kontakt z gruntem w zasięgu 30 j.
- Przesunięcie gleby lub piachu może odbywać się w tempie 2 razy szybszym niż uprzednio.
- Podwaja bazowe tempo przesuwania skał. Kiedy próbujesz przesuwać skały, możesz wykonać rzut na Umiejętności Magiczne - za każdy uzyskany stopień sukcesu możesz w tej samej jednostce czasu przemieścić dodatkowo 0,1 metra sześciennego materiału skalnego. Utworzone w ten sposób formy są przesiąknięte magią żywiołu i znacznie bardziej odporne na czynniki środowiska, mogąc tworzyć np. mosty czy kamienne wrota. Koszt wykonania takiego rzutu to 1 Punkt Przygotowania.`,
      requirements: ["zdolność ”Kontrola Ziemi”"],
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
    emisariusz_ziemi: {
      id: "school:ziemia:emisariusz_ziemi",
      name: "Emisariusz Ziemi",
      description:
        "Zwiększa Życie twoich Żywiołaków o 4, a Pancerz o 1. Zwiększa obrażenia ataków podstawowych Żywiołaka Ziemi do 1d10+3, szansę na sukces ataku podstawowego o 10, Życie o 2, a bonus do obrażeń z Szarży wzrasta do +3 (zamiast +2).",
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
    dar_deepholm: {
      id: "school:ziemia:dar_deepholm",
      name: "Dar Deepholm",
      description: `Otrzymujesz Błogosławieństwo Skalnej Matki. Skały wzmacniają elementy twojej zbroi, sprawiając, że wartość twojego Pancerza rośnie o 1. Dodatkowo, kiedy cel będący z tobą w zwarciu zdecyduje się wykonać atak podstawowy w cel inny niż ty, możesz wykonać w niego atak okazji (zużywając reakcję). Możesz wykonać taki atak 3+1/15 STR razy na dzień.

Typ: stan
Czas rzucania: 0,5 tury
Szansa: pewne`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    trzesienie_ziemi: {
      id: "school:ziemia:trzesienie_ziemi",
      name: "Trzęsienie Ziemi",
      description: `Duchy Ziemi przybywają na pomoc Szamanowi. Na ogromnym obszarze Ziemia zaczyna drżeć, zadając obrażenia wszystkim Jego wrogom oraz spowalniając ich.
Wzmocnienie (wymaga "Potęga Ziemi"): szansa na sukces - 10, zwiększa obrażenia o 1d4 (dotyczy tylko pierwotnej fali, nie obrażeń z efektów powtórnych)

Typ: natychmiastowe, obszarowe (10), efekt powtórny (2), spowolnienie (2,2), prawdziwe
Obrażenia: 1d4+1+1/20 INT [Natura]
Czas rzucania: 1 Tura
Koszt: 10 Energii
Zasięg: 10+1/20 PER
Szansa: UM - 10`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    gniew_skal: {
      id: "school:ziemia:gniew_skal",
      name: "Gniew Skał",
      description: `Z ziemi w wybranych przez Ciebie miejscach pojawiają się 3 kamienne filary (zajmujące po 1 pole). Filar ma 20 punktów Życia i 4 punkty Pancerza. Filary utrzymują się do zniszczenia. Kiedy przywołasz filar pod celem i nie uniknie go, otrzyma obrażenia prawdziwe i zostanie odepchnięty na najbliższe wolne pole w kierunku wybranym przez Szamana. Filary mają wysokość około 6 metrów (lub mniej, jeśli nad nimi znajduje się inna przeszkoda terenu, np.: stron jaskini czy dach budynku); blokują one pole widzenia i akcje ofensywne.
Wzmocnienie (wymaga "Potęga Ziemi"): koszt +2 Energii, przywołuje dodatkowy kamienny filar

Typ: pocisk, przywołanie, prawdziwe
Obrażenia: 1d6+1/20 INT [fizyczne]
Czas rzucania: 1 Tura
Koszt: 8 Energii
Zasięg: 10+1/20 PER
Szansa: UM - 10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    ufortyfikowana_pozycja: {
      id: "school:ziemia:ufortyfikowana_pozycja",
      name: "Ufortyfikowana Pozycja",
      description:
        'Na początku każdej tury Szamana, istoty które pozostają objęte "Fortyfikacją" oraz "Tarczą Ziemi" otrzymują zwiększenie wartości osłony zapewnianej przez tą zdolność o wartości +1d4 punktów. Efekt działa nawet, jeśli pierwotna osłona ze zdolności została już zniszczona. Efekt "Ufortyfikowanej Pozycji" kończy się wraz z ukończeniem czasu działania zdolności, otrzymaniem przez cel osłony z innego źródła, jak również w momencie gdy cel "Fortyfikacji" lub "Tarczy Ziemi" poruszy się z pierwotnego miejsca.',
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    potega_ziemi: {
      id: "school:ziemia:potega_ziemi",
      name: "Potęga Ziemi",
      description:
        "Bliskość z Duchami Ziemi pozwala Ci rzucać bieglej zdolności z tej Księgi. W zależności od zdolności, zdolności zyskują dodatkowe bonusy, ale też efekty negatywne, jak np. zwiększony koszt użycia. W momencie rzucania Szaman wybiera, czy używa wersji podstawowej czy wzmocnionej. Awanse (3): Po objęciu osłoną ze zdolności Księgi Ziemi, cel otrzymuje +1 Pancerza do końca swojej kolejnej tury.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    rozdarcie: {
      id: "school:ziemia:rozdarcie",
      name: "Rozdarcie",
      description: `Uderzasz bronią w Ziemię, zadając celom w linii obrażenia. Można użyć raz na 4 tury.
Wzmocnienie (wymaga "Potęga Ziemi"): zdolność tworzy na swoim obszarze strefę nieprzekraczalnego gruntu. Strefę można zniszczyć (40 życia, 2 Pancerza - przy zniszczeniu rozpada się całość) lub przelecieć nad nią (wysokość około 2+1d4 metra); można użyć po upływie 2 dodatkowych tur.

Typ: pocisk, przeszycie (6 + 1/20 INT)
Obrażenia: 1d10+2+1/10 SPT [Natura]
Czas rzucania: 0,5 tury
Koszt: 6 Energii
Zasięg: 6 + 1/20 INT
Szansa: UM`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    kamienny_grobowiec: {
      id: "school:ziemia:kamienny_grobowiec",
      name: "Kamienny grobowiec",
      description: `Tworzysz krąg z wielkich kamieni wielkości 1 j., które blokują ruch i wzajemną wizję istot z zewnątrz i istoty wewnątrz. Kamienie mają 10 Życia. Jeśli jednostki otrzymają obrażenia od tej zdolności, zostają odepchnięte o 1/1,5 j. na zewnątrz. Jeśli odepchnięcie nie jest możliwe, kamień przygniata cel, unieruchamiając go i zadając na początku jego tury 1d4 obrażeń prawdziwych na turę dopóki kamień nie zostanie zniszczony. Kamienie mają wysokość około 4 metrów, blokują one akcje ofensywne oraz pole widzenia istotom niższym od nich.
Wzmocnienie (wymaga "Potęga Ziemi"): szansa -10, Życie Kamieni +10, zapewnia Kamieniom +4 Pancerza

Typ: pocisk, pierścień (3)
Obrażenia: 1d4+1/20 SPT [fizyczne]
Czas rzucania: 1 tura
Koszt: 4 Energii
Zasięg: 6+1/20 PER j.
Szansa: UM - 5`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    starozytna_sila: {
      id: "school:ziemia:starozytna_sila",
      name: "Starożytna Siła",
      description:
        'Trafienia krytyczne (i użycia zdolności w ich zakresie) dają Szamanowi ładunek "Starożytnej Siły". Kiedy Szaman zbierze 4 ładunków, może je zużyć, by jego kolejna zdolność nie zużyła kosztu Energii. Otrzymane ładunki utrzymują się do najbliższego świtu Słońca.',
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    rozzarzone_skaly: {
      id: "school:ziemia:rozzarzone_skaly",
      name: "Rozżarzone Skały",
      description:
        '\\n\\nRzuty na sukces zdolności obszarowych z Księgi Ziemi w zakresie krytycznym pozwalają na ustawienie "Runy Ognia" na jej obszarze, jako darmowa akcja, bez kosztu Energii (jeśli możesz standardowo korzystać z "Runy Ognia") Bezpośredni kontakt z utrudnieniami terenu stworzonymi przez taką zdolność (kamienne bloki, trudny teren) poprzez akcje istot w swojej turze, powoduje 1d4 obrażeń prawdziwych (raz na turę).',
      requirements: ["talent ”Mistrzostwo Żywiołów: Ogień”"],
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

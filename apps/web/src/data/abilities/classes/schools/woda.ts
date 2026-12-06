import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_WODA = {
  id: ABILITY_SCHOOL_ID.woda,
  name: "Woda",
  abilities: {
    woda_kontrola_wody: {
      id: "school:woda:woda_kontrola_wody",
      name: "Kontrola Wody",
      description: `Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczającą Cię niemagiczną wodę. Możesz używać tej zdolności na poniższe sposoby:
• Możesz sprawić, że woda na polu 1 j. ochłodzi się lub ociepli o 10 stopni.
• Możesz sprawić, że woda o objętości max. 1 metra sześciennego na polu powierzchni maksymalne metra kwadratowego rozstąpi się z niego na okoliczne pola, pozostawiając jedynie ślad wilgoci. Woda wróci na miejsce po upływie minuty lub wcześniej, jeśli Szaman tego zażyczy.
• Możesz sprawić, by woda nad powierzchnią o polu 1 metra sześciennego zaczęła się skraplać, wywołując powstanie rosy / mżawki (zależnie od stopnia wilgotności powietrza).

Typ: natychmiastowe
Czas rzucania: 1 tura
Koszt: 1 Energii
Zasięg: 10
Szansa: pewna`,
      requirements: ["SPT >= 35"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    pocisk_wody: {
      id: "school:woda:pocisk_wody",
      name: "Pocisk Wody",
      description: `Wytwarzasz kulę z wody, którą wystrzeliwujesz we wskazanego wroga. Trafiony cel zostaje spowolniony. Koszt użycia wzrasta o 1, kiedy znajdujesz się na pustyni lub strefie wulkanicznej.

Typ: pocisk, spowolnienie (1,1)
Obrażenia: 1d8+1/15 INT [Natura]
Czas rzucania: 1 tura
Koszt: 1 Energii
Zasięg: 10+1/20 PER
Szansa: UM + 15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    rytual_stworzenia_wody: {
      id: "school:woda:rytual_stworzenia_wody",
      name: "Rytuał Stworzenia Wody",
      description: `Wytwarzasz 100 litrów krystalicznie czystej wody. Możesz wytworzyć je w beczce lub innym zbiorniku, lecz nie możesz dzielić tej wody automatycznie w momencie tworzenia – np. napełniając przy użyciu zdolności 100 osobnych butelek litrowych. Jeśli nie wytwarzasz wody w zbiorniku, po zakończeniu rzucania zaklęcia materializuje się ona jako wielka kula w promieniu do półtora metra od Ciebie. Można użyć w czasie 1 tury, wymaga to jednak wtedy zużycia 1 Punktu Przygotowania.

Typ: przywołanie
Czas rzucania: 10 minut
Koszt: wstrzymuje bazową regenerację energii na czas rzucania zdolności
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    orez_fal_oceanow: {
      id: "school:woda:orez_fal_oceanow",
      name: "Oręż Fal Oceanów",
      description: `Wzmacnia broń Szamana, sprawiając, że ataki podstawowe spowalniają cel. Tylko jeden typ wzmocnienia oręża może być użyty na raz („Kruszyskalny Oręż”, „Oręż Ognistego Języka” albo „Oręż Fal Oceanów”).

Typ: wzmocnienie, spowolnienie (2,1)
Czas rzucania: darmowe
Koszt: 2 Energii
Czas działania: 3+1/20 SPT tur
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    totem_zyciodajny: {
      id: "school:woda:totem_zyciodajny",
      name: "Totem Życiodajny",
      description: `Przywołujesz totem, który przywraca Życie rannemu celowi. Na raz może być aktywny 1 totem danego typu. Totem ma 5 punktów Życia i 1 punkt pancerza.

Typ: przywołanie
Koszt: 3 Energii
Zasięg: 3
Czas rzucania: 0,5 tury
Szansa: UM + 10
Efekt: Na koniec tury Szamana, totem może przywrócić (wybranemu) rannemu celowi 3+1/20 INT punkty Życia.
Szansa na uzdrowienie: 67 %
Zasięg: 6+1/20 INT
Czas działania: 3 Tury`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pomniejszy_duch_wody: {
      id: "school:woda:pomniejszy_duch_wody",
      name: "Pomniejszy Duch Wody",
      description: `Wykonujesz rytuał, który przywołuje Pomniejszego Żywiołaka Wody. Do rytuału potrzebna jest 1 jednostka Pyłu Magicznego. Istota jest z tobą Duchowo związana. Wykonuje twoje polecenia, o ile nie stoją w sprzeczności z interesem jego Władcy Żywiołów. Możesz odwołać przywołanego Ducha do jego Domeny Żywiołu, o ile znajduje się on w promieniu 20 j. od Ciebie (zajmuje to 0,5 tury i jest akcją pewną „Inne”). Jeśli sam odwołałeś Duszka, jego kolejny czas przywołania spada do 1 tury i nie musisz wydawać Pyłu Magicznego. Jeśli duszek zginie w fizycznym świecie, również powraca do Tronu Głębi, ale musisz go ponownie przyzwać z pełnym czasem przywoływania i ofiarą z Magii dla Neptulona.
Duszek może:
• Komunikować się z Tobą werbalnie i telepatycznie (i wzajemnie), o ile znajdujecie się od siebie w zasięgu do 20 jednostek (metrów).
• Po odwołaniu i zniszczeniu fizycznej powłoki zachowywać swoje wspomnienia.

Typ: przywołanie, prawdziwe
Czas rzucania: 10 minut
Czas przywołania: 3+1/20 SPT tur
Koszt: brak
Zasięg: 1,5 j.
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    uzdrawiajaca_fala: {
      id: "school:woda:uzdrawiajaca_fala",
      name: "Uzdrawiająca Fala",
      description: `Fala uzdrawiającej wody przywraca wybranemu sojusznikowi punkty Życia. Za każde 2 nadliczbowe punkty sukcesu, zdolność wyleczyć może dodatkowego sojusznika. Nie można rzucić na siebie, lecz może się odbić z powrotem w Szamana.

Typ: natychmiastowe
Wartość leczenia: 1d6+1/20 INT
Koszt: 3 Energii
Czas rzucania: 1 tura
Zasięg: 10+1/20 INT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    banka: {
      id: "school:woda:banka",
      name: "Bańka",
      description: `Przejrzysta sfera wody pokrywa wybraną chętną istotę, pozwalając jej swobodnie poruszać się i oddychać pod wodą, bez kontaktu z nią. Obrażenia, które obejmują pole na którym znajduje się postać powodują pęknięcie bańki (np. obrażenia mentalne, trucizny i klątwy nie przerywają efektu). Jeśli integralność bańki zostanie zaburzona, bańka pęknie.
Typ: wzmocnienie
Czas rzucania: 1 tura
Czas działania: 8 godzin lub do czasu pęknięcia bańki
Koszt: 3 Energii + wstrzymuje bazową regenerację energii podczas trwania zdolności.
Zasięg: 8+1/20 PER
Szansa: UM+10
Awanse (5): Bańka umożliwia niebitewne interakcje ze światem zewnętrznym bez uszkodzeń i może przetrwać (1/2 SPT) punktów obrażeń bez przerwania.
Awanse (10): Bańka nie pęka przy otrzymaniu obrażeń. Szaman może celową ją odwołać, jako akcję darmową.`,
      requirements: ["umiejętność podstawowa Pływanie (3), SPT >= 30"],
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    lawina: {
      id: "school:woda:lawina",
      name: "Lawina",
      description: `Ciskasz we wroga śnieżną zawieruchą, która zadaje obrażenia i unieruchamia trafione cele. Istota w centralnym punkcie może uniknąć obrażeń, ale nie może uniknąć spętania.

Typ: pocisk, spętanie, obszarowe (3)
Obrażenia: 1d8+1+1/10 INT [Lód]
Czas rzucania: 1 tura
Koszt: 5 Energii
Zasięg: 10+1/20 PER
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    przyplyw: {
      id: "school:woda:przyplyw",
      name: "Przypływ",
      description:
        "Kiedy uzdrawiająca fala przywraca swojemu celowi życie, zyskujesz ładunek „Przypływu”. Generuje ona liczbę ładunków równą liczbie uleczonych celów. Kiedy zbierzesz 7 ładunków, możesz je zużyć, by rzucić 1 „Uzdrawiającą Falę” bez kosztu Energii i jako akcję darmową. Darmowe użycie „Uzdrawiającej Fali” oczyszcza jej cele.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    duchowe_uzdrowienie: {
      id: "school:woda:duchowe_uzdrowienie",
      name: "Duchowe uzdrowienie",
      description: `Przywraca postaci połowę jej brakujących punktów Życia. Wartość uzdrowienia nie może przekroczyć SPT rzucającego.

Typ: natychmiastowe
Koszt: 5 Energii, 1 Punkt Przygotowania
Czas rzucania: 1 tura
Zasięg: 10+1/20 INT
Szansa: UM – 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    strumien_gejzeru: {
      id: "school:woda:strumien_gejzeru",
      name: "Strumień Gejzeru",
      description: `Wystrzeliwujesz promień, który zadaje obrażenia pierwszemu trafionemu celowi w linii i odrzuca go o 1d4+1 j. (jeśli cel jest duży lub mniejszy). Jeśli odrzucony cel trafi w ścianę (lub inną przeszkodę terenową), będzie musiał wykonać test na Ogłuszenie (0), a jeśli w inną istotę, obie będą musiały zdać test na Ogłuszenie (-10).

Typ: pocisk, przebijające
Obrażenia: 1d6+1/20 INT [Natura]
Koszt: 5 Energii
Czas rzucania: 0,5 tury
Zasięg: 8+1/20 INT
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    tarcza_orzezwiajacych_wod: {
      id: "school:woda:tarcza_orzezwiajacych_wod",
      name: "Tarcza Orzeźwiających Wód",
      description: `Otacza sojusznika tarczą z wodnych kul. Na początku kolejnej tury Szamana tarcza pęka, spowalniając wszystkie wrogie istoty na obszarze rozbłysku wokół celu użycia tarczy. Za każdym razem, gdy cel objęty tarczą otrzymuje obrażenia (nie własne), regeneruje on 1 punkt Energii. Jeśli tarcza objęła rozbłyskiem przynajmniej 3 wrogów, przywraca swojemu celowi 1d4 Życia. Można użyć na sobie. Można użyć raz na turę.

Typ: natychmiastowe, spowolnienie (2,1)
Koszt: 5 Energii
Czas rzucania: darmowe
Zasięg: 6+1/20 INT
Szansa: UM + 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    leczacy_deszcz: {
      id: "school:woda:leczacy_deszcz",
      name: "Leczący Deszcz",
      description: `Przywołujesz na obszarze przepełnione magiczną wodą chmury, z których padać zaczyna uzdrawiający deszcz. W momencie rzucenia z sukcesem zdolności, wszystkie przyjazne istoty na obszarze zostają uzdrowione. Efekt wystąpi również na początku dwóch kolejnych tur. Użycie zdolności, kiedy występują naturalne opady deszczu, ma koszt zmniejszony o 2 punkty Energii, jak również szansę na szansę na sukces użycia zwiększoną o +10. Zdolności można użyć nie częściej niż raz na 4 tury.

Typ: natychmiastowe, obszarowe (20), efekt powtórny (2)
Wartość leczenia: 1d4+1
Czas rzucania: 0,5 tury
Koszt: 8 Energii
Zasięg: 10+1/10 PER
Szansa: UM - 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    uzdrowienie_przodkow: {
      id: "school:woda:uzdrowienie_przodkow",
      name: "Uzdrowienie Przodków",
      description: `Przywracasz sojusznika (nie siebie) do pełni Życia. Wartość uzdrowienia nie może przekroczyć INT + SPT rzucającego. Można użyć raz na dzień.

Typ: natychmiastowe
Czas rzucania: 0,5 tury
Koszt: 7 Energii
Zasięg: 10+1/20 INT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    orez_laski_oceanow: {
      id: "school:woda:orez_laski_oceanow",
      name: "Oręż Łaski Oceanów",
      description:
        "Ataki podstawowe wzmocnione „Orężem Fal Oceanów” przywracają 1 wybranemu sojusznikowi w promieniu do 5 j. 1 punkt Życia. Trafienie krytyczne atakiem podstawowym przywraca zamiast tego 2 punkty Życia.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    emisariusz_wody: {
      id: "school:woda:emisariusz_wody",
      name: "Emisariusz Wody",
      description:
        "Zwiększa Odporność na Magię i Życie twoich Żywiołaków o 2. Zwiększa zasięg ”Wodnego Pocisku” i „Życiodajnej Wody” Żywiołaka Wody o 4. Zwiększa wartość obrażeń/leczenia z „Wodnego Pocisku” i „Życiodajnej Wody” o +2. Cele trafione „Wodnym Pociskiem” zostają Spowolnione (1,1), a cele „Życiodajnej Wody” otrzymują Ochronę (10).",
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
    totem_przeplywu_many: {
      id: "school:woda:totem_przeplywu_many",
      name: "Totem Przepływu Many",
      description: `Przywołujesz totem, który przywraca Energię wszystkim pobliskim celom. Utrzymuje się 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Można użyć raz na walkę. Totem ma 5 punktów Życia i 1 punkt pancerza.
Typ: przywołanie
Koszt: 4 Energii
Zasięg: 3
Czas rzucania: 0,5 tury
Szansa: UM
Efekt: Na koniec tury Szamana, totem przywraca wszystkim pobliskim (2,5 j.) istotom 1 punkt Energii.
Czas działania: 3 Tury`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    deszcz_i_pioruny: {
      id: "school:woda:deszcz_i_pioruny",
      name: "Deszcz i Pioruny",
      description:
        'Podczas rzucania lub podtrzymywania zdolności "Burza z Piorunami", postać może rzucić zdolność „Leczący Deszcz” jako akcję darmową w ramach rzucania lub podtrzymywania Burzy (musi ona wtedy obejmować ten sam obszar, który zajmuje "Burza z Piorunami").',
      requirements: [
        "talent „Mistrzostwo Żywiołów: Powietrze”; zdolność „Leczący Deszcz”",
      ],
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    totem_uzdrawiajacej_glebi: {
      id: "school:woda:totem_uzdrawiajacej_glebi",
      name: "Totem Uzdrawiającej Głębi",
      description: `Przywołujesz totem, który przywraca Życie wszystkim pobliskim celom. Utrzymuje się przez 3 tury. (licząc od kolejnej tury Szamana, do końca ostatniej tury). Na raz może być aktywny 1 totem danego typu. Totem ma 5 punktów Życia i 1 punkt pancerza.
Typ: przywołanie
Koszt: 5 Energii
Zasięg: 3
Czas rzucania: 0,5 tury
Szansa: UM
Efekt: Na koniec tury Szamana, totem przywraca wszystkim pobliskim (rozbłysk) sojusznikom 1d4+1/20 INT punktów Życia.
Czas działania: 3 Tury`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    dar_tronu_glebin: {
      id: "school:woda:dar_tronu_glebin",
      name: "Dar Tronu Głębin",
      description: `Otrzymujesz Błogosławieństwo Łowcy Głębin. Kiedy masz otrzymać obrażenia, możesz przemienić część swojego ciała narażoną na nie w formę wodną, co sprawi, że otrzymasz ich jedynie połowę. Efekt jest darmową reakcją, która ma sukces pewny, a którą wykorzystać można raz na turę, maksymalnie 3+1/15 SPT razy dziennie. Dodatkowo, kiedy aktywny masz ten stan, twój przywołany Żywiołak (o ile nie jest to Żywiołak Ognia) regeneruje na początku każdej twojej tury 1 punkt Życia (2 punkty Życia, jeśli jest to Żywiołak Wody).

Typ: stan
Czas rzucania: 0,5 tury
Szansa: pewne`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    wodospad: {
      id: "school:woda:wodospad",
      name: "Wodospad",
      description: `Używasz mocy Duchów Wody, by przywołać z Tronu Głębin ścianę czystej wody (3x1 j.). W momencie przywołania z nieba spada potężna masa wody (liczy się jako pocisk), który zadaje dotkliwe obrażenia – istota chcąca wykonać reakcję unik, musi mieć możliwość opuszczenia obszaru Wodospadu tym ruchem. Każda istota, która rozpoczyna turę lub przejdzie przez pola na terenie objętym Wodospadem otrzymuje obrażenia (natychmiastowe) i zostaje objęta spowolnieniem (1,2). Wodospad utrzymuje się przez 3 tury. Po przywołaniu z sukcesem, nie można użyć ponownie zdolności przez 5 tur.

Typ: przywołanie, pocisk, natychmiastowe, spowolnienie (1,2)
Obrażenia (pierwotne, pocisk): 2d6+1/15 INT
Obrażenia (natychmiastowe): 1d6+1/15 INT
Koszt: 9 Energii, 2 Kondycji
Czas rzucania: 1 tura
Zasięg: 8+1/20 INT (do środka obszaru 3x1 Wodospadu)
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    hydrosfera: {
      id: "school:woda:hydrosfera",
      name: "Hydrosfera",
      description: `Zamykasz wybraną istotę (dużą lub mniejszą) w sferze wody, uniemożliwiając wykonywanie przez nią ruchu do czasu przerwania Hydrosfery. Przez kolejne 2 tury celu, sfera zacznie podtapiać cel – zmniejsza szansę wszystkich akcji poza testami na „Pływanie” o 15, oraz jeśli cel nie posiada przynajmniej „Pływanie (2)”, w swojej turze musi wykonać rzut na sukces „Pływania” (0,5 tury), a w razie porażki traci pozostałą część tury i zaczyna się topić, otrzymując obrażenia. W trakcie trwania zdolności, istota wewnątrz nie może być celem akcji ofensywnych (wówczas obrażenia przyjmuje Hydrosfera, a nie cel, działając podobnie do Osłony) oraz sama nie może wykonywać akcji ofensywnych w cele inne niż Hydrosfera. Po pęknięciu Hydrosfery, cel jest spowolniony (2,1) i odporny na działanie Hydrosfery przez kolejną godzinę.

Typ: pocisk, spowolnienie (2,1)
Czas rzucania: 0,5 tury
Czas działania: 2 tury (celu)
Koszt: 4 Energii
Obrażenia: 1d4 + liczba stopni porażki w teście na „Pływanie” [prawdziwe]
Życie Hydrosfery: 5+1/5 SPT
Szansa: UM`,
      requirements: ["zdolność „Bańka”"],
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    laska_kroczacego_z_duchami: {
      id: "school:woda:laska_kroczacego_z_duchami",
      name: "Łaska Kroczącego z Duchami",
      description: `Jeśli użyłeś w tej turze zdolności o czasie rzucania przynajmniej 0,5 tury, możesz na jej koniec wykonać jedną darmową akcję „Ruch”.
Typ: wzmocnienie
Koszt: 2 Energii
Czas rzucania: darmowe
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

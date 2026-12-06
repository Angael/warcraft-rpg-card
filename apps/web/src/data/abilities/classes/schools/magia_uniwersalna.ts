import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_MAGIA_UNIWERSALNA = {
  id: ABILITY_SCHOOL_ID.magia_uniwersalna,
  name: "Magia Uniwersalna",
  abilities: {
    magia_uniwersalna_kontrola_plomieni: {
      id: "school:magia_uniwersalna:magia_uniwersalna_kontrola_plomieni",
      name: "Kontrola Płomieni",
      description: `Zyskujesz możliwość wpływania poprzez Moc Tajemną na otaczające Cię niemagiczny ogień. Możesz używać tej zdolności na poniższe sposoby:
• Możesz sprawić, że płomień na polu 1 j. przygasi się lub zgaśnie całkowicie.
• Możesz sprawić, że rozprzestrzeni się on o 1 j. w wybranym kierunku, o ile ma tam potrzebne paliwo.
• Możesz sprawić, by ogień rozjaśniał silniej, w niewielkim rozbłysku.
• Możesz zapalić pochodnię, koksownik lub inny przedmiot z gotowym łatwopalnym paliwem.
Typ: natychmiastowe
Czas rzucania: 0,5 tury
Koszt: brak
Zasięg: 12 j.
Szansa: pewne`,
      requirements: ["INT >= 30 + zdolność „Kula Ognia” lub INT >= 40"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    magia_uniwersalna_kontrola_wody: {
      id: "school:magia_uniwersalna:magia_uniwersalna_kontrola_wody",
      name: "Kontrola Wody",
      description: `Zyskujesz możliwość wpływania poprzez magię tajemną na otaczającą Cię niemagiczną wodę. Możesz używać tej zdolności na poniższe sposoby:
• Możesz sprawić, że woda na polu 1 j. ochłodzi się lub ociepli o 10 stopni.
• Możesz sprawić, że woda o objętości max. 1 metra sześciennego na polu powierzchni maksymalne metra kwadratowego rozstąpi się z niego na okoliczne pola, pozostawiając jedynie ślad wilgoci. Woda wróci na miejsce po upływie minuty lub wcześniej, jeśli Mag sobie tego zażyczy.
• Możesz sprawić, by woda nad powierzchnią o polu 1 metra sześciennego zaczęła się skraplać, wywołując powstanie rosy / mżawki (zależnie od stopnia wilgotności powietrza).
Typ: natychmiastowe
Czas rzucania: 1 tura
Koszt: 1 Energii
Zasięg: 10
Szansa: pewna`,
      requirements: ["INT >= 30 + zdolność „Lodowy Pocisk” lub INT >=40"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    magia_uniwersalna_kontrola_wiatru: {
      id: "school:magia_uniwersalna:magia_uniwersalna_kontrola_wiatru",
      name: "Kontrola Wiatru",
      description: `Zyskujesz możliwość wpływania poprzez Moc Duchów na otaczające Cię powietrze. Możesz używać tej zdolności na poniższe sposoby:
• Możesz stworzyć podmuch wiatru zdolny do poniesienia ze sobą obiektu o masie do 1 kilograma, lub przewrócenia obiektu o masie o 10 kilogramów. Podmuch może zatrzasnąć lub otworzyć drzwi, zgasić pochodnie lub zerwać część liści z drzewa.
• Możesz wywołać wicher, który odepchnie wybraną przez Ciebie istotę o 1 jednostkę (metr). Jest to efekt typu pocisk, a więc można go unikać.
• Możesz osłabiać istniejący wiatr niemagiczny lub zmienić delikatnie jego trasę.
Typ: natychmiastowe
Czas rzucania: 1 tura
Koszt: 1 Energii
Zasięg: 10
Szansa: pewna`,
      requirements: ["umiejętność zaawansowana Sztuka Magiczna (3)"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    telekineza: {
      id: "school:magia_uniwersalna:telekineza",
      name: "Telekineza",
      description:
        "Zyskujesz możliwość przemieszczania przedmiotów siłą swojej woli i energią magiczną. Możesz przesuwać przedmioty o masie do 3 j. wagi. Zasięg twojej telekinezy to 10+1/5 poziomu j. odległości. Przedmiot można przesunąć maksymalnie o 1/20 INT jednostek co turę.",
      requirements: ["INT >= 30, umiejętność podstawowa Mistycyzm (3)"],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    naprawa: {
      id: "school:magia_uniwersalna:naprawa",
      name: "Naprawa",
      description:
        "Zyskujesz możliwość wpływania naprawy uszkodzonych obiektów, których dotykasz. Im większe uszkodzenie, tym dłużej czasu należy poświęcić na naprawę (scalenie pojedynczego przerwanego ogniwa w łańcuchu może zająć 6 sekund, a naprawa wyważonych drzwi np. minutę). Jeśli w uszkodzonym przedmiocie brakuje części, musisz mieć materiał potrzebny do jej uzupełnienia. Przedmiot naprawiany jest według twojej wizji – jeśli w uszkodzonym fragmencie był element, o istnieniu którego nie wiesz, zostanie naprawiony według stanu twojej wiedzy. Nie możesz naprawić przedmiotów, których konstrukcji nie rozumiesz. Aby ocenić, czy przedmiot został poprawnie odtworzony, możesz wykonać test na Rękodzielnictwo.",
      requirements: ["INT >= 35, umiejętność podstawowa Rękodzielnictwo (2)"],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    lewitacja: {
      id: "school:magia_uniwersalna:lewitacja",
      name: "Lewitacja",
      description: `Dotykasz chętną istotę (lub obiekt nieożywiony o masie do 2xINT) sprawiając, że będzie ona unosiła się do 2 metrów nad powierzchnią ziemi przez okres do 2 minut (Mag może wcześniej zakończyć ten efekt). W razie upadku z wysokości, powoduje wyhamowanie i brak otrzymania obrażeń (musi być czas na rzucenie zaklęcia w trakcie upadku). Można użyć na sobie. Mag może poświęcić 0,5 tury, aby poruszyć osobą/obiektem z prędkością 1/20 INT j. na turę. Można kontrolować na raz 1/10 INT zaklęć „Lewitacji”. Postać unosząca się nad ziemią, nie może wykonywać akcji ofensywnych. Regeneracja Energii celu jest wstrzymana przez czas trwania efektu.

Typ: wzmocnienie, dotyk
Koszt: 1 Energii
Czas rzucania: 0,5 tury
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    rozproszenie: {
      id: "school:magia_uniwersalna:rozproszenie",
      name: "Rozproszenie",
      description: `Mag skupia się na mocy otaczającej daną istotę i próbuje ją rozproszyć. Wysyła magiczny pocisk, który nie zadaje obrażeń, ale niszczy czary otaczające cel. Pocisk może usunąć w ten sposób pozytywny efekt magiczny wzmacniający cel lub negatywny efekt z sojusznika. Można użyć w 1 turze obok innego zaklęcia.

Typ: pocisk, oczyszczenie
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Zasięg: 6+1/20 PER
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    iluzja: {
      id: "school:magia_uniwersalna:iluzja",
      name: "Iluzja",
      description: `Wytwarzasz iluzoryczny obiekt o rozmiarach do 1/20 INT metra3. Iluzja nie może się przemieszczać ani wydawać dźwięków. Iluzja utrzymuje się do 1/10 INT godzin lub do momentu wyłączenia Iluzji przez Maga, jego zaśnięcia, utraty przytomności bądź śmierci. Przez ten czas zatrzymana jest regeneracja Energii maga.

Typ: natychmiastowe
Czas rzucania: 1 tura
Koszt: 2 Energii
Zasięg: 8+1/20 INT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    magia_uniwersalna_zaklinanie: {
      id: "school:magia_uniwersalna:magia_uniwersalna_zaklinanie",
      name: "Zaklinanie",
      description:
        "Otrzymujesz dostęp do Księgi Zaklinania. Otrzymujesz zdolność pasywną „Odczarowanie” z tejże księgi.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    wyczarowanie_jedzenia: {
      id: "school:magia_uniwersalna:wyczarowanie_jedzenia",
      name: "Wyczarowanie Jedzenia",
      description: `Skupiasz otaczającą cię magię, by wytworzyć 1/15 INT jednodniowych porcji prowiantu. Może przyjąć dowolną formę wysnutą przez wyobraźnię Maga. Najczęściej nie jest to wykwintne danie, jednak jest pożywne. By ocenić jakość wytworzonego prowiantu, możesz wykonać test UM+10 i ocenić stopnie sukcesu bądź porażki.

Typ: natychmiastowe
Czas rzucania: 10 minut
Koszt: wstrzymuje bazową regenerację energii na czas rzucania zdolności, 1 punkt przygotowania
Zasięg: zwarcie
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    wyczarowanie_napoju: {
      id: "school:magia_uniwersalna:wyczarowanie_napoju",
      name: "Wyczarowanie Napoju",
      description: `Skupiasz otaczającą cię magię na pustym naczyniu (do 10 litrów), by wypełniło się czystą wodą pitną.

Typ: natychmiastowe
Czas rzucania: 10 minut
Koszt: wstrzymuje bazową regenerację energii na czas rzucania zdolności
Zasięg: 5 j.
Szansa: pewne
Awanse (5): Możesz stworzyć bardziej wytworne napoje jak np. leżakowane wino czy orzeźwiający sok.
Wypicie wytwornego napoju zapewnia +5 do szans na umiejętności podstawowe na kolejne 20 minut.`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    plecak_bez_dna: {
      id: "school:magia_uniwersalna:plecak_bez_dna",
      name: "Plecak bez dna",
      description:
        "Możesz chować przedmioty w swoim ekwipunku w ponadwymiarowej, magicznej przestrzeni, o ile zmieszczą się w twoim plecaku. Możesz w ten sposób unieść przedmioty nie licząc ich do swojego maksymalnego obciążenia, kosztem maksymalnej energii. Każda uniesiona tym sposobem 1 j. obciążenia zmniejsza maksymalną energię maga o 3.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    magia_uniwersalna_swietlik: {
      id: "school:magia_uniwersalna:magia_uniwersalna_swietlik",
      name: "Świetlik",
      description: `Tworzysz kulę Światła, która oświetla obszar w zasięgu 3 j. od źródła. Świetlik zajmuje 1 j. , jest rozmiaru małego i może być przemieszczany przez maga (jednokrotnie w turze jako darmowa akcja).

Typ: przywołanie
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Zasięg: 6+1/20 SPT
Szansa: UM + 20`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ukazanie_mysli: {
      id: "school:magia_uniwersalna:ukazanie_mysli",
      name: "Ukazanie Myśli",
      description: `Zyskujesz możliwość ukazania swoich myśli w formie hologramu z energii magicznej (ma barwę odpowiednią dla typu energii używanej przez rzucającego). Obraz znika, kiedy rzucający przestanie się na nim skupiać.

Typ: przywołanie
Czas rzucania: 1 tura
Koszt: 4 Energii
Zasięg: 3
Szansa: UM + 20`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    utworzenie_krysztalow_komunikacji: {
      id: "school:magia_uniwersalna:utworzenie_krysztalow_komunikacji",
      name: "Utworzenie Kryształów Komunikacji",
      description: `Umożliwia utworzenie pary związanych ze sobą kryształów. Kryształ pozwala na przesyłanie myślą wiadomości, które będą możliwe do odczytu przy użyciu drugiego z kryształów. Wiadomości wysłane przez kryształ będą możliwe do odczytu przez dobę, po czym z niego znikną. Przesył wiadomości jest natychmiastowy. Do odczytu wiadomości wymagana jest Sztuka Magiczna (1), ale do wysłania potrzebna jest Sztuka Magiczna (2).

Typ: przywołanie
Czas rzucania: 2 godziny
Szansa: pewne
Koszt: 2 kryształy magiczne, wstrzymuje regenerację Energii.`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    utworzenie_krysztalu_many: {
      id: "school:magia_uniwersalna:utworzenie_krysztalu_many",
      name: "Utworzenie Kryształu Many",
      description: `Możesz przemienić Pył Magiczny na specjalny kryształ. Użycie Kryształu zużywa go i przywraca istocie używającej 1d4+2 Energii. Użycie kryształu zajmuje 0,5 tury i może być wykonane przez każdą istotę ze Sztuką Magiczną na poziomie 1 lub wyższym. Przerwanie wytwarzania w trakcie powoduje utratę Magicznego Pyłu.
Czas rzucania: 5 minut
Szansa: pewne
Koszt: wstrzymuje regenerację Energii.`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    specjalizacja_w_iluzjach: {
      id: "school:magia_uniwersalna:specjalizacja_w_iluzjach",
      name: "Specjalizacja w Iluzjach",
      description: `Zdolność „Iluzja” zyskuje 4 alternatywne możliwości użycia:
1.
Większa iluzja – Wytwarzasz bardziej zaawansowany iluzoryczny obiekt. Zwiększa maksymalny rozmiar iluzji do 1/10 INT metra3 oraz umożliwia jej poruszanie i wydawanie dźwięków według mentalnych rozkazów Maga. Zmiana cech iluzji zajmuje 0,5 tury (akcja typu „Inne”).
2. Magiczne przebranie – Możesz zmienić wygląd swój lub wybranego sojusznika, aby upodobnić go do innej istoty. Pod wpływem zaklęcia, szansa na sukces umiejętności „Odgrywanie & Występy” (użytej w celu podszywania się), wzrasta o maksymalnie 1/3 INT rzucającego. Efektywność zaklęcia jest mniejsza przy drastycznych zmianach wyglądu (np. próba upodobnienia centaura do ogra), a jego skuteczność ocenia Mistrz Gry.
3. Iluzoryczny kamuflaż – Możesz zmienić wygląd ciała i ekwipunku tak, aby nadać im kolory zbliżone do otoczenia. Można użyć na sobie lub sojuszniku. Pod wpływem zaklęcia, szansa na sukces umiejętności „Ukrycie” wzrasta o maksymalnie 1/3 INT rzucającego. Efektywnosć zaklęcia jest większa w bardziej jednorodnych lokacjach (np. na polanie, w przeciwieństwie do miasta), a jego skuteczność ocenia Mistrz Gry.
4. Lustrzane Odbicia - Możesz wygenerować 1d4 Lustrzanych Odbić. Koszt użycia zdolności w tym celu jest większy o 2. Każde Lustrzane Odbicie ma 1 punkt Życia i znika po otrzymaniu obrażeń. Wszystkie odbicia wyglądają jak idealne kopie rzucającego, dokładnie odzwierciedlając jego akcje, nie zadają jednak obrażeń i nie wywołują żadnych efektów. Iluzje nie mogą fizycznie oddziaływać na świat zewnętrzny, oraz są odporne na efekty mentalne. Utrzymuje się do 2+1/20 INT tur lub do momentu zakończenia Iluzji przez Maga. Przez ten czas wstrzymuje bazową regenerację Energii. Do odróżnienia odbicia od rzeczywistej postaci wymagane jest zdanie testu posiadając „Wyczucie Aury (3)”. Test jest darmowy oraz odbywa się oraz z szansą +10 jeżeli przeciwnik znajdzie się w odległości 7 j. od iluzji.`,
      requirements: ["zdolność „Iluzja”, INT >= 50"],
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
  },
} satisfies AbilitySchoolDefinition;

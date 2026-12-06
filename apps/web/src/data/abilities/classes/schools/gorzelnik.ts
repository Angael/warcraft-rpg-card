import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_GORZELNIK = {
  id: ABILITY_SCHOOL_ID.gorzelnik,
  name: "Gorzelnik",
  abilities: {
    antalek: {
      id: "school:gorzelnik:antalek",
      name: "Antałek",
      description: `Pasywna: Na plecach możesz nosić Antałek wypełniony najwybitniejszymi trunkami. Zaczerpnięcie z Antałka jest możliwe nawet, jeśli ręce Mnicha są zajęte. Aktywna: Mnich pije ze swojego Antałka, zapewniając sobie osłonę. Co trzecie użycie tej zdolności w okresie krótszym niż 10 minut wywołuje test na „Mocną Głowę”. Osłona utrzymuje się przez 2 tury (licząc od kolejnej tury Mnicha, do końca ostatniej tury). Ponowne użycie „Antałka” w tym okresie powoduje zastąpienie starej osłony nową.

Typ: inne, osłona
Wartość osłony: 2d4 + 1/15 STA
Koszt: 1 Energii, 0,25 litra gorzałki
Czas rzucania: 0,5 tury
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    dlugi_zasieg: {
      id: "school:gorzelnik:dlugi_zasieg",
      name: "Długi zasięg",
      description:
        "Jeśli Mnich używa broni dwuręcznej, jest w stanie zadawać atak celowi w zasięgu 2,5 jednostki tak, jakby ten znajdował się z nim w zwarciu (o ile pomiędzy nimi nie stoi inny cel). Nie może on jednak wykonywać akcji Ataku Okazji przeciwko celom nie będącym w zwarciu.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    nie_odplywamy: {
      id: "school:gorzelnik:nie_odplywamy",
      name: "Nie odpływamy!",
      description:
        "Możesz używać Punktów Przygotowania, by móc przerzucać nieudane testy na Koncentrację.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    bycze_zycie: {
      id: "school:gorzelnik:bycze_zycie",
      name: "Bycze Życie",
      description: "Zwiększa maksymalną Energię o 1+1/15 STA.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    cios_gasimy_swiatlo: {
      id: "school:gorzelnik:cios_gasimy_swiatlo",
      name: "Cios „Gasimy Światło”",
      description: `Wzmacniasz siłę kolejnego ciosu swoją masą. Ma on szansę ogłuszyć cel. Wymaga korzystania z kostura, maczugi lub broni drzewcowej.

Typ: uderzenie, ogłuszenie (0)
Obrażenia: obrażenia broni + 1/20 STA
Czas rzucania: 0,5 Tury
Koszt: 3 Energii
Szansa: WS + MBB`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    mityczna_glowa: {
      id: "school:gorzelnik:mityczna_glowa",
      name: "Mityczna głowa",
      description:
        "Logiczne ilości trunku nie wpływają już negatywnie na Gorzelnika. Najpotężniejsze trunki natomiast lub absurdalna ilość słabszych, cały czas mogą wpływać na niego niekorzystnie, jednak wyniki rzutów na ich skutek są zmniejszone o 20. Od teraz, co czwarte (nie co trzecie) użycie „Antałka” w okresie 10 minut, powoduje test na „Mocną Głowę”.",
      requirements: ["STA >= 40"],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    oplucie_gorzalka: {
      id: "school:gorzelnik:oplucie_gorzalka",
      name: "Oplucie Gorzałką",
      description: `Pijesz część swojego trunku i opluwasz nim obszar. Oblani wrogowie są spowolnieni gorzałką na 2 tury.

Typ: pocisk, obszarowe (3), spowolnienie (2,2)
Czas rzucania: 0,5 tury
Zasięg: 6
Koszt: 1 Energii, 0,2 litra trunku
Szansa: UM + 15`,
      requirements: ["zdolność „Antałek”"],
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ognisty_oddech: {
      id: "school:gorzelnik:ognisty_oddech",
      name: "Ognisty Oddech",
      description: `Wypijasz ognisty trunek, po czym zioniesz płomieniami we wrogów.

Typ: pocisk, stożek
Obrażenia: 1d6 + 1/20 STA [Ogień] (podwójne w przypadku celów spowolnionych gorzałką)
Czas rzucania: 0,5 tury
Koszt: 3 Energii, 0,15 litra trunku
Szansa: UM + 10`,
      requirements: ["zdolność „Antałek”"],
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    czysty_umysl_brak_zmartwien: {
      id: "school:gorzelnik:czysty_umysl_brak_zmartwien",
      name: "Czysty umysł, brak zmartwień",
      description:
        "Jeśli nie posiadasz żadnych Punktów Szaleństwa, zyskujesz 1 dodatkowy Punkt Przeznaczenia, a szansa na sukces wszystkich zdolności i ataków podstawowych wzrasta o 3.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    przeskok: {
      id: "school:gorzelnik:przeskok",
      name: "Przeskok",
      description:
        "Akcja „Szarża” pozwala na przeskok za wroga (jeśli zakończona sukcesem, przeskok możliwy nad wrogiem rozmiaru bardzo dużego (3x3) lub mniejszego). Wykonana w taki sposób powoduje spowolnienie celu (1,1).",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    szybki_lyk: {
      id: "school:gorzelnik:szybki_lyk",
      name: "Szybki Łyk",
      description: `Zaczerpujesz pośpiesznie ze swojego Antałka. Zyskujesz niewielką osłonę do początku twojej kolejnej tury.

Typ: wzmocnienie
Wartość osłony: 1d4 + 1/20 STA
Koszt: 1 Energii, 0,1 litra gorzałki, 1 kondycji
Czas rzucania: darmowe
Szansa: pewne`,
      requirements: ["zdolność „Antałek”"],
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    obrot_na_druga_nozke: {
      id: "school:gorzelnik:obrot_na_druga_nozke",
      name: "Obrót na drugą nóżkę",
      description: `Uderza wszystkich pobliskich wrogów pociskami Energii, odsuwa ich od siebie o 1 jednostkę (jeśli rozmiar istot jest duży lub mniejszy). Ma szansę na ogłuszenie celu.

Typ: pocisk, rozbłysk, ogłuszenie (-10)
Obrażenia: 1d4 + 1/10 STA [Natura]
Koszt: 4 Energii
Czas rzucania: 0,5 tury
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    trzep_przez_leb: {
      id: "school:gorzelnik:trzep_przez_leb",
      name: "Trzep Przez Łeb!",
      description: `Uderzasz wroga swoim antałkiem oraz oblewasz go swoim alkoholem, spowalniając go gorzałką. Obrażenia zwiększają się o +2 za każdy 1 litr alkoholu użytego z antałka w tej walce. (maksymalnie +6).

Typ: uderzenie, spowolnienie (2,2)
Obrażenia: 1d6 + 1/20 STR + 1/20 STA
Koszt: 2 Energii, 0,15 litra gorzałki
Czas rzucania: 0,5 tury
Szansa: WS + MBB + 10`,
      requirements: ["zdolność „Antałek”"],
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    rownowaga_gorzelnika: {
      id: "school:gorzelnik:rownowaga_gorzelnika",
      name: "Równowaga Gorzelnika",
      description:
        "Zwiększa szansę na akcji „Koncentracja” Gorzelnika o 5. Zdanie testu na „Koncentrację” daje Ci osłonę o wartości 1d4+1 do początku twojej następnej tury.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    statuetka_czarnego_wolu: {
      id: "school:gorzelnik:statuetka_czarnego_wolu",
      name: "Statuetka Czarnego Wołu",
      description: `Przywołujesz statuetkę przepełnioną energią Ki. Statuetka zwiększa pancerz sojuszników w zasięgu o 1 i oraz zapewnia +10 do „Wytrzymałości” i „Koncentracji”. Statuetka jest średnia, ma 10 Życia i 3 Pancerza. Można kontrolować jednocześnie maksymalnie jedną statuetkę (dowolnego rodzaju).

Typ: przywołanie
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Zasięg: 10 j.
Zasięg (efektu): 5 j.
Czas działania: 2 tury
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    niekonczacy_sie_antalek: {
      id: "school:gorzelnik:niekonczacy_sie_antalek",
      name: "Niekończący się Antałek",
      description:
        "W antałku Gorzelnika nigdy nie zabraknie dla niego trunku. Działa tylko, gdy pije się bezpośrednio z antałka, nie można przelewać ani magazynować alkoholu poza nim.",
      requirements: [
        "SPT >= 30, zdolność „Antałek”, umiejętność bitewna „Koncentracja (3)”",
      ],
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
    styl_pijanego_mistrza: {
      id: "school:gorzelnik:styl_pijanego_mistrza",
      name: "Styl Pijanego Mistrza",
      description:
        "Gorzelnik zyskuje Ochronę (5). Utrudnia sukces reakcji wobec ataków Gorzelnika o 10.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    lotnik_na_podwojnym_gazie: {
      id: "school:gorzelnik:lotnik_na_podwojnym_gazie",
      name: "Lotnik na podwójnym gazie",
      description:
        "Jeśli Mnich w ciągu ostatniej minuty był objęty osłoną wywołaną przez zdolności z księgi Gorzelnika, obrażenia od upadku zmniejszone są o połowę.",
      requirements: [
        "STA >= 40, zdolność „Antałek”, umiejętność bitewna „Wytrzymałość (2)”",
      ],
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
    dar_byka: {
      id: "school:gorzelnik:dar_byka",
      name: "Dar Byka",
      description:
        "Na początku walki pozwala zwiększyć maksymalną wartość Życia wybranego sojusznika o 1+1/10 STA Gorzelnika. Nie można użyć na sobie. Działa do końca walki. Kiedy cel „Daru Byka” zostaje zaatakowany, a Mnich znajduje się na polu przyległym do atakującego, może wyprowadzić w niego darmowy atak podstawowy (niemożliwy do zablokowania czy zniweczenia reakcją). Efekt może aktywować się maksymalnie raz na turę. Zdolności obszarowe nie aktywują tego efektu.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    uzdrawiajacy_eliksir: {
      id: "school:gorzelnik:uzdrawiajacy_eliksir",
      name: "Uzdrawiający Eliksir",
      description:
        "Użycie „Antałka” przywraca dodatkowo Mnichowi 1d4 punktów Życia. Dodatkowo zwiększa ono szansę na sukces kolejnego akcji ofensywnej Mnicha o 10 (bonus ten nie kumuluje się).",
      requirements: ["zdolność „Antałek”"],
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    napojenie: {
      id: "school:gorzelnik:napojenie",
      name: "Napojenie",
      description: `Unieruchamiasz przeciwnika i wlewasz w niego alkohol ze swojego antałka. Wybrany wróg musi wykonać test na „Mocną Głowę”. Kolejne użycia na tym samym celu powodują test na „Mocną Głowę” trudnejszy do zdania o 5, ale nie kumulują efektów – natomiast wyrzucenie efektu gorszego dla celu nadpisuje obecny. Jeśli wynik jest korzystniejszy dla celu, nic się nie dzieje. Cel musi być w stanie spożywać napoje, być istotą organiczną, oraz rozmiaru dużego lub mniejszego. Wróg zostaje spowolniony gorzałką.

Typ: dotyk, spowolnienie (2,1)
Czas rzucania: 1 tura
Koszt: 2 Energii, 0,4 litra gorzałki
Szansa: Sztuki Walki + 10`,
      requirements: ["zdolność „Antałek”"],
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

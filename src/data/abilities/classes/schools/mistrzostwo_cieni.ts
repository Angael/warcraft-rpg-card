import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_MISTRZOSTWO_CIENI = {
  id: ABILITY_SCHOOL_ID.mistrzostwo_cieni,
  name: "Mistrzostwo Cieni",
  abilities: {
    cienista_dlon: {
      id: "school:mistrzostwo_cieni:cienista_dlon",
      name: "Cienista dłoń",
      description: `[Wymagania: umiejętność zaawansowana Sztuka Magiczna (2), SPT + INT >= 40]
Możesz użyć magii Cieni, by otworzyć niewielki portal magiczny do wybranej zacienionej lokacji w promieniu do 10 j. Łotr nie musi widzieć tej lokacji, jednak musi być świadomy jej pozycji w przestrzeni. Przykładami takich lokacji są cień pod murem, ale też m.in. wnętrze cudzej torby czy kieszeni. Przez portal wejściowy przełożyć można tylko dłoń, na maksymalną odległość 20 cm. Po przejściu przez portal, przybiera ona formę niewidzialnej energii magicznej – nie może bezpośrednio uszkodzić lub zranić celu za portalem. Podniesione za portalem przedmioty będą dla obserwatora widoczne jako lewitujące i mogą być przesuwane powoli. Portal może pozostać otwarty maksymalnie przez 30 sekund. W tym czasie Łotr nie może się ruszać, ani wykonywać innych czynności, bez wcześniejszego wyciągnięcia ręki z portalu. Zdolności tej można użyć nie częściej niż raz na godzinę.`,
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    zlowieszczy_cios: {
      id: "school:mistrzostwo_cieni:zlowieszczy_cios",
      name: "Złowieszczy cios",
      description: `Wzmacnia kolejny atak podstawowy mocą Cienia. Przebije on część punktów pancerza celu.

Typ: wzmocnienie ataku
Wartość Przebicia: 50% pancerza celu
Czas rzucania: darmowe
Koszt: 2 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    cios_w_plecy: {
      id: "school:mistrzostwo_cieni:cios_w_plecy",
      name: "Cios w plecy",
      description:
        "Pierwszy atak podstawowy po wyjściu z Ukrycia, zadaje dodatkowo 1+1/20 WS obrażeń. Efektu można użyć przez maksymalnie 2 tury od wyjścia z Ukrycia.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    znikniecie: {
      id: "school:mistrzostwo_cieni:znikniecie",
      name: "Zniknięcie",
      description: `Znikasz wśród Cieni. Wchodzisz w Ukrycie magiczne. Musisz znajdować się przynajmniej 2 j. od wroga.

Typ: wzmocnienie
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Szansa: Ukrycie + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wachlarz_ostrzy: {
      id: "school:mistrzostwo_cieni:wachlarz_ostrzy",
      name: "Wachlarz Ostrzy",
      description: `Ciskasz ostrzami zrodzonymi z Cieni w obszar 1x3 j., zadając obrażenia wszystkim obecnym tam celom. Zadanie obrażeń co najmniej dwóm wrogom refunduje koszt Energii tej zdolności.

Typ: pocisk
Obrażenia: 1d8+1/10 PER [Cień]
Zasięg: 3 j.
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    mroczne_serce: {
      id: "school:mistrzostwo_cieni:mroczne_serce",
      name: "Mroczne Serce",
      description:
        "Zwiększa szansę na sukces akcji „Ukrycie” o 5. Kiedy postać rozpoczyna turę w Ukryciu, regeneruje 1 punkt Energii.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    zabojcza_kombinacja: {
      id: "school:mistrzostwo_cieni:zabojcza_kombinacja",
      name: "Zabójcza Kombinacja",
      description:
        "Co trzecia użyta przez Ciebie zdolność z kosztem Energii (w ciągu maksymalnie minuty), ma ten koszt obniżony o 3 punkty.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    szybki_i_ciemny: {
      id: "school:mistrzostwo_cieni:szybki_i_ciemny",
      name: "Szybki i Ciemny",
      description:
        "Zwiększa Szybkość Łotra o 3. Zwiększa zasięg ruchów podczas przebywania w Ukryciu o +1/+1/+2.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    ostrze_nocy: {
      id: "school:mistrzostwo_cieni:ostrze_nocy",
      name: "Ostrze Nocy",
      description: `[Brak kosztu PU; Wymagania: zdolność „Złowieszczy Cios”]
Wzmacnia kolejny atak podstawowy mocą Cienia. Przebije on część punktów pancerza celu i nałoży na cel klątwę, która pochłonie 4+1/10 SPT leczenia, które cel ma przyjąć. Klątwa utrzymuje się do początku kolejnej tury łotra lub do momentu, kiedy pochłonie odpowiednią wartość leczenia. Nie można wzmocnić jednego ataku tą zdolnością oraz „Złowieszczym Ciosem”.

Typ: wzmocnienie ataku
Wartość Przebicia: 50% pancerza celu
Czas rzucania: darmowe
Koszt: 3 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    mistrzostwo_cieni_oczy_ciemnosci: {
      id: "school:mistrzostwo_cieni:mistrzostwo_cieni_oczy_ciemnosci",
      name: "Oczy Ciemności",
      description: `[Brak kosztu PU]
Pozwala na dostosowanie oczu postaci do widzenia w absolutnej ciemności. Przez kolejne 10 minut, możesz widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.

Typ: wzmocnienie
Koszt: 1 Energii, wstrzymuje bazową regenerację Energii
Czas rzucania: 0,5 tury
Szansa: pewne`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    przejscie_przez_cienie: {
      id: "school:mistrzostwo_cieni:przejscie_przez_cienie",
      name: "Przejście przez Cienie",
      description: `Przemieszczasz się wśród Cieni. Możesz przenikać przez istoty na swojej drodze. Otrzymują one prawdziwe obrażenia niemożliwe do uniknięcia. Opuszczenie strefy kontroli wroga nie generuje ataków okazji.

Typ: translokacja, prawdziwe
Obrażenia: 1d6+1/20 PER [Cień]
Zasięg: 3+1/20 SPT
Koszt: 3 Energii
Czas rzucania: 0,5 tury
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    taniec_cieni: {
      id: "school:mistrzostwo_cieni:taniec_cieni",
      name: "Taniec Cieni",
      description: `Otaczasz się cieniami, które rozmywają twój obraz. Zyskujesz 15% szansy na blok nadchodzących obrażeń, a wszystkie twoje akcje ofensywne są o 15 trudniejsze do uniknięcia. Ciosy wzmocnione „Ostrzem Nocy” zadają w tym okresie +1/10 SPT obrażeń. Można użyć raz na godzinę.

Typ: wzmocnienie
Blok: +15%
Czas działania: 3 tury
Koszt: 3 Energii, 1 Punkt Przygotowania
Czas rzucania: darmowe
Szansa: pewne`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    kolekcjoner_kosci: {
      id: "school:mistrzostwo_cieni:kolekcjoner_kosci",
      name: "Kolekcjoner Kości",
      description:
        "Mistrz Cieni kolekcjonuje kości swoich wrogów. Czerpie on siłę z pozostałości duszy ofiary. Otrzymuje on 1/10 najwyższej statystyki zmarłej ofiary. Może czerpać siłę jednocześnie z maksymalnie 5 kości. Do oceny statystyki potrzebny jest Mistycyzm (2). Łotr musiał brać udział w zabójstwie.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    znak_zniwiarza: {
      id: "school:mistrzostwo_cieni:znak_zniwiarza",
      name: "Znak Żniwiarza",
      description: `Oznaczasz cel upiornym piętnem Mrocznej Energii. Obrażenia od kolejnego ataku podstawowego lub strzału podstawowego Łotra są zwiększone do 150% [całość liczy się jako obrażenia od Cienia]. Można użyć z ukrycia. Nie inicjalizuje walki. Znak utrzymuje się na celu przez 2 tury (licząc od kolejnej tury Łotra, do końca ostatniej tury).

Typ: natychmiastowa, klątwa
Energia: 3 Energii
Czas rzucania: 0,5 tury
Zasięg: 5+1/20 PER
Szansa: UM + 5`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_MISTRZOSTWO_CIENI = {
  id: ABILITY_SCHOOL_ID.mistrzostwo_cieni,
  name: "Mistrzostwo Cieni",
  abilities: {
    cienista_dlon: {
      id: "school:mistrzostwo_cieni:cienista_dlon",
      name: "Cienista dłoń",
      description: `Możesz użyć magii Cieni, by otworzyć niewielki portal magiczny do wybranej zacienionej lokacji w promieniu do 10 j. Łotr nie musi widzieć tej lokacji, jednak musi być świadomy jej pozycji w przestrzeni. Przykładami takich lokacji są cień pod murem, ale też m.in. wnętrze cudzej torby czy kieszeni. Przez portal wejściowy przełożyć można tylko dłoń, na maksymalną odległość 20 cm. Po przejściu przez portal, przybiera ona formę niewidzialnej energii magicznej – nie może bezpośrednio uszkodzić lub zranić celu za portalem. Podniesione za portalem przedmioty będą dla obserwatora widoczne jako lewitujące i mogą być przesuwane powoli. Portal może pozostać otwarty maksymalnie przez 30 sekund. W tym czasie Łotr nie może się ruszać, ani wykonywać innych czynności, bez wcześniejszego wyciągnięcia ręki z portalu. Zdolności tej można użyć nie częściej niż raz na godzinę.`,
      requirements: [
        "umiejętność zaawansowana Sztuka Magiczna (2), SPT + INT >= 40",
      ],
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
    gwiazdy_cieni: {
      id: "school:mistrzostwo_cieni:gwiazdy_cieni",
      name: "Gwiazdy Cieni",
      description: `Rzucasz we wroga trzema shurikenami. Możesz się przemieszczać w czasie rzucania o 2+1/10 AGY j. (generuje Ataki Okazji).

Typ: pocisk, grad (3), translokacja
Obrażenia: 1d6+1/20 PER [Cień]
Koszt: 1 Energii
Zasięg: 6+1/20 PER
Czas rzucania: 1 tura
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    znikniecie: {
      id: "school:mistrzostwo_cieni:znikniecie",
      name: "Zniknięcie",
      description: `Znikasz wśród Cieni. Wchodzisz w Ukrycie magiczne. Ukrycie magiczne może trwać maksymalnie 30 minut. Musisz znajdować się przynajmniej 2 j. od wroga.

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
      description: `Ciskasz ostrzami zrodzonymi z Cieni w obszar 1x3 j., z centrum na polu przyległym do łotra, zadając obrażenia wszystkim obecnym tam celom. Zadanie obrażeń co najmniej dwóm wrogom refunduje koszt Energii tej zdolności.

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
      description: `Na koniec każdej tury, w której udało Ci się użyć zdolności aktywnej oraz zadać obrażenia, otrzymujesz ładunek „Zabójczej Kombinacji”, maksymalnie do 4. Możesz użyć 2 ładunki, by zmniejszyć koszt następnej zdolności o 4 Energii. Dodatkowo, przy odblokowaniu Kręgu III, otrzymujesz dostęp do potężnych zdolności zużywających 4 ładunki „Zabójczej Kombinacji”.`,
      requirements: ["Nie można wykupić, jeśli wykupiono „Kombinacja”"],
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    kombinacja: {
      id: "school:mistrzostwo_cieni:kombinacja",
      name: "Kombinacja",
      description: `Co trzecia użyta przez Ciebie zdolność z kosztem Energii (w ciągu maksymalnie minuty), ma ten koszt obniżony o 3 punkty.`,
      requirements: [
        "Nie można wykupić, jeśli wykupiono „Zabójcza Kombinacja”",
      ],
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
      description: `Wzmacnia kolejny atak podstawowy mocą Cienia. Przebije on część punktów pancerza celu i nałoży na cel klątwę, która pochłonie 4+1/10 SPT leczenia, które cel ma przyjąć. Klątwa utrzymuje się do początku kolejnej tury łotra lub do momentu, kiedy pochłonie odpowiednią wartość leczenia. Nie można wzmocnić jednego ataku tą zdolnością oraz „Złowieszczym Ciosem”.

Typ: wzmocnienie ataku
Wartość Przebicia: 50% pancerza celu
Czas rzucania: darmowe
Koszt: 3 Energii
Szansa: UM + 10`,
      requirements: ["zdolność „Złowieszczy Cios”"],
      isPassive: false,
      puCost: 0,
      krag: 3,
    },
    mistrzostwo_cieni_oczy_ciemnosci: {
      id: "school:mistrzostwo_cieni:mistrzostwo_cieni_oczy_ciemnosci",
      name: "Oczy Ciemności",
      description: `Pozwala na dostosowanie oczu postaci do widzenia w absolutnej ciemności. Przez kolejne 10 minut, możesz widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.

Typ: wzmocnienie
Koszt: 1 Energii, wstrzymuje bazową regenerację Energii
Czas rzucania: 0,5 tury
Szansa: pewne`,
      isPassive: false,
      puCost: 0,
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
      description: `Oznaczasz cel upiornym piętnem Mrocznej Energii. Obrażenia od kolejnego ataku podstawowego lub strzału podstawowego Łotra są zwiększone do 150% (całość liczy się jako obrażenia od Cienia). Można użyć z ukrycia. Nie inicjalizuje walki. Znak utrzymuje się na celu przez 2 tury (licząc od kolejnej tury Łotra, do końca ostatniej tury).

Typ: natychmiastowa, klątwa
Energia: 3 Energii
Czas rzucania: 0,5 tury
Zasięg: 5+1/20 PER
Szansa: UM + 5`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    cieniste_rozprucie: {
      id: "school:mistrzostwo_cieni:cieniste_rozprucie",
      name: "Cieniste Rozprucie",
      description: `Wykonujesz potężne cięcie, przepełnione energią cieni. Wyzwolona energia po skutecznym ataku daje ci Osłonę, jeśli przeciwnik straci przytomność, albo zadaje Ci obrażenia prawdziwe, jeśli tak się nie stanie.

Typ: uderzenie, osłona, prawdziwe
Obrażenia (uderzenie): 2d10+1/10 SPT
Osłona/obrażenia prawdziwe: 1d8 +1/20 SPT
Czas rzucania: darmowe
Koszt: 4 Energii, 4 ładunki Zabójczej Kombinacji
Szansa: WS+MBB+5`,
      requirements: ["zdolność „Zabójcza Kombinacja”"],
      isPassive: false,
      puCost: 0,
      krag: 3,
    },
    kradziez_cienia: {
      id: "school:mistrzostwo_cieni:kradziez_cienia",
      name: "Kradzież Cienia",
      description: `Znikasz z obecnego miejsca i chowasz się w cieniu swojego przeciwnika, odsłaniając jego słabe punkty, powodując zmniejszenie jego pancerza o 50%, szanse na trafienie go zwiększają się o 10, a szansa na trafienie krytyczne wobec niego zwiększona jest o 5 do początku twojej następnej tury. Można użyć tylko z ukrycia. W czasie trwania efektu nie możesz wykonywać akcji, ale nie możesz być również celem akcji ofensywnych (dalej możesz otrzymać obrażenia obszarowe) i nieprzerwanie znajdujesz się w Ukryciu. Na początku twojej następnej tury, wyskakujesz z cienia pojawiając się na wybranym polu obok celu, wyprowadzając pewny atak podstawowy, który zada pewne obrażenia krytyczne.

Typ: translokacja, uderzenie, klątwa (1)
Czas rzucania: 1 tura
Obrażenia: obrażenia ataku podstawowego (150%)
Koszt: 2 Energii, 4 ładunki Zabójczej Kombinacji
Zasięg: 8+1/20 PER
Szansa: UM`,
      requirements: ["zdolność „Zabójcza Kombinacja”"],
      isPassive: false,
      puCost: 0,
      krag: 3,
    },
    smierc_z_wysoka: {
      id: "school:mistrzostwo_cieni:smierc_z_wysoka",
      name: "Śmierć z wysoka",
      description: `Wykonujesz zwinny manewr zadając natychmiastowe obrażenia w rozbłysku, następnie wyskakujesz i rzucasz się na cel w zasięgu, wykonując w niego atak podstawowy, z szansą na trafienie krytyczne zwiększoną o 10. Każdy cel trafiony przez rozbłysk liczy się jako 1 atak na poczet zdolności pasywnych "Skrytobójca" i "Szybki Atak". Wyskok nie generuje Ataków Okazji.

Typ: uderzenie, translokacja, rozbłysk, natychmiastowe
Obrażenia (rozbłysk): 1d6+1/20 AGY
Obrażenia (doskok): obrażenia broni
Czas rzucania: 0,5 tury
Koszt: 4 ładunki Zabójczej Kombinacji, 2 Kondycji
Zasięg: 2+1/10 AGY
Szansa: WS+MBB+10 (rozbłysk), szansa na atak podstawowy (doskok)`,
      requirements: ["zdolność „Zabójcza Kombinacja”"],
      isPassive: false,
      puCost: 0,
      krag: 3,
    },
    zabojczy_wir: {
      id: "school:mistrzostwo_cieni:zabojczy_wir",
      name: "Zabójczy Wir",
      description: `Wykonujesz obrót, wykonując wściekłe, szybkie ataki wszystkimi brońmi jakie trzymasz w rękach. Każdą bronią jaką trzymasz, możesz wykonać 4+1/10 PER ataków lub strzałów podstawowych w cele w zasięgu danej broni. Każda broń nie może wyprowadzić więcej niż 1 atak/strzał w 1 cel.

Typ: uderzenie, strzał
Obrażenia: równe obrażeniom używanych broni
Czas rzucania: 1 tura
Koszt: 4 ładunki Zabójczej Kombinacji
Zasięg: rozbłysk (broń do walki wręcz), zasięg broni (broń do walki zasięgowej)
Szansa: pewne`,
      requirements: ["zdolność „Zabójcza Kombinacja”"],
      isPassive: false,
      puCost: 0,
      krag: 3,
    },
    wachlarz_zatrutych_ostrzy: {
      id: "school:mistrzostwo_cieni:wachlarz_zatrutych_ostrzy",
      name: "Wachlarz Zatrutych Ostrzy",
      description: `Użycie „Wachlarza Ostrzy” obejmuje cele wybranym efektem z „Trucizn na bronie”.`,
      requirements: [
        "zdolności „Wachlarz Ostrzy”, „Trucizny na bronie”, SPT>=35",
      ],
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

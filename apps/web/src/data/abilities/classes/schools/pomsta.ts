import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_POMSTA = {
  id: ABILITY_SCHOOL_ID.pomsta,
  name: "Pomsta",
  abilities: {
    cios_krzyzowca: {
      id: "school:pomsta:cios_krzyzowca",
      name: "Cios Krzyżowca",
      description: `Twój kolejny atak podstawowy zadaje dodatkowe obrażenia od Mocy Świętej.

Typ: wzmocnienie ataku
Obrażenia: 1d4+1/20 SPT [Moc Święta]
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Szansa: UM+15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    egzorcysta: {
      id: "school:pomsta:egzorcysta",
      name: "Egzorcysta",
      description:
        "Możesz używać „Świętego Światła”, „Obdarowania Wiarą” oraz „Oczyszczenia”, by ranić przeciwników Światłości. Zadane obrażenia są równe wartości leczenia zdolności +2. Są to obrażenia przebijające. Można użyć w ten sposób przeciwko: Nieumarłym, Demonom, Istotom Pustki.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zapal: {
      id: "school:pomsta:zapal",
      name: "Zapał",
      description: "Trafienia krytyczne przywracają 1 punkt Energii.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    niebianski_cel: {
      id: "school:pomsta:niebianski_cel",
      name: "Niebiański Cel",
      description:
        "Kiedy zdasz test na Odwagę, twój następny atak podstawowy zadaje dodatkowo 1d8 prawdziwych obrażeń.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    swiete_porazenie: {
      id: "school:pomsta:swiete_porazenie",
      name: "Święte Porażenie",
      description: `Strzelasz we wroga pociskiem Świętej Mocy.

Typ: pocisk
Obrażenia: 1d8+1/20 SPT [Moc Święta]
Czas rzucania: 0,5 tury
Zasięg: 4+1/10 PER
Koszt: 3 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    przykladna_nagana: {
      id: "school:pomsta:przykladna_nagana",
      name: "Przykładna Nagana",
      description: `Przepełnia twój cios słusznym gniewem. Jeśli powali/zabije on swój cel, wszyscy pozostali wrogowie w zasięgu 6 j. od celu będą musieli zdać test na Odwagę-10.

Typ: wzmocnienie ataku, strach (10)
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    swiete_uderzenie: {
      id: "school:pomsta:swiete_uderzenie",
      name: "Święte Uderzenie",
      description: `Wyprowadzasz we wroga silne uderzenie, które wzmocnione jest świętym uniesieniem. Wymaga broni dwuręcznej. Jeśli zostanie zablokowane lub zniweczone reakcją, zada połowę obrażeń celowi.

Typ: uderzenie
Obrażenia: 1d12+1/10 CHA [fizyczne]
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Szansa: WS + MBB + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    mlot_osadu: {
      id: "school:pomsta:mlot_osadu",
      name: "Młot Osądu",
      description: `Rzucasz we wroga młotem z mocy Światłości. Jeśli otrzyma obrażenia, przywracasz sobie 2 punkty Energii. Można użyć raz na 4 tury.

Typ: pocisk
Obrażenia: 1d6+1/20 (SPT + STR) [Moc Święta]
Czas rzucania: 1 tura
Zasięg: 6+1/20 SPT
Koszt: brak
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    piesc_sprawiedliwosci: {
      id: "school:pomsta:piesc_sprawiedliwosci",
      name: "Pięść Sprawiedliwości",
      description: `Uderzasz we wroga mocą Sprawiedliwości. Może zostać ogłuszony na 1 turę. Można użyć raz na 5 tur.

Typ: pocisk, ogłuszenie (20)
Czas rzucania: 0,5 tury
Zasięg: 4 +1/20 PER
Koszt: 6 Energii
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    psalm_zemsty: {
      id: "school:pomsta:psalm_zemsty",
      name: "Psalm Zemsty",
      description: `Kiedy otrzymujesz obrażenia z rąk wroga, możesz dać się ponieść emocjom i odzyskać trochę Energii.

Typ: wzmocnienie, reaktywne
Wartość Energii: 1d4+2
Czas rzucania: darmowe
Koszt: 1 Punkt Przygotowania
Szansa: 91%`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wierzchowiec_krzyzowca: {
      id: "school:pomsta:wierzchowiec_krzyzowca",
      name: "Wierzchowiec Krzyżowca",
      description: `Przywołujesz Niebiańskiego Wierzchowca, którego możesz dosiadać. Możesz sam odwołać Wierzchowca - jest to pewna akcja darmowa. Przywołując Wierzchowca można wybrać, aby natychmiast dosiąść Wierzchowca bez wykonywania testu na jeździectwo. Kiedy wierzchowiec zostanie zniszczony, nie można go przywołać do kolejnego wschodu Słońca. Wierzchowiec znika, gdy Paladyn straci przytomność, zaśnie lub zginie.

Typ: przywołanie
Czas rzucania: 0,5 tury
Koszt: 4 Energii + 1 Energii w początku kolejnych tur podtrzymania
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    moc_pomsty: {
      id: "school:pomsta:moc_pomsty",
      name: "Moc Pomsty",
      description:
        "Zyskujesz dodatkowy zasób: „Moc Pomsty”, który pozwala ci używać potężnych zdolności niniejszego Kręgu III. Za każdym razem kiedy twój Cios Krzyżowca trafi w cel (nie zostanie sparowany czy zablokowany), zyskujesz 1% szansy na trafienie krytyczne do końca walki (maksymalnie 4%) oraz 1 jednostkę „Mocy Pomsty”. Trafienie krytyczne ataku podstawowego wzmocnionego Ciosem Krzyżowca generuje dodatkowo 2 jednostki „Mocy Pomsty”. Jednostki „Mocy Pomsty” nie resetują się po walce.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    ostrze_sprawiedliwosci: {
      id: "school:pomsta:ostrze_sprawiedliwosci",
      name: "Ostrze Sprawiedliwości",
      description: `Wystrzeliwujesz w wybranego wroga miecz stworzony z czystego światła.

Typ: pocisk
Obrażenia: d10+1/15 SPT [Moc Święta]
Czas rzucania: 0,5 tury
Zasięg: 4+1/10 PER
Koszt: 3 Mocy Pomsty
Szansa: UM + 10`,
      requirements: ["zdolność „Moc Pomsty”"],
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    oko_za_oko: {
      id: "school:pomsta:oko_za_oko",
      name: "Oko za oko",
      description: `Zadajesz wybranemu wrogowi obrażenia przebijające równe ilości punktów Życia zadanego Ci przez wrogów w ostatniej turze. Można użyć maksymalnie raz na 4 tury. Obrażenia te nie mogą być większe, niż wartość twojego Ducha (SPT).

Typ: pocisk, przebijające
Czas rzucania: 1 tura
Koszt: 4 Energii
Zasięg: 3+1/20 PER
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    nawalnica_swiatla: {
      id: "school:pomsta:nawalnica_swiatla",
      name: "Nawałnica Światła",
      description: `Burza Światła, która zadaje obrażenia i ogłusza wszystkich wrogów wokół Paladyna.

Typ: natychmiastowe, rozbłysk, ogłuszenie (20)
Obrażenia: 1d12+2+1/10 SPT [Moc Święta]
Czas rzucania: 1 tura
Koszt: 6 Mocy Pomsty
Szansa: UM`,
      requirements: ["zdolność „Moc Pomsty”"],
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    prawdziwy_krzyzowiec: {
      id: "school:pomsta:prawdziwy_krzyzowiec",
      name: "Prawdziwy Krzyżowiec",
      description:
        "Zdolność „Cios Krzyżowca” staje się pewną akcją darmową. Jeśli atak wzmocniony „Ciosem Krzyżowca” chybi lub zostanie sparowany/uniknięty/zablokowany, cios nie zużywa się, a przechodzi na kolejny atak. „Cios Krzyżowca” może utrzymać się tak maksymalnie przez 1 minutę.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    orez_swiatlosci: {
      id: "school:pomsta:orez_swiatlosci",
      name: "Oręż Światłości",
      description:
        "Przyzywasz uświęconą broń, która służy Ci za osłonę. Jeśli do początku kolejnej tury osłona ta nie zostanie zniszczona, przemienia się ona w rząd broni, która zostaje wystrzelona w tej turze. Powstają 4 bronie, które liczą się jako pociski. Pociski wystrzeliwane są w tym samym czasie, jednak cele dla każdego z nich mogą być wybierane niezależnie. Zdolności można użyć raz na godzinę.\n\nEtap 1: Osłona Broni\nTyp: wzmocnienie\nOsłona: (1/10 SPT)d4 + 8\nCzas rzucania: 0,5 tury\nKoszt: 3 Mocy Pomsty, 6 Energii, 2 Kondycji\nSzansa: pewne\n\nEtap 2: Ostrzał\nTyp: pocisk\nObrażenia: d8+1/20 SPT (za 1 pocisk) [Moc Święta]\nCzas rzucania: 0,5 tury\nZasięg: 4+1/10 PER\nKoszt: brak\nSzansa: UM (4 rzuty - każdy osobny na trafienie dla poszczególnych pocisków)",
      requirements: ["zdolność „Moc Pomsty”"],
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    uswiecony_gniew: {
      id: "school:pomsta:uswiecony_gniew",
      name: "Uświęcony Gniew",
      description:
        "Kiedy jeden z twoich sprzymierzeńców traci przytomność, zyskujesz natychmiastowo (od razu po turze istoty, która pozbawiła go przytomności) dodatkową turę. Może się aktywować raz na godzinę za pojedynczego sojusznika.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    pomsta_kontratak: {
      id: "school:pomsta:pomsta_kontratak",
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

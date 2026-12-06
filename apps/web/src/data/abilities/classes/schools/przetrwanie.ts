import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_PRZETRWANIE = {
  id: ABILITY_SCHOOL_ID.przetrwanie,
  name: "Przetrwanie",
  abilities: {
    cios_mangusty: {
      id: "school:przetrwanie:cios_mangusty",
      name: "Cios Mangusty",
      description: `Wzmacniasz swój kolejny atak podstawowy. Zada on dodatkowe obrażenia, a jego trafienie krytyczne przywraca 1d4+1 punktów Energii.

Typ: wzmocnienie ataku
Obrażenia: + 1/10 AGY [fizyczne]
Czas rzucania: darmowe
Koszt: 3 Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    wyczucie_zagrozenia: {
      id: "school:przetrwanie:wyczucie_zagrozenia",
      name: "Wyczucie Zagrożenia",
      description: "Zwiększa szansę na test na Spostrzegawczość o 10.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    aspekt_malpy: {
      id: "school:przetrwanie:aspekt_malpy",
      name: "Aspekt Małpy",
      description: `Zapewnia jedną (1) dodatkową akcję reakcji na turę.

Typ: stan
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    ognista_pulapka: {
      id: "school:przetrwanie:ognista_pulapka",
      name: "Ognista pułapka",
      description: `Umieszczasz na polu pułapkę, która wybucha i zadaje obrażenia gdy znajduje się nad nią cel. Każda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 2 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.

Typ: pułapka, natychmiastowe
Obrażenia: 1d10+4 [Ogień]
Czas rzucania: 0,5 tury
Czas wykonania: 15 minut
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    plastyczne_podejscie: {
      id: "school:przetrwanie:plastyczne_podejscie",
      name: "Wyposażenie Partyzanckie",
      description:
        "Użycie rzutu, strzału podstawowego bronią miotaną lub zmiany broni zapewnia +3% szansy na trafienie krytyczne do początku kolejnej tury.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    odzyskanie_sil: {
      id: "school:przetrwanie:odzyskanie_sil",
      name: "Odzyskanie Sił",
      description: `Postać poświęca czas i skupienie na wyleczenie swoich ran. Można użyć raz na 4 tury.

Typ: wzmocnienie
Wartość leczenia: 1d6+1/20 STA
Czas rzucania: 1 tura
Koszt: 3 Energii
Szansa: umiejętność „Sztuka przetrwania”`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    aspekt_zolwia: {
      id: "school:przetrwanie:aspekt_zolwia",
      name: "Aspekt Żółwia",
      description: `Zapewnia trzy (3) dodatkowe akcje reakcji na turę, jak również zwiększa wartość Pancerza postaci o +1. Podnosi szansę na sukces „Wytrzymałości” i „Koncentracji” o 10. W czasie działania aspektu postać nie może atakować ani używać zdolności (poza tymi typu „stan”) czy umiejętności.

Typ: stan
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pulapki_miotane: {
      id: "school:przetrwanie:pulapki_miotane",
      name: "Pułapki Miotane",
      description:
        "Możesz wykonywać rzuty stworzonymi przez siebie pułapkami. Zasięg rzutu to 5+1/20 STR. Rzut pułapką liczy się jako typu „Pocisk”. Szansa na rzut równa jest BS + MBB. W przypadku chybienia celu pułapka spada na losowe pole przyległe do niego (rzut 1d8 – od „godziny 12”, zgodnie z ruchem wskazówek zegara, co 45°) – tak umieszona pułapka jest automatycznie uznana za wykrytą przez każdego kto był świadkiem rzutu, natomiast wobec istot, które nie były jego świadkiem, szansa na sukces „Spostrzegawczości” w celu jej wykrycia jest zwiększona o +15.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zaprzestanie_walki: {
      id: "school:przetrwanie:zaprzestanie_walki",
      name: "Zaprzestanie walki",
      description: `Odskakujesz do tyłu od wroga, nie generując Ataków Okazji. Porażka w tym teście przemieszcza postać, jednak wrogowie mogą wykonywać Ataki Okazji.

Typ: translokacja
Czas rzucania: 0,5 tury
Zasięg: 4+1/20 AGY
Koszt: 1 Energii
Szansa: Unik + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    pokrojenie: {
      id: "school:przetrwanie:pokrojenie",
      name: "Pokrojenie",
      description: `Pasywna: Wyprowadzony atak podstawowy (niezależnie od zniweczenia reakcją) daje ładunek „Pokrojenia”. Możesz posiadać maksymalnie 8 ładunków „Pokrojenia”. Ładunki resetują się po minucie poza walką.
Aktywna: Możesz zużyć 4 ładunki „Pokrojenia”, by twój kolejny atak podstawowy zadał również obrażenia wrogom, którzy graniczą zarówno z tobą, jak i celem ataku. Dodatkowi przeciwnicy nie mogą próbować go zniweczyć reakcją.

Typ: wzmocnienie ataku
Czas rzucania: darmowe
Koszt: darmowe
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    zamrazajaca_pulapka: {
      id: "school:przetrwanie:zamrazajaca_pulapka",
      name: "Zamrażająca pułapka",
      description: `Umieszczasz na polu pułapkę, która aktywuje się, zadaje obrażenia i wywołuje spętanie celu na 1 turę, gdy ten znajduje się nad nią. Każda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 2 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.

Typ: pułapka, natychmiastowe, spętanie, prawdziwe
Obrażenia: 1d4+2 [Lód]
Czas rzucania: 0,5 tury
Czas wykonania: 15 minut
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    elastyczna_taktyka: {
      id: "school:przetrwanie:elastyczna_taktyka",
      name: "Elastyczna Taktyka",
      description: `Łowca może w pewnych warunkach skrócić czas rzucania zdolności typu „Stan” z ksiąg i drzewka talentów Łowcy do 0,5 tury (zamiast 1 tury). Aby było to możliwe, postać musi spełniać warunek zależny od Aspektu:
- Aspekt Sokoła – w odległości 10-1/10 PER j. nie znajduje się żadna wroga istota;
- Aspekt Małpy – 2 lub więcej wrogów znajduje się w zwarciu z postacią;
- Aspekt Żółwia – obecne Życie postaci mniejsze lub równe 50% Maksymalnego Życia;
- Aspekt Geparda – postać lub Zwierzęcy Towarzysz znajdują się pod wpływem spowolnienia lub spętania;
- Aspekt Żelaznego Jastrzębia – suma Strzelectwa (BS) i Percepcji (PER) postaci większe lub równe 90.`,
      requirements: [
        "posiadanie co najmniej 3 zdolności lub talentów typu „Stan”",
      ],
      isPassive: true,
      puCost: 0,
      krag: 2,
    },
    pulapki_bezpieczenstwa: {
      id: "school:przetrwanie:pulapki_bezpieczenstwa",
      name: "Pułapki bezpieczeństwa",
      description:
        "Możesz wykonać sieć zabezpieczeń wokół obecnej pozycji. Wymaga to użycia co najmniej 6 pułapek. Istota która będzie chciała wkroczyć na tą pozycję będzie musiała zdać przeciwstawny test: swoja „Spostrzegawczość” przeciwko „Sztuce Przetrwania” Łowcy. Jeśli nie zda, wpada w jedną z pułapek i informuje Łowcę o swoim położeniu. Każda dodatkowa rozstawiona pułapka zwiększa szansę Łowcy przy przeciwstawnym teście o 10. Niewykorzystane pułapki Łowca może zebrać przed opuszczeniem lokacji. Lokacja powinna być naturalnie predysponowana do zabezpieczenia: jaskinia, kanion, wąwóz, strome wzgórze, budynek itp.",
      requirements: [
        "umiejętność podstawowa „Sztuka Przetrwania (4)”, PER >= 30",
      ],
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
    cios_drapieznika: {
      id: "school:przetrwanie:cios_drapieznika",
      name: "Cios Drapieżnika",
      description: `Zwiększa obrażenia kolejnego ataku podstawowego do 150%. Można użyć raz na 4 tury jako darmowej akcji. Bonus może się mnożyć z bonusem zapewnianym przez trafienie krytyczne i inne modyfikatory. Efekt nie działa na atak wykonany w ramach akcji „Szarża”.

Typ: wzmocnienie ataku
Czas rzucania: darmowe
Koszt: 3 Energii
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    uderzenie_raptora: {
      id: "school:przetrwanie:uderzenie_raptora",
      name: "Uderzenie Raptora",
      description: `Silne uderzenie, które jest niemożliwe do zablokowania lub zniweczenia reakcją. Można użyć raz na turę. Trafienie (rzut na obrażenia) celu atakiem wzmocnionym „Ciosem Mangusty” zmniejsza koszt użycia tej zdolności o 1 Energii.

Typ: uderzenie
Obrażenia: obrażenia broni z odpowiednim modyfikatorem
Czas rzucania: darmowe
Koszt: 5 Energii
Szansa: WS + MBB + 10`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    jadowita_pulapka: {
      id: "school:przetrwanie:jadowita_pulapka",
      name: "Jadowita Pułapka",
      description: `Umieszczasz na polu pułapkę, która wybucha i zatruwa cel, gdy ten znajduje się nad nią. Cel otrzymuje obrażenia prawdziwe w momencie aktywacji, jak również na początku swoich kolejnych 3 tur. Każda pułapka waży 0,5 j. i wymaga wcześniejszego wykonania przy pomocy 4 sztuk Żółtego Prochu. Położenie pułapki na polu (do 1,5 j.) liczy się jako akcja „Inne”.

Typ: pułapka, natychmiastowe, obrażenia w czasie (3), prawdziwe
Obrażenia (pierwotne): 1d6+1/5 poziomu [Trucizna]
Obrażenia (w czasie): 1d4+1/5 poziomu [Trucizna]
Czas rzucania: 0,5 tury
Czas wykonania: 30 minut
Szansa: pewne`,
      requirements: ["zdolność „Ognista Pułapka”"],
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    furia_mangusty: {
      id: "school:przetrwanie:furia_mangusty",
      name: "Furia Mangusty",
      description:
        "Zadanie obrażeń wrogowi przy pomocy ataku wzmocnionego „Ciosu Mangusty” zwiększa bonus do obrażeń zapewnianych przez kolejne „Ciosy Mangusty” o 3. Kumuluje się maksymalnie 3 razy, a następnie po zadaniu obrażeń Ciosem, bonus się resetuje. Ładunki znikają w ciągu 1 minuty bez walki.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    przetrwanie_kontratak: {
      id: "school:przetrwanie:przetrwanie_kontratak",
      name: "Kontratak",
      description:
        "Po sukcesie umiejętności „Parada” możesz natychmiast wyprowadzić darmowy atak podstawowy w istotę, której akcję parujesz (za koszt 1 Kondycji). Szansa na trafienie tego ataku jest zmniejszona o 15. Atak nie może być zniweczony przy użyciu bloku ani innych reakcji, oraz nie może zadać on obrażeń krytycznych.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    mistrz_pulapek_miotanych: {
      id: "school:przetrwanie:mistrz_pulapek_miotanych",
      name: "Mistrz Pułapek Miotanych",
      description: `Zwiększa szansę na sukces rzutu pułapką o +10. Jeśli rzut wykonano przynajmniej z 3 stopniami sukcesu, obrażenia pułapki przy trafieniu celu rosną o +1d4 (wzrost obrażeń nie dotyczy obrażeń w czasie).
Awanse (3): zwiększa zasięg rzutu pułapką o +2 j.
Awanse (6): zwiększa szansę na sukces rzutu pułapką o dodatkowe +5. Rzuty wykonane z przynajmniej 5 stopniami sukcesu zadają dodatkowo +1d4 obrażeń (wzrost obrażeń nie dotyczy obrażeń w czasie).`,
      requirements: ["zdolność „Pułapki Miotane”"],
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    sztuka_praktycznych_pulapek: {
      id: "school:przetrwanie:sztuka_praktycznych_pulapek",
      name: "Sztuka Praktycznych Pułapek",
      description:
        "Zapewnia postaci dodatkowe bonusy do pułapek za posiadane poziomy „Sztuki Przetrwania”. Jeśli postać posiada „Sztukę Przetrwania (3)”, obrażenia jej pułapek rosną o +2 (+1 jeśli obrażenia w czasie). Jeśli postać posiada „Sztukę Przetrwania (4)”, jej pułapki mają 50% szansy na aktywację i dosięgnięcie swoim efektem wroga, którzy znajdzie się w zasięgu 1,5 j. od pułapki. Nie dotyczy pułapek rzucanych. Jeśli postać posiada „Sztukę Przetrwania (5)”, powyższy efekt staje się pewny.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_KRWI = {
  id: ABILITY_SCHOOL_ID.ksiega_krwi,
  name: "Księga Krwi",
  abilities: {
    pocisk_krwi: {
      id: "school:ksiega_krwi:pocisk_krwi",
      name: "Pocisk Krwi",
      description: `Wystrzeliwujesz we wroga pocisk ze swojej krwi pod wielką prędkością. Zadaje 150% obrażeń celom w odległości do 3 jednostek.

Typ: pocisk
Obrażenia: 1d10+1/15 SPT [Krew]
Czas rzucania: 0,5 tury
Koszt: 2 Energii + 3 Życia
Zasięg: 8+1/20 CHA
Szansa: UM + 15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    nova_krwi: {
      id: "school:ksiega_krwi:nova_krwi",
      name: "Nova Krwi",
      description: `Uwalniasz rozbłysk swojej krwi, który zadaje obrażenia wszystkim celom wokół Ciebie.

Typ: natychmiastowe, rozbłysk
Obrażenia: 1d10+1/15 SPT [Krew]
Czas rzucania: 0,5 tury
Koszt: 2 Energii + 5 Życia
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    slowo_krwi_karmazynowa_oslona: {
      id: "school:ksiega_krwi:slowo_krwi_karmazynowa_oslona",
      name: "Słowo Krwi: Karmazynowa Osłona",
      description: `Wyrywasz część krwi z ciała wybranej istoty. Zadajesz jej obrażenia prawdziwe, lecz jeśli w ich wyniku nie straci przytomności, zyska ona osłonę utrzymującą się przez 2 kolejne tury tej istoty. Nie można użyć na Konstruktach czy istotach przywołanych. W przypadku wielokrotnego użycia, osłona nie kumuluje się.

Typ: natychmiastowe
Obrażenia: 1d4+1/20 SPT [Krew]
Wartość (osłony): trzykrotność zadanych obrażeń
Zasięg: 8+1/20 CHA
Koszt: 1 Energii
Czas rzucania: 0,5 tury
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    sciezka_krwawych_bostw: {
      id: "school:ksiega_krwi:sciezka_krwawych_bostw",
      name: "Ścieżka Krwawych Bóstw",
      description:
        "Daje dostęp do Drzewka talentów Krwawego Kultysty. Gracz sam wybiera, z którego z Drzewek (Kapłana czy Krwawego Kultysty) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    slowo_krwi_rowna_wymiana: {
      id: "school:ksiega_krwi:slowo_krwi_rowna_wymiana",
      name: "Słowo Krwi: Równa wymiana",
      description: `Możesz przelać celowi w zasięgu wybraną wartość punktów Życia w przedziale od 1 do 8+1/20 SPT. Możesz również pobrać od chętnego celu punkty Życia i przelać je sobie.

Typ: natychmiastowe
Zasięg: 8+1/20 CHA
Koszt: 1 Energii
Czas rzucania: 0,5 tury
Szansa: UM + 20`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    krwawe_zwierciadlo: {
      id: "school:ksiega_krwi:krwawe_zwierciadlo",
      name: "Krwawe Zwierciadło",
      description: `Kapłan może wytworzyć na dowolnej powierzchni odbijającej światło Krwawe Zwierciadło. By to uczynić musisz pozostawić na wybranej powierzchni (z intencją) kroplę swojej krwi i w myślach wypowiedzieć modlitwę. W momencie wytworzenia, Zwierciadło jest nieaktywne. Jeśli posiadasz dwa zwierciadła, możesz je aktywować. Kiedy zwierciadła są aktywne, łączy je portal. Można obserwować otoczenie za bliźniaczym zwierciadłem (wydaje się jakby widok był delikatnie zamglony), jak również przejść w całości lub częścią ciała (np. wystawić rękę). Średnica Zwierciadła musi pozwalać na wykonanie określonego ruchu przez jego obręb. Niemożliwym jest wysłanie przez zwierciadło zdolności natychmiastowych lub pocisk, lecz uderzenia czy strzały mogą przeniknąć przez powierzchnię Zwierciadła. Nie można mieć wytworzonych więcej niż 2 Zwierciadeł na raz. Aktywowane zwierciadło utrzymuje się przez minutę, lecz można je zamknąć wcześniej darmową akcją. Raz aktywowane zwierciadła zużywają się i trzeba je wytworzyć na nowo. Wytworzenie zwierciadła

Typ: natychmiastowe
Koszt: 1 Życia
Czas rzucania: 1 tura
Zasięg: zwarcie z powierzchnią, która ma stać się zwierciadłem
Szansa: UM (akcja „Skupienie” zwiększa szansę na sukces tej akcji o 30 (zamiast o 10))
Inne: Zwierciadło można aktywować maksymalnie przez następne 24 godziny.`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    slowo_krwi_karmazynowa_zaraza: {
      id: "school:ksiega_krwi:slowo_krwi_karmazynowa_zaraza",
      name: "Słowo Krwi: Karmazynowa Zaraza",
      description: `Wypuszczasz na obszar zatrutą krew. Wszystkie istoty na obszarze zostają zatrute i będą otrzymywać obrażenia w czasie na początku swoich tur.

Typ: natychmiastowe, obszarowe (5), obrażenia w czasie (3), prawdziwe
Obrażenia: 1d4+1/20 SPT [Krew]
Czas rzucania: 1 tura
Koszt: 4 Energii, 5 Życia
Zasięg: 8+1/20 CHA
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    choroba_hemolityczna: {
      id: "school:ksiega_krwi:choroba_hemolityczna",
      name: "Choroba Hemolityczna",
      description: `Zsyłasz na istotę żywą (nie: Konstrukt, Nieumarły, Demon, Istota Pustki) straszliwą chorobę. Na początku każdego dnia, Maksymalne Życie celu będzie się zmniejszało o 3. Kiedy ktoś chce oczyścić cel ze zdolności, musi wykonać przeciwstawny rzut na UM. Istota z większą liczbą stopni sukcesu wygrywa, a w przypadku wygranej Kapłana Krwi, wszystkie kolejne próby oczyszczenia choroby do końca dnia będą skutkowały otwarciem dodatkowych ran i zadaniem przeklętej istocie 2 punktów obrażeń prawdziwych. Rzucanie tej zdolności na cel wymaga wpatrywania się w niego przez przynajmniej minutę. Nie wymaga się żadnych gestów albo słów.

Typ: natychmiastowe, klątwa
Zasięg rzucenia zdolności: 8+1/20 CHA
Czas rzucania: 10 tur (1 minuta)
Koszt: 10 Energii
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    krwawa_schizma: {
      id: "school:ksiega_krwi:krwawa_schizma",
      name: "Krwawa Schizma",
      description:
        "Możesz używać w ciągu tury wielokrotnie akcji typu zdolność.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    desperacka_regeneracja: {
      id: "school:ksiega_krwi:desperacka_regeneracja",
      name: "Desperacka Regeneracja",
      description:
        "Jeśli kończysz turę z Życiem poniżej połowy Maksymalnej wartości, regenerujesz 1 punkt Życia.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    krwawy_strumien: {
      id: "school:ksiega_krwi:krwawy_strumien",
      name: "Krwawy Strumień",
      description: `Posyłasz strumień swojej skoncentrowanej Krwi, która zadaje obrażenia przebijając wrogów w linii.

Typ: pocisk, przeszycie (5)
Obrażenia: 1d8+1/15 SPT [Krew]
Czas rzucania: 1 tura
Koszt: 2 Energii, 5 Życia
Zasięg: 8+1/20 CHA
Szansa: UM + 5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    orez_rytualny_pralata: {
      id: "school:ksiega_krwi:orez_rytualny_pralata",
      name: "Oręż Rytualny Prałata",
      description:
        "Jeśli nosisz pełen ekwipunek pancerza lekkiego, twoje ataki podstawowe zadają obrażenia z modyfikatora z Ducha (SPT zamiast STR czy PER). Dodatkowo w zależności od rodzaju broni, zyskujesz określone bonusy: o Sztylet – trafione ataki podstawowe nakładają na swój cel klątwę, która zadaje celowi na początku jego tury 2 punkty prawdziwych obrażeń (efekt nie kumuluje się). o Maczuga – jeśli trafisz atakiem z 4 stopniami sukcesu, atak zada obrażenia magiczne przebijające. o Miecz – sukces akcji „Parada” regeneruje Ci 1 punkt Życia. o Topór – możesz zużyć 2 punkty Życia (w kiedy cel został trafiony i nie zniweczył ataku reakcją czy blokiem), by zwiększyć obrażenia ataku o 1d6.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    krwawe_duchy: {
      id: "school:ksiega_krwi:krwawe_duchy",
      name: "Krwawe Duchy",
      description: `Wytwarzasz 3 Upiorne Maski. Możesz użyć 0,5 tury ze swojej tury, by wydać polecenie wszystkim kontrolowanym Maskom (Maski wymagają stymulacji poleceniem co turę, inaczej pozostają nieaktywne). Zdolności można użyć raz na 5 tur. Przywołane Maski utrzymują się przez 3 tury. Maski nie mogą oddalić się od Ciebie na więcej niż 8+1/20 CHA jednostek.

Typ: przywołanie
Zasięg: 2 j.
Czas rzucania: 1 tura
Koszt: 6 Energii, 6 Życia
Szansa: UM`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    infekcja: {
      id: "school:ksiega_krwi:infekcja",
      name: "Infekcja",
      description: `Wybierasz cel. Na początku swojej tury będzie on otrzymywał 1 punkt prawdziwych obrażeń. Efekt utrzymuje się przez 10 tur. Kiedy istota zakażona otrzyma obrażenia inną zdolnością z Księgi Krwi, przeniesie ten efekt na wszystkie istoty na obszarze rozbłysku wokół siebie. Istoty te zostają zainfekowane na 10 tur. Rzucający Kapłan jest odporny na zainfekowanie tą zdolnością.

Typ: klątwa, natychmiastowe, obrażenia w czasie (10), prawdziwe
Obrażenia: 1 [Śmierć]
Zasięg: 8+1/20 CHA
Koszt: 7 Energii
Czas rzucania: 1 tura
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    krwawa_forma: {
      id: "school:ksiega_krwi:krwawa_forma",
      name: "Krwawa Forma",
      description:
        "Kiedy otrzymujesz obrażenia, możesz przemienić się w kałużę krwi. Obrażenia, które aktywowały zdolność są zmniejszone o 50% (po redukcji przez pancerz). Po aktywacji, jesteś w formie płynnej, w której możesz pozostać przez maksymalnie 2 kolejne tury (wyjście automatyczne na początku tury 3 od wejścia) lub wyjść w dowolnym momencie w swojej turze jako akcje darmową. Będąc w formie kałuży, nie możesz komunikować się, atakować, strzelać, używać umiejętności ani zdolności. Nie możesz zostać też wybrany jako cel ataków, strzałów i zdolności, a obrażenia od ofensywnych akcji obszarowych zostają zmniejszone o 50%. W tej formie nie zajmujesz pola, jednak żeby wyjść z tej formy musisz znajdować się na polach niezajmowanych. Jeśli efekt kończy się na polach okupowanych przez inne istoty/obiekty, Kapłan otrzymuje 2d6+4 obrażeń prawdziwych i pojawia się w najbliższej wolnej przestrzeni. Zdolność ta może się aktywować nie częściej niż raz na godzinę, maksymalnie 3 razy na dzień.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    zlodziej_mojo: {
      id: "school:ksiega_krwi:zlodziej_mojo",
      name: "Złodziej Mojo",
      description:
        "Kiedy w promieniu do 7+1/20 CHA istota ginie lub traci przytomność, twoja Kula Krwi regeneruje sobie 6 punktów Życia (o ile jest przywołana).",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    krwawe_ozywienie: {
      id: "school:ksiega_krwi:krwawe_ozywienie",
      name: "Krwawe Ożywienie",
      description: `Możesz wskrzesić martwą istotę – niezależnie od czasu jaki minął od jej śmierci. Do wskrzeszenia potrzebne są pozostałości ciała. Istota powraca do świata żywych mając 25% swojego maksymalnego Życia. Otrzymuje ona 1d6 Szaleństwa i efekt „Skażony”. Efekt ten można usunąć jedynie zdolnością Wskrzeszenie – jeśli cel umarł „niedawno”, wtedy powraca do życia, jeśli zaś Wskrzeszenie użyte zostanie na stare zwłoki, ożywieniec zostaje zniszczony i nie może zostać ożywiony tą zdolnością przez kolejny dzień.  „Skażony” – na koniec każdej tury, otrzymuje 1d4-1 punkty obrażeń prawdziwych (nie otrzymuje ich, kiedy jest obejmowany rytuałem zdolności „Wskrzeszenie”). Szansa na sukces wszystkich zdolności jest zmniejszona o 10. Kiedy życie istoty spada do 0, umiera ona zamiast zostać nieprzytomna.

Typ: natychmiastowe
Czas rzucania: 1 tura
Koszt: 6 Energii, 7 Życia
Szansa: UM – 15`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    krwawy_fetysz: {
      id: "school:ksiega_krwi:krwawy_fetysz",
      name: "Krwawy Fetysz",
      description: `Możesz wytworzyć laleczkę-podobiznę danej istoty, która będzie z nią pewien sposób związana magicznie. Potrzebne składniki do jej wytworzenia są warte 5 srebra, lecz poza nimi potrzeba również kropli krwi wskazanej istoty. Wytworzenie laleczki zajmuje 10 minut. Przy wytworzeniu Fetysza, rzuć 2d100 i zapisz wyniki. Kiedy istota, której krew zawiera laleczka, zdaje test (wykonuje rzut d100), możesz (po zobaczeniu wyniku jej rzutu) podjąć decyzję o zamianie go na jedną z dwóch wartości wyrzuconych przy tworzeniu Fetysza – jest to twoja reakcja. Po użyciu Fetysza w ten sposób, laleczka zaczyna spalać się w niewielkim, czerwonym magicznym płomieniu – zostaje zniszczona. Możesz mieć wytworzony na raz maksymalnie 1 Krwawy Fetysz. Wytworzenie Fetysza

Typ: „Inne”
Koszt: materiały warte 5 srebra, kropla krwi istoty
Czas rzucania: 10 minut
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

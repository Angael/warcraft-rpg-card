import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_CZARNA_KSIEGA_SMIERCI = {
  id: ABILITY_SCHOOL_ID.czarna_ksiega_smierci,
  name: "Czarna Księga Śmierci",
  abilities: {
    moc_runiczna: {
      id: "school:czarna_ksiega_smierci:moc_runiczna",
      name: "Moc Runiczna",
      description:
        "Rycerz Śmierci zyskuje dodatkowy zasób w postaci Mocy Runicznej (MR). Postać może mieć maksymalnie 6 punktów tego zasobu. Każdą walkę zaczynasz z połową maksymalnej Mocy Runicznej. Na koniec każdej tury walki generujesz 1 punkt Mocy Runicznej.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    glod_ostrza: {
      id: "school:czarna_ksiega_smierci:glod_ostrza",
      name: "Głód Ostrza",
      description:
        "Kiedy trafiasz wroga krytycznie, możesz dopłacić 2 punkty Mocy Runicznej, by zadać mu dodatkowo 1d8+1/20 SPT obrażeń przebijających [Śmierć] (obrażenia liczą się jako osobny efekt natychmiastowy). Zadaje 3-krotnie więcej obrażeń, jeśli cel traci przytomność, a jeśli cel umrze od tego ciosu, przywracasz sobie 2 punkty Mocy Runicznej.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    czarna_ksiega_smierci_studnia_dusz: {
      id: "school:czarna_ksiega_smierci:czarna_ksiega_smierci_studnia_dusz",
      name: "Studnia Dusz",
      description:
        "Rycerz Śmierci uczy się kontrolować Energię dusz zmarłych. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    krwawy_pakt: {
      id: "school:czarna_ksiega_smierci:krwawy_pakt",
      name: "Krwawy Pakt",
      description:
        "Rycerz Śmierci może rzucać swoje zdolności za koszt punktów Życia (zamiast Energii). Koszt jest w tym przypadku zwiększony o jedną (1) jednostkę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    czarna_ksiega_smierci_oczy_ciemnosci: {
      id: "school:czarna_ksiega_smierci:czarna_ksiega_smierci_oczy_ciemnosci",
      name: "Oczy Ciemności",
      description: `Pozwala na dostosowanie oczu postaci do widzenia w absolutnej ciemności. Przez kolejne 10 minut, możesz widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.

Typ: wzmocnienie
Koszt: 1 Energii, wstrzymuje bazową regenerację Energii
Czas rzucania: 0,5 tury
Szansa: pewne`,
      requirements: ["poziom 7"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    czarna_ksiega_smierci_ozywienie_zwlok: {
      id: "school:czarna_ksiega_smierci:czarna_ksiega_smierci_ozywienie_zwlok",
      name: "Ożywienie zwłok",
      description: `Przelewasz w pobliskie zwłoki zebraną Moc Runiczną, powołując je do służby jako Ożywione Zwłoki. Są mało stabilne i rozpadają się po niedługim czasie. Jeśli masz wystarczającą ilość zasobów, możesz wskrzesić na raz nawet 2+1/20 SPT zwłok (szansa na sukces akcji zmniejszona o 5 za każde dodatkowe zwłoki jakie chcesz reanimować).

Typ: przywołanie
Czas rzucania: 1 tura
Czas przywołania: 10 minut
Koszt: 2 Energii, 2 Mocy Runicznej (za 1 ożywione zwłoki)
Zasięg: 5+1/20 SPT
Szansa: UM+10 (-5 za każde dodatkowe zwłoki)`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    sekrety_zza_grobu: {
      id: "school:czarna_ksiega_smierci:sekrety_zza_grobu",
      name: "Sekrety zza Grobu",
      description:
        "Daje dostęp do Drzewka talentów Rycerza Śmierci. Gracz sam wybiera, z którego z Drzewek (swojego czy Rycerza Śmierci) talent wybierze na danym poziomie. Możliwa jest zmiana do 2 wcześniej wybranych talentów w przypadku, jeśli wybór Ścieżki Rycerza Śmierci wystąpił po poziomie 5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    czarna_ksiega_smierci_mroczna_sztuka_kontroli_zmarlych: {
      id: "school:czarna_ksiega_smierci:czarna_ksiega_smierci_mroczna_sztuka_kontroli_zmarlych",
      name: "Mroczna Sztuka Kontroli Zmarłych",
      description:
        "Zyskujesz możliwość ożywienia zwłok w sposób alternatywny. Możesz sprawić, by zwłoki nie rozpadały się po upływie 10 minut, a zamiast tego utrzymywały się dopóki Rycerz Śmierci jest przytomny. Za każde przywołane w ten sposób Ożywione Zwłoki, maksymalna Energia Rycerza Śmierci jest zmniejszona o 2. Po zniszczeniu Ożywionych Zwłok, Maksymalna Energia wraca do normy, jednak Energia obecna pozostaje na swoim poziomie. Możesz kontrolować w ten sposób maksymalnie 1+1/5 poziomu Ożywionych Zwłok.",
      requirements: ["poziom 5, zdolność „Ożywienie zwłok (aktywna)”"],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    czarna_ksiega_smierci_walka_oburacz: {
      id: "school:czarna_ksiega_smierci:czarna_ksiega_smierci_walka_oburacz",
      name: "Walka oburącz",
      description:
        "Postać może korzystać podczas walki z broni trzymanych w obu rękach. Po zaatakowaniu celu w walce wręcz korzystając z broni jednoręcznej, może wykonać dodatkowy atak bronią trzymaną w drugiej ręce. Dodatkowy atak może wystąpić raz na turę.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    wstega_smierci: {
      id: "school:czarna_ksiega_smierci:wstega_smierci",
      name: "Wstęga Śmierci",
      description: `Wysyłasz we wroga pocisk Energii, która zadaje mu obrażenia prawdziwe i przywraca Ci ilość punktów Życia równą zadanym obrażeniom.

Typ: pocisk, prawdziwe
Obrażenia: 1d8+1/20 SPT [Śmierć]
Czas rzucania: 0,5 tury
Koszt: 3 Energii, 5 Mocy Runicznej
Zasięg: 6+1/20 SPT
Szansa: UM+15`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    cios_smierci: {
      id: "school:czarna_ksiega_smierci:cios_smierci",
      name: "Cios Śmierci",
      description: `Wzmacniasz swój kolejny atak podstawowy mrocznymi mocami. Trafienie tym ciosem sprawia, że przywracasz sobie 2 punkty Życia i Energii. Szansa na trafienie krytyczne tego ciosu jest zwiększona o 15%. Jeśli cios trafi krytycznie, otrzymasz dodatkowo Osłonę o wartości 1/15 SPT + 1/15 STA do początku swojej następnej tury (jeśli objęty już jesteś osłoną, zwiększy się ona o tę wartość). Można użyć maksymalnie raz na turę.

Typ: wzmocnienie ataku
Czas rzucania: darmowa
Koszt: 4 Mocy Runicznej
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    reka_cieni: {
      id: "school:czarna_ksiega_smierci:reka_cieni",
      name: "Ręka Cieni",
      description: `Próbujesz przyciągnąć do siebie cel (duży lub mniejszy) wbrew jego woli. Wykonujesz przeciwstawny rzut na szansę zdolności przeciw „Wytrzymałości” celu. Za każdy stopień przewagi w teście, przyciągasz przeciwnika o 1j. w twoją stronę.

Typ: natychmiastowe
Czas rzucania: darmowe
Koszt: 3 Energii, 1 Mocy Runicznej
Zasięg: 6+1/20 SPT
Szansa: UM+15`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    zamarzniete_pustkowia: {
      id: "school:czarna_ksiega_smierci:zamarzniete_pustkowia",
      name: "Zamarznięte Pustkowia",
      description: `Otaczasz się lodowatą wichurą. Wszystkie istoty na sąsiednich polach otrzymują na początku swojej tury obrażenia przebijające. Jeśli otrzyma jednorazowo 4 lub więcej obrażeń od tej zdolności, jego szansa na sukces kolejnej akcji spada o 10. Utrzymuje się maksymalnie 3 tury (licząc od kolejnej tury rycerza, do końca ostatniej tury).
Podczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.

Typ: natychmiastowe, Podtrzymywane (3), przebijające
Czas rzucania: darmowe
Obrażenia: 1d4+1/20 SPT [Lód]
Koszt: 4 Energii, 1 Mocy Runicznej (aktywacja) / 1 Mocy Runicznej (podtrzymywanie)
Szansa: UM+15 (aktywacja), UM+25 (na początku każdej tury podtrzymania)`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    unicestwienie: {
      id: "school:czarna_ksiega_smierci:unicestwienie",
      name: "Unicestwienie",
      description: `Postać wyprowadza bezwzględny cios w walce wręcz, który jest niemożliwy do zniweczenia blokiem czy reakcją. Każdy trafiony atak podstawowy (wykonano rzut na obrażenia) zwiększa szansę na sukces najbliższego użycia tej zdolności o +5, jak również zmniejsza koszt jej Energii o 1 (bonusy mijają po 1 minucie bez wyprowadzenia ataku podstawowego).

Typ: uderzenie
Obrażenia: 1d6+6 [fizyczne]
Czas rzucania: darmowe
Koszt: 8 Energii, 2 Życia, 1 Mocy Runicznej
Szansa: WS + MBB – 30`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    tarcza_antymagiczna: {
      id: "school:czarna_ksiega_smierci:tarcza_antymagiczna",
      name: "Tarcza Antymagiczna",
      description:
        "Kiedy twoje życie spadnie poniżej 25% wartości maksymalnej, otrzymujesz Tarczę Antymagiczna. Tarcza może pochłonąć wszystkie obrażenia magiczne (łącznie z prawdziwymi) do wartości 10+1/5 SPT, jak również chroni przed efektami kontroli tłumu. Utrzymuje się do początku następnej tury Rycerza Śmierci. Może aktywować się raz na godzinę.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    wir_smierci: {
      id: "school:czarna_ksiega_smierci:wir_smierci",
      name: "Wir Śmierci",
      description:
        "Modyfikator obrażeń twoich ataków bronią jednoręczną do walki wręcz korzystającej z Siły rośnie do +1/15 STR (zamiast być równy +1/20 STR). Jeśli korzystasz z dwóch broni jednoręcznych, możesz zwiększyć koszt Ciosu Krzyżowca o 2 Energii, by ten objął swoim efektem ataki obiema z broni.",
      requirements: ["zdolność „Walka oburącz”; STR >= 35"],
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    cios_rycerza_smierci: {
      id: "school:czarna_ksiega_smierci:cios_rycerza_smierci",
      name: "Cios Rycerza Śmierci",
      description:
        "Twój „Cios Krzyżowca” otrzymuje jeden z bonusów (zależny od bonusu ze ścieżki poziomu 11-tego): Moc Krwi – „Cios w Serce”: Jeśli atak wzmocniony „Ciosem Krzyżowca” trafi cel (nie zostanie sparowany lub zablokowany), Rycerz Śmierci regeneruje 1 punkt Życia (2 punkty Życia w przypadku broni dwuręcznej). Trafienie krytyczne atakiem podstawowym wzmocnionym „Ciosem Krzyżowca” przywraca dodatkowo 1 punkt Życia. Moc Mrozu – „Mroźny Cios”: Usuwa koszt Energii „Ciosu Krzyżowca”. Jeśli cel trafiony „Ciosem Krzyżowca” opuści twoją strefę kontroli, możesz wyprowadzić w niego atak okazji bez kosztu reakcji. Jeśli cel zostanie trafiony tym atakiem okazji, zatrzyma się, a jego prędkość ruchów do początku jego następnej tury zostanie ustawiona na 0 (o ile jest duży lub mniejszy). Moc Nieczysta – „Cios Plagi”: Cios Krzyżowca staje się akcją darmową, której użycia można podjąć jedynie raz na turę, a szansa na sukces zdolności jest mniejsza o 10. Zmniejsza bonus do obrażeń zapewniany przez „Cios Krzyżowca” o 1. Trafiony atak wzmocniony „Ciosem Krzyżowca” przywraca Rycerzowi Śmierci 1 punkt Energii.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    runy_smierci: {
      id: "school:czarna_ksiega_smierci:runy_smierci",
      name: "Runy Śmierci",
      description: `Pasywna: Zwiększa maksymalną ilość Mocy Runicznej o 4. Za każdym razem, kiedy w promieniu 10 j. ginie istota (posiadająca duszę), generujesz dodatkowy punkt (1) Energii Runicznej. Aktywna: Chwytasz duszę wroga który stracił przytomność jednak nadal żyje, zadając jej dotkliwe obrażenia przebijające. Można użyć 1 raz na cel na dzień.

Typ: natychmiastowe, przebijające
Obrażenia: 1d12+1/10 SPT [Śmierć]
Czas rzucania: darmowe
Koszt: 2 Energii
Zasięg: 3
Szansa: UM+20`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    zbeszczeszczajace_objecia: {
      id: "school:czarna_ksiega_smierci:zbeszczeszczajace_objecia",
      name: "Zbeszczeszczające Objęcia",
      description:
        "Zdolność „Konsekracja” otrzymuje jeden z bonusów (zależny od bonusu ze ścieżki poziomu 11-tego): Moc Krwi – „Zagotowanie Krwi”: zdolność „Konsekracja” nie jest już zdolnością działającą na obszar (4), a zamiast tego jest zdolnością typu rozbłysk (która działa jednak jedynie na wybrane przez Rycerza Śmierci cele). Czas rzucania „Konsekracji” zostaje skrócony do 0,5 tury, a jej koszt zmniejszony o 1 Energii za każdy trafiony cel. Każda istota trafiona „Konsekracją” zwiększa obrażenia kolejnego trafionego ataku podstawowego o +1 (efekt kumuluje się do maksymalnie +5 i utrzymuje się do 1 minuty). Moc Nieczysta – „Śmierć i Rozkład”: zwiększa obszar „Konsekracji” do obszarowe (7). Wszystkie cele, które otrzymały obrażenia od zdolności otrzymują na początku 3 swoich kolejnych tur 1/15 SPT punktów obrażeń prawdziwych (kolejne nałożenia efektu odświeżają czas działania, wartość obrażeń natomiast nie kumuluje się). Zmniejsza koszt Energii „Konsekracji” o 2 punkty.",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    natarcie_lodowca: {
      id: "school:czarna_ksiega_smierci:natarcie_lodowca",
      name: "Natarcie Lodowca",
      description:
        "Trafienie pojedynczego wroga przy pomocy ataku podstawowego dwa razy w przeciągu tury (wykonane zostały rzuty na obrażenia), powoduje generację 1 ładunku „Lodowych Sopli”.",
      requirements: [
        "zdolności „Walka oburącz”, „Moc Mrozu”; umiejętność zaawansowana Sztuka Magiczna (2)",
      ],
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    nieczysta_aura: {
      id: "school:czarna_ksiega_smierci:nieczysta_aura",
      name: "Nieczysta Aura",
      description:
        "Wrogowie, którzy sąsiadują z Rycerzem Śmierci, mają swój Pancerz zredukowany o 1. Sojusznicy, którzy sąsiadują z Rycerzem Śmierci, regenerują pasywnie 1 punkt Życia na początku swojej tury. Efekt działa dopóki Rycerz Śmierci jest przytomny.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    mroczne_porazenie: {
      id: "school:czarna_ksiega_smierci:mroczne_porazenie",
      name: "Mroczne Porażenie",
      description:
        "Zdolność „Święte Porażenie” otrzymuje jeden z bonusów (zależny od bonusu ze ścieżki poziomu 11-tego): Moc Mrozu – „Ugryzienie Zimy”: zdolność „Święte Porażenie” zadaje obrażenia zwiększone o 1/15 INT, ale koszt jej użycia wzrasta o 1 Energii. Jeśli cel zdolności jest spowolniony, zdolność ma 40% szansy na zadanie 150% obrażeń i wygenerowanie dodatkowego ładunku „Lodowych Sopli” (rzut na sukces zdolności w zakresie od 01 do 40). Zdolności można użyć z sukcesem nie częściej niż raz na 3 tury. Moc Nieczysta – „Fala Zarazy”: wartość Pancerza celu trafionego przez „Święte Porażenie” (wykonany rzut na obrażenia) zostaje zmniejszona o 1 do początku kolejnej tury Rycerza Śmierci (redukcja Pancerza nalicza się po otrzymaniu obrażeń, więc nie obejmuje jeszcze obrażeń od tej zdolności). Na początku swojej kolejnej tury cel trafiony przez „Święte Porażenie” otrzyma 1d4+1/10 poziomu obrażeń prawdziwych. Zdolności można użyć z sukcesem nie częściej niż raz na 3 tury.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    ostateczne_unicestwienie: {
      id: "school:czarna_ksiega_smierci:ostateczne_unicestwienie",
      name: "Ostateczne Unicestwienie",
      description:
        "Zdolność „Unicestwienie” otrzymuje jeden z bonusów (zależny od bonusu ze ścieżki poziomu 11-tego): Moc Krwi – „Rzeźnia”: jeśli cel został trafiony „Unicestwieniem” (wykonano rzut na obrażenia), Rycerz Śmierci odzyskuje 1d6 punktów Życia (wartość z kości z rzutu na obrażenia zdolności). Moc Mrozu – „Okrutny Mróz”: „Unicestwienie” może zostać jako akcja darmowa wzmocnione zdolnością „Cios Krzyżowca”. Cel trafiony „Unicestwieniem” (wykonano rzut na obrażenia) zostaje spowolniony (2,1).",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    sciezka_mrozu: {
      id: "school:czarna_ksiega_smierci:sciezka_mrozu",
      name: "Ścieżka Mrozu",
      description: `Otacza Cię przeraźliwe Zimno. Na okres działania zdolności zamrażasz całą wodę w promieniu 3 jednostek od siebie. W przypadku zamrażania powierzchni większych akwenów, grubość pokrywy lodowej wynosi 1 metr.

Typ: wzmocnienie
Czas rzucania: 0,5 tury
Czas działania: 10 tur (można przedłużać jako akcję darmową, bez potrzeby rzutu na sukces akcji)
Koszt: 5 Energii
Szansa: UM+15`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

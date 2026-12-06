import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_ZAKAZANA_KSIEGA_NEKROMANCJI = {
  id: ABILITY_SCHOOL_ID.zakazana_ksiega_nekromancji,
  name: "Zakazana Księga Nekromancji",
  abilities: {
    kolekcjoner_dusz: {
      id: "school:zakazana_ksiega_nekromancji:kolekcjoner_dusz",
      name: "Kolekcjoner Dusz",
      description:
        "Za każdym razem, gdy Nekromanta zadaje obrażenia magiczne celowi, generuje on 1 Fragment Duszy. Jeśli w promieniu 15+1/10 SPT j. zginie przeciwnik, który był wcześniej zraniony przez Nekromantę, generuje to dodatkowo 2 Fragmenty Duszy. Maksymalnie można być w posiadaniu ilości Fragmentów Duszy równej swojemu Maksymalnemu Życiu. Po walce, Nekromanta może uwolnić wszystkie Dusze lub je zatrzymać, lecz wtedy jego Punkty Przygotowania ani Kondycja nie ulegają regeneracji.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    zakazana_ksiega_nekromancji_wejrzenie_w_cienie: {
      id: "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_wejrzenie_w_cienie",
      name: "Wejrzenie w cienie",
      description: `Zdolność pozwala na dostosowanie oczu do widzenia w absolutnej ciemności. Przez kolejne 10 minut, cel może widzieć w ciemności tak samo dobrze jak za dnia. Możesz odwołać zdolność jako akcja darmowa.

Typ: wzmocnienie
Zasięg: 15+1/20 PER
Koszt: 1 Energii, wstrzymuje bazową regenerację Energii
Czas rzucania: 0,5 tury
Szansa: UM + 15`,
      requirements: [">45 SPT"],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    zakazana_ksiega_nekromancji_ozywienie_zwlok: {
      id: "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_ozywienie_zwlok",
      name: "Ożywienie zwłok",
      description: `Przelewasz w pobliskie zwłoki czarną magię, powołując je do służby jako Ożywione Zwłoki. Są mało stabilne i rozpadają się po niedługim czasie. Jeśli masz wystarczającą ilość zasobów, możesz wskrzesić na raz nawet 2+1/20 SPT zwłok (szansa na sukces akcji zmniejszona o 5 za każde dodatkowe zwłoki jakie chcesz reanimować).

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
    tarcza_dusz: {
      id: "school:zakazana_ksiega_nekromancji:tarcza_dusz",
      name: "Tarcza Dusz",
      description: `Używasz swoich mocy, by umieścić istotę częściowo w Krainie Cieni. Daje jej to szansę na całkowite zablokowanie obrażeń.

Typ: wzmocnienie
Bonus do bloku: 10+1/20 SPT %
Czas rzucania: darmowe
Koszt: 2 Fragmenty Dusz
Czas działania: 2 tury (celu)
Zasięg: 10+1/20 PER
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pocisk_cienia: {
      id: "school:zakazana_ksiega_nekromancji:pocisk_cienia",
      name: "Pocisk Cienia",
      description: `Wystrzeliwujesz we wroga pocisk mroku.

Typ: pocisk
Obrażenia: 1d10+1/20 SPT [Cień]
Czas rzucania: 1 tura
Koszt: 2 Energii
Zasięg: 10+1/20 PER
Szansa: UM + 5`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zakazana_ksiega_nekromancji_mroczna_sztuka_kontroli_zmarlych: {
      id: "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_mroczna_sztuka_kontroli_zmarlych",
      name: "Mroczna Sztuka Kontroli Zmarłych",
      description:
        "Zyskujesz możliwość ożywienia zwłok w sposób alternatywny. Możesz sprawić, by zwłoki nie rozpadały się po upływie 10 minut, a zamiast tego utrzymywały się dopóki Nekromanta jest przytomny. Za każde przywołane w ten sposób Ożywione Zwłoki, maksymalna Energia Nekromanty jest zmniejszona o 2. Po zniszczeniu Ożywionych Zwłok, Maksymalna Energia wraca do normy, jednak Energia obecna pozostaje na swoim poziomie. Możesz kontrolować w ten sposób maksymalnie 1+1/5 poziomu Ożywionych Zwłok.",
      requirements: ["poziom 5, „Ożywienie zwłok (aktywna)”"],
      isPassive: true,
      puCost: 0,
      krag: 1,
    },
    zakazana_ksiega_nekromancji_studnia_dusz: {
      id: "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_studnia_dusz",
      name: "Studnia Dusz",
      description:
        "Nekromanta uczy się kontrolować Energię dusz zmarłych. Może przywołać je i próbować zmusić do udzielenia informacji (rzut na UM +/- modyfikator w zależności od mocy ducha). W przypadku pojedynczej duszy można próbować nie częściej niż raz na dzień.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    kamien_duszy: {
      id: "school:zakazana_ksiega_nekromancji:kamien_duszy",
      name: "Kamień Duszy",
      description: `Zamykasz energię życiową istoty w postaci kryształu. Można go użyć w celu przywrócenia sobie punktów Energii. Wymaga przeprowadzenia rytuału na istocie rozumnej posiadającej duszę. Nie można mieć przy sobie więcej niż 1+1/10 Poziomu kamieni Duszy naraz. Wytworzenie:

Typ: natychmiastowe
Koszt: wstrzymuje regenerację Energii na czas rzucania
Czas rzucania: 60 - 1/10 INT minut
Wymaga: unieruchomionego, bezbronnego celu posiadającego duszę
Użycie:
Typ: natychmiastowe
Wartość przywróconej Energii: 1d4+1/10 SPT poświęconej istoty
Koszt: 1 Kamień Duszy
Czas rzucania: 0,5 tury
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    pocisk_smierci: {
      id: "school:zakazana_ksiega_nekromancji:pocisk_smierci",
      name: "Pocisk Śmierci",
      description: `Wystrzeliwujesz we wroga pocisk z energii dusz. Można użyć raz na 3 tur.

Typ: pocisk
Obrażenia: 1d8+1/10 SPT [Śmierć]
Czas rzucania: darmowa
Koszt: 3 Energii, 3 Fragmenty Duszy
Zasięg: 10+1/20 PER
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wiezienie_ciala: {
      id: "school:zakazana_ksiega_nekromancji:wiezienie_ciala",
      name: "Więzienie ciała",
      description: `Wykorzystujesz swoje moce, by powstrzymać Duszę istoty od opuszczenia ciała. Życie istoty może spaść do wartości ujemnych (przekraczając nawet próg śmierci). Istota traci przytomność lub umiera w takich sytuacjach dopiero, gdy Nekromanta przestanie podtrzymywać tę zdolność (przerwie lub zawiedzie w teście na szanse).

Typ: natychmiastowe
Czas rzucania: 1 tura (zdolność wymaga podtrzymywania)
Koszt: 1 Energii (na turę)
Zasięg: 3 j.
Szansa: UM + 10 (rzut co turę)`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    niewrazliwosc_nieumarlych: {
      id: "school:zakazana_ksiega_nekromancji:niewrazliwosc_nieumarlych",
      name: "Niewrażliwość Nieumarłych",
      description:
        "Przywoływani przez Ciebie nieumarli stają się potężniejsi. Otrzymują +1 punkt Pancerza, a ich Życie i Energia rosną o 1/20 INT.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    udreczone_fragmenty: {
      id: "school:zakazana_ksiega_nekromancji:udreczone_fragmenty",
      name: "Udręczone Fragmenty",
      description:
        "Jeśli jesteś w posiadaniu co najmniej 6 fragmentów Dusz, na koniec tury przywracasz sobie 1 punkt Życia lub Energii (Nekromanta sam wybiera).",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    wir_krainy_cieni: {
      id: "school:zakazana_ksiega_nekromancji:wir_krainy_cieni",
      name: "Wir Krainy Cieni",
      description: `Otacza Cię mroczna moc nekromancji. Wszystkie istoty w promieniu 10 j. od Ciebie muszą wykonać darmowy test na „Koncentrację”. Jeśli nie zdadzą, otrzymują obrażenia o wartości 1d8+1/10 SPT, jeśli zdadzą natomiast, obrażenia te są zmniejszone o połowę. Istoty nieprzytomne automatycznie nie zdają tego testu i otrzymują od tej zdolności 300% obrażeń. Zdolność można użyć raz na 4 tury w razie sukcesu lub za 2 tury w razie porażki. Zdolność nie zadaje obrażeń Nieumarłym, zaś Demony, Istoty Pustki i Konstrukty automatycznie zdają test na „Koncentrację”.

Typ: natychmiastowe
Obrażenia: 1d8+1/10 SPT [Śmierć]
Czas rzucania: darmowa
Koszt: 6 Energii, 5 Fragmenty Duszy
Zasięg: 10 j.
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    filakterium: {
      id: "school:zakazana_ksiega_nekromancji:filakterium",
      name: "Filakterium",
      description:
        "Mistrz Nekromancji może wytworzyć obiekt, który ochroni go przed wizją niechybnego zgonu. W momencie śmierci Nekromanty, zostanie od wskrzeszony jako potężny Lisz. Pojawi się w miejscu pozostawienia przez siebie Filakterium. Filakterium jest powiązane z duszą Nekromanty, aktywuje się niezależnie od dystansu dzielącego postać od obiektu, o ile oboje przebywają w tym samym wymiarze lub dusza Nekromanty nie zostanie pochwycona. Wykonanie Filakterium wymaga drogocennych składników: 2x Serce Magii/6x Magiczny Kryształ, przetopionego czystego złota (o wartości 25 złotych monet). Filakterium rozładowuje się przy aktywacji (można je doładować wykorzystując 1x Serce Magii/2x Magiczny Kryształ). Obiekt ten waży 10 jednostek. Po wskrzeszeniu się przy pomocy Filakterium (po raz pierwszy), dotyka cię efekt z tabeli, lecz zyskuje zamiast tego poniższą zdolność pasywną (jeśli już umarłeś, tracisz zdolność „Nieumarły” i zyskujesz poniższą zdolność):  „Lisz” – postać Lisza to jedynie szkielet, a więc nie posiada Żywotności (STA). Wszystkie testy i współczynniki, których składową jest Żywotność, opierają się zamiast tego na średniej wartości Charyzmy i Ducha (1/2 CHA + 1/2 SPT). Nie musi jeść, pić, spać, czy też oddychać, a spożywanie pokarmów nie przynosi żadnych korzyści. Zmniejsza zasięg Ruchu, Szarży i Biegu o 1. Jeśli kontrolujesz co najmniej 6 Fragmentów Dusz, obrażenia zadawane przez twoje Istoty Przywołane rosną o 1. Dodatkowo, im dłużej jesteś Liszem, tym większą moc zyskujesz, Zyskujesz dodatkowe bonusy co kilka poziomów względem zyskania zdolności („Awanse” na kolejne poziomy).  Przyzwyczajenie do ruchu eterycznego (2 Awanse): usuwa karę do zasięgów Ruchu, Szarży i Biegu zapewniają przez zdolność „Lisz”.  Generał Umarłych (4 Awanse): jeśli kontrolujesz co najmniej 6 Fragmentów Dusz, zwiększa zasięg ruchów wszystkich twoich istot przywołanych o +1/+1/+3.  Arcylisz (6 Awansów): otrzymujesz jednorazowo +5 do dwóch wybranych Cech. Otrzymujesz jednorazowo +2 PU. Otrzymujesz dodatkowy bonus zależny od twojej klasy: - „Mistrz Potępionych” (Mag) – Ty, jak również wszystkie istoty przez Ciebie przywołane otrzymują +1 Odporności na Magię. Otrzymujesz zdolność „Sieć Myśli” oraz możliwość wyboru 2 innych zdolności 1-wszego poziomu z Księgi Cienia Kapłana. Możesz stale łączyć się w „Sieci Myśli” ze swoim Panem, niezależnie od odległości was dzielącej. - „Prawda Boga Śmierci” (Kapłan) – zdolności z Księgi Cieni Kapłana powodują wytworzenie 1 dodatkowego „Fragmentu Duszy”, jeśli zadały obrażenia przynajmniej 1 celowi. - „Tarcza Splugawionych Dusz” (Szaman) – jeśli użyjesz na sobie „Tarczy Dusz”, jej efekt nie kończy się, dopóki nie utracisz przytomności lub sam jej nie wyłączysz (0,5 tury, pewne). - „Wysłannik Krainy Cieni” (Druid) – wszyscy wrogowie w promieniu 25 j. mają szansę na sukces reakcji oraz Odwagę zmniejszone o 10. - „Herald Rozkładu” (Czarnoksiężnik) – zwiększa obrażenia i bonus do obrażeń „Niestabilności Dusz” odpowiednio do 4d4 oraz 3+1/20 INT. „Wir Krainy Cieni”może zostać teraz użyty raz na 3 tury, a w przypadku porażki można użyć w kolejnej turze.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    straz_przyboczna: {
      id: "school:zakazana_ksiega_nekromancji:straz_przyboczna",
      name: "Straż Przyboczna",
      description:
        "Możesz stale kontrolować dodatkowo 3 Ożywione Zwłoki swoją „Mroczną Sztuką Kontroli Zmarłych (pasywna)”. Jeśli posiadasz „Armia Szkieletów”, jeden Szkielet z tej puli może być „Rozrywaczem” lub „Magiem”.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    mroczne_wskrzeszenie: {
      id: "school:zakazana_ksiega_nekromancji:mroczne_wskrzeszenie",
      name: "Mroczne Wskrzeszenie",
      description: `Opanowujesz do Perfekcji sztukę animacji ciał. Więzisz pierwotną Duszę użytkownika z powrotem w jego Ciele. Można dopłacić 1 jednostkę Pyłu Magicznego i zamknąć Dusze poległej istoty w innym ciele. Po wskrzeszeniu celu przy pomocy tej zdolności, dotyka go efekt z tabeli, lecz zyskuje zamiast tego poniższą zdolność (chyba, że posiada już zdolność „Wola Nieumarłego”, „Lisz” lub „Nieumarły Rycerz”):  „Wola Nieumarłego” – kiedy Nieumarły używa Punktu Przeznaczenia, przywraca sobie (1+1/5 poziomu) d4 brakujących Punktów Życia. Jeśli postać wykonuje przerzut wyniku testu na „Koncentrację” i nie zda, wynik liczy się jako jeden stopień sukcesu.

Typ: natychmiastowe
Czas rzucania: 10 minut
Koszt: 8 Energii, 1 Kryształ Magiczny
Szansa: pewne`,
      isPassive: false,
      puCost: 3,
      krag: 3,
    },
    armia_szkieletow: {
      id: "school:zakazana_ksiega_nekromancji:armia_szkieletow",
      name: "Armia Szkieletów",
      description:
        "Kiedy przywołujesz Ożywione Zwłoki, możesz (za dopłatą 1 punktu Energii za sztukę) wybrać jeden z dwóch zaawansowanych wariantów: Szkielet Rozrywacz lub Szkielet Mag. Wśród Ożywionych Zwłok zapewnianych przez „Mroczną Sztukę Kontroli Zmarłych (pasywna)”, może być obecnych 1/10 poziomu tych zaawansowanych wariantów. Ożywiona Ręka (pasywna) Kiedy przywołujesz Ożywione Zwłoki, możesz (za dopłatą 1 punktu Energii) przywołać dodatkowo Ożywioną Rękę, która będzie twoim wiernym przywołańcem rozmiaru małego. Ożywiona Ręka nie wlicza się do limitu „Ożywienia Zwłok”, jednak można posiadać przywołaną jedynie 1 rękę na raz. Ręka utrzymuje się do czasu jej zniszczenia, lub utraty przytomności/śmierci przywołującego.",
      requirements: ["„Ożywienie zwłok (aktywna)”"],
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    kosciany_wierzchowiec: {
      id: "school:zakazana_ksiega_nekromancji:kosciany_wierzchowiec",
      name: "Kościany Wierzchowiec",
      description: `Przelewasz magię w okoliczne szczątki zwierzęcia tworząc Kościanego Wierzchowca, które może być twoim Wierzchowcem (o ile spełnia wymagania). Jego wzrok jest twoim wzrokiem. Rumak nie pozwala innym istotom, by go ujeżdżały, chyba, że Nekromanta wydał mu inne polecenie. Typ rumaka to Elitarny Bojowy, wielkości odpowiadającej zwierzęciu za życia. Jego Kondycja jest nieskończona, Odwaga pewna, a wszystkie statystyki podstawowe oraz szanse są zwiększone o 5. Gdy Rumak zostaje zniszczony, maksymalna Energia wraca do normy, jednak obecna Energia nie zmienia się.

Typ: przywołanie
Koszt: zmniejsza maksymalną Energię na czas przywołania o 4
Czas przywołania: do odwołania (1 tura (Akcja typu „Inne”)) lub utraty przytomności/śmierci użytkownika
Czas rzucania: 1 minuta
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

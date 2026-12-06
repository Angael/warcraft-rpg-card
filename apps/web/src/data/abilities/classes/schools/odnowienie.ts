import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_ODNOWIENIE = {
  id: ABILITY_SCHOOL_ID.odnowienie,
  name: "Odnowienie",
  abilities: {
    zielone_usta: {
      id: "school:odnowienie:zielone_usta",
      name: "Zielone Usta",
      description: `Bliski kontakt z roślinami pozwala Ci na ich zrozumienie. Możesz wykonać przez minutę rytuał, który po ukończeniu pozwoli Ci na wyczucie emocji pobliskich roślin. Napełni je też energią magiczną, dzięki czemu będą w stanie się z tobą komunikować. Rośliny będą w stanie udzielić Ci informacji dotyczących wydarzeń w okolicy swojego wzrostu, lecz będą odpowiadać tylko na zadane konkretne pytania.
Efektu rytuały traci moc po 10 minutach. Rytuał można przeprowadzić raz na godzinę`,
      requirements: [
        "Nie można wykupić, jeśli wykupiono „Mówca zwierząt” i „Zielone usta”",
        "4 inne zdolności z księgi Odnowienia",
      ],
      isPassive: false,
      puCost: 0,
      krag: 1,
    },
    gwaltowny_wzrost: {
      id: "school:odnowienie:gwaltowny_wzrost",
      name: "Gwałtowny wzrost",
      description: `Pobudzasz tkanki celu do szybszej regeneracji. Przywracasz sojusznikowi punkty Życia. Użyte na roślinach powoduje jej szybsze dojrzewanie. Im większa roślina, tym więcej użyć potrzeba do osiągnięcia widocznych efektów. Użyte na starszych roślinach przywraca im część sił witalnych.

Typ: natychmiastowe
Leczenie: 1d8-1+1/10 SPT
Czas rzucania: 1 tura
Koszt: 4 Energii
Zasięg: 10
Szansa: UM + 15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    orzezwienie: {
      id: "school:odnowienie:orzezwienie",
      name: "Orzeźwienie",
      description: `Czerpiesz z zasobów magii otaczającego świata. Przywracasz wybranemu sojusznikowi Energię. Nie można użyć na sobie. Można użyć w jednej turze obok innej zdolności. Można użyć raz na 4 tury.

Typ: natychmiastowe
Czas rzucania: darmowe
Wartość: 1d4 Energii
Koszt: 1 Energii
Zasięg: 10
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    dar_natury: {
      id: "school:odnowienie:dar_natury",
      name: "Dar Natury",
      description: `Natura udziela celowi swoją oczyszczającą moc. Zdejmujesz z celu jeden (wybrany) negatywny efekt magiczny, klątwę, obrażenia w czasie lub chorobę.

Typ: dotyk, oczyszczenie
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Szansa: UM + 15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    uzdrawiajacy_dotyk: {
      id: "school:odnowienie:uzdrawiajacy_dotyk",
      name: "Uzdrawiający Dotyk",
      description: `Używasz mocy życia, by przywrócić sojusznikowi punkty Życia przy kontakcie. Użyte na Nieumarłym, zamiast tego zada obrażenia.

Typ: dotyk
Leczenie: 1d6+1/20 SPT
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Szansa: UM + 15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    sadzonki: {
      id: "school:odnowienie:sadzonki",
      name: "Sadzonki",
      description: `Przywołujesz 3 Sadzonki na wybranych polach w zasięgu. Rozpoczynają one jako nieaktywne i na początku każdej tury Druida mają szansę obudzić się. Kiedy Sadzonki obudzą się na początku tury Druida, mogą wykonywać swoje akcje od razu po tym, jak Druid wykona swoje. (Po użyciu tej zdolności, możesz za kolejne 0,5 tury ponowić rzucanie „Sadzonek" mimo, że są to akcje tego samego typu.)

Typ: natychmiastowe, przywołanie
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Zasięg: 10+1/20 SPT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zywe_korzenie: {
      id: "school:odnowienie:zywe_korzenie",
      name: "Żywe korzenie",
      description: `Przywołujesz korzenie, które zadają obrażenia prawdziwe i spowalniają wroga.

Typ: pocisk, prawdziwe, spowolnienie (2,2)
Obrażenia: 1d6+1/20 SPT [Natura]
Czas rzucania: 1 tura
Koszt: 4 Energii
Zasięg: 10
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    oplatujace_korzenie: {
      id: "school:odnowienie:oplatujace_korzenie",
      name: "Oplątujące korzenie",
      description: `Z ziemi powstają korzenie, które chwytają cel.

Typ: natychmiastowe, spętanie
Czas rzucania: 0,5 tury
Koszt: 1 Energii
Zasięg: 10
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    strefa_korzeni: {
      id: "school:odnowienie:strefa_korzeni",
      name: "Strefa Korzeni",
      description: `Wszystkie cele na obszarze zostają spętane przez korzenie.

Typ: natychmiastowe, obszarowe (3), spętanie
Czas rzucania: 1 tura
Zasięg: 10
Koszt: 4 Energii
Szansa: UM`,
      requirements: ["zdolność „Oplątujące korzenie”"],
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    dar_dzikich_ostepow: {
      id: "school:odnowienie:dar_dzikich_ostepow",
      name: "Dar Dzikich Ostępów",
      description: `Wzmacniasz wybranego sojusznika, zapewniając mu osłonę oraz zwiększając zadawane przez niego obrażenia od ataków podstawowych na okres 2 tur.

Typ: natychmiastowe, wzmocnienie
Czas rzucania: 0,5 tury
Wartość osłony: 1d6+1/10 SPT
Zwiększenie obrażeń: 1+1/20 STA
Koszt: 4 Energii
Zasięg: 10
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    nasycenie: {
      id: "school:odnowienie:nasycenie",
      name: "Nasycenie",
      description:
        "Na koniec tury odzyskujesz 1 punkt Energii za każde 4 punkty Energii zużyte w tej turze.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    opieka_lasu: {
      id: "school:odnowienie:opieka_lasu",
      name: "Opieka Lasu",
      description: `Akcja reakcji przeciwko potężnym zaklęciom wroga. Daje wszystkim sprzymierzeńcom w zasięgu dodatkowe punkty pancerza, które zredukują obrażenia od zaklęcia, przeciwko któremu użyta jest ta reakcja.

Typ: reakcja
Wartość Pancerza: 2+1/20 SPT
Koszt: 4 Energii
Zasięg: 10+1/20 SPT
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    omen_przejrzystosci: {
      id: "school:odnowienie:omen_przejrzystosci",
      name: "Omen Przejrzystości",
      description: `Zdejmujesz z wszystkich sojuszników wokół ciebie w zasięgu 3j. jeden (wybrany) negatywny efekt magiczny, klątwę, obrażenia w czasie lub chorobę.

Typ: natychmiastowe
Czas rzucania: 1 tura
Koszt: 2 Energii + 1 Punkt Przygotowania
Zasięg: 3
Szansa: UM + 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    strefa_orzezwienia: {
      id: "school:odnowienie:strefa_orzezwienia",
      name: "Strefa Orzeźwienia",
      description:
        "Orzeźwienie działa na wszystkich sprzymierzeńców sąsiadujących z wybranym celem.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    cierniste_pociski: {
      id: "school:odnowienie:cierniste_pociski",
      name: "Cierniste Pociski",
      description: `Wypuszczasz we wroga pociski stworzone z żywych roślin. Pozostawia na wrogu 2 „Nasionka".

Typ: pocisk
Obrażenia: 1d10+1/10 SPT [Natura]
Czas rzucania: 0,5 tury
Koszt: 3 Energii
Zasięg: 10
Szansa: UM + 5`,
      requirements: ["zdolność „Nasionka”"],
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    znak_natury: {
      id: "school:odnowienie:znak_natury",
      name: "Znak natury",
      description:
        "Na początku walki wybierasz cel (nie siebie). Na koniec swojej tury, regeneruje on 1/20 SPT Życia.",
      isPassive: true,
      puCost: 3,
      krag: 3,
    },
    ukojenie: {
      id: "school:odnowienie:ukojenie",
      name: "Ukojenie",
      description: `Wszyscy sojusznicy wokół Druida zostają uzdrowieni.

Typ: natychmiastowe, rozbłysk
Leczenie: 1d8+1/10 SPT
Koszt: 6 Energii
Czas rzucania: 0,5 tury
Szansa: UM - 5`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    nasionka: {
      id: "school:odnowienie:nasionka",
      name: "Nasionka",
      description: `Druid rozkłada ręce i wypuszcza dookoła nasiona przepełnione mocą natury. Może rozdzielić je na cele w zasięgu – zarówno sojuszników, jak i wrogów (można użyć na sobie). Na raz, nie możesz nałożyć na 1 cel więcej niż 5 Nasionek. Nasionka mogą zostać „oczyszczone" ze swojego celu. Jeśli na 1 celu znajdują się przynajmniej 3 Nasionka, 3 Nasionka zostają automatycznie zużyte, by wywołać 1 z poniższych efektów (wybiera Druid):
Zrośnięcie Ran – przywraca istocie 1d4+1 Życia.
Wrośnięcie w Ciało – zadaje istocie 1d4+1 obrażeń prawdziwych.
Lotki – zwiększa zasięg ruchów celu do końca jej najbliższej tury o +1/+1/+2.
Zakorzenianie – wywołuje „Spętanie" celu na okres 1 tury.
Wyssanie Zła – wywołuje Oczyszczenie istoty z negatywnych efektów.

Typ: natychmiastowe
Ilość Nasionek do rozdzielenia: 4+1/10 SPT
Czas rzucania: 1 Tura
Koszt: 3 Energii
Zasięg: 15
Szansa: UM`,
      isPassive: false,
      puCost: 1,
      krag: 3,
    },
    krag_zycia: {
      id: "school:odnowienie:krag_zycia",
      name: "Krąg Życia",
      description: `Tworzysz krąg z połyskującej, życiodajnej energii, uzdrawiając zarówno sojuszników jak i wrogów, o ile są istotami żywymi. Pierścień pozostaje w miejscu na kolejnej dwie tury Druida. Jeśli jednostka objęta jest zdolnością w momencie rzucania lub po przekroczeniu pola pierścienia w późniejszych turach, dane pole znika, przywracając punkty życia istocie (nie Nieumarły, nie Konstrukt). Dana jednostka może zniszczyć wiele pól w jednej turze, jednak odzyskanie życia może wystąpić maksymalnie (1+1/10 Poziomu celu) razy na turę. Nieumarli nie odzyskują życia, lecz zużywają pole. Konstrukty nie oddziałują z Kręgiem Życia.

Typ: natychmiastowe, pierścień (5)
Wartość leczenia: 1d6+1/20 SPT
Koszt: 5 Energii
Zasięg: 10+1/20 PER
Czas rzucania: 1 tura
Czas działania: 2 tury
Szansa: UM - 5`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    orzezwiajaca_moc_natury: {
      id: "school:odnowienie:orzezwiajaca_moc_natury",
      name: "Orzeźwiająca Moc Natury",
      description: `Wzmacnia kolejną użytą zdolność „Orzeźwienie". Obejmie ona swój cel jednym z poniższych efektów (w przypadku objęcia zdolnością więcej niż jednej postaci, dla wszystkich wybierany jest ten sam efekt). Efekty utrzymują się na celu do 2 tur.
Życiodajne Orzeźwienie – następna zdolność lecząca (rzucona przez Druida) przywróci celowi 150% punktów Życia.
Chłonięcie Orzeźwienia – pierwsza zdolność lecząca, jaką Druid będzie chciał wyprowadzić w cel, będzie miała czas rzucania skrócony o 0,5 tury (jeśli zdolność ma uzdrowić więcej niż jeden cel, ten efekt na nią nie wpłynie).
Orzeźwiający Pęd – cel będzie mógł wykonać w swojej najbliższej turze 1 darmową akcję „Ruch".

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 4 Energii, 2 Kondycji, 1 Punkt Przygotowania
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    odnowienie_zycia: {
      id: "school:odnowienie:odnowienie_zycia",
      name: "Odnowienie Życia",
      description: `Przelewasz moc natury skupiając się na siłach życiowych, które opuściły żywe stworzenia. Zdolność ma 2 zastosowania:
Przywrócenie – istota, która zmarła nie wcześniej niż 1 godzinę temu, ma możliwość powrotu do Życia (jeśli jej dusza jest do tego chętna) – musisz znajdować się przy ciele zmarłego. Istota powraca z 1 punktem Życia i ma karę -10 na sukces wszystkich akcji na okres kolejnej doby. Aby wykonać przywrócenie, Druid powinien użyć 1 Kryształu Magicznego jako katalizatora.
Przebudzenie natury – energia natury przywraca do życia okoliczne rośliny i zwierzęta. W zasięgu 10 j./metrów od użytkownika, wszystkie zwierzęta i rośliny których resztki organiczne się tam znajdują, wracają do życia w pełni sił. Jeśli w okolicy nie było roślin i zwierząt, miejsce porasta bujną roślinnością. Użycie zdolności w ten sposób wymaga zużycia 1 Pyłu Magicznego.

Typ: natychmiastowe, dotyk
Czas rzucania: 10 minut / 3 tury
Koszt: 8 Energii
Szansa: pewne / 3x rzut na UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

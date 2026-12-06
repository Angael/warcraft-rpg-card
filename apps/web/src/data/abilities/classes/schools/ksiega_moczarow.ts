import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_MOCZAROW = {
  id: ABILITY_SCHOOL_ID.ksiega_moczarow,
  name: "Księga Moczarów",
  abilities: {
    totemy_duchow_natury: {
      id: "school:ksiega_moczarow:totemy_duchow_natury",
      name: "Totemy Duchów Natury",
      description:
        "Zdolność ma różne efekty, w zależności od twojej klasy: Druid nie może przemieniać się w formy bez korzystania z przygotowanego specjalnego totemu. Niektóre totemy zapewniają dodatkowe bonusy swoim formom. Magia totemu zużywa się przy użyciu. Możesz tworzyć totemy dla form, które poznałeś (wykupione). Szaman może użyć specjalnego totemu nasyconego mocą zwierząt, do przyzwania dowolnego totemu ze swoich zdolności, zapewniając totemowi, poza podstawowymi efektami, określone bonusy. Totem Żaby i Totem Krokoliszka nie wpływają na przyzywane totemy, natomiast umożliwiają przemianę w formy dostępne w tej księdze. Przygotowanie konkretnego amuletu konkretnego zwierzęcia wymaga 1 Punkt Przygotowania i 30 minut wolnego czasu. Masa pojedynczego totemu to 0,2 j. Rodzaj Totemu Bonus Druida Bonus Szamana Totem Umożliwia przemianę w „Formę Niedźwiedzia”. Zwiększa Życie totemu o 5+1/20 SPT niedźwiedzia Zwiększa bonus do maksymalnych punktów i 1/20 SPT Pancerza. życia formy z +2 do +8. Totem kota Umożliwia przemianę w „Formę Kota”. Postawienie totemu zadaje 1d6+1/20 Będąc w tej formie, zyskujesz 1 dodatkową SPT obrażeń w rozbłysku wokół akcję reakcji na turę. totemu. Totem wrony Umożliwia przemianę w „Formę Wrony”. Totem unosi się nad ziemią. Może Będąc w tej formie, zyskujesz +10 szansy na przesunąć się o 2 j. na turę w „Ukrycie” i na „Spostrzegawczość”. wybranym kierunku. Totem jelenia Umożliwia przemianę w „Formę Jelenia”. Zwiększa zasięg postawienia totemu Zwiększa wartość obrażeń ataku podstawowego o 5 j. Sojusznicy rozpoczynający turę w tej formie do 1d8+1/20 STA (zamiast 1d6+1/20 w rozbłysku wokół totemu, dostają STA). Zapewnia bonus do maksymalnych bonus +1/+1/+2 do zasięgu ruchów. punktów życia tej formy o wartości +3. Totem morsa Umożliwia przemianę w „Formę Morsa”. Istoty w zasięgu 5 j. wokół totemu Przedłuża czas oddychania pod wodą do 3 mogą oddychać pod wodą. godzin w tej formie. Zyskujesz +15 szansy na „Spostrzegawczość”, „Sztukę Przetrwania” oraz dodatkowe +1 pancerza kiedy postać jest pod wodą. Totem żaby Umożliwia przemianę w „Formę Żaby”. Umożliwia przemianę w „Formę Żaby”. Za 0,5 tury, możesz skakać na zasięg 5 j., zadając 1d4+1/20 STA w rozbłysku wokół miejsca lądowania. Totem krokoliszka Umożliwia przemianę w „Formę Krokoliszka”. Umożliwia przemianę w „Formę Krokoliszka”. Znosi wszystkie kary dostępne w tej formie.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    bagienny_podmuch: {
      id: "school:ksiega_moczarow:bagienny_podmuch",
      name: "Bagienny Podmuch",
      description: `Wytwarzasz podmuch błota i toksycznych, bagiennych gazów, który posyłasz we wskazanego wroga. Wróg trafiony w zakresie trafienia krytycznego musi wykonać darmowy test na „Wytrzymałość” – jeśli nie zda, otrzymuje obrażenia zwiększone o 1d6 i nakłada spowolnienie (1,1).

Typ: pocisk
Obrażenia: 1d6+1d10 SPT [Natura]
Czas rzucania: 0,5 tury
Koszt: 2 Energii
Zasięg: 8+1/20 SPT
Szansa: UM + 5
Witalność Moczarów (pasywna/aktywna)`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    witalnosc_moczarow: {
      id: "school:ksiega_moczarow:witalnosc_moczarow",
      name: "Witalność Moczarów",
      description: `Pasywna: kiedy używasz Punktu Przeznaczenia, by przerzucić wynik testu na „Wytrzymałość”, wykonujesz 2 rzuty i wybierasz korzystniejszy wynik. Aktywna: Wzywasz moc Moczarów i otaczasz się osłoną, która utrzymuje się przez maksymalnie 3 tury. (licząc od kolejnej tury rzucającego, do końca ostatniej tury).

Typ: wzmocnienie, osłona
Wartość Osłony: 1d6+1/20 SPT
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    forma_zaby: {
      id: "school:ksiega_moczarow:forma_zaby",
      name: "Forma Żaby",
      description: `Przemienia postać w ogromną żabę, która jest wytrzymała i doskonale nadaje się do walki z przeciwnikami małymi i mniejszymi. Żaba jest istotą dużą. Powrót do postaci bazowej zabiera 1 turę.

Typ: transformacja
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    sila_stwora: {
      id: "school:ksiega_moczarow:sila_stwora",
      name: "Siła Stwora",
      description:
        "Zwiększa Atletykę Żywiołaka Moczarów do Atletyka (3), co zwiększa szansę na sukces tej umiejętności istoty o +20. Na poziomach 10-tym i 17-tym postaci, szansa na sukces ataku podstawowego Żywiołaka wzrasta o +5.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    kompost: {
      id: "school:ksiega_moczarow:kompost",
      name: "Kompost",
      description: `Niszczysz kontrolowanego przez Ciebie Żywiołaka Moczarów. Otrzymujesz do początku następnej tury Osłonę o wartości jego obecnych punktów Życia + 1/15 SPT. Żywiołak musi znajdować się w zasięgu. Żywiołak mógł wykonać w tej kolejce inicjatywy swoje akcje. Przy niepowodzeniu na rzut zdolności, Żywiołak i tak zostaje zniszczony, postać nie otrzymuje jednak osłony.

Typ: pocisk
Czas rzucania: darmowe
Koszt: 1 Energii
Zasięg: 8+1/20 SPT
Szansa: UM + 10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    forma_krokoliszka: {
      id: "school:ksiega_moczarow:forma_krokoliszka",
      name: "Forma Krokoliszka",
      description: `Przemienia postać w przerażającego krokoliszka, który specjalizuje się w walce w wodzie i na wybrzeżu. Krokoliszek jest istotą dużą. Powrót do postaci bazowej zabiera 1 turę.

Typ: transformacja
Czas rzucania: 1 tura
Koszt: brak
Szansa: pewne`,
      requirements: ["umiejętność podstawowa „Pływanie (3)”"],
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    bagienna_wola_walki: {
      id: "school:ksiega_moczarow:bagienna_wola_walki",
      name: "Bagienna Wola Walki",
      description: `Moc natury przepełnia twojego Żywiołaka Moczarów. Zyskuje on dodatkowe 0,5 tury w tej turze. Można użyć raz na godzinę. Jeśli posiadasz poziom 10-ty, można użyć 1 dodatkowy raz na godzinę, a jeśli na poziomie 13tym wybrałeś bonus ze ścieżki „Ale bagienna ta istota!”, ilość użyć tej zdolności (na godzinę) staje się równa 2+1/15 STA. Dodatkowo, jeśli posiadasz poziom 17-ty, w turze użycia „Bagiennej Woli Walki” Żywiołak Moczarów zyskuje 1 dodatkową akcję reakcji.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: brak
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    krew_uzdrawia_moczary: {
      id: "school:ksiega_moczarow:krew_uzdrawia_moczary",
      name: "Krew uzdrawia moczary",
      description:
        "Kiedy Żywiołak Moczarów zadaje obrażenia istocie, której wartość Życia jest równa lub mniejsza 1/3 jej wartości maksymalnej, Żywiołak regeneruje sobie 1 punkt brakującego Życia. Efekt może przywrócić maksymalnie 2 punkty Życia na turę.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    blotnisty_gejzer: {
      id: "school:ksiega_moczarow:blotnisty_gejzer",
      name: "Błotnisty Gejzer",
      description: `Skupiasz energię moczarów w danej lokalizacji, która jest terenem wodnym lub ziemnym (nie można użyć np. na litej skale, w powietrzu itp.). Na początku twojej najbliższej tury, wszystkie istoty na obszarze (i na wysokości do 20 j./metrów nad nim) otrzymają obrażenia od erupcji błotnistego gejzeru.

Typ: natychmiastowe, obszarowe (3)
Obrażenia: 3d6+1/15 SPT [Natura]
Czas rzucania: 1 tura
Koszt: 8 Energii
Zasięg: 10+1/20 PER
Szansa: UM – 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    bagienna_fala: {
      id: "school:ksiega_moczarow:bagienna_fala",
      name: "Bagienna Fala",
      description: `Uwalniasz ze swojej dłoni falę bagiennych toksyn, które zadają obrażenia przebijające wszystkim istotom w stożku. Trafieni wrogowie muszą zdać test na Wytrzymałość – jeśli nie zdadzą, otrzymują karę -20 na sukces kolejnej akcji ofensywnej (w swojej najbliższej turze), a jeśli nie zdadzą z co najmniej 4 stopniami porażki, tracą 0,5 tury ze swojej najbliższej tury (zamiast kary do szans).

Typ: natychmiastowe, stożek, przebijające
Obrażenia: 1d6+1/20 STA + 1/15 SPT [Natura]
Czas rzucania: 1 tura
Koszt: 8 Energii
Szansa: UM - 10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    wiekszy_zwierzecy_totem: {
      id: "school:ksiega_moczarow:wiekszy_zwierzecy_totem",
      name: "Większy Zwierzęcy Totem",
      description: `Przelewasz moc w jeden z Totemów, które posiadasz. Następny Totem jakiego użyjesz do przemiany sprawi, że twoja zwierzęca forma otrzyma dodatkowo +5 Życia i 1 dodatkową reakcję na turę. Totem nie powodujący przemiany, otrzymuje zamiast tego +10 Życia i aktywuje swój efekt dwukrotnie w tej turze.

Typ: wzmocnienie
Czas rzucania: darmowe
Koszt: 3 Energii, 1 Punkt Przygotowania
Szansa: pewne`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    krew_orzezwia_moczary: {
      id: "school:ksiega_moczarow:krew_orzezwia_moczary",
      name: "Krew orzeźwia moczary",
      description:
        "Kiedy Żywiołak Moczarów zadaje obrażenia istocie, której wartość Życia jest równa lub mniejsza 1/3 jej wartości maksymalnej, Żywiołak może przywrócić 1 punkt Energii sobie lub innej istocie w promieniu do 6 j. Efekt może przywrócić maksymalnie 2 punkty Energii na turę. Błoto Ostateczne (pasywna / aktywna) (4 PU) Pasywna: ilekroć zadajesz obrażenia w cel, który jest spowolniony, te obrażenia są zwiększone o X wartości spowolnienia (X, Y). Zdolność nie daje korzyści, jeśli cel jest odporny na spowolnienie. Aktywna: Wytwarzasz strefę błota, która spowalnia wszystkie cele na obszarze (nie licząc rzucającego i jego Żywiołaka Moczarów) (1,1) – efekt ten odświeża się co turę, o ile cel nie jest objęty innymi efektami spowolnienia. Jeśli istota była już spowolniona przed użyciem tej zdolności, wartość i czas tego spowolnienia (1,1) są dodawane do wartości spowolnienia, jakim objęty jest już cel.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    glebia_mulu: {
      id: "school:ksiega_moczarow:glebia_mulu",
      name: "Głębia Mułu",
      description:
        "Zwiększa obrażenia „Bagiennego Podmuchu”, „Bagiennej Fali” i „Błotnistego Gejzeru” o 1d6-1. Jeśli twój Duch (SPT) jest większy lub równy 50, twoja „Bagienna Fala” nie wywołuje u sojuszników testu na Wytrzymałość.",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    bagno_nie_traci: {
      id: "school:ksiega_moczarow:bagno_nie_traci",
      name: "Bagno nie traci!",
      description:
        "Kiedy twój Żywiołak Moczarów umiera, zyskujesz +0,5 tury do wykonania w najbliższej turze (lub w obecnej, jeśli Żywiołak padł w czasie jej trwania).",
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;

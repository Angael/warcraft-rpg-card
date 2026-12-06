import { ABILITY_SCHOOL_ID } from "@/types/enums";
import type { AbilitySchoolDefinition } from "../types";

export const SCHOOL_KSIEGA_TARCZOWNIKA = {
  id: ABILITY_SCHOOL_ID.ksiega_tarczownika,
  name: "Księga Tarczownika",
  abilities: {
    niegodziwe_narzedzia_wielka_tarcza_opieki: {
      id: "school:ksiega_tarczownika:niegodziwe_narzedzia_wielka_tarcza_opieki",
      name: "Niegodziwe narzędzia: Wielka Tarcza Opieki",
      description:
        "Paladyn odrzuca możliwość dzierżenia jakichkolwiek broni poza tarczą. Trzymanie broni nie będącej tarczą zadaje Paladynowi 1d4 obrażeń prawdziwych [Moc Święta] pod koniec jego tury. Jakakolwiek tarcza podniesiona przez Tarczownika zostaje świetliście rozszerzona, stając się bronią dwuręczną zadającą 1d6 + 1/20 SPT obrażeń. Szansa na paradę jest obliczana za pomocą średniej wartości Walki Wręcz (WS) i Ducha (SPT) (zamiast WS).",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    niegodziwe_narzedzia_dwie_tarcze_sprawiedliwosci: {
      id: "school:ksiega_tarczownika:niegodziwe_narzedzia_dwie_tarcze_sprawiedliwosci",
      name: "Niegodziwe narzędzia: Dwie tarcze sprawiedliwości",
      description:
        "Paladyn odrzuca możliwość dzierżenia jakichkolwiek broni poza tarczą. Trzymanie broni nie będącej tarczą zadaje Paladynowi 1d4 obrażeń prawdziwych [Moc Święta] pod koniec jego tury. Tarcza podniesiona przez Tarczownika staje się bronią jednoręczną, która zadaje 1d4 + 1/20 SPT obrażeń. Możesz korzystać z dwóch tarcz, wówczas szansa na blok to średnia wartość bloku obu tarcz +5%. Przy trafionym ataku jedną z tarczy, możesz wykonać atak drugą z tarczy w ten sam cel.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    fala_pokoju: {
      id: "school:ksiega_tarczownika:fala_pokoju",
      name: "Fala Pokoju",
      description: `Zakazu agresji

Typ: pocisk, stożek, klątwa
Czas rzucania: 1 tura
Koszt: 3 Energii
Szansa: UM+15`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    zakonczenie_konfliktu: {
      id: "school:ksiega_tarczownika:zakonczenie_konfliktu",
      name: "Zakończenie konfliktu",
      description: `Tarczownik skupia się na konkretnym przeciwniku. Szansa na sparowanie ataków celu zwiększa się o 20 do kolejnej tury tarczownika. Udane sparowanie liczy się jako próba rozbrojenia przeciwnika. Dodatkowo, cel wykonuje darmowy test na „Wytrzymałość”. Jeśli go nie zda, zostanie odepchnięty o 1 j. do tyłu (o ile jest duży lub mniejszy). Nie możesz wykonywać akcji ofensywnych wobec tego celu do końca swojej kolejnej tury. Można użyć tylko raz na jednym przeciwniku w ciągu walki. Można użyć maksymalnie raz na turę.

Typ: wzmocnienie
Koszt: 3 Energii
Czas rzucania: darmowe
Szansa: Pewne`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    defensywne_nastawienie: {
      id: "school:ksiega_tarczownika:defensywne_nastawienie",
      name: "Defensywne nastawienie",
      description:
        "Po udanym „Bloku”, otrzymujesz Osłonę o wartości 1/15 CHA do końca twojej najbliższej tury.",
      isPassive: true,
      puCost: 1,
      krag: 1,
    },
    ksiega_tarczownika_ognista_tarcza: {
      id: "school:ksiega_tarczownika:ksiega_tarczownika_ognista_tarcza",
      name: "Ognista tarcza",
      description: `Paladyn napełnia swoją tarczę energią sprawiając, że staje ona w płomieniach. Na koniec każdej tury postać może zadać 1 prawdziwych obrażeń celowi znajdującemu się w zwarciu.

Typ: stan, pocisk, reaktywne
Obrażenia: 1d6+1/20 INT obrażeń
Czas rzucania: 1 tura
Zasięg (Ognistego Pocisku): 10
Szansa (aktywacji stanu): pewne
Szansa (Ognistego Pocisku): UM+10`,
      isPassive: false,
      puCost: 1,
      krag: 1,
    },
    swietliste_przechwycenie: {
      id: "school:ksiega_tarczownika:swietliste_przechwycenie",
      name: "Świetliste przechwycenie",
      description: `Paladyn za pomocą świetlistej energii osłabia lub niszczy pocisk przelatujący w jego zasięgu. Obrażenia pocisku zmniejszają się o 1d6+1/10 CHA. Tarczownik nie może próbować osłabić i uniknąć tego samego pocisku. Przechwycenie następuje po „Uniku” pierwotnego celu, o ile jest on w zasięgu zdolności.

Typ: reakcja
Koszt: 3 Energii
Zasięg: 1,5 j.
Szansa: UM+5`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    przeplyw_mocy: {
      id: "school:ksiega_tarczownika:przeplyw_mocy",
      name: "Przepływ mocy",
      description:
        "Jeżeli sojusznik jest w zwarciu z Tarczownikiem, jego szansa na sukces akcji ofensywnych zwiększa się o 1+1/5 CHA Tarczownika.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    sciana_mocy: {
      id: "school:ksiega_tarczownika:sciana_mocy",
      name: "Ściana mocy",
      description: `Tarczownik stawia tarczę na ziemi, rozszerzając ja do rozmiarów 3x1 j. Ściana zatrzymuje wszystkie pociski, strzały i wybuchy z obu stron. Wojownik nie może się ruszać ani atakować w trakcie działania umiejętności. Umiejętność dezaktywuje się, jeżeli tarcza otrzyma więcej niż 2 x SPT obrażeń. Podtrzymywanie tarczy nie pobiera energii. Można użyć raz na 10 minut.
Podczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.

Typ: Natychmiastowe, Podtrzymywane (3)
Koszt: 5 Energii
Szansa: Pewne
Czas rzucania: 1 Tura`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    swietliste_polaczenie: {
      id: "school:ksiega_tarczownika:swietliste_polaczenie",
      name: "Świetliste połączenie",
      description: `Łączysz się z sojusznikiem. Jeżeli otrzyma obrażenia (z rąk wroga), regenerujesz 1 Energii. Jeśli ty otrzymasz obrażenia (z rąk wroga), sojusznik ten zregeneruje 1 Energii. Połączenie zostanie zerwane, jeśli istoty nim objęte oddalą się o 12 j. od siebie.

Typ: wzmocnienie, dotyk
Zasięg (aktywacja): dotyk
Zasięg (połączenia): 12 j.
Czas rzucania: 1 tura
Czas działania: 1 godzina
Koszt: 4 Energii
Szansa: UM+10`,
      isPassive: false,
      puCost: 2,
      krag: 2,
    },
    sciezka_tarczy: {
      id: "school:ksiega_tarczownika:sciezka_tarczy",
      name: "Ścieżka Tarczy",
      description:
        "Daje dostęp do Drzewka talentów Tarczownika. Gracz sam wybiera, z którego z Drzewek (Paladyna czy Tarczownika) talent wybierze na danym poziomie.",
      isPassive: true,
      puCost: 2,
      krag: 2,
    },
    skrzydla_sprawiedliwosci: {
      id: "school:ksiega_tarczownika:skrzydla_sprawiedliwosci",
      name: "Skrzydła sprawiedliwości",
      description: `Rozkładasz świetliste skrzydła i delikatnie unosisz się nad ziemię. Skrzydła rozciągają się na 2 j. z twojej prawej i lewej strony, przekierowując w Tarczownika wszystkie wrogie strzały i pociski przechodzące przez skrzydła. Obrażenia od przechwyconych strzałów i pocisków są zmniejszone o 1/20 CHA.

Obrażenia od przechwyconych strzałów i pocisków są zmniejszone o 1/20 CHA.
Typ: Wzmocnienie
Koszt: 5 Energii
Czas rzucania: 0,5 tury
Czas trwania: 2 tury
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    wigor_tarczownika: {
      id: "school:ksiega_tarczownika:wigor_tarczownika",
      name: "Wigor Tarczownika",
      description:
        'Tarczownik zyskuje określone bonusy, zależne od wartości Żywotności (STA):  30 STA: Jeśli wykonujesz test na "Atletykę", możesz użyć Żywotności zamiast Siły jako bazy  35 STA: Jeżeli ktoś próbuje przejść przez pole zajęte przez Tarczownika, rzut odbywa się z karą -15  40 STA: Zwiększa maksymalne Obciążenie Tarczownika o 3 j.  45 STA: Jeżeli w trakcie szarży Tarczownik przebył 4 j. w prostej linii, szarża zadaje obrażenia zwiększone o 1  50 STA: Jeśli wykonujesz test na "Sztuki Walki", możesz użyć Żywotności jako bazy  55 STA: Otrzymujesz +2 Maksymalnego Życia',
      isPassive: true,
      puCost: 1,
      krag: 3,
    },
    swiatlo_pokory: {
      id: "school:ksiega_tarczownika:swiatlo_pokory",
      name: "Światło Pokory",
      description:
        "(brak kosztu PU) Tarczownik uczy się skuteczniej bronić swoich sojuszników przed wrogimi atakami. Zwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d8+1/10 CHA. Awanse (4): Zwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d10+1/10 CHA. Awanse (8): Zwiększa wartość redukcji obrażeń „Świetlistego Przechwycenia” do 1d12+1/10 CHA.",
      isPassive: true,
      puCost: 0,
      krag: 3,
    },
    przekazanie_ochrony: {
      id: "school:ksiega_tarczownika:przekazanie_ochrony",
      name: "Przekazanie ochrony",
      description: `Tarcza rozpada się na drobne elementy, które otaczają twoje ciało zapewniając +2 pancerza oraz zamieniając twoje ręce w bronie jednoręczne zadające 1d6+1/10 SPT obrażeń. W tym stanie nie możesz blokować ani korzystać z innych zdolności.
Podczas podtrzymywania zdolności postać ma -10 do „Uniku” i „Parady”.

Typ: Wzmocnienie, Podtrzymywane (10)
Czas rzucania: 0,5 tury
Koszt: 3 Energii na turę
Szansa: UM+10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    krytyczna_obrona: {
      id: "school:ksiega_tarczownika:krytyczna_obrona",
      name: "Krytyczna obrona",
      description:
        "Jeżeli wykonasz paradę w zakresie 1-10, wszystkie obrażenia jakie otrzymasz do końca twojej następnej tury zostają zmniejszone o połowę (po redukcji przez pancerz).",
      isPassive: true,
      puCost: 2,
      krag: 3,
    },
    powidok_potegi: {
      id: "school:ksiega_tarczownika:powidok_potegi",
      name: "Powidok potęgi",
      description: `Tarczownik tworzy magiczną replikę swojej tarczy o wymiarach 3x1. Replika samoistnie co turę porusza się o 2 j. w stronę w którą została użyta, zadając 1d8+1/10 SPT obrażeń wrogom przez których przenika. Nie można użyć w trakcie działania Ściany mocy.

Typ: Pocisk
Zasięg: 12+1/10 PER
Czas rzucania: 1 tura
Koszt: 4 Energii
Szansa: UM`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
    w_miejscu_ucisnionych: {
      id: "school:ksiega_tarczownika:w_miejscu_ucisnionych",
      name: "W miejscu uciśnionych",
      description: `Poświata światłości otacza wybranego sojusznika i tarczownika. Do początku kolejnej tury tarczownika, wszystkie obrażenia, które ma otrzymać cel, przekierowywane są na Ciebie. Dodatkowo otrzymujesz na ten okres 1/20 CHA Odporności na Magię. Można użyć raz na 4 tury.

Typ: Wzmocnienie
Zasięg: 7
Czas rzucania: 0,5 tury
Koszt: 4 Energii
Szansa: UM+10`,
      isPassive: false,
      puCost: 2,
      krag: 3,
    },
  },
} satisfies AbilitySchoolDefinition;
